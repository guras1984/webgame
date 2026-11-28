/**
 * Local save transport for web and a future Android web shell.
 * The checksum detects accidental damage; it is not purchase verification.
 * Game-state migrations/validation belong to engine.js, never this transport.
 */
const FORMAT = 'penny-empire-save';
const ENVELOPE_VERSION = 1;
const CODE_PREFIX = 'PENNY1.';
const MAX_BYTES = 2_000_000;
const IO_TIMEOUT = 2000;

function assertRaw(raw) {
  if (typeof raw !== 'string' || !raw || raw.length > MAX_BYTES || new TextEncoder().encode(raw).length > MAX_BYTES) throw new Error('저장 데이터의 크기나 형식이 올바르지 않습니다.');
  let parsed;
  try { parsed = JSON.parse(raw); } catch { throw new Error('완전한 저장 데이터가 아닙니다.'); }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('저장 데이터는 객체여야 합니다.');
  return raw;
}

function checksum(text) {
  let value = 0x811c9dc5;
  for (const byte of new TextEncoder().encode(text)) {
    value ^= byte;
    value = Math.imul(value, 0x01000193) >>> 0;
  }
  return value.toString(16).padStart(8, '0');
}

export function makeEnvelope(raw, { sequence = 0, savedAt = Date.now() } = {}) {
  assertRaw(raw);
  sequence = Number.isSafeInteger(sequence) && sequence >= 0 ? sequence : 0;
  savedAt = Number.isFinite(savedAt) && savedAt >= 0 ? savedAt : Date.now();
  return {
    format: FORMAT, version: ENVELOPE_VERSION, sequence, savedAt, data: raw,
    checksum: checksum(`${ENVELOPE_VERSION}|${sequence}|${savedAt}|${raw}`),
  };
}

export function parseEnvelope(value) {
  let envelope;
  try { envelope = typeof value === 'string' ? JSON.parse(value) : value; }
  catch { throw new Error('저장 파일이 손상되었습니다.'); }
  if (!envelope || typeof envelope !== 'object' || envelope.format !== FORMAT || envelope.version !== ENVELOPE_VERSION
    || !Number.isSafeInteger(envelope.sequence) || envelope.sequence < 0
    || !Number.isFinite(envelope.savedAt) || envelope.savedAt < 0) throw new Error('지원하지 않는 저장 형식입니다.');
  assertRaw(envelope.data);
  const expected = checksum(`${envelope.version}|${envelope.sequence}|${envelope.savedAt}|${envelope.data}`);
  if (expected !== envelope.checksum) throw new Error('저장 내용의 무결성을 확인할 수 없습니다.');
  return envelope;
}

function toBase64(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let start = 0; start < bytes.length; start += 8192) binary += String.fromCharCode(...bytes.subarray(start, start + 8192));
  return btoa(binary);
}

export function encodeSave(raw) {
  return CODE_PREFIX + toBase64(JSON.stringify(makeEnvelope(raw)));
}

export function decodeSave(code) {
  if (typeof code !== 'string' || code.length > MAX_BYTES * 4 + 2048 || !code.trim().startsWith(CODE_PREFIX)) throw new Error('한푼제국 저장 코드가 아닙니다.');
  try {
    const binary = atob(code.trim().slice(CODE_PREFIX.length));
    const bytes = Uint8Array.from(binary, character => character.charCodeAt(0));
    const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    return parseEnvelope(text).data;
  } catch { throw new Error('저장 코드를 읽을 수 없습니다. 전체 코드를 다시 확인해 주세요.'); }
}

function openDatabase(indexedDB, name) {
  if (!indexedDB?.open) return Promise.resolve(null);
  return new Promise(resolve => {
    let settled = false, request;
    const finish = value => { if (settled) { value?.close?.(); return; } settled = true; clearTimeout(timeout); resolve(value); };
    const timeout = setTimeout(() => finish(null), IO_TIMEOUT);
    try {
      request = indexedDB.open(name, 1);
      request.onupgradeneeded = () => { if (!request.result.objectStoreNames.contains('saves')) request.result.createObjectStore('saves'); };
      request.onsuccess = () => { const db = request.result; db.onversionchange = () => db.close(); finish(db); };
      request.onerror = () => finish(null);
      request.onblocked = () => finish(null);
    } catch { finish(null); }
  });
}

