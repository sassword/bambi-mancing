'use strict';
// =====================================================================
//  BAMBI: MANCING DI SAGULING
//  Lokasi 2 (Dermaga)  -> naik perahu -> Lokasi 1 (Di atas perahu / mancing)
//  Lokasi 2 (Dermaga)  -> jalan ke halte -> Lokasi 3 (Halte, Pasar Ikan, Warung)
//  Siang: mancing. Sore/malam: olah ikan & buka Warung Sambelan Sunda.
// =====================================================================

const W = 1280, H = 720;
const cv = document.getElementById('game');
const ctx = cv.getContext('2d');
ctx.imageSmoothingEnabled = false;

// ---------------------------------------------------------------- scaling
function fit() {
  const s = Math.min(innerWidth / W, innerHeight / H);
  document.getElementById('wrap').style.transform = `translate(-50%,-50%) scale(${s})`;
}
addEventListener('resize', fit); fit();

// ---------------------------------------------------------------- assets
const SPR = {
  idle: { w: 62, h: 109, n: 4, ax: 31 }, walk_down: { w: 58, h: 96, n: 8, ax: 30 },
  walk_left: { w: 63, h: 96, n: 8, ax: 37 }, walk_right: { w: 67, h: 96, n: 7, ax: 26 },
  walk_up: { w: 59, h: 96, n: 8, ax: 30 }, cast: { w: 142, h: 91, n: 7, ax: 27 }, reel: { w: 109, h: 104, n: 8, ax: 41 },
  catch: { w: 130, h: 100, n: 6, ax: 57 }, sit: { w: 65, h: 91, n: 4, ax: 33 },
};
const IMG = {};
const toLoad = {
  dermaga: 'assets/bg/dermaga.png', hub_siang: 'assets/bg/hub_siang.png', hub_malam: 'assets/bg/hub_malam.png',
  perahu: 'assets/bg/perahu_noboat.png', dalam: 'assets/bg/dalam.png', boat: 'assets/bg/boat.png',
  bus_img: 'assets/extra/bus.png', situ_siang: 'assets/bg/situ_siang.png', situ_sore: 'assets/bg/situ_sore.png', situ_malam: 'assets/bg/situ_malam.png',
  dermaga_sore: 'assets/bg/dermaga_sore.png', dermaga_malam: 'assets/bg/dermaga_malam.png',
  perahu_sore: 'assets/bg/perahu_sore.png', perahu_malam: 'assets/bg/perahu_malam.png', wh_walk_blue: 'assets/warung_hd/walk_blue.png',
  waiter: 'assets/warung_hd/waiter.png', pelayan: 'assets/warung_hd/bambi_pelayan.png',
  npc_sayur: 'assets/warung_hd/npc_sayur.png', npc_ikan: 'assets/warung_hd/npc_ikan.png',
  splash: 'assets/fx/splash.png', ripple: 'assets/fx/ripple.png', flow: 'assets/fx/flow.png', sparkle: 'assets/fx/sparkle.png',
};
for (const k in SPR) toLoad['b_' + k] = `assets/bambi/${k}.png`;
const WARUNG_SPR = ['basket1','basket2','counter','curtain','cush3','d_esteh','d_teh','f_asap','f_asin','f_bakar','f_goreng','f_lalapan','f_pepes','f_pindang','f_sambal','f_sayurasem','f_sayurlodeh','f_tumiskangkung','heart1','heart2','heart3','lampshade1','lampshade2','lantern1','lantern2','painting','panel2','plant1','plant3','rack','shelf','spark1','spark2','spark3','steam1','steam2','table_vase','ui_menu','wall_batik','wall_weave','win_curtain','f_tahutempe'];
for (const k of WARUNG_SPR) toLoad['w_' + k] = `assets/warung/${k}.png`;
const WARUNG2 = ['api1', 'api2', 'chef_a', 'chef_b', 'chef_c', 'chef_idle', 'coin', 'd_bandrek', 'd_cendol', 'd_esjeruk', 'd_kopi', 'kasir_b', 'kasir_idle', 'masak1', 'masak2', 'masak3', 'masak4', 'panci_isi', 'panci_kosong', 'stove3', 'uap1', 'uap2', 'uap3'];
for (let i = 1; i <= 16; i++) WARUNG2.push('cust_' + i);
for (const k of WARUNG2) toLoad['w_' + k] = `assets/warung2/${k}.png`;
// versi HD (3x, dipertajam) untuk tampilan dalam warung
for (const k of WARUNG_SPR.concat(WARUNG2)) toLoad['wh_' + k] = `assets/warung_hd/${k}.png`;
// Bambi di warung: Riku 4 arah (diam/jalan) dari Complete Asset Pack
const RIKU = {}; // (Riku paket lama tidak dipakai lagi: diganti sprite pelayan lengkap)
for (const k in RIKU) toLoad['r_' + k] = `assets/warung_hd/r_${k}.png`;

// ---------------------------------------------------------------- data
const FISH = {
  nilem:     { name: 'Ikan Nilem', rar: 'Umum',    price: 6000,  kg: [0.2, 0.6], str: 0.8, sta: 5,  zone: [300, 640],   w: 30 },
  nila:      { name: 'Ikan Nila',  rar: 'Umum',    price: 9000,  kg: [0.3, 1.0], str: 1.0, sta: 6,  zone: [300, 720],   w: 30 },
  tawes:     { name: 'Ikan Tawes', rar: 'Umum',    price: 7000,  kg: [0.2, 0.8], str: 0.9, sta: 5,  zone: [320, 760],   w: 24 },
  betok:     { name: 'Ikan Betok', rar: 'Umum',    price: 5000,  kg: [0.1, 0.4], str: 0.8, sta: 4,  zone: [300, 600],   w: 22 },
  red_devil: { name: 'Red Devil',  rar: 'Invasif', price: 3000,  kg: [0.2, 0.7], str: 1.1, sta: 5,  zone: [340, 900],   w: 18 },
  ikan_mas:  { name: 'Ikan Mas',   rar: 'Sedang',  price: 18000, kg: [0.5, 2.0], str: 1.3, sta: 8,  zone: [560, 960],   w: 14 },
  patin:     { name: 'Ikan Patin', rar: 'Sedang',  price: 22000, kg: [0.8, 3.0], str: 1.5, sta: 9,  zone: [700, 1150],  w: 11 },
  gabus:     { name: 'Ikan Gabus', rar: 'Langka',  price: 35000, kg: [0.8, 2.8], str: 1.9, sta: 10, zone: [650, 1100],  w: 6 },
  hampal:    { name: 'Ikan Hampal',rar: 'Langka',  price: 48000, kg: [1.0, 4.0], str: 2.2, sta: 12, zone: [950, 1290],  w: 5 },
  betutu:    { name: 'Ikan Betutu',rar: 'Legenda', price: 90000, kg: [0.5, 1.8], str: 2.4, sta: 13, zone: [1000, 1320], w: 2.5 },
  // ikan khusus hujan (hanya muncul saat hujan) — sprite ikan asli diberi warna khusus
  betutu_emas: { name: 'Betutu Emas', rar: 'Legenda', price: 160000, kg: [0.8, 2.2], str: 2.6, sta: 14, zone: [650, 1250], w: 0, rain: 'saguling', base: 'betutu', tint: 'sepia(1) saturate(4) hue-rotate(-12deg) brightness(1.15)' },
  mas_merah:   { name: 'Ikan Mas Merah', rar: 'Langka', price: 55000, kg: [0.8, 2.5], str: 1.8, sta: 10, zone: [450, 900], w: 0, rain: 'situ', base: 'ikan_mas', tint: 'hue-rotate(-38deg) saturate(1.8) brightness(1.05)' },
};
for (const k in FISH) if (!FISH[k].base) toLoad['f_' + k] = `assets/fish/${k}.png`;

// Hidangan — sesuai papan "Olahan Ikan" & "Menu Sunda" di gambar pasar
const DISH = {
  bakar:  { name: 'Ikan Bakar', mult: 2.6, fish: ['ikan_mas', 'nila', 'gabus', 'patin', 'mas_merah'] },
  pepes:  { name: 'Pepes Ikan', mult: 2.3, fish: ['ikan_mas', 'nilem', 'tawes', 'nila', 'mas_merah'] },
  pindang:{ name: 'Pindang',    mult: 2.4, fish: ['tawes', 'patin', 'hampal', 'betutu', 'betutu_emas'] },
  asin:   { name: 'Ikan Asin',  mult: 2.0, fish: ['betok', 'nilem', 'tawes'] },
  asap:   { name: 'Ikan Asap',  mult: 2.7, fish: ['gabus', 'hampal', 'betutu', 'patin', 'betutu_emas'] },
  goreng: { name: 'Ikan Goreng', mult: 2.1, fish: ['nila', 'nilem', 'tawes', 'betok', 'ikan_mas'] },
  sayurasem: { name: 'Sayur Asem', mult: 1, fish: [] },             // tanpa ikan
  tumiskangkung: { name: 'Tumis Kangkung', mult: 1, fish: [] },
  sayurlodeh: { name: 'Sayur Lodeh', mult: 1, fish: [] },
  lalapan: { name: 'Lalapan', mult: 1, fish: [] },
  sambal: { name: 'Sambal Dadak', mult: 1, fish: [] },
  pecak: { name: 'Pecak Ikan', mult: 2.4, fish: ['nila', 'ikan_mas', 'gabus', 'nilem', 'mas_merah'] },
  tahutempe: { name: 'Tahu Tempe', mult: 1, fish: [] },
};
const DISH_BASE = { bakar: 22000, pepes: 18000, pindang: 20000, asin: 12000, asap: 26000, goreng: 15000, sayurasem: 16000, tumiskangkung: 14000, sayurlodeh: 18000, lalapan: 10000, sambal: 8000, pecak: 20000, tahutempe: 9000 };
// Bahan masakan khas Indonesia (dijual di Toko Bumbu & Resep, lapak kanan pasar)
const BAHAN = {
  // bumbu & rempah
  cabai:   { name: 'Cabai Rawit',    price: 2000, cat: 'Bumbu & Rempah' },
  bawang:  { name: 'Bawang Merah',   price: 2000, cat: 'Bumbu & Rempah' },
  bawang_putih: { name: 'Bawang Putih', price: 2000, cat: 'Bumbu & Rempah' },
  kunyit:  { name: 'Kunyit',         price: 2000, cat: 'Bumbu & Rempah' },
  serai:   { name: 'Serai',          price: 1500, cat: 'Bumbu & Rempah' },
  salam:   { name: 'Daun Salam',     price: 1000, cat: 'Bumbu & Rempah' },
  kemangi: { name: 'Daun Kemangi',   price: 1500, cat: 'Bumbu & Rempah' },
  asam:    { name: 'Asam Jawa',      price: 2000, cat: 'Bumbu & Rempah' },
  garam:   { name: 'Garam Krosok',   price: 1000, cat: 'Bumbu & Rempah' },
  terasi:  { name: 'Terasi',         price: 3000, cat: 'Bumbu & Rempah' },
  kecap:   { name: 'Kecap Manis',    price: 3000, cat: 'Bumbu & Rempah' },
  jeruk:   { name: 'Jeruk Limau',    price: 1500, cat: 'Bumbu & Rempah' },
  // sayur & buah
  sayur:   { name: 'Labu Siam',      price: 2500, cat: 'Sayur & Buah' },
  kacang:  { name: 'Kacang Panjang', price: 2000, cat: 'Sayur & Buah' },
  kangkung:{ name: 'Kangkung',       price: 2000, cat: 'Sayur & Buah' },
  tomat:   { name: 'Tomat',          price: 2000, cat: 'Sayur & Buah' },
  timun:   { name: 'Timun',          price: 1500, cat: 'Sayur & Buah' },
  terong:  { name: 'Terong',         price: 2000, cat: 'Sayur & Buah' },
  kol:     { name: 'Kol',            price: 2000, cat: 'Sayur & Buah' },
  jagung:  { name: 'Jagung Muda',    price: 2000, cat: 'Sayur & Buah' },
  melinjo: { name: 'Melinjo',        price: 2500, cat: 'Sayur & Buah' },
  // lainnya
  daun_pisang: { name: 'Daun Pisang', price: 1000, cat: 'Lainnya' },
  santan:  { name: 'Santan Kelapa',  price: 4000, cat: 'Lainnya' },
  tahu:    { name: 'Tahu',           price: 2000, cat: 'Lainnya' },
  tempe:   { name: 'Tempe',          price: 2000, cat: 'Lainnya' },
};
// Resep: bahan per porsi + harga resep
const RESEP = {
  bakar:     { bahan: ['kecap', 'cabai', 'bawang'],                  price: 0 },
  goreng:    { bahan: ['bawang_putih', 'garam', 'jeruk'],            price: 15000 },
  pepes:     { bahan: ['daun_pisang', 'kemangi', 'kunyit', 'cabai'],  price: 30000 },
  pindang:   { bahan: ['kunyit', 'asam', 'serai', 'salam'],          price: 35000 },
  asin:      { bahan: ['garam', 'garam'],                            price: 20000 },
  asap:      { bahan: ['garam', 'cabai'],                            price: 45000 },
  sambal:    { bahan: ['cabai', 'tomat', 'terasi', 'jeruk'],          price: 10000 },
  lalapan:   { bahan: ['timun', 'kol', 'terong', 'kemangi'],          price: 12000 },
  tumiskangkung: { bahan: ['kangkung', 'bawang_putih', 'cabai', 'terasi'], price: 20000 },
  sayurasem: { bahan: ['sayur', 'kacang', 'jagung', 'melinjo', 'asam'], price: 25000 },
  sayurlodeh:{ bahan: ['santan', 'sayur', 'terong', 'kacang', 'bawang_putih'], price: 30000 },
  pecak:     { bahan: ['tomat', 'cabai', 'bawang_putih', 'jeruk'],           price: 28000 },
  tahutempe: { bahan: ['tahu', 'tempe', 'bawang', 'garam'],                 price: 10000 },
};
for (const k in BAHAN) toLoad['bh_' + k] = `assets/bahan/${k}.png`;
const needOf = d => RESEP[d].bahan.reduce((o, b) => (o[b] = (o[b] || 0) + 1, o), {});
const hasBahan = d => Object.entries(needOf(d)).every(([b, n]) => (G.bahan[b] || 0) >= n);
const bahanImg = b => `assets/bahan/${b}.png`;
// area crop ikon hidangan dari gambar pasar (koordinat gambar asli 1670x942)
const DISH_CROP = {
  pepes: [822, 635, 85, 36], pindang: [915, 636, 90, 36], asin: [852, 706, 95, 36], asap: [950, 706, 95, 36],
};

const UPG = {
  rod:    { name: 'Joran',          desc: 'Tarikan lebih kuat, tegangan naik lebih pelan', max: 4, cost: [40000, 90000, 180000, 320000] },
  line:   { name: 'Senar',          desc: 'Umpan bisa turun lebih dalam (ikan langka!)',   max: 4, cost: [30000, 80000, 160000, 300000] },
  cooler: { name: 'Cooler Box',     desc: 'Muat lebih banyak ikan (+4)',                    max: 4, cost: [25000, 60000, 120000, 220000] },
  bait:   { name: 'Umpan Racikan',  desc: 'Ikan lebih cepat makan umpan & peluang langka',  max: 3, cost: [35000, 100000, 220000] },
  decor:  { name: 'Dekor Warung',   desc: 'Pelanggan lebih sabar & tip lebih besar',        max: 3, cost: [50000, 130000, 260000] },
};

// ---------------------------------------------------------------- state
let G = null;
function newGame() {
  return {
    day: 1, minute: 6 * 60, money: 20000, cooler: [], dishes: {},
    bahan: { cabai: 4, bawang: 4, kecap: 4 }, recipes: { bakar: true },
    upg: { rod: 0, line: 0, cooler: 0, bait: 0, decor: 0 }, dex: {}, rep: 0, dishPrices: {}, cookQ: [], tut: 0, stars: 1, servedToday: false, scene: 'dermaga',
  };
}
function save() { try { localStorage.setItem('bambi_save', JSON.stringify(G)); } catch (e) {} }
function load() { try { return JSON.parse(localStorage.getItem('bambi_save')); } catch (e) { return null; } }
const coolerMax = () => 8 + G.upg.cooler * 4;
const maxDepth = () => 760 + G.upg.line * 145; // world y
const rp = n => 'Rp ' + Math.round(n).toLocaleString('id-ID');
const clock = m => { const h = Math.floor(m / 60) % 24, mm = Math.floor(m % 60); return `${String(h).padStart(2, '0')}:${String(mm).padStart(2, '0')}`; };
const isEvening = () => G.minute >= 17 * 60;
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);

// ---------------------------------------------------------------- input
const keys = {}, pressed = {};
addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if (!keys[k]) pressed[k] = true;
  keys[k] = true;
  if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'tab'].includes(k)) e.preventDefault();
});
addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
const down = (...ks) => ks.some(k => keys[k]);
const hit = (...ks) => ks.some(k => pressed[k]);

// ---------------------------------------------------------------- UI helpers
const $ = id => document.getElementById(id);
function toast(msg, ms = 2200) {
  const d = document.createElement('div'); d.className = 'toast-item'; d.innerHTML = msg;
  $('toast').appendChild(d); setTimeout(() => d.remove(), ms);
  while ($('toast').children.length > 4) $('toast').firstChild.remove();
}
function hint(html) {
  const h = $('hint');
  if (!html) { h.classList.add('hidden'); return; }
  if (h.innerHTML !== html) h.innerHTML = html;
  h.classList.remove('hidden');
}
let menuOpen = false, menuRefresh = null;
function openMenu(title, render) {
  menuOpen = true; menuRefresh = () => { $('menu-body').innerHTML = ''; render($('menu-body')); updateHUD(); };
  $('menu-title').textContent = title; menuRefresh(); $('menu').classList.remove('hidden'); hint(null);
}
function closeMenu() { menuOpen = false; menuRefresh = null; $('menu').classList.add('hidden'); save(); }
$('menu-close').onclick = closeMenu;
function el(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const k in attrs) { if (k === 'onclick') e.onclick = attrs[k]; else if (k === 'html') e.innerHTML = attrs[k]; else e.setAttribute(k, attrs[k]); }
  for (const c of kids) e.append(c);
  return e;
}
function button(label, cls, fn, disabled) {
  const b = el('button', { class: 'btn ' + (cls || '') }, label); b.onclick = () => { fn(); menuRefresh && menuRefresh(); };
  if (disabled) b.disabled = true; return b;
}
const LOCNAME = { dermaga: 'Lokasi 2 · Dermaga Saguling', perahu: 'Lokasi 1 · Di Atas Perahu', hub: 'Lokasi 3 · Halte, Pasar & Warung', warung: 'Lokasi 3 · Dalam Warung Sambelan Sunda', situ: 'Lokasi 4 · Situ Datar Buana' };
function updateHUD() {
  $('hud-day').textContent = 'Hari ' + G.day;
  $('hud-time').textContent = (isRaining() ? '🌧️ ' : resto.active ? '🌙 ' : isEvening() ? '🌇 ' : '☀️ ') + clock(G.minute);
  $('hud-money').textContent = rp(G.money);
  $('hud-cooler').textContent = `🧊 ${G.cooler.length}/${coolerMax()}`;
  $('hud-loc').textContent = scene === 'perahu' && fishing.loc === 'situ' ? 'Lokasi 4 · Mancing di Situ Datar Buana' : (LOCNAME[scene] || '');
}

// dish icon -> dataURL (cropped from market image)
const DISH_ICON = {};
function buildTintedFish() { // ikan khusus hujan: warnai ulang sprite ikan dasar
  for (const k in FISH) {
    const F = FISH[k]; if (!F.base) continue;
    const b = IMG['f_' + F.base], c = document.createElement('canvas'); c.width = b.width; c.height = b.height;
    const x = c.getContext('2d'); x.filter = F.tint; x.drawImage(b, 0, 0);
    x.filter = 'none'; x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(255,255,255,.08)'; x.fillRect(0, 0, c.width, c.height);
    IMG['f_' + k] = c; toLoad['f_' + k] = c.toDataURL();
  }
}
function buildDishIcons() {
  const c = document.createElement('canvas'); c.width = 96; c.height = 40; const x = c.getContext('2d');
  x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
  for (const d in DISH) {
    x.clearRect(0, 0, 96, 40);
    if (d === 'pecak') { // ikan goreng disiram sambal
      const a = IMG.wh_f_goreng || IMG.w_f_goreng, b = IMG.wh_f_sambal || IMG.w_f_sambal;
      if (a) { const s1 = Math.min(84 / a.width, 40 / a.height); x.drawImage(a, 40 - a.width * s1 / 2, 20 - a.height * s1 / 2, a.width * s1, a.height * s1); }
      if (b) { const s2 = Math.min(40 / b.width, 26 / b.height); x.drawImage(b, 92 - b.width * s2, 40 - b.height * s2, b.width * s2, b.height * s2); }
      DISH_ICON[d] = new Image(); DISH_ICON[d].src = c.toDataURL(); continue;
    }
    const wf = IMG['wh_f_' + d] || IMG['w_f_' + d];
    if (wf) { const s = Math.min(96 / wf.width, 40 / wf.height); x.drawImage(wf, 48 - wf.width * s / 2, 20 - wf.height * s / 2, wf.width * s, wf.height * s); }
    else if (DISH_CROP[d]) { const [sx, sy, sw, sh] = DISH_CROP[d]; x.drawImage(IMG.hub_siang, sx, sy, sw, sh, 0, 0, 96, 40); }
    else { // ikan bakar: ikan mas dibakar
      x.fillStyle = '#5a3a20'; x.fillRect(0, 30, 96, 6);
      x.filter = 'sepia(1) saturate(2) brightness(.75)'; x.drawImage(IMG.f_ikan_mas, 6, 2, 84, 34); x.filter = 'none';
      x.strokeStyle = 'rgba(40,15,0,.75)'; x.lineWidth = 2;
      for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(22 + i * 12, 8); x.lineTo(16 + i * 12, 32); x.stroke(); }
    }
    DISH_ICON[d] = new Image(); DISH_ICON[d].src = c.toDataURL();
  }
}

// ---------------------------------------------------------------- drawing helpers
// karakter ikut redup saat sore/malam/hujan (di luar ruangan)
function charFilter() {
  if (!G || scene === 'warung' || scene === 'title') return null;
  const t = tod(), r = rainLevel();
  const b = 1 - t.malam * 0.42 - t.sore * (1 - t.malam) * 0.1 - r * 0.15;
  if (b > 0.985) return null;
  const warm = t.sore * (1 - t.malam);
  return `brightness(${b.toFixed(3)}) saturate(${(1 - t.malam * 0.3).toFixed(2)})${warm > 0.05 ? ` sepia(${(warm * 0.25).toFixed(2)})` : ''}${t.malam > 0.05 ? ` hue-rotate(${(t.malam * -12).toFixed(1)}deg)` : ''}`;
}
function drawChar(anim, frame, x, feetY, scale = 1, flip = false, filter = null) {
  const s = SPR[anim], img = IMG['b_' + anim];
  const f = Math.floor(frame) % s.n;
  ctx.save();
  filter = filter || charFilter();
  if (filter) ctx.filter = filter;
  ctx.translate(Math.round(x), Math.round(feetY));
  if (flip) ctx.scale(-1, 1);
  ctx.drawImage(img, f * s.w, 0, s.w, s.h, -s.ax * scale, -(s.h - 1) * scale, s.w * scale, s.h * scale);
  ctx.restore();
}
function shadow(x, y, r) {
  ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.32, 0, 0, Math.PI * 2); ctx.fill();
}
function roundRect(x, y, w, h, r, fill, stroke) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
}
function label(text, x, y, size = 16, color = '#fff', align = 'center') {
  ctx.font = `bold ${size}px "Trebuchet MS", sans-serif`; ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,.8)'; ctx.strokeText(text, x, y);
  ctx.fillStyle = color; ctx.fillText(text, x, y);
}

// ---------------------------------------------------------------- player (walking scenes)
const P = { x: 300, y: 640, dir: 'right', moving: false, t: 0 };
function unstick(canStand) { // pengaman: kalau posisi tidak bisa dipijak, pindah ke titik terdekat yang bisa
  if (canStand(P.x, P.y)) return;
  for (let r = 4; r <= 240; r += 4) for (let a = 0; a < 16; a++) {
    const x = P.x + Math.cos(a / 16 * Math.PI * 2) * r, y = P.y + Math.sin(a / 16 * Math.PI * 2) * r;
    if (canStand(x, y)) { P.x = x; P.y = y; return; }
  }
}
function walkUpdate(dt, speed, canStand, scaleFn) {
  unstick(canStand);
  let dx = 0, dy = 0;
  if (down('a', 'arrowleft')) dx -= 1; if (down('d', 'arrowright')) dx += 1;
  if (down('w', 'arrowup')) dy -= 1; if (down('s', 'arrowdown')) dy += 1;
  P.moving = !!(dx || dy);
  if (P.moving) {
    const l = Math.hypot(dx, dy); dx /= l; dy /= l;
    if (Math.abs(dx) >= Math.abs(dy)) P.dir = dx < 0 ? 'left' : 'right'; else P.dir = dy < 0 ? 'up' : 'down';
    const sp = speed * (keys['shift'] ? 1.6 : 1) * (scaleFn ? scaleFn(P.y) : 1);
    const nx = P.x + dx * sp * dt, ny = P.y + dy * sp * dt;
    if (canStand(nx, ny)) { P.x = nx; P.y = ny; }
    else if (dx && canStand(nx, P.y)) P.x = nx;
    else if (dy && canStand(P.x, ny)) P.y = ny;
    else { // geser otomatis mengitari sudut/halangan (seperti game RPG)
      const step = sp * dt, maxS = 120;
      for (let o = 4; o <= maxS; o += 4) {
        if (dx && !dy) { const d = [o, -o].find(v => canStand(nx, P.y + v)); if (d !== undefined) { const ny2 = P.y + Math.sign(d) * Math.min(step, Math.abs(d)); if (canStand(P.x, ny2)) { P.y = ny2; break; } } }
        if (dy && !dx) { const d = [o, -o].find(v => canStand(P.x + v, ny)); if (d !== undefined) { const nx2 = P.x + Math.sign(d) * Math.min(step, Math.abs(d)); if (canStand(nx2, P.y)) { P.x = nx2; break; } } }
      }
    }
    P.t += dt * (keys['shift'] ? 14 : 10);
  }
}
function drawPlayer(scale) {
  shadow(P.x, P.y, 20 * scale);
  if (nap) { drawChar('sit', now * 2, P.x, P.y, scale * 0.95); return; }
  if (P.moving) drawChar('walk_' + P.dir, P.t, P.x, P.y, scale);
  else if (P.dir === 'left' || P.dir === 'right') drawChar('walk_' + P.dir, 0, P.x, P.y, scale);
  else if (P.dir === 'up') drawChar('walk_up', 0, P.x, P.y, scale);
  else drawChar('idle', now * 5, P.x, P.y, scale * 96 / 109);
}

