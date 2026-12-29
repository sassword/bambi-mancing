// Animasi halus di atas gambar cover (layar judul): api unggun, lentera, riak pelampung,
// kilau danau, asap, kunang-kunang, daun jatuh. Koordinat pakai ukuran gambar asli 1672×941.
(function () {
  const cv = document.getElementById('title-fx'); if (!cv) return;
  const ctx = cv.getContext('2d'), K = cv.width / 1672;
  const P = (x, y) => [x * K, y * K];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const smoke = [], flies = [], leaves = [], glints = [], ripples = [];
  for (let i = 0; i < 14; i++) flies.push({ x: rnd(0, 1672), y: rnd(560, 930), ph: rnd(0, 6), sp: rnd(0.3, 0.7) });
  for (let i = 0; i < 26; i++) glints.push({ x: rnd(620, 1660), y: rnd(570, 880), ph: rnd(0, 6), sp: rnd(1.2, 2.6) });
  let last = performance.now(), smokeT = 0, leafT = 2, rippleT = 0;
  // air danau bergelombang: area danau digambar ulang per baris dengan geseran kecil
  const cover = new Image(); cover.fetchPriority = 'high'; cover.src = 'assets/cover.jpg?v=2'; // alamat sama dengan CSS #title-art (satu unduhan)
  cover.onload = () => { const art = document.getElementById('title-art'); if (art) art.classList.add('ready'); };
  const LAKE = [[805, 560], [1672, 560], [1672, 668], [1405, 668], [1405, 745], [1290, 760], [1290, 800],
    [1240, 845], [1150, 848], [950, 846], [870, 830], [830, 790], [805, 720]];
  function drawWater(s) {
    if (!cover.complete || !cover.naturalWidth) return;
    ctx.save(); ctx.beginPath();
    LAKE.forEach(([x, y], i) => i ? ctx.lineTo(x * K, y * K) : ctx.moveTo(x * K, y * K)); ctx.closePath(); ctx.clip();
    const sk = cover.naturalWidth / 1672;
    for (let y = 560; y < 850; y += 3) {
      const d = (y - 560) / 290, amp = 0.8 + d * 2.6;                 // makin dekat makin besar gelombangnya
      const off = Math.sin(s * 1.3 + y * 0.09) * amp + Math.sin(s * 0.7 - y * 0.035) * amp * 0.5;
      ctx.drawImage(cover, 790 * sk, y * sk, 882 * sk, 3 * sk, (790 + off) * K, y * K, 882 * K, 3 * K + 0.6);
    }
    ctx.restore();
  }
  function glow(x, y, r, col, a) {
    const [gx, gy] = P(x, y), g = ctx.createRadialGradient(gx, gy, 0, gx, gy, r * K);
    g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(gx, gy, r * K, 0, Math.PI * 2); ctx.fill();
  }
  function frame(t) {
    requestAnimationFrame(frame);
    if (cv.offsetParent === null) { last = t; return; }        // layar judul tersembunyi → diam
    const dt = Math.min(0.05, (t - last) / 1000), s = t / 1000; last = t;
    ctx.clearRect(0, 0, cv.width, cv.height);
    if (!cover.complete || !cover.naturalWidth) return; // tunggu gambar judul: jangan gambar efek di atas layar kosong
    drawWater(s);
    ctx.globalCompositeOperation = 'lighter';
    // api unggun berkedip
    const fl = 0.55 + Math.sin(s * 9) * 0.08 + Math.sin(s * 23) * 0.06 + Math.random() * 0.05;
    glow(140, 700, 150, 'rgba(255,140,40,A)', 0.22 * fl);
    glow(140, 690, 55, 'rgba(255,210,90,A)', 0.35 * fl);
    // lentera tenda
    glow(218, 285, 60, 'rgba(255,200,90,A)', 0.20 + Math.sin(s * 2.2) * 0.05);
    glow(150, 470, 50, 'rgba(255,200,90,A)', 0.18 + Math.sin(s * 2.7 + 1) * 0.05);
    // jendela rumah apung menyala lembut
    [[1080, 530], [1210, 528], [1500, 522], [1640, 505]].forEach(([x, y], i) => glow(x, y, 40, 'rgba(255,190,90,A)', 0.10 + Math.sin(s * 1.3 + i * 2) * 0.04));
    // matahari terbenam bernapas
    glow(915, 480, 120, 'rgba(255,190,120,A)', 0.10 + Math.sin(s * 0.8) * 0.03);
    // kilau di permukaan danau
    for (const g of glints) {
      const a = Math.max(0, Math.sin(s * g.sp + g.ph)); if (a < 0.6) continue;
      const [x, y] = P(g.x, g.y); ctx.fillStyle = `rgba(255,240,200,${(a - 0.6) * 1.6})`;
      ctx.fillRect(x - 3, y, 6, 1.3); ctx.fillRect(x - 0.6, y - 1.5, 1.3, 4);
    }
    // kunang-kunang
    for (const f of flies) {
      f.ph += dt * f.sp; f.x += Math.cos(f.ph * 1.3) * 8 * dt; f.y += Math.sin(f.ph) * 6 * dt;
      const a = 0.35 + Math.sin(s * 2 + f.ph * 3) * 0.35; if (a <= 0.05) continue;
      glow(f.x, f.y, 9, 'rgba(255,240,140,A)', a * 0.7);
    }
    ctx.globalCompositeOperation = 'source-over';
    // asap api unggun
    smokeT -= dt; if (smokeT <= 0) { smokeT = rnd(0.35, 0.6); smoke.push({ x: 140 + rnd(-8, 8), y: 640, r: rnd(10, 16), life: 0, vx: rnd(4, 12) }); }
    for (const p of smoke) {
      p.life += dt; p.y -= 26 * dt; p.x += (p.vx + Math.sin(p.life * 1.5) * 8) * dt; p.r += 7 * dt;
      const a = 0.16 * (1 - p.life / 5); if (a <= 0) continue;
      const [x, y] = P(p.x, p.y); ctx.fillStyle = `rgba(230,225,235,${a})`; ctx.beginPath(); ctx.arc(x, y, p.r * K, 0, Math.PI * 2); ctx.fill();
    }
    for (let i = smoke.length - 1; i >= 0; i--) if (smoke[i].life > 5) smoke.splice(i, 1);
    // riak di sekitar pelampung
    rippleT -= dt; if (rippleT <= 0) { rippleT = rnd(1.4, 2.2); ripples.push({ t: 0 }); }
    for (const r of ripples) {
      r.t += dt; const [x, y] = P(965, 790), rr = (20 + r.t * 32) * K;
      ctx.strokeStyle = `rgba(255,255,255,${0.45 * (1 - r.t / 2.4)})`; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(x, y, rr, rr * 0.3, 0, 0, Math.PI * 2); ctx.stroke();
    }
    for (let i = ripples.length - 1; i >= 0; i--) if (ripples[i].t > 2.4) ripples.splice(i, 1);
    // daun jatuh sesekali dari pohon kiri atas
    leafT -= dt; if (leafT <= 0 && leaves.length < 3) { leafT = rnd(3, 6); leaves.push({ x: rnd(120, 520), y: rnd(40, 160), ph: rnd(0, 6), rot: 0 }); }
    for (const l of leaves) {
      l.ph += dt; l.y += 34 * dt; l.x += (Math.sin(l.ph * 1.8) * 30 + 12) * dt; l.rot = Math.sin(l.ph * 2) * 0.8;
      const [x, y] = P(l.x, l.y); ctx.save(); ctx.translate(x, y); ctx.rotate(l.rot);
      ctx.fillStyle = '#9acd32'; ctx.beginPath(); ctx.ellipse(0, 0, 5, 2.4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#5d8a1c'; ctx.fillRect(-4, -0.4, 8, 0.8); ctx.restore();
    }
    for (let i = leaves.length - 1; i >= 0; i--) if (leaves[i].y > 950) leaves.splice(i, 1);
    // Bambi berkedip: kelopak kulit turun menutupi mata, lalu garis bulu mata
    blinkT -= dt; if (blinkT <= 0) { blink = 0.001; blinkT = rnd(2.2, 5) ; dbl = Math.random() < 0.25; }
    if (blink > 0) { blink += dt; const D = 0.17, c = blink < D ? Math.sin(blink / D * Math.PI) : 0;
      if (c > 0) for (const e of EYES) drawLid(e, Math.min(1, c * 1.35));
      if (blink >= D) { if (dbl) { dbl = false; blink = -0.12; } else blink = 0; } }
    else if (blink < 0) { blink += dt; if (blink >= 0) blink = 0.001; }
  }
  let blink = 0, blinkT = 1.5, dbl = false;
  const EYES = [{ x: 382, y: 401, rx: 20, ry: 20 }, { x: 446, y: 392, rx: 12, ry: 21 }];
  function drawLid(e, c) {
    const [x, y] = P(e.x, e.y), rx = e.rx * K, ry = e.ry * K, top = y - ry - 2 * K, lidY = top + c * (ry * 2 * 0.68 + 2 * K);
    ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, rx + 1.5 * K, ry + 1.5 * K, 0, 0, Math.PI * 2); ctx.clip();
    const g = ctx.createLinearGradient(0, top, 0, lidY); g.addColorStop(0, 'rgb(254,201,156)'); g.addColorStop(0.8, 'rgb(253,197,153)'); g.addColorStop(1, 'rgb(240,178,138)');
    ctx.fillStyle = g; ctx.fillRect(x - rx - 4 * K, top, rx * 2 + 8 * K, lidY - top); ctx.restore();
    if (c > 0.55) { ctx.strokeStyle = 'rgba(34,20,20,' + Math.min(1, (c - 0.55) * 3) + ')'; ctx.lineWidth = 3.2 * K; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x - rx, lidY - 1 * K); ctx.quadraticCurveTo(x, lidY + ry * 0.35, x + rx, lidY - 2 * K); ctx.stroke(); }
  }
  requestAnimationFrame(frame);
})();
