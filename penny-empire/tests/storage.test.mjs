import test from 'node:test';
import assert from 'node:assert/strict';
import { createStorage, makeEnvelope, parseEnvelope, encodeSave, decodeSave } from '../storage.js';

function fakeLocal() {
  const map = new Map();
  return { getItem: key => map.get(key) ?? null, setItem: (key, value) => map.set(key, value), map };
}
const raw = count => JSON.stringify({ game: 'penny-empire', version: 1, cash: count, name: '비둘기 전무 🕊️' });

function fakeIndexedDB() {
  const records = new Map();
  const controls = { failNextWrite: false };
  const db = {
    objectStoreNames: { contains: () => true }, close() {},
    transaction(name, mode) {
      const writes = new Map();
      let aborted = false;
      const transaction = {
        objectStore() {
          return {
            get(key) { const request = {}; queueMicrotask(() => request.onsuccess?.({ target: { result: records.get(key) } })); return request; },
            put(value, key) { writes.set(key, structuredClone(value)); },
          };
        },
        abort() { aborted = true; transaction.onabort?.(); },
      };
      queueMicrotask(() => queueMicrotask(() => {
        if (aborted) return;
        if (mode === 'readwrite' && controls.failNextWrite) { controls.failNextWrite = false; transaction.abort(); return; }
        for (const [key, value] of writes) records.set(key, value);
        transaction.oncomplete?.();
      }));
      return transaction;
    },
  };
  return {
    records, controls,
    open() { const request = { result: db }; queueMicrotask(() => request.onsuccess?.()); return request; },
  };
}

test('backup codes preserve UTF-8 data and reject changed checksums', () => {
  assert.equal(decodeSave(encodeSave(raw(25))), raw(25));
  const envelope = makeEnvelope(raw(25), { sequence: 7, savedAt: 100 });
  envelope.data = raw(26);
  assert.throws(() => parseEnvelope(envelope), /무결성/);
  assert.throws(() => decodeSave('PENNY1.not a save'), /읽을 수/);
  assert.throws(() => decodeSave('something else'), /아닙니다/);
});

test('metadata damage, unsupported versions, and malformed raw JSON are rejected', () => {
  const valid = makeEnvelope(raw(5));
  assert.throws(() => parseEnvelope({ ...valid, sequence: valid.sequence + 1 }), /무결성/);
  assert.throws(() => parseEnvelope({ ...valid, version: 2 }), /지원하지/);
  assert.throws(() => makeEnvelope('{bad json'), /완전한/);
  assert.throws(() => makeEnvelope('null'), /객체/);
  assert.throws(() => makeEnvelope('[]'), /객체/);
});

test('local fallback saves across sessions and keeps exactly one previous good copy', async () => {
  const localStorage = fakeLocal();
  const first = createStorage({ key: 'test', indexedDB: null, localStorage });
  assert.deepEqual(await first.load(), { raw: null, source: 'none', recovered: false, damaged: false });
  assert.deepEqual(await first.save(raw(10)), { durable: true, backend: 'localStorage' });
  await first.save(raw(20));
  await first.save(raw(30));
  first.close();
  const second = createStorage({ key: 'test', indexedDB: null, localStorage });
  assert.equal((await second.load()).raw, raw(30));
  assert.equal(parseEnvelope(localStorage.getItem('test:backup')).data, raw(20));
  assert.equal(localStorage.map.size, 2);
});

test('corrupted latest save recovers previous copy without exposing corrupt contents', async () => {
  const localStorage = fakeLocal();
  const first = createStorage({ key: 'recover', indexedDB: null, localStorage });
  await first.save(raw(10));
  await first.save(raw(20));
  localStorage.setItem('recover:current', localStorage.getItem('recover:current').slice(0, 40));
  const second = createStorage({ key: 'recover', indexedDB: null, localStorage });
  const loaded = await second.load();
  assert.equal(loaded.raw, raw(10));
  assert.equal(loaded.recovered, true);
  assert.equal(loaded.damaged, true);
});

test('invalid write preserves good current and does not poison queued writes', async () => {
  const localStorage = fakeLocal();
  const storage = createStorage({ key: 'atomic', indexedDB: null, localStorage });
  await storage.save(raw(1));
  const before = localStorage.getItem('atomic:current');
  await assert.rejects(storage.save('{incomplete'), /완전한/);
  assert.equal(localStorage.getItem('atomic:current'), before);
  await Promise.all([storage.save(raw(2)), storage.save(raw(3)), storage.save(raw(4))]);
  assert.equal((await storage.load()).raw, raw(4));
  assert.equal(parseEnvelope(localStorage.getItem('atomic:backup')).data, raw(3));
});

test('quota errors keep prior durable save and accurately report in-memory fallback', async () => {
  const localStorage = fakeLocal();
  const storage = createStorage({ key: 'quota', indexedDB: null, localStorage });
  await storage.save(raw(1));
  const before = localStorage.getItem('quota:current');
  localStorage.setItem = () => { throw new Error('QuotaExceeded'); };
  assert.deepEqual(await storage.save(raw(2)), { durable: false, backend: 'memory' });
  assert.equal(localStorage.getItem('quota:current'), before);
  assert.equal((await storage.load()).raw, raw(2));
  assert.equal((await createStorage({ key: 'quota', indexedDB: null, localStorage }).load()).raw, raw(1));
});

test('blocked or unavailable IndexedDB falls back without waiting for its success event', async () => {
  const localStorage = fakeLocal();
  const indexedDB = { open() { const request = {}; queueMicrotask(() => request.onblocked()); return request; } };
  const storage = createStorage({ indexedDB, localStorage });
  assert.equal((await storage.save(raw(50))).backend, 'localStorage');
});

test('IndexedDB transaction stores current and prior save together and survives a fresh session', async () => {
  const indexedDB = fakeIndexedDB();
  const first = createStorage({ indexedDB, localStorage: null });
  assert.deepEqual(await first.save(raw(10)), { durable: true, backend: 'indexeddb' });
  await first.save(raw(20));
  assert.equal(parseEnvelope(indexedDB.records.get('current')).data, raw(20));
  assert.equal(parseEnvelope(indexedDB.records.get('backup')).data, raw(10));
  first.close();
  const fresh = createStorage({ indexedDB, localStorage: null });
  const loaded = await fresh.load();
  assert.equal(loaded.raw, raw(20));
  assert.equal(loaded.source, 'indexeddb');
});

test('an aborted IndexedDB transaction preserves old records and selects the newer local mirror', async () => {
  const indexedDB = fakeIndexedDB(), localStorage = fakeLocal();
  const first = createStorage({ indexedDB, localStorage });
  await first.save(raw(10));
  indexedDB.controls.failNextWrite = true;
  assert.deepEqual(await first.save(raw(20)), { durable: true, backend: 'localStorage' });
  assert.equal(parseEnvelope(indexedDB.records.get('current')).data, raw(10));
  const fresh = createStorage({ indexedDB, localStorage });
  assert.equal((await fresh.load()).raw, raw(20));
});

test('no browser storage still offers an exportable session and close prevents writes', async () => {
  const storage = createStorage({ indexedDB: null, localStorage: null });
  assert.deepEqual(await storage.save(raw(3)), { durable: false, backend: 'memory' });
  assert.equal((await storage.load()).raw, raw(3));
  assert.equal(storage.decodeCode(storage.backupCode(raw(3))), raw(3));
  storage.close();
  await assert.rejects(storage.save(raw(4)), /닫혔/);
});