// =====================================================================
//  SCENES
// =====================================================================
let scene = 'title', now = 0, fade = 0, fadeTo = null, fadeCb = null;
function goto(sc, cb) { if (fadeTo) return; fadeTo = sc; fadeCb = cb; }
function enterScene(sc) {
  scene = sc; G.scene = sc === 'perahu' ? (fishing.loc === 'situ' ? 'situ' : 'dermaga') : sc; ambientReset();
  if (sc === 'perahu') fishing.enter();
  if (sc === 'hub') hubEnter();
  updateHUD(); save();
}
function advanceTime(min) {
  const before = G.minute; G.minute += min;
  if (before < 17 * 60 && G.minute >= 17 * 60) toast('🌇 Sudah sore! Ke <b>Lokasi 3</b>, masuk warung & buka.', 4500);
  if (before < 20 * 60 && G.minute >= 20 * 60 && !resto.active && !G.servedToday) toast('🌙 Sudah malam — warung belum buka!', 3500);
}

// ---------------------------------------------------------------- AMBIENT: air bergerak, riak, ikan melompat, burung
const LAKE = {
  dermaga: {
    poly: [[0, 196], [712, 196], [830, 236], [1000, 280], [1258, 384], [1150, 456], [1033, 528], [690, 566], [478, 562], [470, 470], [350, 372], [0, 356]],
    holes: [[[686, 420], [1048, 420], [1048, 556], [686, 556]], [[0, 330], [300, 330], [300, 360], [0, 360]]],
    yTop: 196, yBot: 566, flowA: 0.95, sparkA: 1,
  },
  perahu: {
    poly: [[0, 186], [W, 180], [W, 266], [0, 266]], holes: [], yTop: 182, yBot: 266, flowA: 0.95, sparkA: 1,
  },
  perahu_situ: {
    poly: [[0, 214], [W, 214], [W, 266], [0, 266]], holes: [], yTop: 212, yBot: 266, flowA: 0.9, sparkA: 1,
  },
  situ: { // tepi situ (koordinat layar)
    poly: [[46, 306], [W, 306], [W, 636], [540, 636], [230, 612], [75, 540], [32, 430]], holes: [], yTop: 306, yBot: 636, flowA: 0.85, sparkA: 1,
  },
};
for (const k in LAKE) {
  const L = LAKE[k], p = new Path2D();
  const add = pts => { pts.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath(); };
  add(L.poly); L.holes.forEach(add); L.path = p;
}
const amb = { fx: [], jumps: [], birds: [], rippleT: 0, jumpT: 3, birdT: 2 };
function ambientReset() { wind.leaves = []; wind.streaks = []; amb.fx = []; amb.jumps = []; amb.birds = []; amb.jumpT = rand(1.5, 4); amb.birdT = rand(1, 4); }
const lakeScale = (L, y) => 0.25 + clamp((y - L.yTop) / (L.yBot - L.yTop), 0, 1) * 0.75;
function lakePoint(L) {
  for (let i = 0; i < 20; i++) {
    const x = rand(20, W - 20), y = rand(L.yTop + 6, L.yBot - 4);
    if (ctx.isPointInPath(L.path, x, y, 'evenodd')) return { x, y };
  }
  return null;
}
function ambientUpdate(dt, key) {
  const L = LAKE[key];
  if (L) {
    amb.rippleT -= dt;
    if (amb.rippleT <= 0) {
      amb.rippleT = rand(0.12, 0.4) * (1 - rainLevel() * 0.85);
      const p = lakePoint(L); if (p) amb.fx.push({ kind: 'ripple', x: p.x, y: p.y, s: lakeScale(L, p.y) * rand(0.6, 1.0), t: 0, a: 0.8 });
    }
    amb.jumpT -= dt;
    if (amb.jumpT <= 0) {
      amb.jumpT = rand(3, 7);
      const p = lakePoint(L);
      if (p) {
        const types = Object.keys(FISH), s = lakeScale(L, p.y);
        amb.jumps.push({ type: types[Math.floor(Math.random() * types.length)], x: p.x, y: p.y, s, dir: Math.random() < .5 ? -1 : 1, t: 0, dur: 0.9 });
        amb.fx.push({ kind: 'splash', x: p.x, y: p.y - 30 * s, s: s * 0.7, t: 0, a: 0.9 });
      }
    }
  }
  amb.birdT -= dt;
  if (amb.birdT <= 0) {
    amb.birdT = rand(7, 14);
    const dir = Math.random() < .5 ? 1 : -1, n = 2 + Math.floor(Math.random() * 3), y = rand(40, 140);
    for (let i = 0; i < n; i++) amb.birds.push({ x: dir > 0 ? -30 - i * 28 : W + 30 + i * 28, y: y + (i % 2) * 14 + rand(-4, 4), dir, ph: rand(0, 6), sp: rand(70, 95) });
  }
  for (const f of amb.fx) f.t += dt * 12;
  amb.fx = amb.fx.filter(f => f.t < 8);
  for (const j of amb.jumps) {
    j.t += dt;
    if (j.t >= j.dur && !j.landed) { j.landed = true; amb.fx.push({ kind: 'splash', x: j.x + j.dir * 60 * j.s, y: j.y - 30 * j.s, s: j.s * 0.8, t: 0, a: 0.9 });
      amb.fx.push({ kind: 'ripple', x: j.x + j.dir * 60 * j.s, y: j.y, s: j.s * 0.7, t: 0, a: 0.6 }); }
  }
  amb.jumps = amb.jumps.filter(j => j.t < j.dur);
  for (const b of amb.birds) { b.x += b.dir * b.sp * dt; b.ph += dt * 9; }
  amb.birds = amb.birds.filter(b => b.x > -200 && b.x < W + 200);
}
// overlay arus & kilau air (8 frame) di dalam area danau
function drawWater(key) {
  const L = LAKE[key];
  ctx.save(); ctx.clip(L.path, 'evenodd');
  const ff = Math.floor(now * 6) % 8, sf = Math.floor(now * 7) % 8;
  // baris perspektif: makin jauh makin kecil
  for (let y = L.yTop; y < L.yBot;) {
    const s = lakeScale(L, y) * 0.55, size = 512 * s, drift = (now * 14 * s) % size;
    ctx.globalAlpha = L.flowA;
    for (let x = -size + drift; x < W; x += size) ctx.drawImage(IMG.flow, ff * 512, 0, 512, 512, x, y, size, size);
    ctx.globalAlpha = L.sparkA; ctx.globalCompositeOperation = 'lighter';
    for (let x = -size - drift * 0.5; x < W + size; x += size) { ctx.drawImage(IMG.sparkle, sf * 512, 0, 512, 512, x, y, size, size); ctx.drawImage(IMG.sparkle, ((sf + 4) % 8) * 512, 0, 512, 512, x + size / 2, y + size / 4, size, size); }
    ctx.globalCompositeOperation = 'source-over';
    y += size * 0.5;
  }
  ctx.restore();
  // riak & cipratan
  for (const f of amb.fx) {
    const im = IMG[f.kind], fr = Math.floor(f.t), sz = 128 * f.s;
    ctx.globalAlpha = f.a; ctx.drawImage(im, fr * 128, 0, 128, 128, f.x - sz / 2, f.y - sz / 2, sz, sz);
  }
  ctx.globalAlpha = 1;
  // ikan melompat
  for (const j of amb.jumps) {
    const p = j.t / j.dur, img = IMG['f_' + j.type], s = j.s * 0.45;
    const x = j.x + j.dir * 60 * j.s * p, y = j.y - Math.sin(p * Math.PI) * 70 * j.s;
    ctx.save(); ctx.translate(x, y); if (j.dir < 0) ctx.scale(-1, 1); ctx.rotate((p - 0.5) * 1.6);
    ctx.drawImage(img, -img.width * s / 2, -img.height * s / 2, img.width * s, img.height * s); ctx.restore();
  }
}
function drawBirds() {
  ctx.strokeStyle = 'rgba(30,30,40,.75)'; ctx.lineWidth = 2;
  for (const b of amb.birds) {
    const f = Math.sin(b.ph) * 5;
    ctx.beginPath(); ctx.moveTo(b.x - 8, b.y - f); ctx.lineTo(b.x, b.y); ctx.lineTo(b.x + 8, b.y - f); ctx.stroke();
  }
}
// cahaya & riak di bawah air (Lokasi 1)
function drawUnderwaterLight(cam) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 7; i++) {
    const x = 90 + i * 185 + Math.sin(now * 0.35 + i * 1.7) * 60, w = 40 + Math.sin(now * 0.8 + i) * 14;
    const a = 0.05 + Math.sin(now * 1.1 + i * 2) * 0.03;
    const g = ctx.createLinearGradient(0, WATER_Y, 0, WATER_Y + 520);
    g.addColorStop(0, `rgba(170,240,255,${a})`); g.addColorStop(1, 'rgba(170,240,255,0)');
    ctx.fillStyle = g; ctx.beginPath();
    ctx.moveTo(x - w / 2, WATER_Y); ctx.lineTo(x + w / 2, WATER_Y); ctx.lineTo(x + w * 1.6 + 120, WATER_Y + 520); ctx.lineTo(x + 120 - w, WATER_Y + 520); ctx.fill();
  }
  ctx.restore();
  // garis permukaan bergelombang dilihat dari bawah
  ctx.strokeStyle = 'rgba(200,250,255,.45)'; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= W; x += 8) { const y = WATER_Y + 2 + Math.sin(x * 0.03 + now * 2.2) * 2.5 + Math.sin(x * 0.011 - now * 1.3) * 2; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.stroke();
  // riak cahaya (caustics) dekat permukaan
  ctx.fillStyle = 'rgba(190,245,255,.07)';
  for (let i = 0; i < 26; i++) {
    const x = (i * 97 + now * 18 * (i % 3 + 1)) % (W + 60) - 30, y = WATER_Y + 18 + (i * 37) % 130;
    ctx.beginPath(); ctx.ellipse(x, y, 22 + Math.sin(now * 2 + i) * 8, 4, 0, 0, 7); ctx.fill();
  }
}
// kilau air di sisi kanan pasar (Lokasi 3)
function drawHubWater() {
  const sf = Math.floor(now * 7) % 8, ff = Math.floor(now * 6) % 8;
  ctx.save(); ctx.beginPath(); ctx.rect(1240, 0, 40, 722); ctx.clip();
  for (let y = 0; y < 722; y += 160) {
    ctx.globalAlpha = 0.6; ctx.drawImage(IMG.flow, ff * 512, 0, 512, 512, 1200, y - (now * 6) % 160, 160, 160);
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'lighter';
    ctx.drawImage(IMG.sparkle, sf * 512, 0, 512, 512, 1210, y, 160, 160); ctx.globalCompositeOperation = 'source-over';
  }
  ctx.restore(); ctx.globalAlpha = 1;
}

