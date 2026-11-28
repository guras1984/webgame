/** Original coin-tapping minigame. Economy rewards are validated by engine.js. */
export function createShowtime(container, options = {}) {
  const duration = Math.max(1, Math.min(60, Number(options.duration) || 15));
  const canvas = document.createElement('canvas');
  canvas.tabIndex = 0;
  canvas.setAttribute('role', 'application');
  canvas.setAttribute('aria-label', '길거리 쇼타임. 동전을 누르고 영수증은 피하세요. 방향키로 대상을 고르고 Enter로 수집합니다. Space는 가장 아래의 동전을 수집합니다.');
  Object.assign(canvas.style, { width: '100%', height: 'min(440px, 56dvh)', display: 'block', touchAction: 'none', borderRadius: '18px', cursor: 'crosshair', outlineOffset: '3px' });
  container.append(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) { let cancelled = false; queueMicrotask(() => { if (!cancelled) options.onFinish?.(0); }); return { destroy() { cancelled = true; canvas.remove(); } }; }
  const TAU = Math.PI * 2, ink = '#25393a';
  let width = 360, height = 440, dpr = 1, frame = 0, disposed = false, finished = false;
  let score = 0, elapsed = 0, last = performance.now(), startedAt = last, nextDrop = .2, selected = null, serial = 0;
  let coins = [], particles = [], labels = [], bowlKick = 0, shake = 0;
  const dots = Array.from({ length: 35 }, (_, i) => ({ x: ((i * 73 + 31) % 359) / 359, y: ((i * 47 + 13) % 431) / 431 }));

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const previousWidth = width, previousHeight = height;
    width = Math.max(240, rect.width || 360); height = Math.max(250, rect.height || 440);
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    for (const coin of coins) { coin.x *= width / previousWidth; coin.y *= height / previousHeight; }
  }
  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
  observer?.observe(canvas); window.addEventListener('resize', resize); resize();

  function rounded(x, y, w, h, radius, fill, stroke = ink, lineWidth = 3) {
    ctx.beginPath(); ctx.roundRect(x, y, w, h, radius);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lineWidth; ctx.stroke(); }
  }
  function ellipse(x, y, rx, ry, fill, stroke = ink, lineWidth = 3) {
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lineWidth; ctx.stroke(); }
  }
  function line(points, color = ink, thickness = 3) {
    ctx.beginPath(); points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.strokeStyle = color; ctx.lineWidth = thickness; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();
  }
  function spawn() {
    const receipt = Math.random() < .21;
    coins.push({ id: ++serial, x: 27 + Math.random() * (width - 54), y: -27,
      radius: receipt ? 22 : 19 + Math.random() * 3,
      vy: 65 + Math.random() * 47 + elapsed * 2,
      rotation: (Math.random() - .5) * .3, spin: (Math.random() - .5) * .5,
      sway: Math.random() * TAU, receipt, value: receipt ? -3 : Math.random() < .13 ? 3 : 1,
    });
    if (!selected) selected = coins[coins.length - 1].id;
  }
  function collect(coin) {
    if (disposed || finished || !coin || !coins.includes(coin)) return;
    coins = coins.filter(item => item !== coin);
    score = Math.max(0, score + coin.value);
    bowlKick = 1; if (coin.receipt) shake = 1;
    labels.push({ x: coin.x, y: coin.y, age: 0, text: coin.receipt ? '영수증! −3' : `+${coin.value}`, color: coin.receipt ? '#ad3a38' : '#294a3c' });
    for (let i = 0; i < 10; i++) {
      const angle = Math.random() * TAU, speed = 35 + Math.random() * 70;
      particles.push({ x: coin.x, y: coin.y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 20, age: 0, color: coin.receipt ? '#e7836b' : '#ffc94d' });
    }
    selected = coins.length ? coins.reduce((a, b) => a.y > b.y ? a : b).id : null;
    options.onTick?.({ score, remaining: Math.max(0, duration - elapsed) });
  }
  function pointer(event) {
    if (disposed || finished) return;
    event.preventDefault(); canvas.focus({ preventScroll: true });
    const bounds = canvas.getBoundingClientRect(), x = (event.clientX - bounds.left) * width / bounds.width, y = (event.clientY - bounds.top) * height / bounds.height;
    const target = [...coins].reverse().find(coin => Math.hypot(coin.x - x, coin.y - y) < coin.radius + 9);
    if (target) collect(target);
    else particles.push({ x, y, vx: 0, vy: -12, age: .2, color: '#86b9a2' });
  }
  function keyboard(event) {
    if (disposed || finished) return;
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' ', 'Enter'].includes(event.key)) return;
    event.preventDefault(); if (event.repeat || !coins.length) return;
    if (event.key === ' ') { collect(coins.filter(c => !c.receipt).sort((a, b) => b.y - a.y)[0]); return; }
    if (event.key === 'Enter') { collect(coins.find(c => c.id === selected)); return; }
    const ordered = [...coins].sort((a, b) => a.x - b.x || a.y - b.y);
    const index = Math.max(0, ordered.findIndex(c => c.id === selected));
    selected = ordered[(index + (event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 1) + ordered.length) % ordered.length].id;
  }
  function drawCoin(coin) {
    ctx.save(); ctx.translate(coin.x, coin.y); ctx.rotate(coin.rotation);
    if (coin.receipt) {
      ctx.beginPath(); ctx.moveTo(-19, -25); ctx.lineTo(19, -25); ctx.lineTo(19, 21);
      for (let x = 19; x >= -19; x -= 6.3) ctx.lineTo(x, (Math.round((19 - x) / 6.3) % 2 ? 25 : 20));
      ctx.closePath(); ctx.fillStyle = '#ffe2cc'; ctx.fill(); ctx.strokeStyle = '#9d5548'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = '#a94a3b'; ctx.font = 'bold 11px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.fillText('영수증', 0, -10);
      line([[-11, -2], [11, -2]], '#c2836a', 2); line([[-11, 3], [5, 3]], '#c2836a', 2);
      ctx.font = '900 16px system-ui,sans-serif'; ctx.fillText('−3', 0, 18);
    } else {
      ellipse(0, 0, coin.radius, coin.radius, coin.value === 3 ? '#ffe779' : '#ffc94d');
      ellipse(0, 0, coin.radius - 5, coin.radius - 5, null, '#d78c28', 2);
      ctx.fillStyle = ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `900 ${coin.value === 3 ? 18 : 21}px system-ui,sans-serif`;
      ctx.fillText(coin.value === 3 ? '×3' : '₩', 0, 1);
      line([[-coin.radius * .5, -coin.radius * .58], [-coin.radius * .2, -coin.radius * .74]], '#fff4b6', 3);
    }
    if (document.activeElement === canvas && selected === coin.id) {
      ctx.setLineDash([4, 4]); ellipse(0, 0, coin.radius + 9, coin.radius + 9, null, '#175f61', 2); ctx.setLineDash([]);
    }
    ctx.restore();
  }
  function render() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#dcf0d6'; ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#b9d8bb'; for (const dot of dots) { ctx.beginPath(); ctx.arc(dot.x * width, dot.y * height, 1.4, 0, TAU); ctx.fill(); }
    const ground = height - 57;
    ctx.fillStyle = '#abc6a6'; ctx.fillRect(0, ground, width, 57);
    line([[0, ground], [width, ground]], '#8caa8d', 2);
    for (let x = -30; x < width + 30; x += 58) line([[x, ground + 25], [x + 35, ground + 25]], '#97b699', 2);
    ctx.save(); ctx.translate(shake * Math.sin(elapsed * 90) * 4, 0);
    ellipse(width / 2, height - 13, 62, 8, '#5c7f6a33', null);
    const bowlY = height - 42 - Math.sin(bowlKick * Math.PI) * 6;
    ctx.beginPath(); ctx.moveTo(width / 2 - 61, bowlY); ctx.quadraticCurveTo(width / 2 - 46, bowlY + 44, width / 2, bowlY + 37); ctx.quadraticCurveTo(width / 2 + 46, bowlY + 44, width / 2 + 61, bowlY); ctx.closePath(); ctx.fillStyle = '#bfc7c2'; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 3; ctx.stroke();
    ellipse(width / 2, bowlY, 61, 12, '#eaf2e5'); ellipse(width / 2, bowlY + 1, 49, 6, '#668477', null);
    rounded(width / 2 - 31, bowlY + 12, 62, 20, 3, '#edc086', '#5b5b43', 2);
    ctx.font = 'bold 11px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = ink; ctx.fillText('법인 깡통', width / 2, bowlY + 26);
    ctx.restore();
    for (const coin of coins) drawCoin(coin);
    for (const particle of particles) { ctx.globalAlpha = Math.max(0, 1 - particle.age * 2); rounded(particle.x - 3, particle.y - 3, 6, 6, 1, particle.color, null); }
    ctx.globalAlpha = 1;
    for (const label of labels) { ctx.globalAlpha = Math.max(0, 1 - label.age / .85); ctx.font = '900 20px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 5; ctx.strokeStyle = '#f6f4da'; ctx.strokeText(label.text, label.x, label.y - label.age * 45); ctx.fillStyle = label.color; ctx.fillText(label.text, label.x, label.y - label.age * 45); }
    ctx.globalAlpha = 1;
    if (elapsed < 2.3) {
      rounded(width / 2 - 108, 28, 216, 48, 12, '#fff5ca', ink, 2);
      ctx.fillStyle = ink; ctx.font = 'bold 14px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.fillText('돈은 줍고, 영수증은 무시!', width / 2, 57);
    }
  }
  function finish() {
    if (disposed || finished) return;
    finished = true; cancelAnimationFrame(frame);
    options.onTick?.({ score, remaining: 0 });
    if (!disposed) options.onFinish?.(score);
  }
  function hidden() { if (document.hidden) finish(); }
  function animate(now) {
    if (disposed || finished) return;
    const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now;
    elapsed = Math.max(0, (now - startedAt) / 1000);
    if (elapsed >= duration) { finish(); return; }
    if (elapsed >= nextDrop) { spawn(); nextDrop = elapsed + .24 + Math.random() * .24; }
    for (const coin of coins) { coin.y += coin.vy * dt; coin.x += Math.sin(elapsed * 2 + coin.sway) * 8 * dt; coin.rotation += coin.spin * dt; }
    coins = coins.filter(coin => coin.y < height + 40);
    if (selected && !coins.some(coin => coin.id === selected)) selected = coins[0]?.id ?? null;
    for (const particle of particles) { particle.x += particle.vx * dt; particle.y += particle.vy * dt; particle.vy += 150 * dt; particle.age += dt; }
    particles = particles.filter(particle => particle.age < .5);
    for (const label of labels) label.age += dt; labels = labels.filter(label => label.age < .85);
    bowlKick = Math.max(0, bowlKick - dt * 3); shake = Math.max(0, shake - dt * 4);
    render(); options.onTick?.({ score, remaining: Math.max(0, duration - elapsed) });
    if (!disposed && !finished) frame = requestAnimationFrame(animate);
  }
  canvas.addEventListener('pointerdown', pointer); canvas.addEventListener('keydown', keyboard); document.addEventListener('visibilitychange', hidden);
  render(); options.onTick?.({ score, remaining: duration });
  frame = requestAnimationFrame(animate);
  return {
    destroy() {
      if (disposed) return;
      disposed = true; cancelAnimationFrame(frame); observer?.disconnect();
      canvas.removeEventListener('pointerdown', pointer); canvas.removeEventListener('keydown', keyboard);
      document.removeEventListener('visibilitychange', hidden); window.removeEventListener('resize', resize); canvas.remove();
    },
  };
}