function idbRead(db) {
  if (!db) return Promise.resolve(null);
  return new Promise(resolve => {
    let done = false, transaction, current = null, backup = null;
    const finish = value => { if (done) return; done = true; clearTimeout(timeout); resolve(value); };
    const timeout = setTimeout(() => { try { transaction?.abort(); } catch {} finish(null); }, IO_TIMEOUT);
    try {
      transaction = db.transaction('saves', 'readonly');
      const store = transaction.objectStore('saves');
      store.get('current').onsuccess = event => { current = event.target.result ?? null; };
      store.get('backup').onsuccess = event => { backup = event.target.result ?? null; };
      transaction.oncomplete = () => finish({ current, backup });
      transaction.onerror = transaction.onabort = () => finish(null);
    } catch { finish(null); }
  });
}

function idbWrite(db, current, backup) {
  if (!db) return Promise.resolve(false);
  return new Promise(resolve => {
    let done = false, transaction;
    const finish = value => { if (done) return; done = true; clearTimeout(timeout); resolve(value); };
    const timeout = setTimeout(() => { try { transaction?.abort(); } catch {} finish(false); }, IO_TIMEOUT);
    try {
      transaction = db.transaction('saves', 'readwrite');
      const store = transaction.objectStore('saves');
      if (backup) store.put(backup, 'backup');
      store.put(current, 'current');
      transaction.oncomplete = () => finish(true);
      transaction.onerror = transaction.onabort = () => finish(false);
    } catch { finish(false); }
  });
}

function safeLocalStorage() {
  try { return globalThis.localStorage ?? null; } catch { return null; }
}

/**
 * Optional indexedDB/localStorage arguments support embedded hosts and tests.
 * load returns raw JSON; the engine must validate it before use.
 */
export function createStorage(options = {}) {
  const key = options.key || 'penny-empire-v1';
  const local = 'localStorage' in options ? options.localStorage : safeLocalStorage();
  const indexed = 'indexedDB' in options ? options.indexedDB : globalThis.indexedDB;
  const dbPromise = openDatabase(indexed, `${key}-db`);
  let lastEnvelope = null, loaded = false, memory = null, closed = false, queue = Promise.resolve();

  async function load() {
    if (closed) throw new Error('저장 연결이 닫혔습니다.');
    const records = await idbRead(await dbPromise);
    const candidates = [], invalidCurrent = [];
    function add(value, source, slot) {
      if (!value) return;
      try { candidates.push({ envelope: parseEnvelope(value), source, slot }); }
      catch { if (slot === 'current') invalidCurrent.push(source); }
    }
    if (records) { add(records.current, 'indexeddb', 'current'); add(records.backup, 'indexeddb', 'backup'); }
    if (local) {
      try { add(local.getItem(`${key}:current`), 'localStorage', 'current'); add(local.getItem(`${key}:backup`), 'localStorage', 'backup'); } catch {}
    }
    add(memory, 'memory', 'current');
    candidates.sort((a, b) => b.envelope.sequence - a.envelope.sequence || b.envelope.savedAt - a.envelope.savedAt || Number(a.slot === 'backup') - Number(b.slot === 'backup'));
    const selected = candidates[0];
    loaded = true;
    if (!selected) return { raw: null, source: 'none', recovered: false, damaged: invalidCurrent.length > 0 };
    lastEnvelope = selected.envelope;
    memory = selected.envelope;
    return { raw: selected.envelope.data, source: selected.source, recovered: selected.slot === 'backup' || invalidCurrent.length > 0, damaged: invalidCurrent.length > 0 };
  }

  async function saveNow(raw) {
    if (closed) throw new Error('저장 연결이 닫혔습니다.');
    assertRaw(raw);
    if (!loaded) await load();
    const envelope = makeEnvelope(raw, { sequence: Math.min(Number.MAX_SAFE_INTEGER, (lastEnvelope?.sequence ?? 0) + 1) });
    const previous = lastEnvelope;
    const idbOK = await idbWrite(await dbPromise, envelope, previous);
    let localOK = false;
    if (local) {
      if (previous) { try { local.setItem(`${key}:backup`, JSON.stringify(previous)); } catch {} }
      try { local.setItem(`${key}:current`, JSON.stringify(envelope)); localOK = true; } catch {}
    }
    memory = envelope;
    lastEnvelope = envelope;
    return { durable: idbOK || localOK, backend: idbOK ? 'indexeddb' : localOK ? 'localStorage' : 'memory' };
  }

  function save(raw) {
    // Validate synchronously before accepting a queued write; a bad write never
    // replaces either copy, and a rejected task does not poison later writes.
    try { assertRaw(raw); } catch (error) { return Promise.reject(error); }
    const task = queue.then(() => saveNow(raw));
    queue = task.catch(() => {});
    return task;
  }

  return {
    load, save, backupCode: encodeSave, decodeCode: decodeSave,
    flush: () => queue,
    close() { closed = true; dbPromise.then(db => db?.close()); },
  };
}