// ---------------------------------------------------------------- waktu: siang -> sore -> malam
function tod() {
  const m = G.minute, sore = clamp((m - 16 * 60) / 60, 0, 1), malam = clamp((m - 18 * 60) / 60, 0, 1);
  return { sore, malam };
}
function drawTOD(day, sore, malam, sx, sy, sw, sh, dx, dy, dw, dh) { // gambar background dengan transisi waktu
  const t = tod();
  ctx.drawImage(IMG[day], sx, sy, sw, sh, dx, dy, dw, dh);
  if (t.sore > 0 && t.malam < 1) { ctx.globalAlpha = t.sore; ctx.drawImage(IMG[sore], sx, sy, sw, sh, dx, dy, dw, dh); }
  if (t.malam > 0) { ctx.globalAlpha = t.malam; ctx.drawImage(IMG[malam], sx, sy, sw, sh, dx, dy, dw, dh); }
  ctx.globalAlpha = 1;
}
// ---------------------------------------------------------------- CUACA: hujan harian (ikan lebih aktif & ikan khusus hujan)
const STAR_REP = [0, 0, 12, 35, 70, 120];  // reputasi minimal untuk bintang 1..5
const starsOf = rep => STAR_REP.reduce((st, r, i) => (i && rep >= r ? i : st), 1);
const starTxt = n => '★'.repeat(n) + '☆'.repeat(5 - n);
function checkStars() {
  const n = starsOf(G.rep);
  if (n > (G.stars || 1)) { G.stars = n; sfx('catch'); toast(n === 5 ? '🏆 <b>Warung Terkenal Saguling!</b> Bintang 5 tercapai!' : `⭐ Warung naik jadi <b>bintang ${n}</b>! Pelanggan makin ramai.`, 5000); }
  else G.stars = Math.max(1, Math.min(G.stars || 1, 5));
}
const MISSION_FISH = ['nila', 'nilem', 'tawes', 'ikan_mas', 'betok'];
function rollMissions() {
  const own = Object.keys(DISH).filter(d => G.recipes && G.recipes[d]);
  const f = MISSION_FISH[Math.floor(Math.random() * MISSION_FISH.length)], d = own[Math.floor(Math.random() * own.length)] || 'bakar';
  const base = 8000 + G.day * 1500;
  G.missions = [
    { type: 'catch', key: f, n: 2 + Math.floor(Math.random() * 3), got: 0, reward: base + 4000, text: n => `Tangkap ${n} ${FISH[f].name}` },
    { type: 'serve', key: d, n: 2 + Math.floor(Math.random() * 2), got: 0, reward: base + 6000, text: n => `Sajikan ${n} ${DISH[d].name}` },
    { type: Math.random() < 0.5 ? 'earn' : 'cook', key: null, n: 0, got: 0, reward: base + 5000 },
  ];
  const m3 = G.missions[2]; if (m3.type === 'earn') m3.n = Math.round((60000 + G.day * 15000) / 5000) * 5000; else m3.n = 3 + Math.floor(Math.random() * 3);
  for (const m of G.missions) delete m.text;
}
function missionText(m) {
  return m.type === 'catch' ? `Tangkap ${m.n} ${FISH[m.key].name}` : m.type === 'serve' ? `Sajikan ${m.n} ${DISH[m.key].name}` : m.type === 'earn' ? `Dapat uang ${rp(m.n)}` : `Masak ${m.n} porsi`;
}
function missionProgress(type, key, amt) {
  if (!G.missions) return;
  for (const m of G.missions) {
    if (m.done || m.type !== type || (m.key && m.key !== key)) continue;
    m.got = Math.min(m.n, m.got + amt);
    if (m.got >= m.n) { m.done = true; G.money += m.reward; sfx('catch'); toast(`✅ Misi selesai: ${missionText(m)} · hadiah <b>${rp(m.reward)}</b>`, 4500); }
  }
}
const TUT = [
  ['Dekati <b>perahu</b> di dermaga (tanda ▼), tekan <kbd>E</kbd>', () => scene === 'perahu'],
  ['Tahan & lepas <kbd>SPASI</kbd> untuk melempar, sentak saat <b>!</b>, gulung sampai dapat <b>1 ikan</b>', () => G.cooler.length > 0 || Object.keys(G.dex).length > 0],
  ['Tekan <kbd>Q</kbd> ke dermaga, lalu jalan ke <b>kanan</b> sampai pasar (Lokasi 3)', () => scene === 'hub' || scene === 'warung'],
  ['Masuk <b>warung</b>, dekati <b>panci</b>, tekan <kbd>E</kbd> lalu masak 1 porsi', () => Object.values(G.dishes).some(n => n > 0) || (G.cookQ || []).length > 0],
  ['Tekan <kbd>N</kbd> → <b>istirahat sampai 17:00</b>', () => G.minute >= 17 * 60],
  ['Buka warung di panci/papan menu & <b>layani 1 pelanggan</b>', () => resto.S && resto.S.served >= 1],
];
function tutCheck() {
  if (G.tut === undefined || G.tut < 0 || G.tut >= TUT.length) return;
  if (TUT[G.tut][1]()) {
    G.tut++; sfx('bite');
    if (G.tut >= TUT.length) { G.tut = -1; G.money += 20000; toast('🎓 Tutorial selesai! Hadiah <b>Rp 20.000</b>. Selamat berjualan!', 5000); }
    else toast(`🎓 Langkah ${G.tut}/${TUT.length} beres!`, 2000);
  }
}
function drawGuide() { // panel tutorial / misi di kiri layar
  const box = $('guide');
  if (!G || scene === 'title' || menuOpen) { box.classList.add('hidden'); return; }
  let html = '';
  if (G.tut >= 0 && G.tut < TUT.length) html = `<div class="g-h">🎓 Tutorial ${G.tut + 1}/${TUT.length} <span id="g-skip" title="Lewati">✕</span></div><div>${TUT[G.tut][0]}</div>`;
  else if (G.missions && !G.guideHide) html = `<div class="g-h">📋 Misi Hari ${G.day} <span id="g-skip" title="Sembunyikan">–</span></div>` + G.missions.map(m => `<div class="${m.done ? 'g-done' : ''}">${m.done ? '✅' : '▫️'} ${missionText(m)} <b>${m.type === 'earn' ? Math.round(m.got / 1000) + 'rb/' + Math.round(m.n / 1000) + 'rb' : m.got + '/' + m.n}</b></div>`).join('');
  else if (G.missions) html = `<div class="g-h" id="g-show" style="cursor:pointer">📋 Misi ▸</div>`;
  if (box.dataset.h !== html) { box.innerHTML = html; box.dataset.h = html;
    const sk = $('g-skip'); if (sk) sk.onclick = () => { if (G.tut >= 0) { G.tut = -1; toast('Tutorial dilewati'); } else G.guideHide = true; box.dataset.h = ''; };
    const sh = $('g-show'); if (sh) sh.onclick = () => { G.guideHide = false; box.dataset.h = ''; }; }
  box.classList.toggle('hidden', !html);
}
function rollDay() { // dipanggil tiap hari baru: cuaca, event, ikan unggulan, misi
  rollWeather();
  const ev = Math.random();
  G.today = { day: G.day, event: ev < 0.15 ? 'festival' : ev < 0.27 ? 'legenda' : null,
    featured: ['gabus', 'hampal', 'patin', 'ikan_mas'][Math.floor(Math.random() * 4)] };
  rollMissions();
}
function todayInfo() {
  const t = G.today || {}, L = [weatherForecast()];
  if (t.event === 'festival') L.push('🎉 <b>Festival Kuliner</b> malam ini — warung ramai & tip lebih besar!');
  if (t.event === 'legenda') L.push('🐉 Kabar nelayan: <b>ikan legenda</b> sedang naik di Waduk Saguling!');
  if (t.featured) L.push(`🎣 Ikan unggulan hari ini: <b>${FISH[t.featured].name}</b> (lebih sering muncul)`);
  return L;
}
function rollWeather() {
  const rain = Math.random() < 0.32, start = Math.floor(rand(8, 15)) * 60, dur = Math.floor(rand(2, 5)) * 60;
  G.weather = { day: G.day, rain, start, end: Math.min(start + dur, 21 * 60) };
}
function weatherForecast() {
  const w = G.weather;
  if (!w.rain) return '☀️ Ramalan hari ini: cerah';
  return `🌧️ Ramalan: hujan jam ${clock(w.start)}–${clock(w.end)} · ikan lebih aktif & <b>ikan langka</b> muncul!`;
}
function rainLevel() { // 0..1, naik-turun halus 20 menit
  const w = G && G.weather; if (!w || !w.rain || w.day !== G.day) return 0;
  return clamp(Math.min(G.minute - w.start, w.end - G.minute) / 20, 0, 1);
}
const isRaining = () => rainLevel() > 0.3;
const rain = { drops: [], flash: 0, flashT: 12, was: false };
for (let i = 0; i < 260; i++) rain.drops.push({ x: Math.random() * W, y: Math.random() * H, l: rand(10, 22), v: rand(650, 900) });
function rainUpdate(dt) {
  const r = rainLevel();
  if (r > 0.3 && !rain.was) toast('🌧️ Hujan turun! Ikan jadi lebih aktif — coba mancing sekarang.', 4000);
  if (r <= 0.05 && rain.was) toast('🌤️ Hujan reda.', 2500);
  rain.was = r > 0.3 ? true : (r <= 0.05 ? false : rain.was);
  if (!r) return;
  for (const d of rain.drops) { d.y += d.v * dt; d.x += (60 + wind.s * 80) * dt; if (d.y > H) { d.y = -20; d.x = Math.random() * (W + 100) - 100; } }
  rain.flash = Math.max(0, rain.flash - dt * 3);
  rain.flashT -= dt;
  if (rain.flashT <= 0) { rain.flashT = rand(14, 30); if (r > 0.8 && Math.random() < 0.6) rain.flash = 1; }
}
function drawRain(clipH = H, under = false) {
  const r = rainLevel(); if (!r) return;
  ctx.save();
  ctx.fillStyle = `rgba(55,62,78,${0.38 * r})`; ctx.fillRect(0, 0, W, clipH);          // langit mendung
  ctx.beginPath(); ctx.rect(0, 0, W, clipH); ctx.clip();
  ctx.strokeStyle = `rgba(210,222,240,${0.5 * r})`; ctx.lineWidth = 1.3; ctx.beginPath();
  const n = Math.floor(rain.drops.length * r), sl = 0.12 + wind.s * 0.1;
  for (let i = 0; i < n; i++) { const d = rain.drops[i]; ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - d.l * sl, d.y - d.l); }
  ctx.stroke();
  if (rain.flash > 0) { ctx.fillStyle = `rgba(230,240,255,${rain.flash * 0.35})`; ctx.fillRect(0, 0, W, clipH); }
  ctx.restore();
}
// ---------------------------------------------------------------- ANGIN: hembusan, daun beterbangan, tanaman bergoyang
const wind = { s: 0.35, gust: 0, gustT: 4, leaves: [], streaks: [] };
function windUpdate(dt, kind) {
  wind.gustT -= dt;
  if (wind.gustT <= 0) { wind.gust = rand(0.3, 0.55); wind.gustT = rand(12, 22); }
  wind.gust = Math.max(0, wind.gust - dt * 0.15);
  wind.s = 0.22 + Math.sin(now * 0.37) * 0.05 + Math.sin(now * 0.13 + 1) * 0.04 + wind.gust * 0.5;   // tenang, sesekali sedikit kencang
  if (!kind) return;
  // daun / kelopak
  if (Math.random() < dt * (0.25 + wind.s * 1.2) && wind.leaves.length < 8) {
    const petal = kind === 'petal' && Math.random() < 0.6;
    wind.leaves.push({ x: -20, y: rand(40, H * 0.85), vy: rand(-8, 14), ph: rand(0, 6), rot: rand(0, 6), vr: rand(-4, 4), sz: rand(4, 7),
      col: petal ? ['#f6a8c8', '#f8c6da', '#ffffff'][Math.floor(Math.random() * 3)] : ['#7fb53a', '#9cc94a', '#c9b24a', '#5e9a2e', '#d8a03a'][Math.floor(Math.random() * 5)] });
  }
  for (const l of wind.leaves) {
    l.ph += dt * 2; l.x += (25 + wind.s * 90) * dt * (0.7 + l.sz / 12); l.y += (l.vy * 0.6 + Math.sin(l.ph) * 12) * dt; l.rot += l.vr * dt * 0.4;
  }
  wind.leaves = wind.leaves.filter(l => l.x < W + 30 && l.y > -30 && l.y < H + 30);
  // garis angin saat hembusan
  if (wind.gust > 0.4 && Math.random() < dt * 0.8 && wind.streaks.length < 2)
    wind.streaks.push({ x: -150, y: rand(60, H * 0.7), len: rand(90, 200), t: 0, amp: rand(4, 10) });
  for (const k of wind.streaks) { k.t += dt; k.x += (420 + wind.s * 300) * dt; }
  wind.streaks = wind.streaks.filter(k => k.x < W + 250);
}
function drawWind() {
  const night = tod().malam;
  ctx.save();
  for (const k of wind.streaks) {
    ctx.strokeStyle = `rgba(255,255,255,${0.22 * (1 - night * 0.5) * Math.min(1, wind.gust * 2)})`; ctx.lineWidth = 1.4; ctx.lineCap = 'round'; ctx.beginPath();
    for (let i = 0; i <= 12; i++) { const u = i / 12, x = k.x + u * k.len, y = k.y + Math.sin(u * 6 + k.t * 4) * k.amp; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke();
  }
  ctx.globalAlpha = 0.85 - night * 0.4;
  for (const l of wind.leaves) {
    ctx.save(); ctx.translate(l.x, l.y); ctx.rotate(l.rot); ctx.scale(1, 0.45 + Math.abs(Math.sin(l.ph)) * 0.55);
    ctx.fillStyle = l.col; ctx.beginPath(); ctx.ellipse(0, 0, l.sz, l.sz * 0.5, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(40,60,20,.45)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(-l.sz, 0); ctx.lineTo(l.sz, 0); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}
// tanaman depan bergoyang: gambar ulang wilayah background per baris dengan geser horizontal (pucuk bergoyang, pangkal diam)
function drawSway(layers, sc, regions) {
  const t = tod(), al = [1, t.sore * (1 - t.malam), t.malam];
  for (const [x0, y0, x1, y1, base] of regions) {
    const h = y1 - y0;
    for (let y = y0; y < y1; y += 2) {
      const f = base === 'bottom' ? Math.pow((y1 - y) / h, 1.4) : 1;     // pangkal di bawah: makin ke atas makin goyang
      const dx = (Math.sin(now * 1.4 + y * 0.04) * 0.9 + Math.sin(now * 0.7 + x0 * 0.01) * 0.4) * (0.4 + wind.s) * f;
      layers.forEach((k, i) => {
        if (!al[i] || !IMG[k]) return;
        ctx.globalAlpha = i ? al[i] : 1;
        ctx.drawImage(IMG[k], x0, y, x1 - x0, 2, (x0 + dx) * sc, y * sc, (x1 - x0) * sc, 2 * sc + 0.6);
      });
    }
  }
  ctx.globalAlpha = 1;
}
const SWAY_SITU = [[700, 790, 1672, 941, 'bottom'], [0, 885, 700, 941, 'bottom'], [0, 690, 120, 880, 'bottom']];
const SWAY_DERMAGA = [[1490, 560, 1672, 941, 'bottom'], [0, 820, 330, 941, 'bottom'], [1230, 870, 1490, 941, 'bottom']];
// ---------------------------------------------------------------- LOKASI 2: DERMAGA
const DERMAGA = { boat: { x: 865, y: 598 } };
const INFO_BOARD = { x: 560, y: 612 };
const dermagaStand = (x, y) => x > 30 && x < 1262 && y > 588 && y < 705 &&
  !(x < 470 && y < 612); // perahu-perahu kiri
const dermagaScale = y => 1.1 + (y - 588) / 117 * 0.25;
function dermagaUpdate(dt) {
  ambientUpdate(dt, 'dermaga'); windUpdate(dt, 'leaf'); pedUpdate(dt, 'dermaga');
  if (menuOpen) return;
  walkUpdate(dt, 170, dermagaStand, y => dermagaScale(y));
  advanceTime(dt * 1.2);
  // jalan terus ke kanan -> langsung ke Lokasi 3
  if (P.x > 1250) { goto('hub', () => { advanceTime(10); P.x = 70 * HS; P.y = 392 * HS; P.dir = 'right'; }); return; }
  if (dist(P.x, P.y, INFO_BOARD.x, INFO_BOARD.y + 30) < 60) {
    hint('<kbd>E</kbd> Baca papan info harian');
    if (hit('e')) openMenu('📋 Papan Info Dermaga', body => {
      todayInfo().forEach(m => body.append(el('div', { class: 'row', html: m })));
      if (G.today && G.today.featured) body.append(el('div', { class: 'row' }, el('img', { src: toLoad['f_' + G.today.featured] }), el('div', { class: 'grow', html: `Unggulan: <b>${FISH[G.today.featured].name}</b> — ${FISH[G.today.featured].rar}` })));
      body.append(el('h3', {}, '📋 Misi hari ini'));
      (G.missions || []).forEach(m => body.append(el('div', { class: 'row', html: `${m.done ? '✅' : '▫️'} ${missionText(m)} — hadiah ${rp(m.reward)}` })));
    });
    return;
  }
  const nb = dist(P.x, P.y, DERMAGA.boat.x, DERMAGA.boat.y) < 75;
  if (nb) {
    if (G.minute >= 18 * 60) hint('Sudah gelap, perahu tidak berangkat. Ke kanan → warung!');
    else hint('<kbd>E</kbd> Naik perahu → <b>Lokasi 1</b> (mancing)');
    if (hit('e') && G.minute < 18 * 60) { fishing.loc = 'saguling'; goto('perahu'); }
  } else if (P.x > 1120) hint('Jalan terus ke kanan ➜ <b>Lokasi 3</b> (warung & pasar)');
  else hint(null);
}
function dermagaDraw() {
  drawTOD('dermaga', 'dermaga_sore', 'dermaga_malam', 0, 0, 1672, 941, 0, 0, W, H);
  drawSway(['dermaga', 'dermaga_sore', 'dermaga_malam'], W / 1672, SWAY_DERMAGA);
  drawShiftRegion(['dermaga', 'dermaga_sore', 'dermaga_malam'], W / 1672, [898, 548, 1372, 732], 0, Math.sin(now * 1.5) * 1.6);   // perahu tertambat terayun
  drawWater('dermaga'); if (tod().malam < 0.5 && !isRaining()) drawBirds();
  const sx = 1222, sy = 600;
  ctx.fillStyle = '#5b3a1e'; ctx.fillRect(sx - 3, sy - 50, 6, 58);
  roundRect(sx - 56, sy - 78, 112, 34, 6, '#8a5a2b', '#3a2310');
  label('WARUNG ➜', sx, sy - 61, 15, '#ffe9b8');
  // papan info harian
  { const bx = INFO_BOARD.x, by = INFO_BOARD.y; const cf = charFilter(); ctx.save(); if (cf) ctx.filter = cf;
    ctx.fillStyle = '#5b3a1e'; ctx.fillRect(bx - 22, by - 40, 5, 44); ctx.fillRect(bx + 17, by - 40, 5, 44);
    roundRect(bx - 34, by - 82, 68, 46, 5, '#8a5a2b', '#3a2310'); roundRect(bx - 29, by - 77, 58, 36, 3, '#f1e2bd');
    ctx.restore(); label('📋 INFO', bx, by - 59, 12, '#5a3412');
    if (G.today && G.today.event) label(G.today.event === 'festival' ? '🎉' : '🐉', bx + 30, by - 86 + Math.sin(now * 4) * 2, 16); }
  const bob = Math.sin(now * 4) * 4;
  label('▼', DERMAGA.boat.x, 520 + bob, 20, '#ffd76a');
  drawPedestrians('dermaga');
  drawPlayer(dermagaScale(P.y));
  drawWind();
  drawRain();
}

// ---------------------------------------------------------------- LOKASI 4: SITU DATAR BUANA (lewat bus dari halte pasar)
const SS = W / 1672; // skala gambar situ
// jalan setapak (koordinat gambar asli): dari halte di bawah, melengkung ke kiri, sampai jalan depan rumah
const SITU_PATH = [[760, 862], [600, 850], [420, 828], [250, 785], [120, 718], [45, 625], [28, 520], [58, 440], [150, 398], [320, 384], [620, 381], [950, 386], [1250, 394], [1600, 404]];
const SITU = { halte: { x: 735 * SS, y: 858 * SS }, boat: { x: 560 * SS, y: 846 * SS } };
const SITU_FISH = { nila: 30, ikan_mas: 28, nilem: 22, tawes: 16, betok: 10, gabus: 7, patin: 5 }; // ikan khas situ
function situStand(x, y) {
  const ix = x / SS, iy = y / SS;
  for (let i = 0; i < SITU_PATH.length - 1; i++) {
    const [ax, ay] = SITU_PATH[i], [bx, by] = SITU_PATH[i + 1], dx = bx - ax, dy = by - ay;
    const t = clamp(((ix - ax) * dx + (iy - ay) * dy) / (dx * dx + dy * dy), 0, 1);
    const w = iy > 600 ? 42 : 26;                          // jalan depan lebih lebar (dekat kamera)
    if (Math.hypot(ix - ax - dx * t, iy - ay - dy * t) < w) return true;
  }
  return false;
}
const situScale = y => 0.55 + clamp((y / SS - 380) / 480, 0, 1) * 0.65;
function situUpdate(dt) {
  ambientUpdate(dt, 'situ'); windUpdate(dt, 'leaf');
  if (menuOpen) return;
  walkUpdate(dt, 170, situStand, y => situScale(y));
  advanceTime(dt * 1.2);
  const nb = dist(P.x, P.y, SITU.boat.x, SITU.boat.y) < 60, nh = dist(P.x, P.y, SITU.halte.x, SITU.halte.y) < 60;
  if (nb) {
    if (G.minute >= 18 * 60) hint('Sudah gelap, tidak bisa naik perahu. Pulang naik bus dari halte.');
    else hint('<kbd>E</kbd> Naik perahu → mancing di <b>Situ Datar Buana</b>');
    if (hit('e') && G.minute < 18 * 60) { fishing.loc = 'situ'; goto('perahu'); }
  } else if (nh) {
    hint('<kbd>E</kbd> Halte — bus pulang ke pasar (Lokasi 3)');
    if (hit('e')) menuHalteSitu();
  } else hint(null);
}
function menuHalteSitu() {
  openMenu('🚌 Halte Situ Datar Buana', body => {
    body.append(el('img', { src: 'assets/extra/bus.png', style: 'display:block;margin:4px auto 10px;height:110px' }));
    const ok = G.minute < 22 * 60;
    body.append(el('div', { html: `Bus pulang ke <b>Pasar & Warung</b> (Lokasi 3).<br><span class="sub">Ongkos ${rp(BUS_FARE)} · perjalanan 45 menit · bus terakhir jam 22:00</span>` }));
    body.append(el('div', { class: 'big-actions' }, button(`🚌 Pulang ke pasar (${rp(BUS_FARE)})`, 'green', () => {
      G.money -= BUS_FARE; closeMenu(); goto('hub', () => { advanceTime(45); P.x = 1392 * HS; P.y = 470 * HS; P.dir = 'left'; });   // turun di depan halte (bukan di dalam bangunannya)
    }, !ok || G.money < BUS_FARE)));
    if (G.money < BUS_FARE) body.append(el('div', { class: 'sub' }, '⚠️ Uang kurang untuk ongkos bus — jual ikan dulu? (Lapak ada di pasar)'));
  });
}
function situDraw() {
  drawTOD('situ_siang', 'situ_sore', 'situ_malam', 0, 0, 1672, 941, 0, 0, W, H);
  drawSway(['situ_siang', 'situ_sore', 'situ_malam'], SS, SWAY_SITU);
  drawWater('situ'); if (tod().malam < 0.5 && !isRaining()) drawBirds();
  // papan halte & titik perahu
  // bus parkir di ujung jalan
  { const bi = IMG.bus_img; if (bi) { const w = 190, h = w * bi.height / bi.width; ctx.drawImage(bi, SITU.halte.x + 48, SITU.halte.y + 14 - h, w, h); } }
  const hx = SITU.halte.x + 40, hy = SITU.halte.y - 4;
  ctx.fillStyle = '#4a4f57'; ctx.fillRect(hx - 2, hy - 64, 4, 64);
  roundRect(hx - 30, hy - 84, 60, 24, 6, '#1f5fa8', '#0e2f55'); label('🚌 HALTE', hx, hy - 72, 11, '#fff');
  const bob = Math.sin(now * 4) * 3;
  label('▼', SITU.boat.x, SITU.boat.y - 70 + bob, 18, '#ffd76a');
  label('▼', hx, hy - 98 + bob, 14, '#ffd76a');
  drawPlayer(situScale(P.y));
  drawWind();
  drawRain();
}

// ---------------------------------------------------------------- LOKASI 3: HUB (halte, pasar, warung)
const HS = W / 1670; // skala gambar hub
const HUB_RECTS = [ // area jalan, koordinat gambar asli
  [20, 338, 1290, 440],   // teras depan warung (dari kiri) sampai tepi jalan
  [560, 350, 790, 860],   // lorong tengah antara dua lapak
  [1268, 150, 1412, 905], // jalan raya: boleh menyeberang di mana saja
  [1405, 150, 1588, 905], // trotoar halte
];
const HUB_BLOCK = [[1425, 285, 1570, 548]]; // bangunan halte (tidak bisa ditembus)
const hubStand = (x, y) => { const ix = x / HS, iy = y / HS;
  return HUB_RECTS.some(r => ix > r[0] && ix < r[2] && iy > r[1] && iy < r[3]) && !HUB_BLOCK.some(r => ix > r[0] && ix < r[2] && iy > r[1] && iy < r[3]); };
const HUB_SPOTS = {
  segar:  { x: 600 * HS, y: 760 * HS, label: 'Lapak Ikan Segar — jual ikan mentah' },
  olahan: { x: 755 * HS, y: 760 * HS, label: 'Toko Bumbu & Resep — bahan masakan & resep' },
  warung: { x: 568 * HS, y: 375 * HS, label: 'Masuk <b>Warung Sambelan Sunda</b>' },
  halte:  { x: 1440 * HS, y: 440 * HS, label: 'Halte — bus ke Situ Datar Buana', r: 112 },
};
function hubEnter() { }
function hubUpdate(dt) {
  ambientUpdate(dt, null); windUpdate(dt, 'petal'); busUpdate(dt); pedUpdate(dt, 'hub');
  if (menuOpen) return;
  walkUpdate(dt, 150, hubStand);
  advanceTime(dt * 1.2);
  if (P.x / HS < 40) { goto('dermaga', () => { advanceTime(10); P.x = 1205; P.y = 650; P.dir = 'left'; }); return; }
  let near = null;
  for (const k in HUB_SPOTS) if (dist(P.x, P.y, HUB_SPOTS[k].x, HUB_SPOTS[k].y) < (HUB_SPOTS[k].r || 55)) near = k;
  if (near) {
    hint(`<kbd>E</kbd> ${HUB_SPOTS[near].label}`);
    if (hit('e')) {
      if (near === 'warung') goto('warung', () => { R.x = WR.door.x; R.y = WR.door.y - 12; R.dir = 'u'; });
      else ({ segar: menuSegar, olahan: menuToko, halte: menuHalte })[near]();
    }
  } else if (P.x / HS < 160) hint('⬅ Kembali ke <b>Lokasi 2</b> (dermaga)');
  else hint(null);
}
// ---------------------------------------------------------------- lapak pasar: penjual & dagangan
const SX = v => v * HS, SY = SX;
function hdImg(n) { return IMG['wh_' + n] || IMG['w_' + n]; }
function drawNPC(n, ix, iy, ih, opt = {}) { // gambar sprite warung di koordinat gambar pasar, tinggi ih (px gambar)
  const im = hdImg(n), base = IMG['w_' + n]; if (!im || !base) return;
  const h = SX(ih), w = h * base.width / base.height;
  ctx.save(); if (opt.filter) ctx.filter = opt.filter; if (opt.flip) { ctx.translate(SX(ix), 0); ctx.scale(-1, 1); ctx.translate(-SX(ix), 0); }
  ctx.drawImage(im, SX(ix) - w / 2, SX(iy) - h, w, h); ctx.restore();
}
function speech(x, y, text) {
  ctx.font = 'bold 13px "Trebuchet MS", sans-serif'; const w = ctx.measureText(text).width + 16;
  roundRect(x - w / 2, y - 26, w, 24, 8, '#fffaf0', '#3a2310');
  ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.moveTo(x - 5, y - 3); ctx.lineTo(x, y + 5); ctx.lineTo(x + 5, y - 3); ctx.fill();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#3a2310'; ctx.fillText(text, x, y - 14);
}
const STALL_TRAYS = [ // lapak kanan: bentuk dalam nampan (miring, ikut perspektif gambar) -> TL, TR, BR, BL
  { q: [[826, 637], [907, 637], [917, 680], [836, 681]], plate: [855, 673, 65, 26], name: 'Sayur',   items: ['kol', 'kangkung', 'sayur', 'kacang', 'jagung', 'kangkung'] },
  { q: [[914, 638], [993, 638], [1012, 678], [927, 678]], plate: [938, 673, 72, 26], name: 'Bumbu',   items: ['bawang', 'bawang_putih', 'bawang', 'cabai', 'tomat', 'cabai'] },
  { q: [[853, 706], [937, 705], [948, 748], [859, 748]], plate: [875, 748, 75, 25], name: 'Rempah',  items: ['serai', 'kunyit', 'salam', 'kemangi', 'kunyit', 'asam'] },
  { q: [[948, 706], [1029, 705], [1049, 748], [958, 748]], plate: [973, 748, 75, 25], name: 'Lainnya', items: ['terong', 'timun', 'jeruk', 'daun_pisang', 'santan', 'timun'] },
];
const quadPt = (q, u, v) => { // titik di dalam nampan miring (u: kiri->kanan, v: belakang->depan)
  const top = [q[0][0] + (q[1][0] - q[0][0]) * u, q[0][1] + (q[1][1] - q[0][1]) * u];
  const bot = [q[3][0] + (q[2][0] - q[3][0]) * u, q[3][1] + (q[2][1] - q[3][1]) * u];
  return [top[0] + (bot[0] - top[0]) * v, top[1] + (bot[1] - top[1]) * v];
};
// posisi tumpukan: 3 di belakang (lebih kecil), 3 di depan (lebih besar), sedikit acak tapi tetap
const PILE = [[0.14, 0.16, 30, -0.2], [0.46, 0.12, 31, 0.12], [0.8, 0.17, 30, 0.25], [0.28, 0.42, 33, 0.1], [0.62, 0.4, 32, -0.15], [0.9, 0.46, 30, 0.18], [0.12, 0.66, 32, 0.22], [0.46, 0.7, 34, -0.08], [0.78, 0.74, 33, 0.14]];
const TANK_FISH = [[419, 584, 56, 28], [473, 587, 54, 30], [437, 606, 32, 12]]; // ikan yang sudah tergambar di akuarium
// diam: kebanyakan frame 0, sesekali napas/berkedip -> terlihat tenang
const IDLE_SEQ = [0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 2, 0, 0, 3, 0];
const NPC_SHEET = { npc_sayur: { fw: 198, fh: 240, ax: 67.4, feet: 231 }, npc_ikan: { fw: 190, fh: 240, ax: 71.1, feet: 232 } };
function drawSheetNPC(key, row, f, ix, iy, ih) { // frame sudah disejajarkan di posisi kepala -> karakter diam di tempat
  const im = IMG[key], M = NPC_SHEET[key]; if (!im) return;
  const k = SX(ih) / M.feet, w = M.fw * k, h = M.fh * k;
  const cf = charFilter(); if (cf) ctx.filter = cf;
  ctx.drawImage(im, f * M.fw, row * M.fh, M.fw, M.fh, Math.round(SX(ix) - M.ax * k), Math.round(SX(iy) - M.feet * k), w, h);
  ctx.filter = 'none';
}
function drawStalls(night) {
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  const nearToko = dist(P.x, P.y, HUB_SPOTS.olahan.x, HUB_SPOTS.olahan.y) < 90;
  const nearIkan = dist(P.x, P.y, HUB_SPOTS.segar.x, HUB_SPOTS.segar.y) < 90;
  // ---- akuarium: ikan yang sudah ada di gambar bergerak halus (geser pelan + ekor bergoyang)
  { const src = night ? IMG.hub_malam : IMG.hub_siang;
    TANK_FISH.forEach(([x0, y0, w, h], i) => {
      const dx = Math.sin(now * 0.9 + i * 2.1) * 2.2, dy0 = Math.sin(now * 1.4 + i) * 1.2;
      for (let c = 0; c < w; c += 2) {
        const tail = Math.sin(now * 5 + c * 0.22 + i) * (1 - c / w) * 1.3 + Math.sin(now * 5 - c * 0.22 + i) * (c / w) * 1.3;
        ctx.drawImage(src, x0 + c, y0, 2, h, SX(x0 + c + dx), SX(y0 + dy0 + tail), SX(2) + 0.6, SX(h));
      }
    });
    ctx.fillStyle = 'rgba(220,245,255,.55)';
    for (let i = 0; i < 3; i++) { const b = (now * 0.5 + i * 0.33) % 1; ctx.beginPath(); ctx.arc(SX(448 + i * 30), SX(612 - b * 40), 1.4, 0, 7); ctx.fill(); }
  }
  // ---- asap panci di lapak kanan: asap yang sudah tergambar dibuat meliuk + kepulan tipis naik
  { const src = night ? IMG.hub_malam : IMG.hub_siang, x0 = 976, x1 = 1050, y0 = 514, y1 = 592;
    for (let y = y0; y < y1; y++) {
      const f = (y1 - y) / (y1 - y0);                       // atas meliuk, pangkal diam
      const dx = (Math.sin(now * 1.7 - (y - y0) * 0.11) * 3.2 + Math.sin(now * 0.9 + y * 0.05) * 1.2) * f * f;
      ctx.drawImage(src, x0, y, x1 - x0, 1, SX(x0 + dx), SX(y), SX(x1 - x0), SX(1) + 0.6);
    }
    for (let i = 0; i < 2; i++) {
      const t = (now * 0.32 + i * 0.5) % 1, im = hdImg('uap' + (1 + i)), base = IMG['w_uap' + (1 + i)];
      if (!im || !base) continue;
      const w = SX(26 + t * 22), h = w * base.height / base.width;
      ctx.globalAlpha = Math.sin(t * Math.PI) * 0.45;
      ctx.drawImage(im, SX(1012 + Math.sin(now * 1.3 + i * 2) * 6 + (i ? 4 : -4)) - w / 2, SX(585 - t * 70) - h, w, h);
    }
    ctx.globalAlpha = 1;
  }
  // ---- mamang penjual ikan (lapak kiri): diam / memotong ikan / menawarkan ikan saat Bambi dekat
  { const cyc = now % 14, chop = !nearIkan && cyc > 11.6;            // memotong ikan ±2,4 dtk tiap 14 dtk
    const row = nearIkan ? 2 : chop ? 1 : 0;
    const f = row === 0 ? IDLE_SEQ[Math.floor(now * 1.6) % IDLE_SEQ.length] : Math.floor(now * (row === 1 ? 3.2 : 2)) % 4;
    drawSheetNPC('npc_ikan', row, f, 322, 706, 100); }
  if (nearIkan) speech(SX(330), SX(598), 'Ikan seger, A!');
  // ---- penjual bumbu (lapak kanan): ibu berhijab hijau
  { // ibu penjual sayur: diam / melambai saat Bambi dekat / sesekali menawarkan sayur
    const cyc = (now + 5) % 16, offer = !nearToko && cyc > 13.8;         // menawarkan sayur ±2 dtk tiap 16 dtk
    const row = nearToko ? 1 : offer ? 2 : 0;
    const f = row === 0 ? IDLE_SEQ[Math.floor((now + 0.7) * 1.6) % IDLE_SEQ.length] : Math.floor(now * 2.2) % 4;
    drawSheetNPC('npc_sayur', row, f, 960, 668, 100); }
  // isi nampan: ikut bentuk miring nampan asli, bahan ditumpuk dengan perspektif
  STALL_TRAYS.forEach((tr, ti) => {
    const q = tr.q.map(([x, y]) => [SX(x), SY(y)]);
    ctx.save(); ctx.beginPath(); q.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath();
    const g = ctx.createLinearGradient(0, q[0][1], 0, q[3][1]); g.addColorStop(0, '#d9ded8'); g.addColorStop(1, '#f3f5f1');
    ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = 'rgba(90,96,100,.55)'; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
    PILE.forEach(([u, v, sz, rot], i) => {
      const im = IMG['bh_' + tr.items[(i * 2 + ti) % tr.items.length]]; if (!im) return;
      const [x, y] = quadPt(q, u, v), S = SX(sz), bob = Math.sin(now * 0.8 + ti * 1.7 + i) * 0.35;
      ctx.save(); ctx.translate(x, y + bob); ctx.rotate(rot);
      ctx.fillStyle = 'rgba(40,40,40,.18)'; ctx.beginPath(); ctx.ellipse(0, S * 0.32, S * 0.42, S * 0.12, 0, 0, 7); ctx.fill();
      ctx.drawImage(im, -S / 2, -S / 2, S, S); ctx.restore();
    });
    const [px, py, pw, ph] = tr.plate.map(SX);
    roundRect(px, py, pw, ph, 4, '#2b1a0e', '#d79a3e');
    ctx.save(); ctx.font = 'italic bold 12px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#f5ecd8'; ctx.fillText(tr.name, px + pw / 2, py + ph / 2 + 1); ctx.restore();
  });
  // papan baru "Bumbu & Sayur"
  { const x = SX(1128), y = SX(622), w = SX(130), h = SX(200);
    roundRect(x, y, w, h, 6, '#8a5a2b', '#3a2310'); roundRect(x + 5, y + 5, w - 10, h - 10, 4, '#2f2418');
    label('Bumbu &', x + w / 2, y + 22, 15, '#ffe9b8'); label('Sayur', x + w / 2, y + 40, 15, '#ffe9b8');
    ['cabai', 'tomat', 'kangkung'].forEach((b, i) => { const im = IMG['bh_' + b]; if (im) ctx.drawImage(im, x + 12 + i * 26, y + 50, 24, 24); });
    ['✓ Sayur Segar', '✓ Bumbu Dapur', '✓ Rempah', '✓ Resep Warung'].forEach((t, i) => label(t, x + 10, y + 92 + i * 17, 11, '#f5e6c8', 'left'));
  }
  if (nearToko) speech(SX(958), SX(560), 'Mangga, A Bambi!');
  if (night) { ctx.fillStyle = 'rgba(20,12,50,.28)'; for (const tr of STALL_TRAYS) { ctx.beginPath(); tr.q.forEach(([x, y], i) => i ? ctx.lineTo(SX(x), SX(y)) : ctx.moveTo(SX(x), SX(y))); ctx.closePath(); ctx.fill(); } ctx.fillRect(SX(1128), SX(622), SX(130), SX(200)); }
  ctx.imageSmoothingEnabled = false;
}
function hubDraw() {
  const night = G.minute >= 18 * 60 || G.servedToday;
  ctx.drawImage(night ? IMG.hub_malam : IMG.hub_siang, 0, 0, W, 942 * HS);
  { const t = tod(); if (!night && t.sore > 0) { ctx.fillStyle = `rgba(255,120,40,${t.sore * 0.18})`; ctx.fillRect(0, 0, W, H); } }
  drawStalls(night);
  drawHubWater(); if (!night && !isRaining()) drawBirds();
  const bob = Math.sin(now * 4) * 3;
  for (const k in HUB_SPOTS) { const s = HUB_SPOTS[k]; label('▼', s.x, s.y - 78 + bob, 16, '#ffd76a'); }
  label('⬅ DERMAGA', 62, 282, 13, '#ffe9b8');
  if (G.today && G.today.event === 'festival') { // umbul-umbul festival
    const cols = ['#e74c3c', '#f1c40f', '#27ae60', '#3498db', '#e67e22'];
    for (const [x0, x1, yy] of [[60, 600, 168], [690, 1230, 168]]) { ctx.strokeStyle = '#5a3412'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, yy); ctx.quadraticCurveTo((x0 + x1) / 2, yy + 26, x1, yy); ctx.stroke();
      for (let i = 0, n = 14; i < n; i++) { const u = (i + 0.5) / n, x = x0 + (x1 - x0) * u, y = yy + Math.sin(u * Math.PI) * 13, sw = Math.sin(now * 3 + i) * 2;
        ctx.fillStyle = cols[i % 5]; ctx.beginPath(); ctx.moveTo(x - 9, y); ctx.lineTo(x + 9, y); ctx.lineTo(x + sw, y + 18); ctx.fill(); } }
  }
  drawBus();
  drawPedestrians('hub');
  drawPlayer(0.78);
  drawWind();
  drawRain();
}

// ---------------------------------------------------------------- dunia hidup: perahu terayun, bus lewat, pejalan kaki
function drawShiftRegion(layers, sc, [x0, y0, x1, y1], dx, dy) {
  const t = tod(), al = [1, t.sore * (1 - t.malam), t.malam];
  layers.forEach((k, i) => { if (!al[i] || !IMG[k]) return; ctx.globalAlpha = i ? al[i] : 1;
    ctx.drawImage(IMG[k], x0, y0, x1 - x0, y1 - y0, (x0 + dx) * sc, (y0 + dy) * sc, (x1 - x0) * sc, (y1 - y0) * sc); });
  ctx.globalAlpha = 1;
}
const bus = { y: -400, state: 'wait', t: rand(8, 20) };
function busUpdate(dt) {
  if (bus.state === 'wait') { bus.t -= dt; if (bus.t <= 0) { bus.state = 'in'; bus.y = -260; } }
  else if (bus.state === 'in') { bus.y += 220 * dt; if (bus.y >= 420) { bus.y = 420; bus.state = 'stop'; bus.t = 3.5; } }
  else if (bus.state === 'stop') { bus.t -= dt; if (bus.t <= 0) bus.state = 'out'; }
  else { bus.y += 260 * dt; if (bus.y > 1150) { bus.state = 'wait'; bus.t = rand(35, 60); } }
}
function drawBus() { // bus kota tampak atas, lewat di jalan & berhenti di halte (koordinat gambar pasar)
  if (bus.state === 'wait') return;
  const x = SX(1340), y = SX(bus.y), w = SX(64), h = SX(170);
  ctx.save(); const cf = charFilter(); if (cf) ctx.filter = cf;
  ctx.fillStyle = 'rgba(0,0,0,.25)'; roundRect(x - w / 2 + 4, y - h / 2 + 6, w, h, 8, 'rgba(0,0,0,.25)');
  roundRect(x - w / 2, y - h / 2, w, h, 9, '#2f6fc6', '#123a6e');
  roundRect(x - w / 2 + 5, y - h / 2 + 18, w - 10, h - 30, 5, '#e9eef6');             // atap putih
  ctx.fillStyle = '#7fb0e8'; for (let i = 0; i < 4; i++) ctx.fillRect(x - w / 2 + 10, y - h / 2 + 30 + i * 24, w - 20, 6); // ventilasi
  roundRect(x - w / 2 + 6, y + h / 2 - 16, w - 12, 9, 3, '#1b2c48');                    // kaca depan (arah jalan ke bawah)
  ctx.fillStyle = '#ffe9a0'; ctx.fillRect(x - w / 2 + 6, y + h / 2 - 4, 7, 3); ctx.fillRect(x + w / 2 - 13, y + h / 2 - 4, 7, 3);
  if (bus.state === 'stop') label('🚌', x + w / 2 + 14, y - h / 2 + 10, 14);
  ctx.restore();
}
// pejalan kaki: pelanggan yang lalu-lalang (pakai sprite pelanggan)
const peds = { hub: [], dermaga: [] };
const PED_PATHS = {
  hub: [[[80, 395], [1260, 395]], [[675, 410], [675, 820]], [[1250, 380], [120, 380]]],      // koordinat gambar pasar
  dermaga: [[[60, 668], [1230, 668]], [[1230, 640], [520, 640]]],                             // koordinat layar
};
function pedUpdate(dt, where) {
  const L = peds[where];
  if (L.length < (where === 'hub' ? 3 : 1) && Math.random() < dt * 0.25 && !isRaining()) {
    const path = PED_PATHS[where][Math.floor(Math.random() * PED_PATHS[where].length)], rev = Math.random() < 0.5;
    const [a, b] = rev ? [path[1], path[0]] : path;
    L.push({ a, b, u: 0, look: Math.random() < 0.35 ? 17 : 1 + Math.floor(Math.random() * 16), sp: rand(0.05, 0.08), t: 0 });
  }
  for (const p of L) { const len = Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]); p.u += dt * 70 / len; p.t += dt; }
  peds[where] = L.filter(p => p.u < 1);
}
function drawPedestrians(where) {
  const sc = where === 'hub' ? HS : 1, tall = where === 'hub' ? 74 : 104;
  const cf = charFilter();
  for (const p of peds[where]) {
    const x = (p.a[0] + (p.b[0] - p.a[0]) * p.u) * sc, y = (p.a[1] + (p.b[1] - p.a[1]) * p.u) * sc;
    const dx = p.b[0] - p.a[0], dy = p.b[1] - p.a[1], dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'l' : 'r') : (dy < 0 ? 'u' : 'd');
    shadow(x, y, tall * 0.17);
    ctx.save(); if (cf) ctx.filter = cf;
    if (p.look === 17 && IMG.wh_walk_blue) {
      const row = { d: 0, l: 1, r: 2, u: 3 }[dir], f = Math.floor(p.t * 8) % 4, k = tall / 184;
      ctx.drawImage(IMG.wh_walk_blue, (row * 4 + f) * 112, 0, 112, 184, x - 56 * k, y - 184 * k, 112 * k, 184 * k);
    } else {
      const base = IMG['w_cust_' + p.look], im = IMG['wh_cust_' + p.look] || base; if (base) {
        const k = tall / base.height, bob = Math.abs(Math.sin(p.t * 10)) * 2;
        ctx.translate(x, y - bob); ctx.rotate(Math.sin(p.t * 10) * 0.05); if (dir === 'l') ctx.scale(-1, 1);
        ctx.drawImage(im, -base.width * k / 2, -base.height * k, base.width * k, base.height * k);
      }
    }
    ctx.restore();
  }
}
// ---------------------------------------------------------------- MENUS
function groupCooler() {
  const g = {}; G.cooler.forEach((f, i) => { (g[f.type] = g[f.type] || []).push(i); }); return g;
}
function fishPrice(f) { return Math.round(FISH[f.type].price * (0.7 + f.kg / FISH[f.type].kg[1] * 0.6) / 500) * 500; }
function dishPrice(type, f) { if (!f) return DISH_BASE[type]; return Math.round((DISH_BASE[type] + fishPrice(f) * (DISH[type].mult - 1)) / 500) * 500; }
function removeFish(idxs) { const s = new Set(idxs); G.cooler = G.cooler.filter((_, i) => !s.has(i)); }

function menuSegar() {
  openMenu('🐟 Lapak Ikan Segar', body => {
    body.append(el('div', { class: 'sub', html: 'Jual ikan mentah. Harga tergantung berat. <b>Red Devil</b> dibeli pemerintah (ikan invasif).' }));
    const g = groupCooler();
    if (!G.cooler.length) { body.append(el('div', { class: 'empty' }, 'Cooler kosong. Pergi mancing dulu!')); return; }
    let total = 0;
    for (const t in g) {
      const items = g[t].map(i => G.cooler[i]); const sum = items.reduce((a, f) => a + fishPrice(f), 0); total += sum;
      body.append(el('div', { class: 'row' }, el('img', { src: toLoad['f_' + t] }),
        el('div', { class: 'grow', html: `<b>${FISH[t].name}</b> ×${items.length} <span class="tag t-${FISH[t].rar}">${FISH[t].rar}</span><div class="sub">${items.map(f => f.kg.toFixed(1) + 'kg').join(', ')}</div>` }),
        button(`Jual 1 (${rp(fishPrice(items[0]))})`, '', () => { G.money += fishPrice(items[0]); missionProgress('earn', null, fishPrice(items[0])); removeFish([g[t][0]]); toast('Terjual ' + FISH[t].name); }),
        button(`Semua (${rp(sum)})`, 'green', () => { G.money += sum; missionProgress('earn', null, sum); removeFish(g[t]); toast(`+${rp(sum)}`); })));
    }
    body.append(el('div', { class: 'big-actions' }, button(`Jual SEMUA ikan (${rp(total)})`, 'orange', () => { G.money += total; missionProgress('earn', null, total); G.cooler = []; toast(`💰 +${rp(total)}`); })));
  });
}
function menuToko() {
  openMenu('🌶️ Toko Bumbu & Resep', body => {
    body.append(el('div', { class: 'sub', html: 'Bahan masakan khas Indonesia & resep warung. Tiap porsi butuh ikan (kecuali sayur) + bahan sesuai resep.' }));
    let cat = null;
    for (const b in BAHAN) {
      const B = BAHAN[b];
      if (B.cat !== cat) { cat = B.cat; body.append(el('h3', {}, (cat === 'Sayur & Buah' ? '🥬 ' : cat === 'Lainnya' ? '🥥 ' : '🌶️ ') + cat)); }
      body.append(el('div', { class: 'row' }, el('img', { src: bahanImg(b) }),
        el('div', { class: 'grow', html: `<b>${B.name}</b> — ${rp(B.price)}<div class="sub">Punya: <b>${G.bahan[b] || 0}</b> · dipakai di: ${Object.keys(RESEP).filter(d => RESEP[d].bahan.includes(b)).map(d => DISH[d].name).join(', ')}</div>` }),
        button('+1', '', () => { G.money -= B.price; G.bahan[b] = (G.bahan[b] || 0) + 1; }, G.money < B.price),
        button(`+5 (${rp(B.price * 5)})`, 'green', () => { G.money -= B.price * 5; G.bahan[b] = (G.bahan[b] || 0) + 5; toast(`🧺 +5 ${B.name}`); }, G.money < B.price * 5)));
    }
    body.append(el('h3', {}, '📜 Resep'));
    for (const d in RESEP) {
      const r = RESEP[d], own = G.recipes[d];
      const bahanTxt = Object.entries(needOf(d)).map(([b, n]) => `${n > 1 ? n + '× ' : ''}${BAHAN[b].name}`).join(' + ');
      body.append(el('div', { class: 'row' }, el('img', { src: DISH_ICON[d].src }),
        el('div', { class: 'grow', html: `<b>${DISH[d].name}</b> ${own ? '✅' : '🔒'}<div class="sub">${DISH[d].fish.length ? 'Ikan: ' + DISH[d].fish.map(t => FISH[t].name.replace('Ikan ', '')).join('/') + ' + ' : 'Tanpa ikan · '}${bahanTxt}</div>` }),
        own ? (() => { const cost = Object.entries(needOf(d)).reduce((a, [b, k]) => a + Math.max(0, k * 5 - (G.bahan[b] || 0)) * BAHAN[b].price, 0);
          return cost ? button(`🛒 Bahan 5 porsi (${rp(cost)})`, 'green', () => { G.money -= cost; for (const [b, k] of Object.entries(needOf(d))) G.bahan[b] = Math.max(G.bahan[b] || 0, k * 5); toast(`🧺 Bahan ${DISH[d].name} untuk 5 porsi siap`); }, G.money < cost) : el('b', {}, '✅ Bahan cukup 5 porsi'); })()
        : button(`Beli Resep ${rp(r.price)}`, 'orange', () => { G.money -= r.price; G.recipes[d] = true; toast(`📜 Resep ${DISH[d].name} didapat!`); }, G.money < r.price)));
    }
  });
}
const BUS_FARE = 5000;
function menuHalte() {
  openMenu('🚌 Halte Pasar', body => {
    body.append(el('img', { src: 'assets/extra/bus.png', style: 'display:block;margin:4px auto 10px;height:110px' }));
    const ok = G.minute < 17 * 60;
    body.append(el('div', { html: `Bus ke <b>Situ Datar Buana</b> (Lokasi 4) — situ di tengah kebun teh, ikan mas & nila melimpah.<br><span class="sub">Ongkos ${rp(BUS_FARE)} · perjalanan 45 menit · bus terakhir jam 17:00</span>` }));
    body.append(el('div', { class: 'big-actions' }, button(`🚌 Naik bus ke Situ (${rp(BUS_FARE)})`, 'green', () => {
      G.money -= BUS_FARE; closeMenu(); goto('situ', () => { advanceTime(45); P.x = SITU.halte.x; P.y = SITU.halte.y; P.dir = 'up'; toast('🌿 Sampai di <b>Situ Datar Buana</b>!', 3000); });
    }, !ok || G.money < BUS_FARE)));
    if (!ok) body.append(el('div', { class: 'sub' }, 'Bus ke situ sudah tidak ada. Besok pagi lagi ya.'));
    body.append(el('div', { class: 'sub', html: 'Untuk ke dermaga Saguling, jalan kaki ke kiri dari depan warung.' }));
  });
}
// Papan menu di dalam warung: rencana menu (ikan -> porsi), upgrade, buka/tutup
function menuPapan() {
  openMenu('🍲 Panci Menu & Warung', body => {
    if (G.servedToday) {
      body.append(el('div', { html: 'Warung sudah tutup hari ini. Istirahat, besok mancing lagi!' }));
      body.append(el('div', { class: 'big-actions' }, button('😴 Tidur → Hari berikutnya', 'green', () => { closeMenu(); sleep(); })));
    } else {
      const stock = Object.values(G.dishes).reduce((a, b) => a + b, 0) + (G.cookQ || []).length;
      body.append(el('div', { html: isEvening()
        ? `Sudah sore — pelanggan siap datang! Porsi siap: <b>${stock}</b>.`
        : `Warung buka jam <b>17:00</b> (sekarang ${clock(G.minute)}). Siapkan menu dari hasil pancingan dulu.` }));
      body.append(el('div', { class: 'big-actions' },
        button('🏮 Buka Warung', 'orange', () => { closeMenu(); resto.start(); }, !isEvening() || stock === 0)));
      if (isEvening() && stock === 0) body.append(el('div', { class: 'sub' }, '⚠️ Belum ada porsi. Ubah ikan jadi porsi menu di bawah.'));
    }
    // ---- rencana menu
    body.append(el('h3', {}, '🍲 Isi Panci Menu (masak ikan hasil tangkapan)'));
    body.append(el('div', { class: 'sub', html: 'Satu ikan = satu porsi. Koki memasaknya lalu menaruh ke panci. Pelanggan hanya memesan menu yang pancinya berisi.' }));
    const stocked = Object.keys(DISH).filter(d => G.dishes[d] > 0 || G.cookQ.some(o => o.dish === d));
    body.append(el('div', { class: 'sub', html: `Panci terpakai: <b>${stocked.length}/5</b> menu · Ikan di cooler: <b>${G.cooler.length}</b> · <a href="#" id="lnk-tas">🎒 lihat tas (I)</a>` }));
    const totalCan = Object.keys(DISH).reduce((a, d) => a + canMake(d), 0);
    body.append(el('div', { class: 'big-actions' }, button(`🍳 Masak Semua yang Bisa`, 'orange', cookAll, !totalCan)));
    setTimeout(() => { const l = document.getElementById('lnk-tas'); if (l) l.onclick = e => { e.preventDefault(); menuTas(); }; });
    const sorted = Object.keys(DISH).sort((a, b) => (!!G.recipes[b] - !!G.recipes[a]) || (canMake(b) > 0) - (canMake(a) > 0));
    for (const d of sorted) {
      if (!G.recipes[d]) {
        body.append(el('div', { class: 'row' }, el('img', { src: DISH_ICON[d].src, style: 'filter:grayscale(1);opacity:.5' }),
          el('div', { class: 'grow', html: `<b>${DISH[d].name}</b> 🔒<div class="sub">Resep belum dimiliki — beli di <b>Toko Bumbu & Resep</b> (lapak kanan pasar).</div>` })));
        continue;
      }
      const noFish = !DISH[d].fish.length;
      const fishIdx = G.cooler.map((f, i) => i).filter(i => DISH[d].fish.includes(G.cooler[i].type));
      const best = noFish ? -1 : fishIdx.sort((a, b) => dishPrice(d, G.cooler[b]) - dishPrice(d, G.cooler[a]))[0];
      const okB = hasBahan(d), slot = stocked.includes(d) || stocked.length < 5;
      const can = (noFish || best !== undefined) && okB && slot;
      const q = G.cookQ.filter(o => o.dish === d).length;
      const bahanHtml = Object.entries(needOf(d)).map(([b, n]) => `<span style="white-space:nowrap;color:${(G.bahan[b] || 0) >= n ? '#2e7d32' : '#c0392b'}"><img src="${bahanImg(b)}" style="width:18px;height:18px;vertical-align:middle"> ${BAHAN[b].name} ${G.bahan[b] || 0}/${n}</span>`).join(' ');
      const nCan = canMake(d);
      const why = !slot ? 'Panci penuh (maks 5 menu)' : !okB ? 'Bahan kurang — beli di Toko Bumbu' : (!noFish && best === undefined) ? 'Tidak ada ikan yang cocok' : '';
      body.append(el('div', { class: 'row' }, el('img', { src: DISH_ICON[d].src }),
        el('div', { class: 'grow', html: `<b>${DISH[d].name}</b> ${nCan && slot ? `<span class="tag" style="background:#27ae60">bisa ${nCan} porsi</span>` : ''} — di panci: <b>${G.dishes[d]}</b>${q ? ` · dimasak: <b>${q}</b>` : ''}<div class="sub">${noFish ? 'Tanpa ikan' : 'Ikan: ' + DISH[d].fish.map(t => FISH[t].name.replace('Ikan ', '')).join('/') + ` (punya ${fishIdx.length})`}</div><div class="sub">${bahanHtml}${why ? ` · <b style="color:#c0392b">${why}</b>` : ''}</div>` }),
        button(noFish || best !== undefined ? `+1 (${rp(noFish ? DISH_BASE[d] : dishPrice(d, G.cooler[best]))})` : '+1 porsi', 'orange', () => addPortion(d, best), !can),
        button('Semua', '', () => { for (let k = 0; k < 40; k++) { const i = noFish ? -1 : G.cooler.map((f, j) => j).find(j => DISH[d].fish.includes(G.cooler[j].type)); if (!noFish && i === undefined) break; if (!addPortion(d, i)) break; } }, !can)));
    }
    // ---- upgrade
    body.append(el('h3', {}, 'Upgrade'));
    for (const k in UPG) {
      const u = UPG[k], lv = G.upg[k], c = u.cost[lv];
      body.append(el('div', { class: 'row' }, el('img', { src: `assets/extra/up_${k}.png`, style: 'width:48px;height:48px' }),
        el('div', { class: 'grow', html: `<b>${u.name}</b> Lv ${lv}/${u.max}<div class="sub">${u.desc}</div>` }),
        lv >= u.max ? el('b', {}, 'MAX') : button(`Beli ${rp(c)}`, 'green', () => { G.money -= c; G.upg[k]++; toast(`⬆️ ${u.name} Lv ${G.upg[k]}`); }, G.money < c)));
    }
  });
}
function addPortion(d, i) {
  const noFish = !DISH[d].fish.length;
  if (!G.recipes[d] || !hasBahan(d)) return false;
  if (!noFish && (i === undefined || !G.cooler[i] || !DISH[d].fish.includes(G.cooler[i].type))) return false;
  const stocked = Object.keys(DISH).filter(k => G.dishes[k] > 0 || G.cookQ.some(o => o.dish === k));
  if (!stocked.includes(d) && stocked.length >= 5) return false;
  for (const [b, n] of Object.entries(needOf(d))) G.bahan[b] -= n;
  let price = DISH_BASE[d];
  if (!noFish) { const f = G.cooler[i]; removeFish([i]); price = dishPrice(d, f); }
  G.cookQ.push({ dish: d, price }); // koki yang memasak, lalu taruh di panci
  missionProgress('cook', null, 1);
  return true;
}
// berapa porsi yang bisa dimasak sekarang (dari ikan + bahan)
function canMake(d) {
  if (!G.recipes[d]) return 0;
  const byBahan = Math.min(...Object.entries(needOf(d)).map(([b, n]) => Math.floor((G.bahan[b] || 0) / n)));
  if (!DISH[d].fish.length) return byBahan;
  return Math.min(byBahan, G.cooler.filter(f => DISH[d].fish.includes(f.type)).length);
}
const bestFish = d => G.cooler.map((f, i) => i).filter(i => DISH[d].fish.includes(G.cooler[i].type)).sort((a, b) => dishPrice(d, G.cooler[b]) - dishPrice(d, G.cooler[a]))[0];
function cookAll() { // masak semua yang bisa: resep paling mahal dulu
  let n = 0;
  const order = Object.keys(DISH).filter(d => G.recipes[d]).sort((a, b) => DISH_BASE[b] * DISH[b].mult - DISH_BASE[a] * DISH[a].mult);
  for (const d of order) for (let k = 0; k < 40; k++) { if (!addPortion(d, DISH[d].fish.length ? bestFish(d) : -1)) break; n++; }
  toast(n ? `🍳 ${n} porsi masuk antrean koki` : 'Tidak ada yang bisa dimasak — cek ikan & bahan');
}
const iconImg = (src, sz = 28) => `<img src="${src}" style="width:${sz}px;height:${sz}px;object-fit:contain;vertical-align:middle;image-rendering:auto">`;
// ---------------------------------------------------------------- TAS BAMBI (tombol I)
function menuTas() {
  openMenu('🎒 Tas Bambi', body => {
    // ikan
    body.append(el('h3', {}, `🐟 Ikan di Cooler (${G.cooler.length}/${coolerMax()})`));
    const g = groupCooler();
    if (!G.cooler.length) body.append(el('div', { class: 'empty' }, 'Cooler kosong — pergi mancing di Lokasi 1!'));
    for (const t in g) {
      const items = g[t].map(i => G.cooler[i]), sum = items.reduce((a, f) => a + fishPrice(f), 0);
      const jadi = Object.keys(DISH).filter(d => DISH[d].fish.includes(t));
      body.append(el('div', { class: 'row' }, el('img', { src: toLoad['f_' + t] }),
        el('div', { class: 'grow', html: `<b>${FISH[t].name}</b> ×${items.length} <span class="tag t-${FISH[t].rar}">${FISH[t].rar}</span>
          <div class="sub">${items.map(f => f.kg.toFixed(1) + ' kg').join(', ')} · jual mentah ±${rp(sum)}</div>
          <div class="sub">${jadi.length ? 'Bisa jadi: ' + jadi.map(d => (G.recipes[d] ? '✅ ' : '🔒 ') + DISH[d].name).join(', ') : 'Tidak bisa dimasak — jual di Lapak Ikan Segar'}</div>` })));
    }
    // bahan
    body.append(el('h3', {}, '🧺 Bahan Masakan'));
    const own = Object.keys(BAHAN).filter(b => (G.bahan[b] || 0) > 0);
    if (!own.length) body.append(el('div', { class: 'empty' }, 'Belum punya bahan — beli di Toko Bumbu & Resep (lapak kanan pasar).'));
    else body.append(el('div', { class: 'dex', html: own.map(b => `<div>${iconImg(bahanImg(b), 40)}<br><b>${BAHAN[b].name}</b><br>×${G.bahan[b]}</div>`).join('') }));
    // panci
    body.append(el('h3', {}, '🍲 Di Panci & Dimasak'));
    const inPot = Object.keys(DISH).filter(d => G.dishes[d] > 0 || G.cookQ.some(o => o.dish === d));
    if (!inPot.length) body.append(el('div', { class: 'empty' }, 'Panci masih kosong.'));
    for (const d of inPot) { const q = G.cookQ.filter(o => o.dish === d).length;
      body.append(el('div', { class: 'row' }, el('img', { src: DISH_ICON[d].src }), el('div', { class: 'grow', html: `<b>${DISH[d].name}</b> — siap jual: <b>${G.dishes[d]}</b>${q ? ` · sedang dimasak: <b>${q}</b>` : ''}` }))); }
    // resep
    body.append(el('h3', {}, '📜 Resep'));
    for (const d in DISH) {
      if (!G.recipes[d]) continue;
      const n = canMake(d);
      const need = Object.entries(needOf(d)).map(([b, k]) => `<span style="white-space:nowrap;color:${(G.bahan[b] || 0) >= k ? '#2e7d32' : '#c0392b'}">${iconImg(bahanImg(b), 18)} ${BAHAN[b].name} ${G.bahan[b] || 0}/${k}</span>`).join(' ');
      body.append(el('div', { class: 'row' }, el('img', { src: DISH_ICON[d].src }),
        el('div', { class: 'grow', html: `<b>${DISH[d].name}</b> ${n ? `<span class="tag" style="background:#27ae60">bisa ${n} porsi</span>` : '<span class="tag" style="background:#999">belum bisa</span>'}
          <div class="sub">${DISH[d].fish.length ? 'Ikan: ' + DISH[d].fish.map(t => FISH[t].name.replace('Ikan ', '')).join('/') + ' · ' : 'Tanpa ikan · '}${need}</div>` })));
    }
    body.append(el('div', { class: 'sub', html: 'Tip: <b>I</b> = tas · <b>N</b> = istirahat (percepat waktu, koki tetap memasak) · masak di <b>panci prasmanan</b> dalam warung.' }));
  });
}
function menuDex() {
  openMenu('📖 Buku Ikan Bambi', body => {
    const n = Object.keys(G.dex).length;
    body.append(el('div', { html: `Tertangkap: <b>${n}/${Object.keys(FISH).length}</b> jenis · Reputasi warung: <b>${G.rep}</b>` }));
    const grid = el('div', { class: 'dex' });
    for (const t in FISH) {
      const d = G.dex[t];
      grid.append(el('div', { class: d ? '' : 'unk', html: `<img src="${toLoad['f_' + t]}"><b>${d ? FISH[t].name : '???'}</b><br><span class="tag t-${FISH[t].rar}">${FISH[t].rar}</span>${d ? `<br>×${d.n} · max ${d.max.toFixed(1)}kg` : ''}` }));
    }
    body.append(grid);
  });
}
// ---------------------------------------------------------------- NAP / ISTIRAHAT (tombol N): mempercepat waktu
let nap = null;
function finishCooking() { // koki menyelesaikan semua antrean saat Bambi istirahat
  for (const f of cook.flies) if (!f.done) { G.dishes[f.dish]++; (G.dishPrices[f.dish] = G.dishPrices[f.dish] || []).push(f.price); }
  cook.flies = []; cook.t = 0;
  let n = 0;
  while ((G.cookQ || []).length) { const it = G.cookQ.shift(); G.dishes[it.dish]++; (G.dishPrices[it.dish] = G.dishPrices[it.dish] || []).push(it.price); n++; }
  return n;
}
function menuNap() {
  if (scene === 'perahu') { toast('Tidak bisa tidur di perahu — kembali ke darat dulu (Q)'); return; }
  if (resto.active) { toast('Warung sedang buka, tidak bisa istirahat!'); return; }
  openMenu('💤 Istirahat', body => {
    body.append(el('div', { html: `Sekarang jam <b>${clock(G.minute)}</b>. Waktu berjalan cepat selama Bambi istirahat.${(G.cookQ || []).length ? `<br>🍳 Koki akan menyelesaikan <b>${G.cookQ.length}</b> porsi yang sedang dimasak.` : ''}` }));
    const opts = el('div', { class: 'big-actions' });
    for (const h of [1, 2, 3]) {
      const to = G.minute + h * 60;
      opts.append(button(`⏩ ${h} jam (→ ${clock(Math.min(to, 23 * 60 + 59))})`, '', () => startNap(to), to > 23 * 60 + 59));
    }
    if (G.minute < 17 * 60) opts.append(button('🌇 Sampai warung buka (17:00)', 'orange', () => startNap(17 * 60)));
    body.append(opts);
    if (G.servedToday || G.minute >= 21 * 60) {
      body.append(el('div', { class: 'big-actions' }, button('🌙 Tidur sampai besok pagi', 'green', () => { closeMenu(); sleep(); })));
      if (!G.servedToday) body.append(el('div', { class: 'sub' }, '⚠️ Warung belum buka hari ini — kalau tidur sekarang, tidak ada penjualan malam ini.'));
    }
  });
}
function startNap(to) {
  closeMenu();
  nap = { from: G.minute, to, t: 0, dur: clamp((to - G.minute) / 60 * 0.7, 1.2, 3.2) };
}
function napUpdate(dt) {
  nap.t += dt;
  const p = Math.min(1, nap.t / nap.dur), e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  const prev = G.minute; G.minute = nap.from + (nap.to - nap.from) * e;
  if (prev < 17 * 60 && G.minute >= 17 * 60) toast('🌇 Sudah sore! Saatnya buka warung.', 3500);
  if (p >= 1) {
    G.minute = nap.to; const n = finishCooking(); nap = null; save();
    toast(`☕ Bambi bangun segar — jam ${clock(G.minute)}${n ? ` · ${n} porsi siap di panci` : ''}`, 3500);
  }
}
function drawNap() {
  const p = Math.min(1, nap.t / nap.dur), a = Math.sin(p * Math.PI);
  ctx.fillStyle = `rgba(8,10,30,${0.25 + a * 0.5})`; ctx.fillRect(0, 0, W, H);
  // jam besar berputar
  const cx = W / 2, cy = H / 2 - 20, r = 70;
  ctx.globalAlpha = Math.min(1, a * 2);
  roundRect(cx - 150, cy - 110, 300, 230, 18, 'rgba(25,14,4,.85)', '#ffd76a');
  ctx.strokeStyle = '#f5e6c8'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
  const hAng = (G.minute / 720) * Math.PI * 2 - Math.PI / 2, mAng = ((G.minute % 60) / 60) * Math.PI * 2 - Math.PI / 2;
  ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(hAng) * r * 0.5, cy + Math.sin(hAng) * r * 0.5); ctx.stroke();
  ctx.lineWidth = 3; ctx.strokeStyle = '#ffd76a'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(mAng) * r * 0.85, cy + Math.sin(mAng) * r * 0.85); ctx.stroke();
  label(clock(G.minute), cx, cy + r + 24, 26, '#ffd76a');
  for (let i = 0; i < 3; i++) { const t = (now * 0.8 + i / 3) % 1; label('z', cx + 95 + t * 30, cy - 50 - t * 60, 16 + i * 6, `rgba(255,255,255,${1 - t})`); }
  label('💤 Istirahat…', cx, cy - 88, 18, '#f5e6c8');
  ctx.globalAlpha = 1;
}
function sleep() {
  G.day++; G.minute = 6 * 60; G.servedToday = false; resto.S = null; rollDay();
  toast(`☀️ Hari ${G.day} dimulai. Ayo mancing!`, 3000); setTimeout(() => todayInfo().forEach((m, i) => setTimeout(() => toast(m, 5000), i * 700)), 600);
  goto('dermaga', () => { P.x = 300; P.y = 650; P.dir = 'right'; });
}

// =====================================================================
//  LOKASI 3 · DALAM WARUNG SAMBELAN SUNDA
//  Panci prasmanan = hasil tangkapan yang sudah dimasak (pilihan menu yang dijual).
//  Pelanggan pesan -> Bambi sendok dari panci -> antar ke meja -> bayar di kasir.
// =====================================================================
const WR = {
  floorTop: 322,
  door: { x: 640, y: 692 },      // pintu masuk bawah
  drink: { x: 830, y: 348 },     // toples minuman di meja kasir
  board: { x: 1085, y: 345 },    // papan menu
  kasir: { x: 950, y: 300 },
};
// 5 panci prasmanan: diisi menu yang sedang dimasak/ada stok, sisanya resep yang dimiliki
function pots() {
  const has = d => G.dishes[d] > 0 || (G.cookQ || []).some(o => o.dish === d) || cook.flies.some(f => f.dish === d);
  const keys = Object.keys(DISH).filter(d => G.recipes[d]);
  const order = keys.filter(has).concat(keys.filter(d => !has(d))).slice(0, 5);
  return order.map((d, i) => ({ dish: d, x: 392 + i * 68, y: 252 }));
}
const TABLES = [[300, 425], [272, 565], [982, 425], [1010, 565]].map(([x, y]) => ({ x, y }));
const SEATS = [];
TABLES.forEach(t => { SEATS.push({ t, x: t.x - 42 }); SEATS.push({ t, x: t.x + 42 }); });
const DRINKS = {
  esteh: { name: 'Es Teh Manis', price: 5000, img: 'd_esteh' }, teh: { name: 'Teh Hangat', price: 4000, img: 'd_teh' },
  esjeruk: { name: 'Es Jeruk', price: 6000, img: 'd_esjeruk' }, kopi: { name: 'Kopi Hitam', price: 5000, img: 'd_kopi' },
  bandrek: { name: 'Bandrek', price: 7000, img: 'd_bandrek' }, cendol: { name: 'Es Cendol', price: 8000, img: 'd_cendol' },
};
const SEAT_N = 16, PAY = { x: 880, y: 364 };
const R = { x: 640, y: 680, dir: 'u', moving: false, t: 0, carry: [] };
const wimg = n => IMG['w_' + n];
function wdraw(n, x, y, s = 1, flip = false, alpha = 1) { // x: tengah, y: bawah
  const im = wimg(n); if (!im) return; const hd = IMG['wh_' + n] || im;
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(Math.round(x), Math.round(y)); if (flip) ctx.scale(-1, 1);
  ctx.drawImage(hd, -im.width * s / 2, -im.height * s, im.width * s, im.height * s); ctx.restore();
}
// gambar sebagian sprite (baris sy..sy+sh), x tengah, y bawah
function wpart(n, sy, sh, x, y, s = 1, sw = null) {
  const im = wimg(n); if (!im) return; const w = sw || im.width, hd = IMG['wh_' + n], k = hd ? hd.width / im.width : 1;
  ctx.drawImage(hd || im, 0, sy * k, im.width * k, sh * k, x - w * s / 2, y - sh * s, w * s, sh * s);
}
const leftEdge = y => 115 - (y - 322) * 0.3, rightEdge = y => 1165 + (y - 322) * 0.3;
function standW(x, y) {
  if (y < WR.floorTop + 8) return false;
  if (x > 270 && x < 352 && y < 356) return false;      // area koki
  if (y > 648) return x > 560 && x < 720 && y < 712;     // lorong pintu masuk
  if (x < leftEdge(y) + 15 || x > rightEdge(y) - 15) return false;
  for (const t of TABLES) if (Math.abs(x - t.x) < 84 && y > t.y - 35 && y < t.y + 56) return false;
  for (const t of TABLES) for (const dx of [-118, 118]) for (const dy of [-6, 50]) if (Math.abs(x - t.x - dx) < 24 && y > t.y + dy - 22 && y < t.y + dy + 6) return false; // bantal
  return true;
}
const potNear = () => (R.y < 372 && R.x > 352 && R.x < 712) ? (pots()[Math.round((R.x - 392) / 68)] || null) : null;

const resto = {
  S: null,
  start() {
    G.minute = Math.max(G.minute, 18 * 60);
    this.S = { t: 0, len: 150, spawnT: 1.5, cust: [], served: 0, lost: 0, income: 0, tips: 0, done: false, pops: [], kasirT: 0 };
    toast('🏮 Warung buka! Sendok dari <b>panci</b> sesuai pesanan, antar ke meja dengan <b>E</b>.', 4500);
  },
  get active() { return !!this.S && !this.S.done; },
  demand(d) { return this.S.cust.filter(c => c.order === d && !c.gotFood && c.state !== 'out' && c.state !== 'gone').length; },
  avail(d) { return G.dishes[d] + R.carry.filter(p => p.dish === d).length - this.demand(d); },
  update(dt) {
    const S = this.S; if (!S || S.done || menuOpen) return;
    S.t += dt; G.minute = 18 * 60 + Math.min(1, S.t / S.len) * 4 * 60;
    S.kasirT = Math.max(0, S.kasirT - dt);
    // ---- pelanggan baru (hanya pesan menu yang ada di panci)
    S.spawnT -= dt;
    const free = SEATS.filter(s => !S.cust.some(c => c.seat === s));
    const menu = Object.keys(DISH).filter(d => this.avail(d) > 0);
    if (S.t < S.len && S.spawnT <= 0 && free.length && menu.length) {
      S.spawnT = Math.max(2, (rand(5, 9) - (G.stars || 1) * 0.6) * (G.today && G.today.event === 'festival' ? 0.6 : 1));
      const seat = free[Math.floor(Math.random() * free.length)];
      const order = menu[Math.floor(Math.random() * menu.length)];
      const DK = Object.keys(DRINKS), drink = Math.random() < 0.45 ? DK[Math.floor(Math.random() * DK.length)] : null;
      const vip = (G.stars || 1) >= 2 && Math.random() < 0.1, critic = !S.criticCame && Math.random() < 0.12;
      if (critic) S.criticCame = true;
      const pat = 42 + G.upg.decor * 10 + (vip ? 10 : 0);
      S.cust.push({ vip, critic, seat, order, drink, x: WR.door.x, y: 718, state: 'in', t: 0, pat, patMax: pat, leg: 0,
        look: 1 + Math.floor(Math.random() * (SEAT_N + 1)), gotFood: false, gotDrink: false,
        path: [{ x: WR.door.x, y: seat.t.y + 82 }, { x: seat.x, y: seat.t.y + 82 }] });
    }
    for (const c of S.cust) {
      c.t += dt;
      if (c.path) {
        const tgt = c.path[Math.min(c.leg, c.path.length - 1)];
        const dx = tgt.x - c.x, dy = tgt.y - c.y, dd = Math.hypot(dx, dy), sp = 125 * dt;
        if (dd <= sp) {
          c.x = tgt.x; c.y = tgt.y; c.leg++;
          if (c.leg >= c.path.length) {
            c.path = null; c.t = 0;
            if (c.state === 'in') c.state = 'menu';
            else if (c.state === 'toPay') { c.state = 'paying'; this.pay(c); }
            else c.state = 'gone';
          }
        } else { c.x += dx / dd * sp; c.y += dy / dd * sp; c.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'l' : 'r') : (dy < 0 ? 'u' : 'd'); }
      } else if (c.state === 'menu') { if (c.t > 1.6) { c.state = 'order'; c.t = 0; } }
      else if (c.state === 'order') { c.pat -= dt; if (c.pat <= 0) this.leave(c, false); }
      else if (c.state === 'eat') { if (c.t > 6.5) { c.state = 'happy'; c.t = 0; } }
      else if (c.state === 'happy') { if (c.t > 1.2) this.leave(c, true); }
      else if (c.state === 'paying') { if (c.t > 1.6) { c.state = 'out'; c.leg = 0; c.path = [{ x: WR.door.x, y: c.y }, { x: WR.door.x, y: 722 }]; } }
    }
    S.cust = S.cust.filter(c => c.state !== 'gone');
    for (const p of S.pops) p.t += dt; S.pops = S.pops.filter(p => p.t < 1.6);
    const anyAvail = Object.keys(DISH).some(d => this.avail(d) > 0) || (G.cookQ || []).length > 0;
    if ((S.t >= S.len || (!anyAvail && S.t > 3)) && !S.cust.length) this.end(!anyAvail && S.t < S.len);
  },
  leave(c, happy) {
    const S = this.S, fy = c.seat.t.y + 82;
    c.leg = 0; c.t = 0; c.x = c.seat.x; c.y = fy; c.mood = happy ? '😋' : '😠';
    if (happy) { // berdiri, jalan ke kasir untuk bayar
      const k = S.cust.filter(o => o.state === 'toPay' || o.state === 'paying').length;
      c.state = 'toPay'; c.payX = PAY.x - k * 46;
      c.path = [{ x: WR.door.x, y: fy }, { x: WR.door.x, y: PAY.y }, { x: c.payX, y: PAY.y }];
    } else {
      c.state = 'out'; c.path = [{ x: WR.door.x, y: fy }, { x: WR.door.x, y: 722 }];
      S.lost++; G.rep = Math.max(0, G.rep - (c.critic ? 5 : 1)); toast(c.critic ? '📝 Pengulas makanan kecewa… reputasi turun' : '😠 Pelanggan pergi kecewa…');
    }
  },
  pay(c) {
    const S = this.S;
    const tip = Math.round(c.price * (0.12 + G.upg.decor * 0.06) * (c.patAtServe / c.patMax) / 500) * 500 + (c.gotDrink ? 2000 : 0);
    const mult = (c.vip ? 1.8 : 1) * (1 + ((G.stars || 1) - 1) * 0.05) * (G.today && G.today.event === 'festival' ? 1.4 : 1);
    const total = Math.round(((c.price + (c.drinkPrice || 0)) * (c.vip ? 1.8 : 1) + tip * mult) / 500) * 500;
    G.money += total; S.income += total - Math.round(tip * mult); S.tips += Math.round(tip * mult); S.served++; G.rep += c.vip ? 2 : 1;
    if (c.critic) { G.rep += 6; toast('📝 Pengulas makanan puas! Ulasan bagus → reputasi naik besar ⭐', 4000); }
    if (c.vip) toast('👑 Tamu VIP puas — bayar lebih!', 3000);
    missionProgress('serve', c.order, 1); missionProgress('earn', null, total); checkStars();
    S.kasirT = 1.6; S.pops.push({ x: c.x, y: c.y - 100, text: `+${rp(total)}`, t: 0, coin: true }); sfx('coin'); setTimeout(() => sfx('bell'), 120);
  },
  nearCustomers() { return this.S.cust.filter(c => ['menu', 'order', 'eat'].includes(c.state) && dist(R.x, R.y, c.seat.x, c.seat.t.y + 76) < 95); },
  interact() {
    const S = this.S;
    for (const c of this.nearCustomers()) {
      const fi = R.carry.findIndex(p => p.dish === c.order);
      if (!c.gotFood && c.state === 'order' && fi >= 0) {
        const p = R.carry.splice(fi, 1)[0]; R.serveT = 0.7; R.dir = 'u'; c.gotFood = true; c.say = SAYINGS(c.order); c.price = p.price; c.patAtServe = c.pat; c.state = 'eat'; c.t = 0;
        toast(`✅ ${DISH[c.order].name} diantar!`); sfx('strike'); return;
      }
      const di = c.drink && !c.gotDrink ? R.carry.findIndex(p => p.drink === c.drink) : -1;
      if (di >= 0) {
        R.carry.splice(di, 1); R.serveT = 0.7; R.dir = 'u'; c.gotDrink = true; c.drinkPrice = DRINKS[c.drink].price; c.pat = Math.min(c.patMax, c.pat + 12);
        toast(`🥤 ${DRINKS[c.drink].name} diantar!`); return;
      }
    }
    const pot = potNear();
    if (pot) {
      const ci = R.carry.findIndex(p => p.dish === pot.dish);
      if (ci >= 0 && !S.cust.some(c => c.order === pot.dish && !c.gotFood && c.state === 'order')) { // kembalikan ke panci
        const p = R.carry.splice(ci, 1)[0]; G.dishes[p.dish]++; G.dishPrices[p.dish].unshift(p.price); return;
      }
      if (R.carry.length >= 2) { toast('Tangan penuh! (maks 2)'); return; }
      if (G.dishes[pot.dish] <= 0) { toast(`Panci ${DISH[pot.dish].name} kosong`); return; }
      G.dishes[pot.dish]--; const price = (G.dishPrices[pot.dish] || []).shift() || DISH_BASE[pot.dish];
      R.carry.push({ dish: pot.dish, price }); sfx('bite'); return;
    }
    if (dist(R.x, R.y, WR.drink.x, WR.drink.y) < 70) {
      if (R.carry.length >= 2) { toast('Tangan penuh! (maks 2)'); return; }
      const want = S.cust.find(c => c.drink && !c.gotDrink && c.state !== 'out' && !R.carry.some(p => p.drink === c.drink));
      R.carry.push({ drink: want ? want.drink : 'esteh' });
    }
  },
  end(soldOut) {
    const S = this.S; S.done = true; G.servedToday = true;
    for (const p of R.carry.filter(p => p.dish)) { G.dishes[p.dish]++; (G.dishPrices[p.dish] = G.dishPrices[p.dish] || []).unshift(p.price); }
    R.carry = []; save();
    openMenu('🌙 Warung Tutup', body => {
      body.append(el('div', { html: `<h3>${soldOut ? '🎉 Panci habis terjual!' : 'Rekap malam ini'}</h3>
        Pelanggan puas: <b>${S.served}</b><br>Pelanggan kecewa: <b>${S.lost}</b><br>
        Penjualan: <b>${rp(S.income)}</b><br>Tip: <b>${rp(S.tips)}</b><br>Total uang: <b>${rp(G.money)}</b><br>Reputasi: <b>${G.rep}</b> · Warung <b style="color:#d4ac0d">${starTxt(G.stars || 1)}</b>${(G.stars || 1) < 5 ? `<div class="sub">Bintang berikutnya di reputasi ${STAR_REP[(G.stars || 1) + 1]}</div>` : ''}` }));
      body.append(el('div', { class: 'big-actions' }, button('😴 Tidur → Hari berikutnya', 'green', () => { closeMenu(); sleep(); })));
    });
  },
};

function warungUpdate(dt) {
  if (!standW(R.x, R.y)) { for (let r = 4, done = false; r <= 240 && !done; r += 4) for (let a = 0; a < 16; a++) { const x = R.x + Math.cos(a / 8 * Math.PI) * r, y = R.y + Math.sin(a / 8 * Math.PI) * r; if (standW(x, y)) { R.x = x; R.y = y; done = true; break; } } }
  resto.update(dt);
  R.serveT = Math.max(0, (R.serveT || 0) - dt);
  if (menuOpen) return;
  if (!resto.active) advanceTime(dt * 1.2);
  let dx = 0, dy = 0;
  if (down('a', 'arrowleft')) dx -= 1; if (down('d', 'arrowright')) dx += 1;
  if (down('w', 'arrowup')) dy -= 1; if (down('s', 'arrowdown')) dy += 1;
  R.moving = !!(dx || dy);
  if (R.moving) {
    const l = Math.hypot(dx, dy); dx /= l; dy /= l;
    R.dir = Math.abs(dx) >= Math.abs(dy) ? (dx < 0 ? 'l' : 'r') : (dy < 0 ? 'u' : 'd');
    const sp = 230 * (keys['shift'] ? 1.4 : 1) * dt;
    if (standW(R.x + dx * sp, R.y + dy * sp)) { R.x += dx * sp; R.y += dy * sp; }
    else if (dx && standW(R.x + dx * sp, R.y)) R.x += dx * sp;
    else if (dy && standW(R.x, R.y + dy * sp)) R.y += dy * sp;
    else for (let o = 4; o <= 60; o += 4) { // geser mengitari meja/bantal
      if (dx && !dy) { const d = [o, -o].find(v => standW(R.x + dx * sp, R.y + v)); if (d !== undefined && standW(R.x, R.y + Math.sign(d) * sp)) { R.y += Math.sign(d) * sp; break; } }
      if (dy && !dx) { const d = [o, -o].find(v => standW(R.x + v, R.y + dy * sp)); if (d !== undefined && standW(R.x + Math.sign(d) * sp, R.y)) { R.x += Math.sign(d) * sp; break; } }
    }
    R.t += dt * 8;
  }
  const pot = potNear();
  if (resto.active) {
    const S = resto.S;
    const c = resto.nearCustomers().find(c => c.state === 'order');
    if (c) hint(R.carry.some(p => p.dish === c.order) || (c.drink && !c.gotDrink && R.carry.some(p => p.drink === c.drink))
      ? '<kbd>E</kbd> Sajikan pesanan' : `Pesan <b>${DISH[c.order].name}</b>${c.drink && !c.gotDrink ? ' + ' + DRINKS[c.drink].name : ''} — ambil di panci${c.drink && !c.gotDrink ? ' / toples minuman' : ''}`);
    else if (pot) hint(G.dishes[pot.dish] > 0 ? `<kbd>E</kbd> Sendok <b>${DISH[pot.dish].name}</b> (sisa ${G.dishes[pot.dish]})` : `Panci <b>${DISH[pot.dish].name}</b> kosong`);
    else if (dist(R.x, R.y, WR.drink.x, WR.drink.y) < 70) hint('<kbd>E</kbd> Ambil minuman');
    else hint(`Tangan: ${R.carry.length ? R.carry.map(p => p.dish ? DISH[p.dish].name : DRINKS[p.drink].name).join(', ') : 'kosong'}`);
    if (hit('e')) resto.interact();
    return;
  }
  if (dist(R.x, R.y, WR.door.x, WR.door.y) < 45 || R.y > 708) { hint('<kbd>E</kbd> Keluar ke pasar'); if (hit('e') || R.y > 708) goto('hub', () => { P.x = HUB_SPOTS.warung.x; P.y = HUB_SPOTS.warung.y + 8; P.dir = 'down'; R.y = 680; }); }
  else if (pot) { hint('<kbd>E</kbd> Isi panci menu dengan masakan hasil tangkapan'); if (hit('e')) menuPapan(); }
  else if (dist(R.x, R.y, WR.board.x, WR.board.y) < 70) { hint('<kbd>E</kbd> Papan Warung — upgrade & buka warung'); if (hit('e')) menuPapan(); }
  else hint(isEvening() && !G.servedToday ? 'Sudah sore! Isi panci lalu buka warung di <b>papan menu</b> 📋' : null);
}

// ---------------------------------------------------------------- gambar ruangan
function tileClip(n, poly, ox = 0, oy = 0) {
  const im = wimg(n); ctx.save(); ctx.beginPath(); poly.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.clip();
  for (let y = oy; y < H; y += im.height - 4) for (let x = ox; x < W; x += im.width - 6) ctx.drawImage(im, x, y);
  ctx.restore();
}
function post(x, y0, y1, w = 16) { ctx.fillStyle = '#5a3412'; ctx.fillRect(x - w / 2, y0, w, y1 - y0); ctx.fillStyle = '#8a5326'; ctx.fillRect(x - w / 2 + 3, y0, 4, y1 - y0); }
// ---------------------------------------------------------------- dinding samping berperspektif
const SIDE = { xi: 122, tw: 300, th: 400, L: null, R: null };
const sideTop = x => -(SIDE.xi - x) * 0.9;
const sideBot = x => 322 + Math.max(0, 115 - x) * 3.45;
const sideT = u => Math.pow(u / SIDE.tw, 1 / 1.5);           // u tekstur -> t layar
function sideXY(u, v) { // posisi layar (dinding kiri) dari koordinat tekstur
  const x = sideT(u) * SIDE.xi, top = sideTop(x), bot = sideBot(x);
  return { x, y: top + (bot - top) * (v / SIDE.th), h: (bot - top) / SIDE.th };
}
function buildSideWall(deco) {
  const { tw, th } = SIDE, src = document.createElement('canvas'); src.width = tw; src.height = th;
  const c = src.getContext('2d'); c.imageSmoothingEnabled = false;
  const ww = wimg('wall_weave');
  for (let y = 18; y < 330; y += ww.height - 4) for (let x = -20; x < tw; x += ww.width - 6) c.drawImage(ww, x, y);
  c.fillStyle = 'rgba(70,35,10,.18)'; c.fillRect(0, 0, tw, th);
  // lambris kayu bawah
  const g = c.createLinearGradient(0, 330, 0, th); g.addColorStop(0, '#7a4520'); g.addColorStop(1, '#5a3010');
  c.fillStyle = g; c.fillRect(0, 330, tw, th - 330);
  c.strokeStyle = 'rgba(40,18,4,.55)'; c.lineWidth = 2;
  for (let x = 8; x < tw; x += 18) { c.beginPath(); c.moveTo(x, 336); c.lineTo(x, th); c.stroke(); }
  c.fillStyle = '#4a2a10'; c.fillRect(0, 324, tw, 10); c.fillStyle = '#9a5a24'; c.fillRect(0, 324, tw, 3);
  // balok atas & tengah
  c.fillStyle = '#5a3412'; c.fillRect(0, 0, tw, 22); c.fillRect(0, 240, tw, 12);
  c.fillStyle = '#8a5326'; c.fillRect(0, 18, tw, 3); c.fillRect(0, 240, tw, 3);
  deco(c);
  // tiang
  for (const [u, w] of [[0, 18], [146, 12], [288, 12]]) { c.fillStyle = '#5a3412'; c.fillRect(u, 0, w, th); c.fillStyle = '#8a5326'; c.fillRect(u + 3, 0, 3, th); }
  // lipat ke layar (kolom per kolom)
  const out = document.createElement('canvas'); out.width = SIDE.xi + 4; out.height = H;
  const o = out.getContext('2d'); o.imageSmoothingEnabled = false;
  for (let x = 0; x <= SIDE.xi + 3; x++) {
    const xx = Math.min(x, SIDE.xi), u0 = tw * Math.pow(xx / SIDE.xi, 1.5), u1 = tw * Math.pow(Math.min(1, (xx + 1) / SIDE.xi), 1.5);
    const top = sideTop(xx), bot = sideBot(xx);
    o.drawImage(src, Math.min(u0, tw - 1), 0, Math.max(1, u1 - u0), th, x, top, 1, bot - top);
  }
  // bayangan: makin ke luar makin gelap
  const sh = o.createLinearGradient(0, 0, SIDE.xi, 0); sh.addColorStop(0, 'rgba(20,8,0,.45)'); sh.addColorStop(1, 'rgba(20,8,0,.05)');
  o.fillStyle = sh; o.globalCompositeOperation = 'source-atop'; o.fillRect(0, 0, out.width, H);
  return out;
}
function drawSideWalls() {
  if (!SIDE.L) {
    SIDE.L = buildSideWall(c => {
      const win = wimg('win_curtain'); c.drawImage(win, 34, 104, 108, 128);
      const pn = wimg('panel2'); c.drawImage(pn, 186, 70, 66, 120);
      const b = wimg('basket1'); c.drawImage(b, 258, 60, 30, 30);
    });
    SIDE.R = buildSideWall(c => {
      const win = wimg('win_curtain'); c.drawImage(win, 34, 104, 108, 128);
      const pt = wimg('painting'); c.drawImage(pt, 176, 84, 104, 76);
    });
  }
  ctx.drawImage(SIDE.L, 0, 0);
  ctx.save(); ctx.translate(W, 0); ctx.scale(-1, 1); ctx.drawImage(SIDE.R, 0, 0); ctx.restore();
  // lentera dinding di tiang tengah (dengan cahaya)
  const p = sideXY(152, 205);
  for (const x of [p.x, W - p.x]) {
    const gl = ctx.createRadialGradient(x, p.y - 20, 4, x, p.y - 20, 70);
    gl.addColorStop(0, 'rgba(255,200,110,.35)'); gl.addColorStop(1, 'rgba(255,200,110,0)');
    ctx.fillStyle = gl; ctx.fillRect(x - 70, p.y - 90, 140, 140);
  }
  wdraw('lantern1', p.x + 4, p.y, 0.8); wdraw('lantern2', W - p.x - 4, p.y, 0.8);
  // plint (sambungan dinding samping & lantai)
  ctx.lineCap = 'round';
  for (const [w, col] of [[7, '#3a1f0a'], [2, '#9a5a24']]) {
    ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath();
    ctx.moveTo(122, 321); ctx.lineTo(18, 652); ctx.moveTo(W - 122, 321); ctx.lineTo(W - 18, 652); ctx.stroke();
  }
  ctx.lineCap = 'butt';
}
function drawRoom() {
  ctx.fillStyle = '#2a1608'; ctx.fillRect(0, 0, W, H);
  // dinding belakang
  tileClip('wall_weave', [[130, 0], [1150, 0], [1150, 322], [130, 322]], 120, 8);
  ctx.fillStyle = 'rgba(80,40,10,.18)'; ctx.fillRect(130, 0, 1020, 322);
  ctx.fillStyle = '#5a3412'; ctx.fillRect(130, 0, 1020, 16); ctx.fillRect(130, 196, 1020, 10);
  // lantai kayu
  ctx.save(); ctx.beginPath(); ctx.moveTo(115, 322); ctx.lineTo(1165, 322); ctx.lineTo(1260, 650); ctx.lineTo(20, 650); ctx.closePath(); ctx.clip();
  const g = ctx.createLinearGradient(0, 322, 0, 650); g.addColorStop(0, '#7a4520'); g.addColorStop(1, '#a8682f');
  ctx.fillStyle = g; ctx.fillRect(0, 322, W, 330);
  ctx.strokeStyle = 'rgba(50,22,6,.35)'; ctx.lineWidth = 2;
  for (let y = 322, i = 0; y < 650; y += 26, i++) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    for (let x = (i % 2) * 80; x < W; x += 160) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 26); ctx.stroke(); } }
  ctx.restore();
  ctx.fillStyle = '#3a1f0a'; ctx.fillRect(115, 316, 1050, 8);
  drawSideWalls();
  // tiang & balok
  post(130, 0, 322, 20); post(1150, 0, 322, 20); post(420, 0, 200); post(860, 0, 200);
  // papan nama
  roundRect(470, 60, 340, 92, 10, '#3a2310'); roundRect(478, 67, 324, 78, 8, '#f0d9a8', '#7a4a20');
  ctx.fillStyle = '#8a5a2b'; ctx.fillRect(500, 16, 6, 46); ctx.fillRect(774, 16, 6, 46);
  label('Warung', 610, 90, 26, '#3a2310'); label('Sambelan Sunda', 610, 122, 26, '#3a2310');
  label(starTxt(G.stars || 1), 640, 152, 14, '#ffd23a');
  ctx.save(); ctx.font = 'bold 28px "Trebuchet MS", sans-serif'; ctx.restore();
  wdraw('f_sambal', 756, 136, 1.0);
  // dekor dinding kiri
  wdraw('painting', 290, 182, 1.05); wdraw('basket1', 195, 120, 0.75); wdraw('basket2', 228, 168, 0.65); wdraw('basket1', 170, 175, 0.55);
  // kaca & lampu gantung
  for (const [x, y, n, s] of [[330, 112, 'lampshade1', 1.0], [450, 230, 'lampshade2', 0.85], [770, 230, 'lampshade2', 0.85], [960, 112, 'lampshade1', 1.0]]) {
    ctx.strokeStyle = '#3a2310'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, y - 70 * s); ctx.stroke();
    wdraw(n, x, y, s);
  }
}
// ---------------------------------------------------------------- dapur: koki memasak lalu menaruh di panci
const cook = { t: 0, flies: [], sparks: [] };
const STOVE = { x: 212, y: 322, s: 0.95 };
function cookUpdate(dt) {
  const Q = G.cookQ || (G.cookQ = []);
  if (Q.length) {
    cook.t += dt;
    if (cook.t >= 2.6) {
      cook.t = 0; const it = Q.shift();
      cook.flies.push({ dish: it.dish, price: it.price, t: 0 }); sfx('pop');
    }
  } else cook.t = 0;
  for (const f of cook.flies) {
    f.t += dt;
    if (f.t >= 0.7 && !f.done) {
      f.done = true; G.dishes[f.dish]++; (G.dishPrices[f.dish] = G.dishPrices[f.dish] || []).push(f.price);
      const p = pots().find(p => p.dish === f.dish); if (p) cook.sparks.push({ x: p.x, y: p.y - 20, t: 0 });
    }
  }
  cook.flies = cook.flies.filter(f => !f.done);
  for (const s of cook.sparks) s.t += dt; cook.sparks = cook.sparks.filter(s => s.t < 0.8);
}
function drawKitchen() {
  const cooking = (G.cookQ || []).length > 0, k = STOVE;
  wdraw('stove3', k.x, k.y, k.s);
  // api tungku menyala
  const af = 1 + Math.floor(now * 8) % 2;
  for (const dx of [-55, 0, 55]) wdraw('api' + (1 + (af + (dx > 0)) % 2), k.x + dx, k.y - 8, cooking ? 0.5 : 0.32, false, 0.9);
  if (cooking) {
    // wajan diaduk (4 frame) + uap
    wdraw('masak' + (1 + Math.floor(now * 7) % 4), k.x, k.y - 58, 1.25);
    wdraw('uap' + (1 + Math.floor(now * 5) % 3), k.x - 4, k.y - 78, 0.9, false, 0.7);
    // progres masak
    const pr = cook.t / 2.6;
    roundRect(k.x - 40, k.y - 118, 80, 9, 4, 'rgba(0,0,0,.6)');
    ctx.fillStyle = '#ffb347'; ctx.fillRect(k.x - 38, k.y - 116, 76 * pr, 5);
  }
  // koki
  const chef = cooking ? (Math.floor(now * 4) % 2 ? 'chef_a' : 'chef_b') : (Math.floor(now * 0.4) % 5 === 0 ? 'chef_c' : 'chef_idle');
  wdraw(chef, 318, 344 + (cooking ? Math.abs(Math.sin(now * 8)) * -2 : 0), 1.35);
  if (cooking) label(`🍳 ${DISH[G.cookQ[0].dish].name}`, 318, 236, 11, '#ffe9b8');
}
function drawCookFx() {
  for (const f of cook.flies) { // piring melayang dari kompor ke panci
    const p = pots().find(p => p.dish === f.dish) || { x: 528, y: 252 }, t = Math.min(1, f.t / 0.7);
    const x = 300 + (p.x - 300) * t, y = 280 + (p.y - 30 - 280) * t - Math.sin(t * Math.PI) * 60;
    ctx.drawImage(DISH_ICON[f.dish], x - 20, y - 9, 40, 18);
  }
  for (const s of cook.sparks) wdraw('spark' + (1 + Math.floor(s.t * 6) % 3), s.x, s.y, 0.9);
}
function drawBuffet() {
  // rak bambu & botol di belakang
  wdraw('rack', 712, 230, 0.9);
  drawKitchen();
  // meja prasmanan
  roundRect(352, 236, 362, 26, 4, '#9a5a24', '#3a1f0a');
  ctx.fillStyle = '#6a3a14'; ctx.fillRect(356, 262, 354, 54);
  const bt = wimg('wall_batik'); ctx.drawImage(bt, 0, 20, bt.width, 50, 372, 270, 322, 44);
  ctx.strokeStyle = '#3a1f0a'; ctx.lineWidth = 2; ctx.strokeRect(356, 262, 354, 54);
  const PL = pots();
  const potSprite = (x, y, n) => { const im = IMG['wh_' + n] || wimg(n), w = 76, h = w * im.height / im.width; ctx.drawImage(im, x - w / 2, y + 10 - h, w, h); };
  for (let i = PL.length; i < 5; i++) { // slot panci kosong
    const x = 392 + i * 68, y = 252;
    potSprite(x, y, 'panci_kosong');
    roundRect(x - 34, 266, 68, 40, 5, '#3c3530', '#7a6a5a'); label('Kosong', x, 280, 10, '#a89a8a'); label('beli resep', x, 296, 9, '#8a7a6a');
  }
  for (const p of PL) {
    const n = G.dishes[p.dish], sel = resto.active ? false : (potNear() === p), q = (G.cookQ || []).filter(o => o.dish === p.dish).length;
    // panci (sprite) + isi masakan
    if (n > 0 && p.dish === 'pindang') potSprite(p.x, p.y, 'panci_isi');
    else {
      potSprite(p.x, p.y, 'panci_kosong');
      if (n > 0) {
        ctx.save(); ctx.beginPath(); ctx.ellipse(p.x, p.y - 19, 25, 9, 0, 0, 7); ctx.clip();
        ctx.drawImage(DISH_ICON[p.dish], p.x - 34, p.y - 36, 68, 30); ctx.restore();
      }
    }
    if (n > 0 && p.dish !== 'pindang') wdraw('steam' + (1 + Math.floor(now * 2 + p.x) % 2), p.x, p.y - 26, 0.8, false, 0.55); // pindang: uap sudah tergambar di sprite
    // label
    roundRect(p.x - 34, 266, 68, 40, 5, n > 0 ? '#2b1a0e' : '#3c3530', sel ? '#ffd76a' : '#c99a50');
    const nm = DISH[p.dish].name.replace('Ikan ', 'Ikan\n').split('\n');
    nm.forEach((s, i) => label(s, p.x, 278 + i * 12 - (nm.length - 1) * 4, 10, '#f5e6c8'));
    label('×' + n + (q ? ` +${q}` : ''), p.x, 299, 11, n > 0 ? '#9cff8a' : (q ? '#ffd76a' : '#ff8a8a'));
  }
}
function drawKasir() {
  const S = resto.S;
  wdraw('shelf', 900, 268, 1.35);
  wpart('counter', 0, 30, 895, 140, 1.6);                     // tirai batik
  ctx.fillStyle = '#7a4a20'; ctx.fillRect(772, 140, 8, 150); ctx.fillRect(1010, 140, 8, 150);
  const kb = resto.active && S.kasirT > 0 ? (Math.floor(now * 5) % 2 ? 'kasir_b' : 'kasir_idle') : (Math.floor(now * 0.5) % 6 === 0 ? 'kasir_b' : 'kasir_idle');
  wdraw(kb, 935, 286 + (kb === 'kasir_b' ? 0 : Math.sin(now * 2) * 0.6), 1.75);
  wpart('counter', 78, 63, 895, 330, 1.6);                    // meja kasir + mesin kas
  wdraw('d_cendol', 790, 270, 0.5); wdraw('d_esteh', 812, 270, 0.55); wdraw('d_esjeruk', 836, 270, 0.55); wdraw('d_kopi', 862, 270, 0.55); wdraw('d_bandrek', 885, 270, 0.5);
  // papan menu
  roundRect(1030, 86, 112, 196, 8, '#2f2418', '#8a5a2b');
  label('Menu Sunda', 1086, 106, 14, '#ffe9b8');
  let yy = 128; for (const { dish: d } of pots()) { ctx.drawImage(DISH_ICON[d], 1036, yy - 8, 30, 14); label(DISH[d].name.replace('Ikan ', ''), 1070, yy, 11, G.dishes[d] ? '#f5e6c8' : '#8a7a6a', 'left'); yy += 20; }
  label('+ 6 minuman', 1086, yy + 2, 10, '#bfe6ff');
}
// meja lesehan digambar berlapis supaya urutan depan-belakang benar
const seatedHere = t => resto.active ? resto.S.cust.filter(c => c.seat.t === t && ['menu', 'order', 'eat', 'happy'].includes(c.state)) : [];
// tikar anyaman + karpet batik digambar per piksel (tajam), lalu di-cache
const TIKAR = {};
function tikar(w, h, runner = false) {
  const key = w + 'x' + h + runner; if (TIKAR[key]) return TIKAR[key];
  const P = 2, gw = Math.floor(w / P), gh = Math.floor(h / P);
  const c = document.createElement('canvas'); c.width = gw; c.height = gh; const x = c.getContext('2d');
  const px = (i, j, col) => { x.fillStyle = col; x.fillRect(i, j, 1, 1); };
  // anyaman pandan (dua arah bergantian per 3 piksel)
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
    const cell = (Math.floor(i / 4) + Math.floor(j / 4)) % 2, k = cell ? i % 4 : j % 4;
    px(i, j, k === 0 ? '#b07a30' : cell ? ['', '#f0c878', '#e6b964', '#d8a650'][k] : ['', '#e9be6c', '#dcad58', '#cd9a46'][k]);
  }
  // bingkai batik merah
  const B = runner ? 9 : 10;
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
    const d = Math.min(i, j, gw - 1 - i, gh - 1 - j);
    if (d >= B) continue;
    let col;
    if (d === 0) col = '#4a0f0f'; else if (d === 1) col = '#e6c07a'; else if (d === B - 1) col = '#4a0f0f'; else if (d === B - 2) col = '#e6c07a';
    else {
      col = '#a82a26';
      // motif belah ketupat di tengah pita
      const along = (d === Math.min(i, gw - 1 - i)) ? j : i, mid = (B - 1) / 2, r = Math.abs(d - mid);
      const m = Math.abs(((along + 4) % 8) - 4);
      if (m + r <= 2) col = (m + r === 2) ? '#f3dfb0' : (m + r === 1 ? '#7a1a18' : '#f3dfb0');
      else if ((along + d) % 2 === 0 && r > 2.4) col = '#951f1c';
    }
    px(i, j, col);
  }
  if (runner) { // motif ketupat di tengah karpet panjang
    for (let j = B + 6; j < gh - B - 6; j += 14) for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
      const m = Math.abs(dx) + Math.abs(dy); if (m > 4) continue;
      px(Math.floor(gw / 2) + dx, j + dy, m === 4 ? '#7a1a18' : m === 3 ? '#b8322e' : m >= 1 ? '#e6c07a' : '#7a1a18');
    }
  }
  // rumbai di ujung
  const out = document.createElement('canvas'); out.width = w + 12; out.height = h + 12; const o = out.getContext('2d');
  o.imageSmoothingEnabled = false;
  o.fillStyle = 'rgba(40,18,4,.35)'; o.fillRect(6 + 4, 6 + 5, w, h);           // bayangan
  o.drawImage(c, 6, 6, gw * P, gh * P);
  o.fillStyle = '#efe0b8';
  if (runner) for (let i = 8; i < w - 4; i += 6) { o.fillRect(6 + i, 1, 2, 5); o.fillRect(6 + i, h + 6, 2, 5); }
  else for (let j = 8; j < h - 4; j += 6) { o.fillRect(1, 6 + j, 5, 2); o.fillRect(w + 6, 6 + j, 5, 2); }
  return (TIKAR[key] = out);
}
function drawRug(t) { ctx.drawImage(tikar(330, 150), t.x - 165 - 6, t.y - 70 - 6); }
function drawCushion(x, y) { shadow(x, y - 2, 20); wdraw('cush3', x, y, 1.05); }
function drawTableBody(t) { // pelanggan duduk + meja + makanan di atas meja
  const cx = t.x, cy = t.y;
  for (const c of seatedHere(t)) {
    const bob = c.state === 'eat' ? Math.sin(c.t * 10) * 1.2 : 0;
    if (c.look === 17) ctx.drawImage(IMG.wh_walk_blue, 0, 4, 112, 100, c.seat.x - 30, cy - 34 + bob - 54, 60, 54);
    else wpart('cust_' + c.look, 0, 37, c.seat.x, cy - 34 + bob, 1.45);
  }
  wdraw('table_vase', cx, cy + 58, 1.9);
  for (const c of seatedHere(t)) {
    const x = c.seat.x;
    if (c.state === 'eat' || c.state === 'happy') {
      ctx.drawImage(DISH_ICON[c.order], x - 24, cy - 30, 48, 22);
      if (c.state === 'eat') wdraw('steam' + (1 + Math.floor(now * 3) % 2), x, cy - 28, 0.8, false, 0.7);
    }
    if (c.gotDrink) wdraw(DRINKS[c.drink].img, x + (x < cx ? -26 : 26), cy - 10, 0.42);
  }
}
const SAYINGS = d => { const n = DISH[d].name; const L = [`${n} raos pisan!`, `${n}-na enak!`, 'Mantap, A!', 'Sambelna lada 🔥', 'Hatur nuhun, A!', 'Uenak tenan!', 'Pas pisan bumbuna', 'Bade nambih ah…']; return L[Math.floor(Math.random() * L.length)]; };
function drawTableUI(t) { // gelembung pesanan selalu paling atas
  const cy = t.y;
  for (const c of seatedHere(t)) {
    const x = c.seat.x, by = cy - 150;
    if (c.vip || c.critic) label(c.vip ? '👑' : '📝', x + 26, cy - 92, 16);
    if (c.state === 'eat' && c.say && c.t < 2.8) { speech(x, by + 46, c.say); continue; }
    if (c.state === 'menu') { bubble(x, by, 44); wdraw('ui_menu', x, by + 38, 0.7); }
    else if (c.state === 'order') {
      const w = c.drink && !c.gotDrink ? 104 : 72; bubble(x, by, w);
      ctx.drawImage(DISH_ICON[c.order], x - w / 2 + 5, by + 6, 60, 26);
      if (c.drink && !c.gotDrink) wdraw(DRINKS[c.drink].img, x + w / 2 - 17, by + 37, 0.6);
      const r = c.pat / c.patMax;
      ctx.fillStyle = '#ddd'; ctx.fillRect(x - w / 2 + 6, by + 40, w - 12, 6);
      ctx.fillStyle = r > .5 ? '#27ae60' : r > .25 ? '#f39c12' : '#e74c3c'; ctx.fillRect(x - w / 2 + 6, by + 40, (w - 12) * r, 6);
    } else if (c.state === 'happy') wdraw('heart' + (1 + Math.floor(c.t * 6) % 3), x, by + 50, 1.0);
  }
}
function drawEntrance() {
  // dinding batu depan
  const stone = (x0, x1) => {
    ctx.fillStyle = '#6d6a66'; ctx.fillRect(x0, 650, x1 - x0, 70);
    ctx.fillStyle = '#4a2a12'; ctx.fillRect(x0, 642, x1 - x0, 12);
    ctx.strokeStyle = '#4a4744'; ctx.lineWidth = 2;
    for (let y = 654, i = 0; y < 720; y += 22, i++) { ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
      for (let x = x0 + (i % 2) * 24; x < x1; x += 48) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 22); ctx.stroke(); } }
  };
  stone(0, 548); stone(732, W);
  // tiang pintu, lentera, tirai
  post(548, 560, 720, 18); post(732, 560, 720, 18);
  ctx.fillStyle = '#5a3412'; ctx.fillRect(540, 556, 200, 14);
  wdraw('lantern1', 548, 566, 0.85); wdraw('lantern2', 732, 566, 0.85);
  roundRect(596, 700, 88, 18, 4, '#9a2a2a', '#5a1010');
  // pot tanaman & bunga
  for (const [x, n, s] of [[50, 'plant1', 0.8], [180, 'plant4', 0.9], [330, 'plant3', 0.85], [470, 'plant4', 0.85], [810, 'plant4', 0.85], [950, 'plant3', 0.85], [1100, 'plant4', 0.9], [1235, 'plant1', 0.8]])
    wdraw(n, x, 722, s);
  wdraw('plant3', 736, 335, 0.7); wdraw('plant2', 1140, 360, 0.7);
}
function warungDraw() {
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  drawRoom();
  drawBuffet();
  drawKasir();
  // tirai pintu (di belakang pemain)
  wdraw('curtain', 572, 668, 0.8); wdraw('curtain', 708, 668, 0.8, true);
  // karpet tengah
  ctx.drawImage(tikar(136, 318, true), 572 - 6, 330 - 6);
  // objek berurut y
  TABLES.forEach(drawRug); // karpet = lantai, selalu paling bawah
  const list = [];
  for (const t of TABLES) {
    list.push({ y: t.y + 58, f: () => drawTableBody(t) });
    for (const dx of [-118, 118]) { list.push({ y: t.y - 6, f: () => drawCushion(t.x + dx, t.y - 6) }); list.push({ y: t.y + 50, f: () => drawCushion(t.x + dx, t.y + 50) }); }
  }
  if (resto.active) for (const c of resto.S.cust) if (['in', 'out', 'toPay', 'paying'].includes(c.state)) list.push({ y: c.y, f: () => drawWalker(c) });
  list.push({ y: R.y, f: drawBambiIn });
  list.sort((a, b) => a.y - b.y).forEach(o => o.f());
  drawCookFx();
  drawEntrance();
  TABLES.forEach(drawTableUI);
  if (G.minute >= 18 * 60) { ctx.fillStyle = 'rgba(40,20,60,.12)'; ctx.fillRect(0, 0, W, H); }
  if (resto.active) warungUI();
  else {
    const bob = Math.sin(now * 4) * 3;
    label('▼ panci menu', 528, 214 + bob, 13, '#ffd76a'); label('▼', WR.board.x, 72 + bob, 16, '#ffd76a');
  }
}
function bubble(x, y, w) {
  roundRect(x - w / 2, y, w, 50, 8, '#fffaf0', '#3a2310');
  ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.moveTo(x - 7, y + 49); ctx.lineTo(x, y + 58); ctx.lineTo(x + 7, y + 49); ctx.fill();
}
function drawWalker(c) {
  shadow(c.x, c.y, 16);
  const moving = !!c.path, bob = moving ? Math.abs(Math.sin(c.t * 12)) * 3 : 0, sway = moving ? Math.sin(c.t * 12) * 0.05 : 0;
  if (c.look === 17) { // pelanggan dengan animasi jalan 4 arah
    const row = { d: 0, l: 1, r: 2, u: 3 }[c.dir || 'u'], f = moving ? Math.floor(c.t * 8) % 4 : 0;
    ctx.drawImage(IMG.wh_walk_blue, (row * 4 + f) * 112, 0, 112, 184, c.x - 28, c.y - 92, 56, 92);
    if (c.state === 'paying') label('💸', c.x, c.y - 100, 18);
    else if (c.mood && (c.state === 'out' || c.state === 'toPay')) label(c.mood, c.x, c.y - 100, 20);
    return;
  }
  const im = wimg('cust_' + c.look), hd = IMG['wh_cust_' + c.look] || im;
  ctx.save(); ctx.translate(c.x, c.y - bob); ctx.rotate(sway);
  if (c.dir === 'l') ctx.scale(-1, 1);
  ctx.drawImage(hd, -im.width * 1.3 / 2, -im.height * 1.3, im.width * 1.3, im.height * 1.3); ctx.restore();
  if (c.state === 'paying') label('💸', c.x, c.y - 100, 18);
  else if (c.mood && (c.state === 'out' || c.state === 'toPay')) label(c.mood, c.x, c.y - 100, 20);
}
// Bambi pelayan: tanpa bawaan = Riku 4 arah; bawa makanan & menyajikan = sprite pelayan (6 frame tiap arah)
const WAITER = { cw: 145, ch: 139, ax: 67, ay: 136 }, WROW = { d: 0, l: 1, u: 2, r: 3 };
function drawRiku(n, x, y, flip = false) {
  const im = IMG['r_' + n], m = RIKU[n]; if (!im) return;
  const k = 92 / 45; ctx.save(); ctx.translate(Math.round(x), Math.round(y)); if (flip) ctx.scale(-1, 1);
  ctx.drawImage(im, -m[2] * k, -m[1] * k, m[0] * k, m[1] * k); ctx.restore();
}
function drawWaiter(row, f, x, y) {
  const k = 0.7, M = WAITER;
  ctx.drawImage(IMG.waiter, f * M.cw, row * M.ch, M.cw, M.ch, Math.round(x - M.ax * k), Math.round(y - M.ay * k), M.cw * k, M.ch * k);
}
// sheet pelayan lengkap (8x8): 0 jalan bawah, 1 kiri, 2 atas, 4 bawa-bawah, 5 bawa-kiri, 6 bawa-atas (kanan = kiri dibalik)
const PEL = { cw: 113, ch: 135, ax: 64, ay: 132 };
function drawPelayan(row, f, x, y, flip) {
  const k = 0.68, M = PEL; if (!IMG.pelayan) return;
  ctx.save(); ctx.translate(Math.round(x), Math.round(y)); if (flip) ctx.scale(-1, 1);
  ctx.drawImage(IMG.pelayan, f * M.cw, row * M.ch, M.cw, M.ch, -M.ax * k, -M.ay * k, M.cw * k, M.ch * k); ctx.restore();
}
function drawBambiIn() {
  shadow(R.x, R.y, 18);
  const d = R.dir || 'd', carry = R.carry.length > 0;
  const base = { d: 0, l: 1, u: 2, r: 1 }[d] + (carry ? 4 : 0), f = R.moving ? Math.floor(R.t * 0.9) % 8 : 0;
  if (R.serveT > 0) drawWaiter(4 + WROW[d], Math.min(5, Math.floor((1 - R.serveT / 0.7) * 6)), R.x, R.y);
  else drawPelayan(base, f, R.x, R.y, d === 'r');
  // gelembung kecil: apa yang sedang dibawa
  if (R.carry.length) {
    const bw = 12 + R.carry.length * 34, bx = R.x - bw / 2, by = R.y - 128;
    roundRect(bx, by, bw, 26, 8, 'rgba(255,250,240,.92)', '#3a2310');
    R.carry.forEach((p, i) => {
      const x = bx + 8 + i * 34;
      if (p.dish) ctx.drawImage(DISH_ICON[p.dish], x - 2, by + 4, 34, 17);
      else wdraw(DRINKS[p.drink].img, x + 15, by + 23, 0.34);
    });
  }
  label('Bambi', R.x, R.y - (R.carry.length ? 138 : 104), 11, '#ffd76a');
}
function warungUI() {
  const S = resto.S;
  roundRect(12, 612, 360, 34, 10, 'rgba(30,15,5,.88)', '#e0a650');
  label(`🏮 Buka · sisa ${Math.max(0, Math.ceil(S.len - S.t))} dtk · puas ${S.served} · kecewa ${S.lost}`, 24, 629, 14, '#ffd76a', 'left');
  for (const p of S.pops) { if (p.coin) wdraw('coin', p.x, p.y - p.t * 30 - 14, 0.7, false, Math.min(1, 2 - p.t)); label(p.text, p.x, p.y - p.t * 30, 18, '#9cff8a'); }
}

// =====================================================================
//  LOKASI 1: DI ATAS PERAHU — MANCING
// =====================================================================
const PS = W / 920;              // skala gambar perahu
const WATER_Y = 268;             // garis permukaan air (dunia)
const WORLD_H = 1380;
const SPOT_BOOST = { keramba: { nila: 1.8, ikan_mas: 1.8, tawes: 1.5, patin: 1.5 }, tengah: { nilem: 1.4, hampal: 1.3, betutu: 1.3 }, tepi: { gabus: 2, betok: 1.6, red_devil: 1.5 } };
const BOAT = { x: 1000, y: 232, face: -1, vx: 0 }; // posisi kaki Bambi (di haluan perahu), face -1 = hadap kiri
const fishing = {
  state: 'idle', cam: 0, power: 0, powDir: 1, t: 0, hook: null, fish: [], fx: [], target: null,
  tension: 0, thrash: 0, thrashT: 0, msg: null, catchCard: null, bubbles: [],
  loc: 'saguling',
  enter() {
    BOAT.x = 1000; BOAT.face = -1; BOAT.vx = 0;
    this.state = 'idle'; this.cam = 0; this.hook = null; this.target = null; this.fish = []; this.fx = []; this.catchCard = null;
    for (let i = 0; i < 16; i++) this.spawn(true);
    for (let i = 0; i < 30; i++) this.bubbles.push({ x: rand(0, W), y: rand(WATER_Y, WORLD_H), s: rand(1, 3) });
  },
  rodTip() { return { x: BOAT.x + BOAT.face * 76, y: BOAT.y - 70 + this.bob() }; },
  bob() { return Math.sin(now * 2.2) * 2; },
  spawn(initial) {
    const w = {}; let tot = 0;
    const rn = isRaining();
    for (const k in FISH) {
      const F = FISH[k];
      let v = F.rain ? (rn && F.rain === this.loc ? 4 : 0) : (this.loc === 'situ' ? (SITU_FISH[k] || 0) : F.w);
      if (!v) continue;
      if (F.rar === 'Langka' || F.rar === 'Legenda') v *= (1 + G.upg.bait * 0.5) * (rn ? 2.5 : 1);
      if (G.today && G.today.featured === k) v *= 2;
      if (G.today && G.today.event === 'legenda' && F.rar === 'Legenda' && this.loc !== 'situ') v *= 4;
      w[k] = v; tot += v;
    }
    // spot: kiri = dekat keramba (ikan budidaya), kanan = dekat tepi (predator)
    const dir = Math.random() < .5 ? -1 : 1, x0 = initial ? rand(40, W - 40) : (dir > 0 ? -60 : W + 60);
    const spot = x0 < W * 0.36 ? 'keramba' : x0 > W * 0.66 ? 'tepi' : 'tengah';
    for (const k in w) { const m = SPOT_BOOST[spot][k]; if (m) { tot += w[k] * (m - 1); w[k] *= m; } }
    let r = Math.random() * tot, type = 'nila';
    for (const k in w) { r -= w[k]; if (r <= 0) { type = k; break; } }
    const F = FISH[type];
    const kg = rand(F.kg[0], F.kg[1]);
    this.fish.push({
      type, kg, x: x0, y: rand(F.zone[0], F.zone[1]),
      vx: dir * rand(25, 55) * (0.8 + F.str * 0.2), scale: 0.42 + (kg - F.kg[0]) / (F.kg[1] - F.kg[0]) * 0.3 + (F.rar === 'Legenda' ? .1 : 0),
      state: 'swim', scared: 0, ph: rand(0, 6), baseY: 0,
    });
    const f = this.fish[this.fish.length - 1]; f.baseY = f.y;
  },
  update(dt) {
    if (menuOpen) return;
    this.t += dt; advanceTime(dt * 1.2); ambientUpdate(dt, this.loc === 'situ' ? 'perahu_situ' : 'perahu'); windUpdate(dt, 'leaf');
    const tip = this.rodTip();
    // ---- ikan berenang
    for (const f of this.fish) {
      if (f === this.target && (this.state === 'fight' || this.state === 'bite')) continue;
      f.ph += dt; f.scared = Math.max(0, f.scared - dt);
      if (f.state === 'approach' && this.hook && this.state === 'sink') {
        const dx = this.hook.x - f.x, dy = this.hook.y - f.y, d = Math.hypot(dx, dy);
        f.vx = dx / d * 70; f.x += dx / d * 70 * dt; f.y += dy / d * 70 * dt;
        if (d < 16) { this.state = 'bite'; this.target = f; this.biteT = 0.85 - G.upg.bait * 0.0 + 0.15; f.state = 'bite'; sfx('bite'); }
      } else {
        if (f.state === 'approach') f.state = 'swim';
        f.x += f.vx * dt * (f.scared > 0 ? 2.5 : 1);
        f.y = f.baseY + Math.sin(f.ph * 1.3) * 8;
        if (Math.random() < dt * 0.15) f.vx *= -1;
        if (f.x < -80 || f.x > W + 80) f.dead = true;
        // tertarik umpan?
        if (this.state === 'sink' && this.hook && f.scared <= 0) {
          const d = dist(f.x, f.y, this.hook.x, this.hook.y);
          if (d < 120 + G.upg.bait * 30 && Math.random() < dt * (0.55 + G.upg.bait * 0.3) * (isRaining() ? 1.5 : 1) && !this.fish.some(o => o.state === 'approach')) f.state = 'approach';
        }
      }
    }
    this.fish = this.fish.filter(f => !f.dead);
    while (this.fish.length < 16) this.spawn(false);

    // ---- state machine
    const camTarget = this.hook ? clamp(this.hook.y - 300, 0, WORLD_H - H) : 0;
    if (this.state === 'idle') {
      this.cam += (0 - this.cam) * Math.min(1, dt * 3);
      if (hit('q')) {
        if (this.loc === 'situ') goto('situ', () => { P.x = SITU.boat.x; P.y = SITU.boat.y; P.dir = 'down'; });
        else goto('dermaga', () => { P.x = DERMAGA.boat.x; P.y = DERMAGA.boat.y + 30; P.dir = 'down'; });
        return;
      }
      // jalankan perahu
      let mv = 0; if (down('a', 'arrowleft')) mv -= 1; if (down('d', 'arrowright')) mv += 1;
      if (mv) BOAT.face = mv;
      BOAT.vx += (mv * 170 - BOAT.vx) * Math.min(1, dt * 3);
      BOAT.x = clamp(BOAT.x + BOAT.vx * dt, 90, W - 90);
      if (Math.abs(BOAT.vx) > 40 && Math.random() < dt * 5) this.addFx('ripple', BOAT.x - BOAT.face * 150, WATER_Y - 22, 0.55);
      if (hit(' ')) {
        if (G.cooler.length >= coolerMax()) { toast('🧊 Cooler penuh! Kembali (Q) dan jual ikan.'); }
        else { this.state = 'charge'; this.power = 0; this.powDir = 1; BOAT.vx = 0; }
      }
    } else if (this.state === 'charge') {
      this.power += this.powDir * dt * 1.4;
      if (this.power > 1) { this.power = 1; this.powDir = -1; } if (this.power < 0) { this.power = 0; this.powDir = 1; }
      if (!keys[' ']) { this.state = 'cast'; this.castT = 0; sfx('cast'); }
    } else if (this.state === 'cast') {
      this.castT += dt;
      if (this.castT > 0.32 && !this.hook) {
        const lx = BOAT.face < 0 ? clamp(tip.x - 120 - this.power * 760, 50, tip.x - 60) : clamp(tip.x + 120 + this.power * 760, tip.x + 60, W - 50);
        this.hook = { x: tip.x, y: tip.y, sx: tip.x, sy: tip.y, lx, t: 0, fly: true };
      }
      if (this.hook && this.hook.fly) {
        const h = this.hook; h.t += dt / 0.7; const t = Math.min(1, h.t);
        h.x = h.sx + (h.lx - h.sx) * t; h.y = h.sy + (WATER_Y - h.sy) * t - Math.sin(t * Math.PI) * 120;
        if (t >= 1) { h.fly = false; this.state = 'sink'; this.addFx('splash', h.x, WATER_Y - 30, 1); sfx('splash'); }
      }
    } else if (this.state === 'sink') {
      const h = this.hook, md = maxDepth();
      const sinkSp = down('s', 'arrowdown') ? 190 : 70;
      if (h.y < md) h.y = Math.min(md, h.y + sinkSp * dt);
      if (down('a', 'arrowleft')) h.x -= 120 * dt; if (down('d', 'arrowright')) h.x += 120 * dt;
      h.x = clamp(h.x, 30, W - 30);
      if (down('w', 'arrowup') || down(' ')) { // gulung naik ke perahu
        const dx = tip.x - h.x, dy = WATER_Y - 10 - h.y, d = Math.hypot(dx, dy);
        const sp = 260 * dt;
        if (d < 30) { this.hook = null; this.state = 'idle'; return; }
        h.x += dx / d * Math.min(sp, d); h.y += dy / d * Math.min(sp, d);
      }
      if (h.y >= md - 1 && !this.depthWarned) { this.depthWarned = true; toast('Senar mentok! Upgrade <b>Senar</b> untuk lebih dalam.'); }
      this.cam += (camTarget - this.cam) * Math.min(1, dt * 3);
    } else if (this.state === 'bite') {
      this.biteT -= dt;
      const f = this.target; f.x = this.hook.x + Math.sin(this.t * 40) * 2; f.y = this.hook.y;
      if (hit(' ')) { this.startFight(); }
      else if (this.biteT <= 0) {
        f.state = 'swim'; f.scared = 6; f.vx = (Math.random() < .5 ? -1 : 1) * 60; f.baseY = f.y; this.target = null;
        this.state = 'sink'; toast('Ikannya lepas… sentak lebih cepat (SPASI)!');
      }
      this.cam += (camTarget - this.cam) * Math.min(1, dt * 3);
    } else if (this.state === 'fight') {
      this.fightUpdate(dt);
      this.cam += (camTarget - this.cam) * Math.min(1, dt * 3);
    } else if (this.state === 'caught') {
      this.catchT -= dt;
      if (this.catchT < 0 && hit(' ', 'e')) { this.catchCard = null; this.state = 'idle'; this.hook = null; }
    }
    // fx
    for (const fx of this.fx) fx.t += dt * 14;
    this.fx = this.fx.filter(fx => fx.t < 8);
    for (const b of this.bubbles) { b.y -= b.s * 14 * dt; if (b.y < WATER_Y + 4) { b.y = WORLD_H; b.x = rand(0, W); } }
  },
  addFx(kind, x, y, s) { this.fx.push({ kind, x, y, s, t: 0 }); },
  startFight() {
    const f = this.target; this.state = 'fight'; f.state = 'hooked';
    this.tension = 25; this.stamina = FISH[f.type].sta * (0.8 + f.kg / FISH[f.type].kg[1] * 0.4); this.staminaMax = this.stamina;
    this.thrash = 0; this.thrashT = rand(0.8, 2); this.slack = 0; this.depthWarned = false;
    sfx('strike'); toast(`🎣 Strike! Tahan <b>SPASI</b> untuk gulung, lepas kalau tegang!`, 2500);
  },
  fightUpdate(dt) {
    const f = this.target, F = FISH[f.type], h = this.hook;
    const bx = BOAT.x + BOAT.face * 90, by = WATER_Y + 12;
    this.thrashT -= dt;
    if (this.thrashT <= 0) { this.thrash = this.thrash ? 0 : 1; this.thrashT = this.thrash ? rand(0.6, 1.4) : rand(1, 2.4); if (this.thrash) this.addFx('ripple', h.x, Math.max(WATER_Y, h.y) - 40, .6); }
    const st = clamp(this.stamina / this.staminaMax, 0.25, 1);
    const pull = F.str * st * (this.thrash ? 2.1 : 1) * (1 + f.kg / F.kg[1] * 0.3);
    const rodK = 1 - G.upg.rod * 0.13;
    const reeling = keys[' '];
    let dx = bx - h.x, dy = by - h.y, d = Math.hypot(dx, dy); dx /= d; dy /= d;
    if (reeling) {
      const sp = (135 + G.upg.rod * 25) * (this.thrash ? 0.35 : 1);
      h.x += dx * sp * dt; h.y += dy * sp * dt;
      this.tension += (14 + pull * 26) * rodK * dt;
      this.stamina -= (this.thrash ? 2.2 : 1.4) * dt;
    } else {
      // ikan menarik menjauh
      const ang = Math.atan2(-dy, -dx) + Math.sin(this.t * 1.7) * 0.9;
      const sp = pull * 36;
      h.x += Math.cos(ang) * sp * dt; h.y += Math.sin(ang) * sp * dt;
      this.tension -= (38 + G.upg.rod * 4) * dt;
      this.stamina -= 0.5 * dt;
    }
    h.x += Math.sin(this.t * 6) * pull * 25 * dt;
    h.x = clamp(h.x, 30, W - 30); h.y = clamp(h.y, WATER_Y + 8, maxDepth() + 80);
    this.tension = clamp(this.tension, 0, 110);
    f.x = h.x; f.y = h.y; f.vx = (bx - h.x) < 0 ? -1 : 1; if (!reeling) f.vx *= -1;
    d = dist(h.x, h.y, bx, by);
    if (this.tension >= 100) return this.lose('💥 Senar putus! Jangan tahan terlalu lama saat ikan meronta.');
    if (h.y >= maxDepth() + 79 && !reeling) this.tension += 30 * dt; // senar habis, tegang
    if (d < 34) return this.land();
  },
  lose(msg) {
    const f = this.target; f.state = 'swim'; f.scared = 8; f.baseY = f.y; f.vx = (Math.random() < .5 ? -1 : 1) * 80;
    this.target = null; this.state = 'idle'; this.hook = null; toast(msg, 2800); sfx('lose');
  },
  land() {
    const f = this.target; this.fish = this.fish.filter(o => o !== f); this.target = null;
    const isNew = !G.dex[f.type];
    const d = G.dex[f.type] = G.dex[f.type] || { n: 0, max: 0 }; d.n++; d.max = Math.max(d.max, f.kg);
    G.cooler.push({ type: f.type, kg: +f.kg.toFixed(2) }); missionProgress('catch', f.type, 1); tutCheck();
    this.state = 'caught'; this.catchT = 0.6; this.catchCard = { f, isNew, t: 0 };
    this.addFx('splash', BOAT.x + BOAT.face * 90, WATER_Y - 30, 1); sfx('catch'); save();
  },
  draw() {
    const cam = Math.round(this.cam);
    ctx.save(); ctx.translate(0, -cam);
    // langit + permukaan + penampang bawah air (gambar perahu)
    // air dalam: gradasi dasar
    let g = ctx.createLinearGradient(0, WATER_Y, 0, WORLD_H);
    g.addColorStop(0, '#004a7a'); g.addColorStop(0.4, '#002d52'); g.addColorStop(0.75, '#011c36'); g.addColorStop(1, '#010e1e');
    ctx.fillStyle = g; ctx.fillRect(0, WATER_Y, W, WORLD_H - WATER_Y);
    // cahaya matahari bawah air (bagian atas gambar air dalam)
    const rayH = 520;
    ctx.drawImage(IMG.dalam, 14, 24, 1554, 230, 0, WATER_Y - 4, W, rayH);
    g = ctx.createLinearGradient(0, WATER_Y + rayH - 200, 0, WATER_Y + rayH);
    g.addColorStop(0, 'rgba(0,45,82,0)'); g.addColorStop(1, '#002d52');
    ctx.fillStyle = g; ctx.fillRect(0, WATER_Y + rayH - 200, W, 200);
    // langit + permukaan air (gambar perahu, hanya bagian atas)
    if (this.loc === 'situ') drawTOD('situ_siang', 'situ_sore', 'situ_malam', 0, 120, 1672, 350, 0, 0, W, 268);
    else drawTOD('perahu', 'perahu_sore', 'perahu_malam', 0, 0, 920, 196, 0, 0, W, 196 * PS);
    drawWater(this.loc === 'situ' ? 'perahu_situ' : 'perahu');
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, WATER_Y); ctx.clip(); drawWind(); ctx.restore(); drawRain(WATER_Y); if (tod().malam < 0.5 && !isRaining()) drawBirds();
    // dasar waduk (bagian bawah gambar air dalam)
    const sbH = 330, sbY = WORLD_H - sbH;
    ctx.drawImage(IMG.dalam, 14, 250, 1554, 256, 0, sbY, W, sbH);
    g = ctx.createLinearGradient(0, sbY, 0, sbY + 140); g.addColorStop(0, '#011c36'); g.addColorStop(1, 'rgba(1,28,54,0)');
    ctx.fillStyle = g; ctx.fillRect(0, sbY, W, 140);
    // makin dalam makin gelap
    g = ctx.createLinearGradient(0, WATER_Y + 300, 0, WORLD_H);
    g.addColorStop(0, 'rgba(0,8,20,0)'); g.addColorStop(1, 'rgba(0,8,20,.45)');
    ctx.fillStyle = g; ctx.fillRect(0, WATER_Y + 300, W, WORLD_H - WATER_Y - 300);
    // gelembung
    ctx.fillStyle = 'rgba(180,230,255,.35)';
    for (const b of this.bubbles) { ctx.beginPath(); ctx.arc(b.x, b.y, b.s, 0, 7); ctx.fill(); }
    drawUnderwaterLight(cam);
    { const r = rainLevel(); if (r) { ctx.fillStyle = `rgba(20,30,45,${0.22 * r})`; ctx.fillRect(0, WATER_Y, W, WORLD_H - WATER_Y); } }
    { const t = tod(), a = t.sore * 0.15 + t.malam * 0.4; if (a > 0) { ctx.fillStyle = `rgba(0,10,40,${a})`; ctx.fillRect(0, WATER_Y, W, WORLD_H - WATER_Y); } }
    { const t = tod(), o = t.sore * (1 - t.malam) * 0.16; if (o > 0) { const g2 = ctx.createLinearGradient(0, WATER_Y, 0, WATER_Y + 420); g2.addColorStop(0, `rgba(255,140,60,${o})`); g2.addColorStop(1, 'rgba(255,140,60,0)'); ctx.fillStyle = g2; ctx.fillRect(0, WATER_Y, W, 420); } }
    // zona kedalaman
    for (const [y, t] of [[640, 'Dangkal'], [960, 'Sedang'], [1240, 'Dalam']]) label(`— ${t} · ${Math.round((y - WATER_Y) / 30)} m —`, 70, y, 12, 'rgba(160,210,240,.55)', 'left');
    // label spot mancing
    for (const [x, t] of [[W * 0.18, '🐟 Dekat Keramba · nila & mas'], [W * 0.51, '🌊 Tengah · campuran'], [W * 0.83, '🦈 Dekat Tepi · gabus & betok']])
      label(t, x, WATER_Y + 22, 11, 'rgba(220,240,255,.55)');
    // batas senar
    const md = maxDepth();
    ctx.setLineDash([8, 8]); ctx.strokeStyle = 'rgba(255,120,120,.35)'; ctx.beginPath(); ctx.moveTo(0, md + 6); ctx.lineTo(W, md + 6); ctx.stroke(); ctx.setLineDash([]);
    label('batas senar', W - 70, md - 4, 11, 'rgba(255,150,150,.6)');
    // ikan
    for (const f of this.fish) {
      const img = IMG['f_' + f.type], s = f.scale;
      const deep = clamp((f.y - WATER_Y) / (WORLD_H - WATER_Y), 0, 1);
      ctx.save(); ctx.translate(f.x, f.y + Math.sin(f.ph * 8) * (f.state === 'hooked' ? 3 : 0));
      if (f.vx < 0) ctx.scale(-1, 1);
      ctx.rotate(Math.sin(f.ph * 6) * 0.05);
      ctx.globalAlpha = 1 - deep * 0.35;
      { // berenang: badan dibagi irisan, ekor (kiri gambar) bergoyang lebih besar
        const N = 10, sw = img.width / N, sp = f.state === 'hooked' ? 18 : 7 + Math.abs(f.vx) * 0.05;
        for (let i = 0; i < N; i++) {
          const k = Math.pow(1 - i / N, 1.6), off = Math.sin(now * sp + f.ph * 3 - i * 0.55) * 2.4 * k * s * 2;
          ctx.drawImage(img, i * sw, 0, sw + 0.5, img.height, -img.width * s / 2 + i * sw * s, -img.height * s / 2 + off, sw * s + 0.6, img.height * s);
        }
      }
      ctx.restore();
      if (f.state === 'bite') label('!', f.x, f.y - 30, 26, '#ff4d4d');
    }
    // Bambi di perahu (menghadap kiri / ke air)
    const tip = this.rodTip(), sc = 0.72, fl = BOAT.face < 0, by0 = BOAT.y + this.bob();
    // perahu (gambar perahu menghadap kiri; dibalik saat hadap kanan)
    const bim = IMG.boat, bs = 1.25, bw = bim.width * bs, bh = bim.height * bs, bcx = BOAT.x - BOAT.face * 62, bby = by0 + 26;
    const drawBoat = (sy0 = 0) => { ctx.save(); ctx.translate(bcx, bby); if (!fl) ctx.scale(-1, 1);
      ctx.drawImage(bim, 0, sy0, bim.width, bim.height - sy0, -bw / 2, -bh + sy0 * bs, bw, bh - sy0 * bs); ctx.restore(); };
    { const cf = charFilter(); if (cf) ctx.filter = cf; drawBoat(); ctx.filter = 'none'; }
    ctx.save(); ctx.translate(0, by0 - BOAT.y);
    if (this.state === 'idle') drawChar(Math.abs(BOAT.vx) > 20 ? 'walk_' + (fl ? 'left' : 'right') : 'idle', now * 4, BOAT.x, BOAT.y, Math.abs(BOAT.vx) > 20 ? sc : sc * 96 / 109);
    else if (this.state === 'charge') drawChar('cast', 1 + Math.floor(this.power * 2), BOAT.x, BOAT.y, sc, fl);
    else if (this.state === 'cast') drawChar('cast', Math.min(6, 2 + this.castT * 12), BOAT.x, BOAT.y, sc, fl);
    else if (this.state === 'fight') drawChar('reel', 1 + (keys[' '] ? now * 14 : now * 3) % 7, BOAT.x, BOAT.y, sc, fl);
    else if (this.state === 'bite') drawChar('reel', 0, BOAT.x, BOAT.y, sc, fl);
    else if (this.state === 'caught') drawChar('catch', 3 + Math.min(2, this.catchCard.t * 6), BOAT.x, BOAT.y, sc, fl);
    else drawChar('reel', 1, BOAT.x, BOAT.y, sc, fl);
    ctx.restore();
    { const cf = charFilter(); if (cf) ctx.filter = cf; drawBoat(Math.round(IMG.boat.height * 0.62)); ctx.filter = 'none'; } // lambung depan menutupi kaki
    // senar
    if (this.hook && this.state !== 'caught') {
      const h = this.hook; const tight = this.state === 'fight' ? clamp(this.tension / 100, 0, 1) : 0.15;
      const mx = (tip.x + h.x) / 2, my = Math.max(tip.y, h.y) + (1 - tight) * 50 * (h.fly ? 0 : 1);
      ctx.strokeStyle = this.state === 'fight' && this.tension > 75 ? 'rgba(255,90,90,.95)' : 'rgba(255,255,255,.85)';
      ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(tip.x, tip.y); ctx.quadraticCurveTo(mx, my, h.x, h.y); ctx.stroke();
      // pelampung/umpan
      ctx.fillStyle = '#e74c3c'; ctx.beginPath(); ctx.arc(h.x, h.y, 4, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(h.x, h.y - 2, 2, 0, 7); ctx.fill();
      if (this.state === 'sink') { // lingkar jangkauan umpan
        ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.arc(h.x, h.y, 120 + G.upg.bait * 30, 0, 7); ctx.stroke();
      }
    }
    if (this.state === 'bite') label('!', BOAT.x, BOAT.y - 92, 34, '#ff4d4d');
    // efek
    for (const fx of this.fx) {
      const im = IMG[fx.kind], fr = Math.floor(fx.t), sz = 128 * fx.s;
      ctx.drawImage(im, fr * 128, 0, 128, 128, fx.x - sz / 2, fx.y - sz / 2, sz, sz);
    }
    ctx.restore();
    this.drawUI();
  },
  drawUI() {
    const tip = this.rodTip();
    if (this.state === 'idle') hint(`<kbd>A</kbd>/<kbd>D</kbd> jalankan perahu · <kbd>SPASI</kbd> tahan & lepas untuk melempar · <kbd>Q</kbd> ${this.loc === 'situ' ? 'ke tepi situ' : 'ke dermaga'}`);
    else if (this.state === 'charge') {
      hint('Lepas <kbd>SPASI</kbd> untuk melempar!');
      roundRect(BOAT.x - 90, BOAT.y - 130, 180, 18, 6, 'rgba(0,0,0,.6)', '#fff');
      const gr = ctx.createLinearGradient(BOAT.x - 88, 0, BOAT.x + 88, 0); gr.addColorStop(0, '#2ecc71'); gr.addColorStop(1, '#e74c3c');
      ctx.fillStyle = gr; ctx.fillRect(BOAT.x - 87, BOAT.y - 127, 174 * this.power, 12);
      label('JAUH', BOAT.x + 110, BOAT.y - 121, 11);
    } else if (this.state === 'sink') hint('<kbd>A</kbd>/<kbd>D</kbd> geser umpan · <kbd>S</kbd> turun cepat · <kbd>W</kbd> gulung naik · tunggu ikan menyambar!');
    else if (this.state === 'bite') hint('<kbd>SPASI</kbd> SENTAK SEKARANG!');
    else if (this.state === 'fight') {
      hint('Tahan <kbd>SPASI</kbd> gulung · lepas saat merah / ikan meronta');
      const x = W - 70, y = 140, h = 360;
      roundRect(x - 6, y - 6, 42, h + 12, 8, 'rgba(0,0,0,.65)', '#fff');
      const g = ctx.createLinearGradient(0, y + h, 0, y); g.addColorStop(0, '#2ecc71'); g.addColorStop(0.65, '#f1c40f'); g.addColorStop(1, '#e74c3c');
      ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(x, y, 30, h);
      const tv = clamp(this.tension / 100, 0, 1);
      ctx.fillStyle = g; ctx.fillRect(x, y + h * (1 - tv), 30, h * tv);
      label('TEGANG', x + 15, y - 20, 13); label(Math.round(this.tension) + '%', x + 15, y + h + 22, 14, tv > .8 ? '#ff6b6b' : '#fff');
      // stamina ikan
      const f = this.target;
      roundRect(W / 2 - 160, 128, 320, 44, 8, 'rgba(0,0,0,.65)', '#fff');
      label(`${FISH[f.type].name}${this.thrash ? ' — MERONTA!' : ''}`, W / 2, 142, 15, this.thrash ? '#ff6b6b' : '#ffd76a');
      ctx.fillStyle = '#444'; ctx.fillRect(W / 2 - 150, 155, 300, 9);
      ctx.fillStyle = '#3498db'; ctx.fillRect(W / 2 - 150, 155, 300 * clamp(this.stamina / this.staminaMax, 0, 1), 9);
    } else if (this.state === 'caught') hint('<kbd>SPASI</kbd> lanjut mancing');
    else hint(null);
    // kedalaman
    if (this.hook && !this.hook.fly) label(`Kedalaman: ${Math.max(0, Math.round((this.hook.y - WATER_Y) / 30))} m`, 20, H - 60, 16, '#bfe6ff', 'left');
    // kartu tangkapan
    if (this.catchCard) {
      const c = this.catchCard; c.t += 1 / 60; const F = FISH[c.f.type], img = IMG['f_' + c.f.type];
      const s = Math.min(1, c.t * 5);
      ctx.save(); ctx.translate(W / 2, H / 2 - 20); ctx.scale(s, s);
      roundRect(-230, -140, 460, 270, 16, 'rgba(25,14,4,.92)', '#ffd76a');
      if (c.isNew) label('★ JENIS BARU! ★', 0, -115, 18, '#ffd76a');
      ctx.drawImage(img, -img.width * 1.4, -95, img.width * 2.8, img.height * 2.8);
      label(F.name, 0, 65, 30, '#fff');
      label(`${c.f.kg.toFixed(2)} kg · ${F.rar} · ±${rp(fishPrice({ type: c.f.type, kg: c.f.kg }))}`, 0, 100, 16, '#bfe6ff');
      ctx.restore();
    }
  },
};

// ---------------------------------------------------------------- sound (WebAudio kecil)
let AC = null;
// ---------------------------------------------------------------- AUDIO: efek suara & musik latar (dibuat lewat kode, tanpa file)
let MASTER = null, SFXBUS = null, MUSBUS = null, NOISE = null;
const soundOn = () => localStorage.getItem('bambi_sound') !== 'off', musicOn = () => localStorage.getItem('bambi_music') !== 'off';
function audioInit() {
  if (AC) return true;
  try {
    AC = new (window.AudioContext || window.webkitAudioContext)();
    MASTER = AC.createGain(); MASTER.gain.value = 0.9; MASTER.connect(AC.destination);
    SFXBUS = AC.createGain(); SFXBUS.gain.value = 0.8; SFXBUS.connect(MASTER);
    MUSBUS = AC.createGain(); MUSBUS.gain.value = musicOn() ? 0.55 : 0; MUSBUS.connect(MASTER);
    NOISE = AC.createBuffer(1, AC.sampleRate * 1.5, AC.sampleRate); const d = NOISE.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return true;
  } catch (e) { return false; }
}
function tone(freq, t, dur, type = 'triangle', vol = 0.08, bus = SFXBUS, f2 = null) {
  const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(freq, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.05);
}
function noise(t, dur, vol, type = 'lowpass', f0 = 1200, f1 = null, bus = SFXBUS) {
  const src = AC.createBufferSource(), flt = AC.createBiquadFilter(), g = AC.createGain(); src.buffer = NOISE;
  flt.type = type; flt.frequency.setValueAtTime(f0, t); if (f1) flt.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(flt); flt.connect(g); g.connect(bus); src.start(t, Math.random() * 0.5); src.stop(t + dur + 0.05);
}
function sfx(kind) {
  if (!soundOn() || !audioInit()) return;
  try {
    const t = AC.currentTime;
    if (kind === 'cast') { noise(t, 0.35, 0.18, 'bandpass', 2500, 600); tone(700, t, 0.25, 'sine', 0.03, SFXBUS, 300); }
    else if (kind === 'splash') { noise(t, 0.5, 0.35, 'lowpass', 1800, 250); noise(t + 0.05, 0.25, 0.12, 'highpass', 3000, 1500); }
    else if (kind === 'bite') { tone(1320, t, 0.09, 'square', 0.05); tone(1760, t + 0.08, 0.1, 'square', 0.04); }
    else if (kind === 'strike') { noise(t, 0.2, 0.2, 'bandpass', 900, 2500); tone(260, t, 0.18, 'sawtooth', 0.05, SFXBUS, 520); }
    else if (kind === 'catch') { [523, 659, 784, 1046].forEach((f, i) => tone(f, t + i * 0.07, 0.35, 'triangle', 0.07)); noise(t, 0.4, 0.12, 'lowpass', 1500, 300); }
    else if (kind === 'lose') { tone(330, t, 0.45, 'sawtooth', 0.05, SFXBUS, 90); }
    else if (kind === 'coin') { tone(1568, t, 0.12, 'square', 0.04); tone(2093, t + 0.07, 0.25, 'square', 0.04); }
    else if (kind === 'bell') { [1318, 1975, 2637].forEach((f, i) => tone(f, t + i * 0.01, 0.9, 'sine', 0.05 / (i + 1))); }
    else if (kind === 'sizzle') noise(t, 0.6, 0.06, 'highpass', 4000, 6000);
    else if (kind === 'step') noise(t, 0.05, 0.05, 'lowpass', 600);
    else if (kind === 'pop') tone(900, t, 0.08, 'sine', 0.05, SFXBUS, 1400);
  } catch (e) {}
}
// musik: tangga nada pentatonis gaya degung Sunda (kecapi petik + suling)
const DEGUNG = [293.66, 311.13, 369.99, 440.0, 466.16];          // D, Eb, F#, A, Bb — nuansa degung/pelog
const music = { next: 0, step: 0, phrase: [], mood: null };
function degung(i) { const o = Math.floor(i / 5), n = ((i % 5) + 5) % 5; return DEGUNG[n] * Math.pow(2, o); }
function kecapi(f, t, vol) { // petikan: sinus + harmonik, peluruhan cepat
  tone(f, t, 1.4, 'triangle', vol, MUSBUS); tone(f * 2, t, 0.6, 'sine', vol * 0.35, MUSBUS); tone(f * 3.01, t, 0.25, 'sine', vol * 0.12, MUSBUS);
}
function suling(f, t, dur, vol) { // suling: sinus dengan vibrato & napas
  const o = AC.createOscillator(), g = AC.createGain(), lfo = AC.createOscillator(), lg = AC.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(f, t); lfo.frequency.value = 5.2; lg.gain.value = f * 0.012; lfo.connect(lg); lg.connect(o.frequency);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.18); g.gain.setValueAtTime(vol, t + dur - 0.2); g.gain.linearRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(MUSBUS); o.start(t); lfo.start(t); o.stop(t + dur + 0.05); lfo.stop(t + dur + 0.05);
  noise(t, dur * 0.8, vol * 0.08, 'bandpass', f * 2, f * 2, MUSBUS);
}
function musicMood() {
  if (scene === 'title') return 'day';
  if (scene === 'warung' && resto.active) return 'warung';
  return tod().malam > 0.5 ? 'night' : 'day';
}
function musicUpdate() {
  if (!AC || !MUSBUS || scene === 'title') return;
  MUSBUS.gain.setTargetAtTime(musicOn() && !nap ? (isRaining() ? 0.35 : 0.55) : 0, AC.currentTime, 0.4);
  const mood = musicMood(), bpm = mood === 'warung' ? 96 : mood === 'night' ? 62 : 76, beat = 60 / bpm / 2;
  if (music.next < AC.currentTime) music.next = AC.currentTime + 0.1;
  while (music.next < AC.currentTime + 0.6) {
    const t = music.next, st = music.step % 16;
    if (st === 0) { // frasa baru: jalan acak di tangga nada
      let p = 5 + Math.floor(Math.random() * 3); music.phrase = [];
      for (let i = 0; i < 16; i++) { p = clamp(p + [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)], 2, 11); music.phrase.push(p); }
      if (mood !== 'warung' && Math.random() < 0.55) suling(degung(music.phrase[0] + 5), t + beat * 2, beat * 6, 0.035);
    }
    const play = mood === 'night' ? st % 2 === 0 : mood === 'warung' ? true : (st % 4 !== 3);
    if (play) kecapi(degung(music.phrase[st]), t, st % 4 === 0 ? 0.05 : 0.032);
    if (st % 8 === 0) kecapi(degung(music.phrase[st] - 5), t, 0.04);          // nada rendah (gong kecil)
    if (mood === 'warung' && st % 4 === 2) noise(t, 0.06, 0.03, 'highpass', 5000, 5000, MUSBUS);   // ketipung ringan
    music.step++; music.next += beat;
  }
}
// =====================================================================
//  MAIN LOOP
// =====================================================================
let last = 0;
function loop(ts) {
  try { frame(ts); } catch (e) { console.error(e); }
  for (const k in pressed) delete pressed[k];
  requestAnimationFrame(loop);
}
function frame(ts) {
  const dt = clamp((ts - last) / 1000 || 0, 0, 0.05); last = Math.max(last, ts); now += dt;
  if (scene !== 'title') {
    if (hit('escape') && phone.open) phoneBack();
    else if (hit('escape') && menuOpen) closeMenu();
    else if (hit('p') && !menuOpen && !nap && !fadeTo) phoneOpen();
    else if (hit('f') && !menuOpen) menuDex();
    else if (hit('i') && !menuOpen) menuTas();
    else if (hit('n') && !menuOpen && !nap) menuNap();
    if (nap) napUpdate(dt);
    rainUpdate(dt); musicUpdate();
    if (Math.floor(now * 4) !== Math.floor((now - dt) * 4)) { tutCheck(); drawGuide(); }
    if (!fadeTo && !menuOpen && !nap) cookUpdate(dt);
    if (!fadeTo && !nap) {
      if (scene === 'dermaga') dermagaUpdate(dt);
      else if (scene === 'hub') hubUpdate(dt);
      else if (scene === 'warung') warungUpdate(dt);
      else if (scene === 'perahu') fishing.update(dt);
      else if (scene === 'situ') situUpdate(dt);
    }
    ctx.clearRect(0, 0, W, H); ctx.imageSmoothingEnabled = false;
    if (scene === 'dermaga') dermagaDraw();
    else if (scene === 'hub') hubDraw();
    else if (scene === 'warung') warungDraw();
    else if (scene === 'perahu') fishing.draw();
    else if (scene === 'situ') situDraw();
    if (nap) { drawNap(); hint(null); }
    if (menuOpen) hint(null);
    // fade transisi
    if (fadeTo) { fade += dt * 3; if (fade >= 1) { fade = 1; const cb = fadeCb; enterScene(fadeTo); fadeTo = null; if (cb) cb(); } }
    else if (fade > 0) fade = Math.max(0, fade - dt * 3);
    if (fade > 0) { ctx.fillStyle = `rgba(0,0,0,${fade})`; ctx.fillRect(0, 0, W, H); }
    if (Math.floor(now * 4) !== Math.floor((now - dt) * 4)) updateHUD();
    if (scene !== 'perahu' && scene !== 'title' && Math.floor(now / 10) !== Math.floor((now - dt) / 10)) save();
  } else if (loaded === total) {
    ctx.drawImage(IMG.dermaga, 0, 0, W, H);
    drawChar('walk_right', now * 8, ((now * 90) % (W + 200)) - 100, 650, 1.1);
  }
}

function start(g) {
  audioInit(); if (AC && AC.state === 'suspended') AC.resume();
  G = g; $('title').classList.add('hidden'); $('hud').classList.remove('hidden');
  resto.S = null; G.dishPrices = G.dishPrices || {}; G.cookQ = G.cookQ || [];
  for (const d in DISH) G.dishes[d] = G.dishes[d] || 0;
  if (G.bahan && G.bahan.kecap === undefined) G.bahan.kecap = 4;
  G.bahan = G.bahan || { cabai: 4, bawang: 4, kemangi: 3, kunyit: 3, asam: 3, garam: 4 };
  G.recipes = G.recipes || { bakar: true, pepes: true, pindang: true, asin: true, asap: true }; // save lama: resep lama tetap
  if (G.scene === 'hub' || G.scene === 'warung') { scene = 'hub'; P.x = HUB_SPOTS.warung.x; P.y = HUB_SPOTS.warung.y + 8; }
  else if (G.scene === 'situ') { scene = 'situ'; P.x = SITU.halte.x; P.y = SITU.halte.y; }
  else { scene = 'dermaga'; P.x = 300; P.y = 650; }
  if (!G.weather || G.weather.day !== G.day || !G.today || G.today.day !== G.day) rollDay();
  if (G.tut === undefined) G.tut = -1;            // save lama: tanpa tutorial
  G.stars = G.stars || starsOf(G.rep);
  P.dir = 'right'; enterScene(scene);
  setTimeout(() => todayInfo().forEach((m, i) => setTimeout(() => toast(m, 5000), i * 700)), 800);
  toast(`Halo, <b>Bambi</b>! Hari ${G.day} — ${clock(G.minute)} · <b>I</b> tas · <b>N</b> istirahat`, 3500);
}

// ---------------------------------------------------------------- boot
let loaded = 0; const total = Object.keys(toLoad).length;
for (const k in toLoad) {
  const im = new Image();
  im.onload = () => {
    IMG[k] = im; loaded++;
    $('loading').textContent = `Memuat aset... ${loaded}/${total}`;
    if (loaded === total) {
      buildTintedFish(); buildDishIcons();
      $('loading').textContent = '';
      if (load()) $('btn-continue').classList.remove('hidden');
      if ([1, 2, 3].some(i => readSlot(i))) $('btn-slots').classList.remove('hidden');
    }
  };
  im.onerror = () => { $('loading').textContent = 'Gagal memuat: ' + toLoad[k] + ' (jalankan lewat server lokal)'; };
  im.src = toLoad[k];
}
// =====================================================================
//  HP BAMBI (tombol P): Simpan, Galeri Ikan, Tas, Resep, Cuaca, Peta, Pengaturan
// =====================================================================
const SLOT_KEY = i => 'bambi_slot_' + i;
const SCENE_NAME = { dermaga: 'Dermaga Saguling', hub: 'Pasar & Warung', warung: 'Dalam Warung', situ: 'Situ Datar Buana', perahu: 'Danau' };
function readSlot(i) { try { return JSON.parse(localStorage.getItem(SLOT_KEY(i))); } catch (e) { return null; } }
function slotInfo(g) { return g ? `Hari ${g.day} · ${clock(g.minute)} · ${rp(g.money)} · ${SCENE_NAME[g.scene] || ''}` : 'Kosong'; }
function loadGame(g) {
  if (!g) return; phoneClose(); closeMenu(); g.servedToday = g.servedToday || false;
  fadeTo = null; fade = 0; nap = null; start(JSON.parse(JSON.stringify(g))); toast('📂 Simpanan dimuat', 2500);
}
const phone = { open: false, stack: [] };
const APPS = [
  { id: 'save', name: 'Simpan', ic: '💾', bg: '#2e86c1' }, { id: 'gallery', name: 'Galeri Ikan', ic: '🐟', bg: '#16a085' },
  { id: 'tas', name: 'Tas', ic: '🎒', bg: '#d35400' }, { id: 'resep', name: 'Resep', ic: '📜', bg: '#8e5a2b' },
  { id: 'cuaca', name: 'Cuaca', ic: '🌦️', bg: '#5d6d7e' }, { id: 'peta', name: 'Peta', ic: '🗺️', bg: '#27ae60' },
  { id: 'misi', name: 'Misi', ic: '📋', bg: '#c0392b' },
  { id: 'setting', name: 'Pengaturan', ic: '⚙️', bg: '#7f8c8d' },
];
function phoneOpen() { if (scene === 'title') return; phone.open = true; menuOpen = true; hint(null); phone.stack = []; phoneShow('home'); $('phone').classList.remove('hidden'); sfx('bite'); }
function phoneClose() { if (!phone.open) return; phone.open = false; menuOpen = false; $('phone').classList.add('hidden'); save(); }
function phoneBack() { if (phone.stack.length > 1) { phone.stack.pop(); const v = phone.stack.pop(); phoneShow(v.id, v.arg); } else phoneClose(); }
function phoneShow(id, arg) {
  phone.stack.push({ id, arg }); $('ph-time').textContent = clock(G.minute);
  const sc = $('phone-screen'); sc.innerHTML = ''; sc.className = id === 'home' ? '' : 'app'; sc.scrollTop = 0;
  const h = t => sc.append(el('div', { class: 'ph-h' }, t));
  const card = html => { const c = el('div', { class: 'ph-card', html }); sc.append(c); return c; };
  const btn = (label, cls, fn, dis) => { const b = el('button', { class: 'ph-btn ' + (cls || '') }, label); b.onclick = fn; if (dis) b.disabled = true; return b; };
  if (id === 'home') {
    sc.append(el('div', { class: 'ph-hello', html: `<b>Halo, Bambi!</b><div>Hari ${G.day} · ${clock(G.minute)} · ${isRaining() ? '🌧️ hujan' : '☀️ cerah'}</div><div>💰 ${rp(G.money)} · 🧊 ${G.cooler.length}/${coolerMax()} ikan</div>` }));
    const g = el('div', { class: 'ph-grid' });
    for (const a of APPS) { const d = el('div', { class: 'ph-app', html: `<div class="ic" style="background:${a.bg}">${a.ic}</div>${a.name}` }); d.onclick = () => { sfx('cast'); phoneShow(a.id); }; g.append(d); }
    sc.append(g);
  } else if (id === 'save') {
    h('💾 Simpan Permainan');
    card(`<div class="sub">Simpan otomatis aktif (tiap pindah lokasi & tiap 10 detik). Gunakan slot untuk menyimpan cadangan.</div>`);
    for (let i = 1; i <= 3; i++) {
      const g = readSlot(i), c = card(`<b>Slot ${i}</b><div class="sub">${slotInfo(g)}${g && g.savedAt ? ' · disimpan ' + new Date(g.savedAt).toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' }) : ''}</div>`);
      const r = el('div', { class: 'ph-row', style: 'margin-top:8px' });
      r.append(btn('Simpan di sini', 'green', () => {
        if (g && !confirm(`Timpa Slot ${i}?`)) return;
        if (scene === 'perahu' || resto.active) { toast('Simpan di darat & saat warung tidak sedang buka ya'); return; }
        localStorage.setItem(SLOT_KEY(i), JSON.stringify({ ...G, savedAt: Date.now() })); sfx('catch'); toast(`💾 Tersimpan di Slot ${i}`); phone.stack.pop(); phoneShow('save');
      }));
      r.append(btn('Muat', '', () => { if (confirm(`Muat Slot ${i}? Progres yang belum disimpan akan hilang.`)) loadGame(g); }, !g));
      r.append(btn('Hapus', 'red', () => { if (confirm(`Hapus Slot ${i}?`)) { localStorage.removeItem(SLOT_KEY(i)); phone.stack.pop(); phoneShow('save'); } }, !g));
      c.append(r);
    }
  } else if (id === 'gallery') {
    const all = Object.keys(FISH), got = all.filter(k => G.dex[k]);
    h('🐟 Galeri Ikan'); card(`Tertangkap <b>${got.length}/${all.length}</b> jenis${got.length === all.length ? ' 🏆 Lengkap!' : ''}`);
    const g = el('div', { class: 'ph-fish' });
    for (const k of all) {
      const d = G.dex[k], c = el('div', { class: d ? '' : 'unk', html: `<img src="${toLoad['f_' + k]}"><b>${d ? FISH[k].name.replace('Ikan ', '') : '???'}</b><br><span class="tag t-${FISH[k].rar}">${FISH[k].rar}</span>` });
      c.onclick = () => phoneShow('fish', k); g.append(c);
    }
    sc.append(g);
  } else if (id === 'fish') {
    const k = arg, F = FISH[k], d = G.dex[k];
    const lok = F.rain ? (F.rain === 'situ' ? 'Situ Datar Buana' : 'Waduk Saguling') + ' · <b>hanya saat hujan</b> 🌧️' : [F.w ? 'Waduk Saguling' : '', SITU_FISH[k] ? 'Situ Datar Buana' : ''].filter(Boolean).join(' & ');
    const dalam = F.zone[0] < 500 ? 'Dangkal' : F.zone[0] < 800 ? 'Sedang' : 'Dalam';
    h(d ? F.name : '??? (belum tertangkap)');
    sc.append(el('div', { class: 'ph-card ph-big' + (d ? '' : ' ph-fish'), html: `<div class="${d ? '' : 'unk'}"><img src="${toLoad['f_' + k]}"></div>
      <div class="ph-stat"><div>⭐ ${F.rar}</div><div>📍 ${dalam}</div><div>💰 ±${rp(F.price)}</div><div>⚖️ ${F.kg[0]}–${F.kg[1]} kg</div>
      <div>🎣 Tertangkap: ${d ? d.n : 0}</div><div>🏅 Terberat: ${d ? d.max.toFixed(2) + ' kg' : '-'}</div></div>
      <div class="sub" style="margin-top:8px">Lokasi: ${lok || '-'}</div>
      <div class="sub">Bisa dimasak: ${Object.keys(DISH).filter(x => DISH[x].fish.includes(k)).map(x => DISH[x].name).join(', ') || 'tidak — jual mentah'}</div>` }));
  } else if (id === 'tas') { phoneClose(); menuTas(); }
  else if (id === 'resep') {
    h('📜 Resep Warung');
    for (const d in DISH) {
      const own = G.recipes[d], n = own ? canMake(d) : 0;
      card(`<div class="ph-row"><img src="${DISH_ICON[d].src}" style="width:56px;height:26px;object-fit:contain;${own ? '' : 'filter:grayscale(1);opacity:.5'}"><b>${DISH[d].name}</b> ${own ? (n ? `<span class="tag" style="background:#27ae60">bisa ${n}</span>` : '') : '🔒'}</div>
        <div class="sub">${DISH[d].fish.length ? 'Ikan: ' + DISH[d].fish.map(t => FISH[t].name.replace('Ikan ', '')).join('/') + ' · ' : 'Tanpa ikan · '}${RESEP[d].bahan.map(b => BAHAN[b].name).join(', ')}</div>`);
    }
  } else if (id === 'cuaca') {
    h('🌦️ Cuaca');
    const w = G.weather || {};
    card(`<div style="font-size:42px;text-align:center">${isRaining() ? '🌧️' : w.rain ? '⛅' : '☀️'}</div><div style="text-align:center"><b>${isRaining() ? 'Sedang hujan' : 'Hari ini'}</b></div>
      <div class="sub" style="text-align:center">${w.rain ? `Hujan jam ${clock(w.start)}–${clock(w.end)}` : 'Cerah sepanjang hari'}</div>`);
    card(`<b>Tips hujan</b><div class="sub">Saat hujan ikan lebih cepat menyambar & ikan langka lebih sering. Ikan khusus: <b>Betutu Emas</b> (Saguling) dan <b>Ikan Mas Merah</b> (Situ).</div>`);
  } else if (id === 'peta') {
    h('🗺️ Peta');
    const here = scene === 'perahu' ? (fishing.loc === 'situ' ? 'situ' : 'dermaga') : scene;
    const L = [['dermaga', '⛵ Dermaga Saguling', 'Mancing ikan waduk & ikan langka di kedalaman. Jalan ke kanan → pasar.'],
      ['hub', '🏪 Pasar & Warung', 'Lapak Ikan Segar, Toko Bumbu & Resep, Warung Sambelan Sunda, Halte bus.'],
      ['situ', '🌿 Situ Datar Buana', 'Naik bus dari halte pasar (Rp 5.000, s/d 17:00). Ikan mas & nila melimpah.']];
    for (const [k, t, d] of L) card(`<b>${t}</b> ${here === k || (k === 'hub' && here === 'warung') ? '<span class="tag" style="background:#e67e22">kamu di sini</span>' : ''}<div class="sub">${d}</div>`);
  } else if (id === 'misi') {
    h('📋 Misi & Warung');
    card(`<b>Warung Sambelan Sunda</b><div style="font-size:20px;color:#d4ac0d">${starTxt(G.stars || 1)}</div><div class="sub">Reputasi ${G.rep}${(G.stars || 1) < 5 ? ` · bintang berikutnya di ${STAR_REP[(G.stars || 1) + 1]}` : ' · Warung Terkenal Saguling 🏆'}</div>`);
    if (G.tut >= 0) card(`<b>🎓 Tutorial ${G.tut + 1}/${TUT.length}</b><div class="sub">${TUT[G.tut][0]}</div>`);
    for (const m of G.missions || []) card(`${m.done ? '✅' : '▫️'} <b>${missionText(m)}</b><div class="sub">${m.type === 'earn' ? rp(m.got) + ' / ' + rp(m.n) : m.got + ' / ' + m.n} · hadiah ${rp(m.reward)}</div>`);
    todayInfo().forEach(t => card(`<div class="sub">${t}</div>`));
  } else if (id === 'setting') {
    h('⚙️ Pengaturan');
    const on = localStorage.getItem('bambi_sound') !== 'off';
    const c1 = card(`<b>Suara efek</b><div class="sub">${on ? 'Menyala' : 'Mati'}</div>`);
    c1.append(btn(on ? '🔇 Matikan' : '🔊 Nyalakan', '', () => { localStorage.setItem('bambi_sound', on ? 'off' : 'on'); phone.stack.pop(); phoneShow('setting'); }));
    const mon = musicOn();
    const cm = card(`<b>Musik latar</b><div class="sub">${mon ? 'Menyala (kecapi & suling gaya degung)' : 'Mati'}</div>`);
    cm.append(btn(mon ? '🔇 Matikan musik' : '🎵 Nyalakan musik', '', () => { localStorage.setItem('bambi_music', mon ? 'off' : 'on'); phone.stack.pop(); phoneShow('setting'); }));
    const c2 = card(`<b>Kembali ke layar judul</b><div class="sub">Progres tersimpan otomatis.</div>`);
    c2.append(btn('🏠 Layar judul', '', () => { save(); location.reload(); }));
    const c3 = card(`<b>Mulai ulang dari awal</b><div class="sub">Simpan otomatis dihapus. Slot simpanan tidak ikut terhapus.</div>`);
    c3.append(btn('🗑️ Mulai baru', 'red', () => { if (confirm('Yakin mulai dari awal? Progres simpan otomatis akan hilang.')) { localStorage.removeItem('bambi_save'); location.reload(); } }));
    card(`<div class="sub">Kontrol: WASD jalan · E interaksi · SPASI mancing · I tas · N istirahat · F buku ikan · P HP</div>`);
  }
}
$('ph-back').onclick = phoneBack; $('ph-home').onclick = () => { phone.stack = []; phoneShow('home'); }; $('ph-close').onclick = phoneClose;
$('phone').onclick = e => { if (e.target.id === 'phone') phoneClose(); };
$('hud-phone').onclick = e => { e.stopPropagation(); if (!menuOpen) phoneOpen(); };
// layar judul: muat dari slot
function titleSlots() {
  const box = document.createElement('div'); box.id = 'slot-pick';
  box.style.cssText = 'position:absolute;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:20';
  let html = '<div style="background:#f4f7fc;color:#1e2a44;border-radius:16px;padding:18px 22px;width:420px"><h3 style="margin:0 0 10px">📂 Muat Simpanan</h3>';
  for (let i = 1; i <= 3; i++) { const g = readSlot(i); html += `<div class="ph-card"><b>Slot ${i}</b><div class="sub">${slotInfo(g)}</div><button class="ph-btn" data-slot="${i}" ${g ? '' : 'disabled'} style="margin-top:6px">Muat</button></div>`; }
  html += '<button class="ph-btn red" id="slot-x">Tutup</button></div>';
  box.innerHTML = html; $('wrap').append(box);
  box.querySelectorAll('[data-slot]').forEach(b => b.onclick = () => { if (loaded !== total) return; const g = readSlot(+b.dataset.slot); box.remove(); loadGame(g); });
  $('slot-x').onclick = () => box.remove();
}
$('btn-slots').onclick = titleSlots;
// kontrol sentuh: muncul otomatis di perangkat layar sentuh
(function setupTouch() {
  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (!isTouch) return;
  document.querySelectorAll('#touch button').forEach(b => {
    const k = b.dataset.k;
    const down = e => { e.preventDefault(); if (!keys[k]) pressed[k] = true; keys[k] = true; b.classList.add('on'); audioInit(); };
    const up = e => { e.preventDefault(); keys[k] = false; b.classList.remove('on'); };
    b.addEventListener('pointerdown', down); b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('pointerleave', up);
  });
  setInterval(() => $('touch').classList.toggle('hidden', scene === 'title' || menuOpen), 250);
})();
$('hud-right').onclick = () => { if (scene !== 'title' && !menuOpen) menuTas(); };
$('btn-new').onclick = () => { if (loaded === total) start(newGame()); };
$('btn-continue').onclick = () => { if (loaded === total) { const s = load(); s.servedToday = s.servedToday || false; start(s); } };
requestAnimationFrame(loop);
