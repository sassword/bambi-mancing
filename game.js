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
// RES = berapa piksel layar asli per 1 piksel game (Retina 2×, jendela besar, dst.)
let RES = 1, QCAP = 2.2;   // QCAP: batas resolusi (diturunkan otomatis kalau perangkat berat)
function fit() {
  const s = Math.min(innerWidth / W, innerHeight / H);
  // pakai CSS zoom (bukan transform scale) → teks HTML (dialog, menu) dirender ulang tajam, tidak blur
  const wr = document.getElementById('wrap');
  wr.style.transform = 'none'; wr.style.zoom = s;
  wr.style.left = ((innerWidth - W * s) / 2 / s) + 'px'; wr.style.top = ((innerHeight - H * s) / 2 / s) + 'px';
  const r = Math.min(2.2, QCAP, Math.max(1, Math.round(s * (devicePixelRatio || 1) * 100) / 100));
  if (r !== RES || cv.width !== Math.round(W * r)) { RES = r; cv.width = Math.round(W * r); cv.height = Math.round(H * r); }
}
// kualitas otomatis: rata-rata waktu frame > 22 ms selama ±3 dtk → turunkan resolusi kanvas (tetap tajam, jauh lebih ringan)
const perf = { acc: 0, n: 0 };
function perfWatch(ms) {
  if (document.hidden || ms > 200) return; perf.acc += ms; perf.n++;
  if (perf.n >= 180) { const avg = perf.acc / perf.n; perf.acc = 0; perf.n = 0;
    if (avg > 22 && RES > 1.25) { QCAP = Math.max(1.25, RES - 0.3); fit(); } }
}
addEventListener('resize', fit); fit();
// bulatkan ke piksel layar (bukan piksel game) → gerak halus tapi tetap tajam
const px = v => Math.round(v * RES) / RES;

// Penghalusan otomatis: gambar yang diperbesar tepat 2×/3× tetap tajam (pixel art),
// yang diperkecil / skala pecahan dihaluskan supaya tidak bergerigi.
{
  const raw = ctx.drawImage.bind(ctx);
  ctx.drawImage = function (img, a, b, c, d, e, f, g, h) {
    const sw = arguments.length === 9 ? c : (img.width || 1), dw = arguments.length === 9 ? g : arguments.length === 5 ? c : sw;
    const m = ctx.getTransform(), k = Math.abs(dw / sw) * Math.hypot(m.a, m.b);
    const crisp = k >= 0.99 && Math.abs(k - Math.round(k)) < 0.02;
    ctx.imageSmoothingEnabled = !crisp; if (!crisp) ctx.imageSmoothingQuality = 'high';
    return raw.apply(null, arguments);
  };
}

// ---------------------------------------------------------------- assets
const SPR = { // Bambi HD (assets/bambi_hd) — k = piksel sprite per piksel game
  idle: { w: 132, h: 257, n: 8, ax: 66, k: 2.7128 }, walk_down: { w: 132, h: 257, n: 8, ax: 65, k: 2.7128 }, walk_right: { w: 143, h: 250, n: 8, ax: 73, k: 2.7128 }, walk_left: { w: 146, h: 251, n: 8, ax: 67, k: 2.7128 }, walk_up: { w: 132, h: 258, n: 8, ax: 65, k: 2.7128 }, wave: { w: 146, h: 257, n: 2, ax: 80, k: 2.7128 }, cast: { w: 292, h: 299, n: 7, ax: 167, k: 2.7128 }, reel: { w: 290, h: 247, n: 8, ax: 108, k: 2.7128 }, catch: { w: 213, h: 270, n: 6, ax: 87, k: 2.7128 }, sit: { w: 195, h: 241, n: 1, ax: 109, k: 2.7128 }, sitrod: { w: 252, h: 258, n: 3, ax: 115, k: 2.7128 },
};
const IMG = {};
const toLoad = {
  dermaga: 'assets/bg/dermaga.webp', hub_siang: 'assets/bg/hub_siang.webp?s2', hub_malam: 'assets/bg/hub_malam.webp?s2',
  perahu: 'assets/bg/perahu_noboat.webp', dalam: 'assets/bg/dalam.webp', boat: 'assets/bg/boat.webp',
  bus_img: 'assets/extra/bus.webp', bus_atas: 'assets/extra/bus_atas.webp', bus_atas_malam: 'assets/extra/bus_atas_malam.webp', bus_anim: 'assets/extra/bus_anim.webp', papan_info: 'assets/extra/papan_info.webp', burung: 'assets/extra/burung.webp', kucing: 'assets/extra/kucing.webp', papan_seru: 'assets/extra/papan_seru.webp', bus_anim_m: 'assets/extra/bus_anim_m.webp', situ_siang: 'assets/bg/situ_siang.webp', situ_sore: 'assets/bg/situ_sore.webp', situ_malam: 'assets/bg/situ_malam.webp', pano_siang: 'assets/bg/pano_siang.webp', pano_sore: 'assets/bg/pano_sore.webp', pano_malam: 'assets/bg/pano_malam.webp', camp_siang: 'assets/bg/camp_siang.webp?k2', pantai_siang: 'assets/bg/pantai_siang.webp?k2', pantai_sore: 'assets/bg/pantai_sore.webp?k2', pantai_malam: 'assets/bg/pantai_malam.webp?k2', pano_pantai_siang: 'assets/bg/pano_pantai_siang.webp', pano_pantai_sore: 'assets/bg/pano_pantai_sore.webp', pano_pantai_malam: 'assets/bg/pano_pantai_malam.webp', camp_sore: 'assets/bg/camp_sore.webp?k2', camp_malam: 'assets/bg/camp_malam.webp?k2', sarangan_siang: 'assets/bg/sarangan_siang.webp', sarangan_sore: 'assets/bg/sarangan_sore.webp', sarangan_malam: 'assets/bg/sarangan_malam.webp', sarangan2_siang: 'assets/bg/sarangan2_siang.webp', sarangan2_sore: 'assets/bg/sarangan2_sore.webp', sarangan2_malam: 'assets/bg/sarangan2_malam.webp', pano_sar_siang: 'assets/bg/pano_sar_siang.webp', pano_sar_sore: 'assets/bg/pano_sar_sore.webp', pano_sar_malam: 'assets/bg/pano_sar_malam.webp',
  dermaga_sore: 'assets/bg/dermaga_sore.webp', dermaga_malam: 'assets/bg/dermaga_malam.webp',
  perahu_sore: 'assets/bg/perahu_sore.webp', perahu_malam: 'assets/bg/perahu_malam.webp', wh_walk_blue: 'assets/warung_hd/walk_blue.webp?b2', wh_walk_hijab: 'assets/warung_hd/walk_hijab.webp?s3', wh_walk_bapak: 'assets/warung_hd/walk_bapak.webp?s3', wh_walk_topi: 'assets/warung_hd/walk_topi.webp?s3', wh_walk_turis: 'assets/warung_hd/walk_turis.webp?s3', wh_walk_anak_sd: 'assets/warung_hd/walk_anak_sd.webp?s3', wh_walk_petani: 'assets/warung_hd/walk_petani.webp?s3', wh_walk_ibu: 'assets/warung_hd/walk_ibu.webp?s3', wh_walk_ujang: 'assets/warung_hd/walk_ujang.webp?s3', titian_kayu: 'assets/extra/titian_kayu.webp', titian_bambu: 'assets/extra/titian_bambu.webp', ujang_mancing: 'assets/warung_hd/ujang_mancing.webp', rakit: 'assets/extra/rakit.webp', rakit_samping: 'assets/extra/rakit_samping.webp',
  waiter: 'assets/warung_hd/waiter.webp', pelayan: 'assets/warung_hd/bambi_pelayan.webp',
  npc_sayur: 'assets/warung_hd/npc_sayur.webp', npc_ikan: 'assets/warung_hd/npc_ikan.webp',
  splash: 'assets/fx/splash.webp', ripple: 'assets/fx/ripple.webp', flow: 'assets/fx/flow.webp', sparkle: 'assets/fx/sparkle.webp',
};
for (const k in SPR) toLoad['b_' + k] = `assets/bambi_hd/${k}.webp?s3`; // ?s3 = gaya seragam Mas Tejo
const WARUNG_SPR = ['basket1','basket2','counter','curtain','cush3','d_esteh','d_teh','f_asap','f_asin','f_bakar','f_goreng','f_lalapan','f_pepes','f_pindang','f_sambal','f_sayurasem','f_sayurlodeh','f_tumiskangkung','heart1','heart2','heart3','lampshade1','lampshade2','lantern1','lantern2','painting','panel2','plant1','plant3','rack','shelf','spark1','spark2','spark3','steam1','steam2','table_vase','ui_menu','wall_batik','wall_weave','win_curtain','f_tahutempe'];
for (const k of WARUNG_SPR) toLoad['w_' + k] = `assets/warung/${k}.webp`;
const WARUNG2 = ['api1', 'api2', 'coin', 'd_bandrek', 'd_cendol', 'd_esjeruk', 'd_kopi', 'masak1', 'masak2', 'masak3', 'masak4', 'panci_isi', 'panci_kosong', 'stove3', 'uap1', 'uap2', 'uap3'];
// (27 Des 2026) cust_1..16, chef_*, kasir_* lama tidak dimuat lagi: pelanggan memakai 8 sprite HD (WALKSHEET 17–24)
for (const k of WARUNG2) toLoad['w_' + k] = `assets/warung2/${k}.webp`;
for (const k of ['dadang', 'euis', 'abah_odo']) toLoad['wc_' + k] = `assets/warung_hd/${k}.webp`;
for (const k of ['dadang_hawu', 'wajan_aduk', 'odo_bakar']) toLoad[k] = `assets/warung_hd/${k}.webp`; // Mang Dadang masak di hawu (tampak belakang) + wajan di lubang tungku // koki & kasir baru
Object.assign(toLoad, { pg_pose: 'assets/pegawai/pose.webp', pg_jalan0: 'assets/pegawai/jalan0.webp', pg_jalan1: 'assets/pegawai/jalan1.webp', pg_jalan2: 'assets/pegawai/jalan2.webp', pg_jalan3: 'assets/pegawai/jalan3.webp', pg_nampan0: 'assets/pegawai/nampan0.webp', pg_nampan1: 'assets/pegawai/nampan1.webp', pg_nampan2: 'assets/pegawai/nampan2.webp', pg_nampan3: 'assets/pegawai/nampan3.webp',
  tr_depan: 'assets/kafe/turis/turis_depan.webp', tr_belakang: 'assets/kafe/turis/turis_belakang.webp', tr_samping: 'assets/kafe/turis/turis_samping.webp', tw_walk0: 'assets/kafe/turis/walk_turis0.webp?s3', tw_walk1: 'assets/kafe/turis/walk_turis1.webp?s3', tw_walk2: 'assets/kafe/turis/walk_turis2.webp?s3', tw_walk3: 'assets/kafe/turis/walk_turis3.webp?s3', tw_walk4: 'assets/kafe/turis/walk_turis4.webp?s3', tw_walk5: 'assets/kafe/turis/walk_turis5.webp?s3',
  kafe_bg: 'assets/bg/kafe_bg.webp', warung_bg: 'assets/bg/warung_bg.webp', warung_fg: 'assets/bg/warung_fg.webp', meja_set: 'assets/warung_hd/meja_set.webp', meja_depan: 'assets/warung_hd/meja_depan.webp', pelanggan_duduk: 'assets/warung_hd/pelanggan_duduk.webp' });
// versi HD (3x, dipertajam) untuk tampilan dalam warung
for (const k of WARUNG_SPR.concat(WARUNG2)) toLoad['wh_' + k] = `assets/warung_hd/${k}.webp`;
// Bambi di warung: Riku 4 arah (diam/jalan) dari Complete Asset Pack
const RIKU = {}; // (Riku paket lama tidak dipakai lagi: diganti sprite pelayan lengkap)
for (const k in RIKU) toLoad['r_' + k] = `assets/warung_hd/r_${k}.webp`;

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
  // ikan musiman khas Sunda (hanya muncul di musim tertentu — lihat MUSIM)
  paray:     { name: 'Ikan Paray', rar: 'Umum',   price: 5000,  kg: [0.05, 0.2], str: 0.7, sta: 4,  zone: [290, 560],   w: 16, situW: 14, season: ['halodo'] },
  beunteur:  { name: 'Ikan Beunteur', rar: 'Umum', price: 4000, kg: [0.05, 0.25], str: 0.7, sta: 4, zone: [290, 600],  w: 0,  situW: 16, season: ['halodo', 'pancaroba'] },
  lalawak:   { name: 'Ikan Lalawak', rar: 'Sedang', price: 20000, kg: [0.4, 1.5], str: 1.3, sta: 8, zone: [500, 950],   w: 9,  situW: 6, season: ['ngijih', 'pancaroba'] },
  kancra:    { name: 'Kancra Bodas', rar: 'Legenda', price: 150000, kg: [1.5, 5.0], str: 2.5, sta: 14, zone: [800, 1250], w: 0, situW: 1.1, season: ['ngijih'] },
  // ikan laut (hanya di Pantai Palangpang, Geopark Ciletuh) — bobot 'laut'
  baronang:  { name: 'Ikan Baronang', rar: 'Umum',   price: 14000, kg: [0.2, 0.9], str: 1.0, sta: 5,  zone: [290, 650],  w: 0, laut: 22 },
  tongkol:   { name: 'Ikan Tongkol',  rar: 'Umum',   price: 16000, kg: [0.5, 2.5], str: 1.4, sta: 7,  zone: [290, 700],  w: 0, laut: 20 },
  cumi:      { name: 'Cumi-cumi',     rar: 'Umum',   price: 22000, kg: [0.1, 0.6], str: 0.9, sta: 5,  zone: [300, 720],  w: 0, laut: 14 },
  kakap:     { name: 'Kakap Merah',   rar: 'Sedang', price: 32000, kg: [0.8, 4.0], str: 1.6, sta: 9,  zone: [500, 1000], w: 0, laut: 14 },
  layur:     { name: 'Ikan Layur',    rar: 'Sedang', price: 20000, kg: [0.3, 1.5], str: 1.2, sta: 6,  zone: [600, 1020], w: 0, laut: 11 },
  kakatua:   { name: 'Ikan Kakatua',  rar: 'Sedang', price: 26000, kg: [0.5, 2.0], str: 1.3, sta: 7,  zone: [350, 820],  w: 0, laut: 10 },
  kerapu:    { name: 'Kerapu Macan',  rar: 'Langka', price: 48000, kg: [1.0, 5.0], str: 2.0, sta: 11, zone: [820, 1260], w: 0, laut: 6 },
  kuwe:      { name: 'Ikan Kuwe (GT)', rar: 'Langka', price: 62000, kg: [2.0, 8.0], str: 2.4, sta: 13, zone: [500, 1100], w: 0, laut: 4.5 },
  lobster:   { name: 'Lobster Pasir', rar: 'Langka', price: 95000, kg: [0.3, 1.5], str: 1.5, sta: 9,  zone: [1050, 1320], w: 0, laut: 3.5 },
  layaran:   { name: 'Ikan Layaran',  rar: 'Legenda', price: 260000, kg: [8, 25], str: 2.8, sta: 16, zone: [400, 1000], w: 0, laut: 1 },
  // ikan Telaga Sarangan (bobot 'sar') — sementara memakai sprite ikan lain yang diwarnai, sampai sprite asli (opsional) ada
  mujair:  { name: 'Ikan Mujair', rar: 'Umum',   price: 8000,  kg: [0.2, 0.8], str: 1.0, sta: 5,  zone: [300, 720],   w: 0, sar: 26, base: 'nila', opt: true, tint: 'brightness(.7) saturate(.85) hue-rotate(12deg)' },
  wader:   { name: 'Ikan Wader', rar: 'Umum',    price: 5000,  kg: [0.03, 0.15], str: 0.7, sta: 4, zone: [290, 560],  w: 0, sar: 22, base: 'nilem', opt: true, tint: 'brightness(1.15) saturate(.55) contrast(1.1)' },
  lele:    { name: 'Ikan Lele', rar: 'Sedang',   price: 16000, kg: [0.3, 1.6], str: 1.4, sta: 8,  zone: [700, 1150],  w: 0, sar: 14, base: 'patin', opt: true, tint: 'brightness(.55) saturate(.6) sepia(.3)' },
  sidat:   { name: 'Ikan Sidat', rar: 'Langka',  price: 85000, kg: [0.5, 3.0], str: 2.2, sta: 12, zone: [950, 1300],  w: 0, sar: 5, base: 'layur', opt: true, tint: 'sepia(.7) brightness(.55) saturate(1.3)' },
  tombro_kencana: { name: 'Tombro Kencana', rar: 'Legenda', price: 240000, kg: [3.0, 10], str: 2.7, sta: 15, zone: [700, 1250], w: 0, sar: 1.2, base: 'ikan_mas', opt: true, tint: 'sepia(1) saturate(4) hue-rotate(5deg) brightness(1.15)' },
  // ikan sungai Leuwi Hutan Pinus (bobot di LEUWI_FISH) — sprite ikan lain yang diwarnai
  soro:    { name: 'Ikan Soro', rar: 'Sedang', price: 28000, kg: [0.5, 2.5], str: 1.5, sta: 9, zone: [500, 1000], w: 0, base: 'ikan_mas', opt: true, tint: 'hue-rotate(55deg) saturate(.6) brightness(.85)' },
  baung:   { name: 'Ikan Baung', rar: 'Sedang', price: 24000, kg: [0.4, 2.0], str: 1.4, sta: 8, zone: [650, 1150], w: 0, base: 'patin', opt: true, tint: 'brightness(.72) sepia(.45) saturate(.9)' },
  // hutan bakau Bedul, TN Alas Purwo (bobot di KY_FISH / BUBU_LOOT) — 27 Des 2026
  udang_galah:   { name: 'Udang Galah', rar: 'Sedang', price: 30000, kg: [0.08, 0.4], str: 1.0, sta: 6, zone: [300, 700], w: 0, bakau: 1 },
  udang_windu:   { name: 'Udang Windu', rar: 'Umum', price: 16000, kg: [0.03, 0.12], str: 0.8, sta: 4, zone: [300, 600], w: 0, bakau: 1 },
  kepiting:      { name: 'Kepiting Bakau', rar: 'Sedang', price: 38000, kg: [0.3, 1.2], str: 1.3, sta: 7, zone: [300, 700], w: 0, bakau: 1 },
  kakap_putih:   { name: 'Kakap Putih', rar: 'Langka', price: 45000, kg: [1.0, 5.0], str: 1.8, sta: 10, zone: [500, 1000], w: 0, bakau: 1 },
  belanak:       { name: 'Ikan Belanak', rar: 'Umum', price: 9000, kg: [0.2, 0.8], str: 1.0, sta: 5, zone: [290, 640], w: 0, bakau: 1 },
  glodok:        { name: 'Ikan Glodok', rar: 'Umum', price: 3000, kg: [0.02, 0.1], str: 0.7, sta: 3, zone: [290, 500], w: 0, bakau: 1 },
  udang_raksasa: { name: 'Udang Galah Raksasa', rar: 'Legenda', price: 220000, kg: [0.8, 2.0], str: 2.2, sta: 12, zone: [800, 1200], w: 0, bakau: 1, base: 'udang_galah', tint: 'sepia(.5) saturate(2.4) hue-rotate(170deg) brightness(1.1)' },
  kepiting_raja: { name: 'Kepiting Bakau Raja', rar: 'Legenda', price: 250000, kg: [1.5, 3.5], str: 2.0, sta: 12, zone: [800, 1200], w: 0, bakau: 1, base: 'kepiting', tint: 'sepia(1) saturate(3.5) hue-rotate(-20deg) brightness(1.08)' },
  // ikan khusus hujan (hanya muncul saat hujan) — sprite ikan asli diberi warna khusus
  betutu_emas: { name: 'Betutu Emas', rar: 'Legenda', price: 160000, kg: [0.8, 2.2], str: 2.6, sta: 14, zone: [650, 1250], w: 0, rain: 'saguling', base: 'betutu', tint: 'sepia(1) saturate(4) hue-rotate(-12deg) brightness(1.15)' },
  mas_merah:   { name: 'Ikan Mas Merah', rar: 'Langka', price: 55000, kg: [0.8, 2.5], str: 1.8, sta: 10, zone: [450, 900], w: 0, rain: 'situ', base: 'ikan_mas', tint: 'hue-rotate(-38deg) saturate(1.8) brightness(1.05)' },
};
for (const k in FISH) if (!FISH[k].base) toLoad['f_' + k] = `assets/fish/${k}.webp`;
// Pola perlawanan khas tiap ikan + bintang kesulitan (1–5)
const FISH_PAT = {
  tenang: { name: 'Tenang',    ic: '🍃', desc: 'Tarikannya stabil & jarang meronta. Cocok untuk latihan.',                         calm: [1.8, 3.2], burst: [0.5, 1.0], k: 1.7, warn: 0.6 },
  sentak: { name: 'Penyentak', ic: '⚡', desc: 'Diam lalu menyentak keras tiba-tiba. Lepas SPASI begitu muncul tanda ⚠!',           calm: [0.9, 2.0], burst: [0.3, 0.55], k: 3.4, warn: 0.4 },
  ngotot: { name: 'Ngotot',    ic: '💪', desc: 'Merontanya lama & bertenaga. Sabar, gulung sedikit-sedikit di sela rontaannya.',  calm: [1.0, 2.0], burst: [1.4, 2.4], k: 1.9, warn: 0.5 },
  kabur:  { name: 'Penyelam',  ic: '⬇️', desc: 'Saat meronta kabur lurus ke dasar. Biarkan dulu, gulung lagi saat ia berhenti.',  calm: [1.4, 2.6], burst: [1.1, 1.9], k: 1.8, warn: 0.5, dive: true },
  licin:  { name: 'Licin',     ic: '🌀', desc: 'Berbelok zig-zag & sering ganti arah. Gulung pendek-pendek, jangan ditahan lama.', calm: [0.8, 1.5], burst: [0.6, 1.0], k: 2.2, warn: 0.45, zig: true },
};
Object.assign(FISH.nilem, { pat: 'tenang', dif: 1 }); Object.assign(FISH.betok, { pat: 'tenang', dif: 1 }); Object.assign(FISH.tawes, { pat: 'tenang', dif: 1 });
Object.assign(FISH.nila, { pat: 'tenang', dif: 2 }); Object.assign(FISH.red_devil, { pat: 'sentak', dif: 2 });
Object.assign(FISH.ikan_mas, { pat: 'ngotot', dif: 3 }); Object.assign(FISH.patin, { pat: 'kabur', dif: 3 }); Object.assign(FISH.mas_merah, { pat: 'ngotot', dif: 3 });
Object.assign(FISH.gabus, { pat: 'sentak', dif: 4 }); Object.assign(FISH.hampal, { pat: 'kabur', dif: 4 });
Object.assign(FISH.betutu, { pat: 'licin', dif: 5 }); Object.assign(FISH.paray, { pat: 'licin', dif: 2 }); Object.assign(FISH.beunteur, { pat: 'tenang', dif: 1 });
Object.assign(FISH.lalawak, { pat: 'sentak', dif: 3 });
for (const [k, pat, dif] of [['mujair', 'tenang', 2], ['wader', 'licin', 2], ['lele', 'sentak', 3], ['sidat', 'kabur', 4], ['tombro_kencana', 'ngotot', 5]]) Object.assign(FISH[k], { pat, dif });
for (const [k, pat, dif] of [['baronang', 'tenang', 1], ['tongkol', 'kabur', 2], ['cumi', 'licin', 2], ['kakap', 'ngotot', 3], ['layur', 'licin', 3], ['kakatua', 'tenang', 2], ['kerapu', 'kabur', 4], ['kuwe', 'ngotot', 4], ['lobster', 'kabur', 4], ['layaran', 'licin', 5]]) Object.assign(FISH[k], { pat, dif }); Object.assign(FISH.kancra, { pat: 'ngotot', dif: 5 });
// MUSIM: siklus 21 hari (7 hari per musim)
const MUSIM = [{ id: 'ngijih', name: 'Usum Ngijih', sub: 'musim hujan', ic: '🌧️' }, { id: 'pancaroba', name: 'Pancaroba', sub: 'peralihan', ic: '🌦️' }, { id: 'halodo', name: 'Usum Halodo', sub: 'kemarau', ic: '☀️' }];
const musimOf = d => MUSIM[Math.floor(((d || 1) - 1) / 7) % 3], musim = () => musimOf(G.day).id;
const musimTxt = ids => ids.map(id => { const m = MUSIM.find(q => q.id === id); return m.ic + ' ' + m.name; }).join(' & '); Object.assign(FISH.betutu_emas, { pat: 'licin', dif: 5 });
// joran bertingkat: kekuatan joran (★ = Lv+1) dibanding bintang kesulitan ikan → ikan lebih kuat dari joran = tegangan naik jauh lebih cepat
const ROD_TIER = ['Joran Bambu', 'Joran Fiber', 'Joran Karbon', 'Joran Pro', 'Joran Legenda'];
const rodName = () => ROD_TIER[(G && G.upg && G.upg.rod) || 0], rodPow = () => ((G && G.upg && G.upg.rod) || 0) + 1;
const f0t = o => o.target ? o.target.type : 'nila';
const rodGap = t => (FISH[t].dif || 1) - rodPow(); // > 0: joran kurang kuat
const rodGapK = t => { const g = rodGap(t); return g > 0 ? 1 + g * 0.25 : Math.max(0.75, 1 + g * 0.08); };
const difTxt = t => '★'.repeat(FISH[t].dif || 1) + '☆'.repeat(5 - (FISH[t].dif || 1));
const patOf = t => FISH_PAT[FISH[t].pat || 'tenang'];

// Hidangan — sesuai papan "Olahan Ikan" & "Menu Sunda" di gambar pasar
const DISH = {
  bakar:  { name: 'Ikan Bakar', mult: 2.6, fish: ['ikan_mas', 'nila', 'gabus', 'patin', 'mas_merah', 'kancra', 'lalawak', 'kakap', 'kerapu', 'baronang', 'cumi', 'kuwe', 'lobster', 'layaran', 'kakatua', 'mujair', 'lele', 'sidat', 'tombro_kencana'] },
  pepes:  { name: 'Pepes Ikan', mult: 2.3, fish: ['ikan_mas', 'nilem', 'tawes', 'nila', 'mas_merah', 'lalawak', 'paray'] },
  pindang:{ name: 'Pindang',    mult: 2.4, fish: ['tawes', 'patin', 'hampal', 'betutu', 'betutu_emas', 'kancra', 'tongkol', 'layur', 'kakap', 'lele', 'mujair'] },
  asin:   { name: 'Ikan Asin',  mult: 2.0, fish: ['betok', 'nilem', 'tawes', 'paray', 'beunteur', 'layur', 'tongkol'] },
  asap:   { name: 'Ikan Asap',  mult: 2.7, fish: ['gabus', 'hampal', 'betutu', 'patin', 'betutu_emas', 'tongkol', 'layaran', 'lele', 'sidat', 'tombro_kencana'] },
  goreng: { name: 'Ikan Goreng', mult: 2.1, fish: ['nila', 'nilem', 'tawes', 'betok', 'ikan_mas', 'paray', 'beunteur', 'lalawak', 'mujair', 'wader'] },
  sayurasem: { name: 'Sayur Asem', mult: 1, fish: [] },             // tanpa ikan
  tumiskangkung: { name: 'Tumis Kangkung', mult: 1, fish: [] },
  sayurlodeh: { name: 'Sayur Lodeh', mult: 1, fish: [] },
  lalapan: { name: 'Lalapan', mult: 1, fish: [] },
  sambal: { name: 'Sambal Dadak', mult: 1, fish: [] },
  pecak: { name: 'Pecak Ikan', mult: 2.4, fish: ['nila', 'ikan_mas', 'gabus', 'nilem', 'mas_merah', 'mujair'] },
  tahutempe: { name: 'Tahu Tempe', mult: 1, fish: [] },
  // menu Saung Seafood Ciletuh (pantai) — hanya dijual di kafe pantai
  cumibakar:      { name: 'Cumi Bakar', mult: 2.4, fish: ['cumi'], venue: 'kafe' },
  kakapbakar:     { name: 'Kakap Bakar Madu', mult: 2.5, fish: ['kakap', 'kakatua', 'kuwe', 'baronang'], venue: 'kafe' },
  lobsterbakar:   { name: 'Lobster Bakar', mult: 2.2, fish: ['lobster'], venue: 'kafe' },
  tongkolbalado:  { name: 'Tongkol Balado', mult: 2.4, fish: ['tongkol', 'layur', 'layaran'], venue: 'kafe' },
  sopkerapu:      { name: 'Sop Kerapu', mult: 2.6, fish: ['kerapu', 'kakap', 'kuwe'], venue: 'kafe' },
  baronanggoreng: { name: 'Baronang Goreng', mult: 2.3, fish: ['baronang', 'kakatua', 'layur'], venue: 'kafe' },
};
// menu Penyetan Arek Bambi (Jalan Kawi, Malang) — dimasak Bambi sendiri
Object.assign(DISH, { pecellele: { name: 'Pecel Lele', mult: 1.8, fish: ['lele'], venue: 'kawi' }, mujairpenyet: { name: 'Mujair Penyet', mult: 1.9, fish: ['mujair'], venue: 'kawi' },
  nilapenyet: { name: 'Nila Penyet', mult: 1.9, fish: ['nila'], venue: 'kawi' }, waderkrispi: { name: 'Wader Goreng Krispi', mult: 2.2, fish: ['wader'], venue: 'kawi' },
  belutgoreng: { name: 'Belut Goreng', mult: 1.3, fish: ['sidat'], venue: 'kawi' }, ayampenyet: { name: 'Ayam Penyet', mult: 1, fish: [], venue: 'kawi' }, tahupenyet: { name: 'Tahu Tempe Penyet', mult: 1, fish: [], venue: 'kawi' } });
const KAWI_DISHES = ['pecellele', 'mujairpenyet', 'nilapenyet', 'waderkrispi', 'belutgoreng', 'ayampenyet', 'tahupenyet'];
for (const k of KAWI_DISHES) toLoad['wh_f_' + k] = `assets/kawi/menu_${k}.webp`;
const DISH_SHORT = { pecellele: 'Pecel Lele', mujairpenyet: 'Mujair', nilapenyet: 'Nila', waderkrispi: 'Wader', belutgoreng: 'Belut', ayampenyet: 'Ayam', tahupenyet: 'Tahu Tempe',  cumibakar: 'Cumi Bakar', kakapbakar: 'Kakap Madu', lobsterbakar: 'Lobster', tongkolbalado: 'Tongkol', sopkerapu: 'Sop Kerapu', baronanggoreng: 'Baronang' };
const KAFE_DISHES = ['cumibakar', 'kakapbakar', 'lobsterbakar', 'tongkolbalado', 'sopkerapu', 'baronanggoreng'];
for (const k of KAFE_DISHES) toLoad['wh_f_' + k] = `assets/kafe/menu_${k}.webp`;
const DISH_BASE = { pecellele: 18000, mujairpenyet: 16000, nilapenyet: 17000, waderkrispi: 12000, belutgoreng: 30000, ayampenyet: 15000, tahupenyet: 9000, cumibakar: 30000, kakapbakar: 32000, lobsterbakar: 40000, tongkolbalado: 26000, sopkerapu: 34000, baronanggoreng: 26000, bakar: 22000, pepes: 18000, pindang: 20000, asin: 12000, asap: 26000, goreng: 15000, sayurasem: 16000, tumiskangkung: 14000, sayurlodeh: 18000, lalapan: 10000, sambal: 8000, pecak: 20000, tahutempe: 9000 };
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
  pecellele:    { bahan: ['cabai', 'tomat', 'terasi', 'garam'], price: 0 }, mujairpenyet: { bahan: ['cabai', 'tomat', 'bawang', 'garam'], price: 0 },
  nilapenyet:   { bahan: ['cabai', 'tomat', 'bawang_putih', 'jeruk'], price: 0 }, waderkrispi: { bahan: ['bawang_putih', 'garam'], price: 0 },
  belutgoreng:  { bahan: ['cabai', 'bawang_putih', 'garam'], price: 0 }, ayampenyet: { bahan: ['cabai', 'bawang_putih', 'kunyit', 'garam'], price: 0 }, tahupenyet: { bahan: ['tahu', 'tempe', 'cabai'], price: 0 },
  cumibakar:      { bahan: ['kecap', 'bawang_putih', 'jeruk'], price: 0 },
  kakapbakar:     { bahan: ['kecap', 'bawang', 'jeruk'], price: 0 },
  lobsterbakar:   { bahan: ['bawang_putih', 'garam', 'jeruk'], price: 0 },
  tongkolbalado:  { bahan: ['cabai', 'tomat', 'bawang'], price: 0 },
  sopkerapu:      { bahan: ['tomat', 'serai', 'kemangi'], price: 0 },
  baronanggoreng: { bahan: ['bawang', 'tomat', 'cabai', 'jeruk'], price: 0 },
};
for (const k in BAHAN) toLoad['bh_' + k] = `assets/bahan/${k}.webp`;
const needOf = d => RESEP[d].bahan.reduce((o, b) => (o[b] = (o[b] || 0) + 1, o), {});
const hasBahan = d => Object.entries(needOf(d)).every(([b, n]) => (G.bahan[b] || 0) >= n);
const bahanImg = b => `assets/bahan/${b}.webp`;

// ---------------------------------------------------------------- RISET & LEVEL RESEP
// Resep baru didapat lewat RISET: pakai 💡 Ilham Koki + uang, dan ikannya harus pernah ditangkap.
// Ilham didapat dari: ikan jenis baru, misi selesai, warung naik bintang, malam warung ramai.
// Resep yang dimiliki bisa di-UPGRADE ★1–5 (pakai ikan/bahan + uang) → harga jual naik 15%/level.
const RLV_MAX = 5;
const rLv = d => (G && G.recipeLv && G.recipeLv[d]) || 1;
const rMult = d => (1 + (rLv(d) - 1) * 0.15) * (d === 'pepes' && hperk('pepes') ? 1.1 : 1) * (hperk('mitraW') ? 1.05 : 1) * (hperk('odoW') && DISH[d] && DISH[d].venue === 'kafe' ? 1.05 : 1); // pepes: rahasia Mang Ujang (adegan ⭐6)
const rStars = d => '★'.repeat(rLv(d)) + '☆'.repeat(RLV_MAX - rLv(d));
const risetIlham = d => RESEP[d].price >= 30000 ? 2 : 1;
function risetReq(d) {
  if (G.recipes[d]) return 'Sudah dimiliki';
  if (DISH[d].fish.length && !DISH[d].fish.some(t => G.dex[t])) return 'Tangkap dulu salah satu ikannya';
  if ((G.ilham || 0) < risetIlham(d)) return `Butuh ${risetIlham(d)} 💡 Ilham`;
  if (G.money < RESEP[d].price) return 'Uang kurang';
  return null;
}
function risetResep(d) {
  if (risetReq(d)) return false;
  G.ilham -= risetIlham(d); G.money -= RESEP[d].price; G.recipes[d] = true; G.recipeLv[d] = 1;
  sfx('catch'); toast(`🧪 Riset berhasil! Resep <b>${DISH[d].name}</b> siap dimasak`, 4000); save(); return true;
}
function upCost(d) {
  const lv = rLv(d), fishy = DISH[d].fish.length > 0;
  return { money: Math.round(DISH_BASE[d] * (1 + lv * 1.2) / 1000) * 1000, fish: fishy ? lv + 1 : 0, bahan: fishy ? 0 : lv + 1 };
}
function upgReq(d) {
  if (!G.recipes[d]) return 'Belum dimiliki';
  if (rLv(d) >= RLV_MAX) return 'Level maksimal';
  const c = upCost(d);
  if (c.fish && G.cooler.filter(f => DISH[d].fish.includes(f.type)).length < c.fish) return `Butuh ${c.fish} ikan di cooler`;
  if (c.bahan && !Object.entries(needOf(d)).every(([b, n]) => (G.bahan[b] || 0) >= n * c.bahan)) return `Butuh bahan ${c.bahan} porsi`;
  if (G.money < c.money) return 'Uang kurang';
  return null;
}
function upgResep(d) {
  if (upgReq(d)) return false;
  const c = upCost(d); G.money -= c.money;
  if (c.fish) removeFish(G.cooler.map((f, i) => i).filter(i => DISH[d].fish.includes(G.cooler[i].type)).sort((a, b) => fishPrice(G.cooler[a]) - fishPrice(G.cooler[b])).slice(0, c.fish));
  if (c.bahan) for (const [b, n] of Object.entries(needOf(d))) G.bahan[b] -= n * c.bahan;
  G.recipeLv[d] = rLv(d) + 1; sfx('catch');
  toast(`⬆️ <b>${DISH[d].name}</b> naik ke ${rStars(d)} — harga jual +${Math.round((rMult(d) - 1) * 100)}%`, 4000); save(); return true;
}
// ---------------------------------------------------------------- LEVEL PEMANCING & lokasi terbuka bertahap
const LV_MAX = 25;
const lvNeed = l => 70 + (l - 1) * 45;                                       // XP dari level l ke l+1
const lvTotal = l => { let t = 0; for (let i = 1; i < l; i++) t += lvNeed(i); return t; };
const LOCKS = [
  { id: 'situ', ic: '🏕️', name: 'Situ Datar Buana & Area Camping', lv: 3, route: 'pasar', giver: '🎣 Mang Ujang',
    story: '"Nak, sudah jago mancing nih! Ayo ke Situ Datar Buana — tapi buktikan dulu, tangkap 6 ikan."', goal: 'catch', n: 6, goalTxt: 'Tangkap 6 ikan (di mana saja)' },
  { id: 'pantai', ic: '🏖️', name: 'Pantai Palangpang, Geopark Ciletuh', lv: 8, stars: 2, route: 'pasar_pantai', giver: '✉️ Surat dari Abah Odo (nelayan Ciletuh)',
    story: '"Saung Abah di Ciletuh butuh juru masak yang warungnya laris. Kalau benar laris, datanglah naik bus dari pasar!"', goal: 'serve', n: 20, goalTxt: 'Layani 20 pelanggan puas' },
  { id: 'sarangan', ic: '🏔️', name: 'Telaga Sarangan, Magetan', lv: 12, route: 'pasar_sarangan', giver: '🏆 Panitia Festival Telaga Sarangan',
    story: '"Festival & lomba mancing Telaga Sarangan di kaki Gunung Lawu! Peserta wajib pernah menaklukkan ikan besar. Buktikan dulu, baru boleh daftar."', goal: 'big', n: 3, goalTxt: 'Tangkap 3 ikan seberat 2 kg ke atas' },
];
const lockOf = route => LOCKS.find(L => L.route === route);
/* HADIAH TIAP LEVEL: pasif (dihitung dari G.lv) + hadiah sekali (give) */
const LV_PERKS = {
  2: { t: '🪱 Umpan racikan Mang Ujang: ikan langka 10% lebih sering' },
  3: { t: '🏕️ Misi Mang Ujang → buka Situ Datar Buana & Area Camping' },
  4: { t: '📜 Resep gratis: Pepes Ikan', give: () => lvRecipe('pepes') },
  5: { t: '🧊 Cooler +2 slot' },
  6: { t: '👥 Boleh rekrut 1 pegawai' },
  7: { t: '🐟 Ikan rata-rata 10% lebih berat' },
  8: { t: '🏖️ Surat Abah Odo → buka Pantai Ciletuh (butuh warung ⭐2)' },
  9: { t: '🏷️ Diskon 10% upgrade di toko pancing' },
  10: { t: '🏅 Gelar "Pemancing Lokal" · harga ikan +5%' },
  11: { t: '💡 Bonus +2 Ilham Koki', give: () => { G.ilham = (G.ilham || 0) + 2; } },
  12: { t: '🏔️ Undangan festival mancing → buka Telaga Sarangan' },
  13: { t: '📜 Resep gratis: Ikan Asap', give: () => lvRecipe('asap') },
  14: { t: '👥 Pegawai ke-2' },
  15: { t: '🐟 Ikan 20% lebih berat (total)' },
  16: { t: '🎁 Bekal Mang Ujang: 8 Udang Hidup + 8 Pelet', give: () => { baitCur(); G.bait.inv.udang = (G.bait.inv.udang || 0) + 8; G.bait.inv.pelet = (G.bait.inv.pelet || 0) + 8; } },
  17: { t: '🏷️ Diskon upgrade jadi 20%' },
  18: { t: '✨ Ikan Legenda 50% lebih sering' },
  19: { t: '💡 Bonus +3 Ilham Koki', give: () => { G.ilham = (G.ilham || 0) + 3; } },
  20: { t: '🏅 Gelar "Juragan Ikan" · bonus +3 Ilham Koki', give: () => { G.ilham = (G.ilham || 0) + 3; } },
  21: { t: '💰 Harga ikan +10% (total)' },
  22: { t: '🧊 Cooler +2 slot lagi' },
  23: { t: '📜 Resep gratis: Pindang', give: () => lvRecipe('pindang') },
  24: { t: '💼 Modal usaha Rp 250.000', give: () => { G.money += 250000; } },
  25: { t: '🏆 Gelar "Legenda Saguling" · ikan langka +25% lagi' },
};
function lvRecipe(d) { G.recipes = G.recipes || {}; G.recipeLv = G.recipeLv || {}; if (G.recipes[d]) { G.ilham = (G.ilham || 0) + 2; return ' (sudah punya → 💡 +2)'; } G.recipes[d] = true; G.recipeLv[d] = 1; return ''; }
const LV = n => (G && (G.lv || 1) >= n);
const lvTitle = () => LV(25) ? 'Legenda Saguling' : LV(20) ? 'Juragan Ikan' : LV(10) ? 'Pemancing Lokal' : 'Pemancing Pemula';
const lvRare = rar => rar === 'Langka' || rar === 'Legenda' ? (LV(2) ? 1.1 : 1) * (LV(25) ? 1.25 : 1) * (rar === 'Legenda' && LV(18) ? 1.5 : 1) : 1;
const lvKg = () => 1 + (LV(7) ? 0.1 : 0) + (LV(15) ? 0.1 : 0);
const lvDisc = () => LV(17) ? 0.8 : LV(9) ? 0.9 : 1;
const lvFishPrice = () => 1 + (LV(10) ? 0.05 : 0) + (LV(21) ? 0.05 : 0);
function lvPerkGive(l) { /* hadiah sekali, tidak dobel */ G.perkGot = G.perkGot || {}; const P = LV_PERKS[l]; if (!P || G.perkGot[l]) return ''; G.perkGot[l] = true; return P.give ? (P.give() || '') : ''; }
function lvNextPerks(n = 3) { const out = []; for (let l = (G.lv || 1) + 1; l <= LV_MAX && out.length < n; l++) if (LV_PERKS[l]) out.push([l, LV_PERKS[l]]); return out; }
// MODE DEVELOPER: semua lokasi terbuka + alat uji (disimpan terpisah dari save, aktifkan di HP › Pengaturan atau ?dev=1 di alamat)
if (/[?&]dev=1/.test(location.search)) localStorage.setItem('bambi_dev', 'on');
if (/[?&]dev=0/.test(location.search)) localStorage.removeItem('bambi_dev');
const devOn = () => localStorage.getItem('bambi_dev') === 'on';
const isUnlocked = id => devOn() || !!(G.unlocked && G.unlocked[id]);
function devAll() { // mode developer: buka semua sekaligus
  G.unlocked = {}; for (const L of LOCKS) G.unlocked[L.id] = true;
  G.money = Math.max(G.money, 10000000); G.ilham = Math.max(G.ilham || 0, 30);
  G.recipeLv = G.recipeLv || {}; for (const d in DISH) { G.recipes[d] = true; G.recipeLv[d] = RLV_MAX; }
  for (const k in UPG) G.upg[k] = UPG[k].max;
  G.lv = LV_MAX; G.xp = Math.max(G.xp || 0, lvTotal(LV_MAX));
  G.stars = 5; G.rep = Math.max(G.rep || 0, STAR_REP[5]);
  for (const k in BAHAN) G.bahan[k] = Math.max(G.bahan[k] || 0, 99);
  const C = campState(); for (const k in TENTS) if (!C.owned.includes(k)) C.owned.push(k);
  if (!catOwned()) G.cat = { owned: true, name: 'Si Oyen', fed: G.day, n: 1 };
  devFish();
}
function devFish() { // semua ikan tercatat di buku ikan + cooler diisi 2 ekor tiap jenis (boleh melebihi kapasitas)
  for (const k in FISH) { const [a, b] = FISH[k].kg; G.dex[k] = G.dex[k] || { n: 1, max: b }; for (let i = 0; i < 2; i++) G.cooler.push({ type: k, kg: +(a + Math.random() * (b - a)).toFixed(2) }); }
}
function lockReady(L) { return (G.lv || 1) >= L.lv && (!L.stars || (G.stars || 1) >= L.stars) && (!L.req || L.req()); }
function lockCheck() { // misi pembuka mulai saat syarat level/bintang tercapai
  G.unlocked = G.unlocked || {}; G.lq = G.lq || {};
  for (const L of LOCKS) if (!isUnlocked(L.id) && !G.lq[L.id] && lockReady(L)) {
    G.lq[L.id] = { got: 0 }; sfx('bell');
    setTimeout(() => toast(`${L.giver}: <i>${L.story}</i><br>📜 Misi baru: <b>${L.goalTxt}</b> → membuka ${L.ic} <b>${L.name}</b>`, 7000), 1800);
  }
}
function questProgress(type, n = 1) {
  if (!G.lq) return;
  for (const L of LOCKS) { const q = G.lq[L.id]; if (!q || isUnlocked(L.id) || L.goal !== type) continue;
    q.got = Math.min(L.n, q.got + n);
    if (q.got >= L.n) { G.unlocked[L.id] = true; sfx('catch'); setTimeout(() => toast(`🔓 <b>Lokasi baru terbuka: ${L.ic} ${L.name}!</b> Naik bus dari halte pasar.`, 6000), 600); gainXp(100, 'lokasi baru'); }
  }
}
function lvReward(l) { const money = l * 2500, il = l % 3 === 0 ? 1 : 0; G.money += money; if (il) G.ilham = (G.ilham || 0) + il; return `+${rp(money)}${il ? ' · 💡 +1 Ilham' : ''}`; }
function gainXp(n, why) {
  if (!G || !n) return; if (campBuff('segar')) n *= 1.15; G.lv = G.lv || 1; G.xp = (G.xp || 0) + Math.round(n); xpPop(n, why);
  while (G.lv < LV_MAX && G.xp >= lvTotal(G.lv + 1)) {
    G.lv++; const rw = lvReward(G.lv), lv = G.lv, P = LV_PERKS[lv], extra = lvPerkGive(lv); jingle('level');
    lvUpFx = { lv, rw, t: 0, perk: P ? P.t : '' };
    setTimeout(() => toast(`⬆️ <b>Naik ke Level ${lv}!</b> Hadiah ${rw}${P ? `<br>🔓 <b>${P.t}</b>${extra}` : ''}`, 6000), 2600);
  }
  lockCheck(); updateHUD();
}
let lvUpFx = null;
function drawLvUp() { /* animasi naik level: sinar berputar + angka membesar + konfeti */
  const f = lvUpFx; if (!f) return; f.t += 1 / 60; const T = f.t; if (T > 3) { lvUpFx = null; return; }
  const a = Math.min(1, T * 4, (3 - T) * 2.5), cx = W / 2, cy = H * 0.54, pop = T < 0.35 ? 0.4 + T / 0.35 * 0.8 : 1.2 - Math.min(0.2, (T - 0.35) * 0.8);
  ctx.save(); ctx.globalAlpha = a * 0.45; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = a * 0.55; ctx.translate(cx, cy); ctx.rotate(T * 0.6);
  for (let i = 0; i < 14; i++) { ctx.rotate(Math.PI * 2 / 14); ctx.fillStyle = i % 2 ? '#ffd54f' : '#ffb300'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-36, -420); ctx.lineTo(36, -420); ctx.fill(); }
  ctx.restore(); ctx.save(); ctx.globalAlpha = a;
  const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, 170); g.addColorStop(0, 'rgba(255,240,180,.9)'); g.addColorStop(1, 'rgba(255,200,60,0)'); ctx.fillStyle = g; ctx.fillRect(cx - 180, cy - 180, 360, 360);
  for (let i = 0; i < 40; i++) { const ang = i * 2.399, sp = 120 + (i * 37 % 90), d = Math.min(T, 1.6) * sp * 2.2, x = cx + Math.cos(ang) * d, y = cy + Math.sin(ang) * d * 0.8 + T * T * 60;
    ctx.fillStyle = ['#ff7043', '#ffd54f', '#66bb6a', '#4fc3f7', '#ba68c8'][i % 5]; ctx.save(); ctx.translate(x, y); ctx.rotate(T * 6 + i); ctx.fillRect(-5, -3, 10, 6); ctx.restore(); }
  ctx.translate(cx, cy); ctx.scale(pop, pop); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  const bd = IMG.lvup_badge; if (bd) { /* lencana dari ChatGPT: angka di medali, tulisan di pita */
    const D = 380, k = D / bd.width, bh = bd.height * k; ctx.rotate(Math.sin(T * 3) * 0.03 * Math.max(0, 1.5 - T)); ctx.drawImage(bd, -D / 2, -bh / 2, D, bh);
    const mx = 4 * k, my = -20 * k, ry = 168 * k;
    ctx.font = 'bold 104px sans-serif'; ctx.lineWidth = 10; ctx.strokeStyle = '#4e2a00'; ctx.strokeText(f.lv, mx, my + 6); const gg = ctx.createLinearGradient(0, my - 50, 0, my + 50); gg.addColorStop(0, '#fffbe0'); gg.addColorStop(1, '#ffcf4a'); ctx.fillStyle = gg; ctx.fillText(f.lv, mx, my + 6);
    ctx.font = 'bold 30px sans-serif'; ctx.lineWidth = 6; ctx.strokeStyle = '#6b1d00'; ctx.strokeText('NAIK LEVEL!', mx, ry); ctx.fillStyle = '#fff3c4'; ctx.fillText('NAIK LEVEL!', mx, ry);
    ctx.font = 'bold 18px sans-serif'; ctx.lineWidth = 5; ctx.strokeStyle = '#2b1600'; const sub = '🎣 Level Pemancing · ' + String(f.rw).replace(/<[^>]+>/g, ''); ctx.strokeText(sub, 0, bh / 2 + 18); ctx.fillStyle = '#fff'; ctx.fillText(sub, 0, bh / 2 + 18);
    if (f.perk) { ctx.font = 'bold 20px sans-serif'; const pt = '🔓 ' + f.perk; ctx.strokeText(pt, 0, bh / 2 + 46); ctx.fillStyle = '#9cff8a'; ctx.fillText(pt, 0, bh / 2 + 46); }
    ctx.restore(); return; }
  ctx.font = 'bold 30px sans-serif'; ctx.lineWidth = 6; ctx.strokeStyle = '#4e2a00'; ctx.strokeText('NAIK LEVEL!', 0, -62); ctx.fillStyle = '#fff3c4'; ctx.fillText('NAIK LEVEL!', 0, -62);
  ctx.font = 'bold 96px sans-serif'; ctx.lineWidth = 10; ctx.strokeText(f.lv, 0, 12); const gg = ctx.createLinearGradient(0, -30, 0, 50); gg.addColorStop(0, '#fff59d'); gg.addColorStop(1, '#ff9800'); ctx.fillStyle = gg; ctx.fillText(f.lv, 0, 12);
  ctx.font = 'bold 18px sans-serif'; ctx.lineWidth = 5; const sub = '🎣 Level Pemancing · ' + String(f.rw).replace(/<[^>]+>/g, ''); ctx.strokeText(sub, 0, 82); ctx.fillStyle = '#fff'; ctx.fillText(sub, 0, 82);
  ctx.restore();
}
const xpFx = []; function xpPop(n, why) { xpFx.push({ n: Math.round(n), why, t: 0 }); if (xpFx.length > 4) xpFx.shift(); }
function drawXpFx() { // +XP melayang di bawah HUD kanan (uang)
  for (let i = 0; i < xpFx.length; i++) { const f = xpFx[i]; f.t += 1 / 60; const a = Math.min(1, 2.2 - f.t);
    if (a <= 0) continue; ctx.globalAlpha = a; label(`+${f.n} XP · ${f.why}`, W - 24, 96 + i * 22 - Math.min(f.t, 1) * 6, 14, '#9cff8a', 'right'); ctx.globalAlpha = 1; }
  while (xpFx.length && xpFx[0].t > 2.2) xpFx.shift();
}
const FISH_XP = { Umum: 8, Sedang: 13, Langka: 26, Legenda: 50, Invasif: 5 };
function gainIlham(n, why) { G.ilham = (G.ilham || 0) + n; setTimeout(() => toast(`💡 +${n} Ilham Koki — ${why}`, 3800), 1200); }
// area crop ikon hidangan dari gambar pasar (koordinat gambar asli 1670x942)
const DISH_CROP = {
  pepes: [822, 635, 85, 36], pindang: [915, 636, 90, 36], asin: [852, 706, 95, 36], asap: [950, 706, 95, 36],
};

const UPG = {
  rod:    { name: 'Joran',          desc: 'Bambu → Fiber → Karbon → Pro → Legenda. Kekuatan ★ joran vs ★ ikan: ikan lebih kuat dari joran = senar cepat tegang', max: 4, cost: [40000, 90000, 180000, 320000] },
  line:   { name: 'Senar',          desc: 'Umpan bisa turun lebih dalam (ikan langka!)',   max: 4, cost: [30000, 80000, 160000, 300000] },
  cooler: { name: 'Cooler Box',     desc: 'Muat lebih banyak ikan (+4)',                    max: 6, cost: [25000, 60000, 120000, 220000, 380000, 600000] },
  bait:   { name: 'Umpan Racikan',  desc: 'Ikan lebih cepat makan umpan & peluang langka',  max: 3, cost: [35000, 100000, 220000] },
  decor:  { name: 'Dekor Warung',   desc: 'Pelanggan lebih sabar & tip lebih besar (Lv 4–5: renovasi besar)', max: 5, cost: [50000, 130000, 260000, 480000, 850000] },
  kacamata: { name: 'Kacamata Polarisasi', desc: 'Ikan di bawah air terlihat jelas jenisnya (tanpa kacamata cuma bayangan)', max: 1, cost: [75000] },
};

// ---------------------------------------------------------------- state
let G = null;
function newGame() {
  return {
    day: 1, minute: 6 * 60, money: 20000, cooler: [], dishes: {},
    bahan: { cabai: 4, bawang: 4, kecap: 4 }, recipes: { bakar: true }, recipeLv: {}, ilham: 1,
    upg: { rod: 0, line: 0, cooler: 0, bait: 0, decor: 0, kacamata: 0 }, dex: {}, rep: 0, dishPrices: {}, cookQ: [], tut: 0, warungOk: false, stars: 1, servedToday: false, scene: 'dermaga',
    lv: 1, xp: 0, unlocked: {}, lq: {}, cuti: { start: 1, len: 60 }, msgs: [], mitra: {},
  };
}
const SAVE_KEY = devOn() ? 'bambi_save_dev' : 'bambi_save'; // mode developer memakai simpanan sendiri → save asli tidak tersentuh
function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(G)); } catch (e) {} }
function load() { try { return JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) { return null; } }
const coolerMax = () => 8 + G.upg.cooler * 4 + (LV(5) ? 2 : 0) + (LV(22) ? 2 : 0);
const maxDepth = () => 760 + G.upg.line * 145; // world y
const rp = n => 'Rp ' + Math.round(n).toLocaleString('id-ID');
const clock = m => { const h = Math.floor(m / 60) % 24, mm = Math.floor(m % 60); return `${String(h).padStart(2, '0')}:${String(mm).padStart(2, '0')}`; };
const isEvening = () => G.minute >= 17 * 60;
// SHIFT jualan: tiap shift sekali sehari, pelanggan & harga beda. len = detik nyata, span = menit permainan yang berlalu
const SHIFTS = {
  warung: [
    { id: 'pagi', ic: '🌅', name: 'Sarapan', from: 6 * 60, to: 9 * 60, len: 90, span: 120, spawn: 1.25, price: 0.85, tip: 0.7, who: 'pedagang pasar & anak sekolah' },
    { id: 'siang', ic: '☀️', name: 'Makan Siang', from: 11 * 60, to: 14 * 60, len: 110, span: 150, spawn: 1.1, price: 0.95, tip: 0.85, who: 'pekerja & petani' },
    { id: 'malam', ic: '🏮', name: 'Makan Malam', from: 17 * 60, to: 21 * 60, len: 150, span: 240, spawn: 1, price: 1, tip: 1, who: 'keluarga & Mang Ujang — paling ramai' }],
  kafe: [
    { id: 'siang', ic: '☀️', name: 'Makan Siang Turis', from: 10 * 60, to: 15 * 60, len: 150, span: 240, spawn: 1, price: 1, tip: 1, who: 'turis lapar habis main di pantai' },
    { id: 'sunset', ic: '🌇', name: 'Sunset Dinner', from: 16 * 60 + 30, to: 19 * 60, len: 120, span: 150, spawn: 1.05, price: 1.15, tip: 1.3, who: 'turis menikmati senja — bayar lebih mahal' }],
};
const shiftKey = (v, sh) => v + '_' + sh.id;
const shiftDone = (v, sh) => (G.shiftLog || {})[shiftKey(v, sh)] === G.day;
const shiftNow = v => SHIFTS[v].find(sh => G.minute >= sh.from && G.minute < sh.to) || null;     // shift yang jamnya sedang berlangsung
const shiftNext = v => SHIFTS[v].find(sh => !shiftDone(v, sh) && G.minute < sh.to) || null;      // shift berikutnya yang belum dibuka hari ini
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
const inResto = () => scene === 'warung' || scene === 'kafe' || scene === 'penyetan';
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
function closeMenu() { menuOpen = false; menuRefresh = null; $('menu').classList.add('hidden'); if (ujang.dlg) ujDialogClose(); save(); }
$('menu-close').onclick = closeMenu;
function el(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const k in attrs) { if (k === 'onclick') e.onclick = attrs[k]; else if (k === 'html') e.innerHTML = attrs[k]; else e.setAttribute(k, attrs[k]); }
  for (const c of kids) e.append(c);
  return e;
}
function button(label, cls, fn, disabled) {
  const b = el('button', { class: 'btn ' + (cls || '') }, label); b.onclick = () => { sfx('click'); fn(); menuRefresh && menuRefresh(); };
  if (disabled) b.disabled = true; return b;
}
const LOCNAME = { dermaga: 'Lokasi 2 · Dermaga Saguling', perahu: 'Lokasi 1 · Di Atas Perahu', hub: 'Lokasi 3 · Halte, Pasar & Warung', warung: 'Lokasi 3 · Dalam Warung Sambelan Sunda', situ: 'Lokasi 4 · Situ Datar Buana', camp: 'Lokasi 4 · Area Camping Situ Datar Buana', pantai: 'Lokasi 5 · Pantai Palangpang, Geopark Ciletuh', kafe: 'Lokasi 5 · Dalam Saung Seafood Ciletuh', sarangan: 'Lokasi 6 · Telaga Sarangan, Magetan' };
function debtPay() { if (!G || !(G.utang > 0) || G.money < G.utang) return; G.money -= G.utang; toast(`🧾 Utang ongkos bus ${rp(G.utang)} ke kernet sudah lunas. Hatur nuhun!`, 3500); G.utang = 0; }
function updateHUD() { debtPay();
  $('hud-day').textContent = 'Hari ' + G.day;
  { const l = G.lv || 1, a = lvTotal(l), b = lvTotal(l + 1), pct = l >= LV_MAX ? 100 : Math.max(0, Math.min(100, ((G.xp || 0) - a) / (b - a) * 100));
    const ec = $('hud-cuti'); if (ec && G.cuti) { const L = cutiLeft(); ec.textContent = G.cuti.end ? (G.cuti.end === 'resign' ? '🎣 Pengusaha' : '🏢 Akhir pekan') : `🏖️ Cuti ${Math.max(0, L)}h`; ec.title = G.cuti.end ? 'Cerita cuti sudah selesai' : `Sisa cuti besar: ${Math.max(0, L)} hari`; ec.classList.toggle('low', !G.cuti.end && L <= 10); }
    const e = $('hud-lv'); if (e) { e.innerHTML = `<span>Lv ${l}</span><i style="--p:${pct}%"></i>${devOn() ? '<b style="color:#ff8a65;font-size:13px">🛠️DEV</b>' : ''}`; e.title = `Level Pemancing ${l} · XP ${G.xp || 0}${l < LV_MAX ? ' / ' + b : ''}`; } }
  energyHUD();
  $('hud-time').textContent = (isRaining() ? '🌧️ ' : G.minute >= 19 * 60 || G.minute < 5 * 60 ? '🌙 ' : isEvening() ? '🌇 ' : '☀️ ') + clock(G.minute);
  $('hud-money').textContent = rp(G.money);
  $('hud-cooler').textContent = `🧊 ${G.cooler.length}/${coolerMax()}`;
  $('hud-loc').textContent = scene === 'perahu' && fishing.loc === 'situ' ? 'Lokasi 4 · Mancing di Situ Datar Buana' : scene === 'perahu' && fishing.loc === 'pantai' ? 'Lokasi 5 · Mancing di Laut Ciletuh' : scene === 'perahu' && fishing.loc === 'sarangan' ? 'Lokasi 6 · Mancing di Telaga Sarangan' : scene === 'perahu' && fishing.loc === 'leuwi' ? 'Lokasi 4 · Mancing di Leuwi Hutan Pinus' : scene === 'perahu' && fishing.loc === 'bakau' ? `Lokasi 7 · Mancing di ${KY_ZN[fishing.bkZone] || 'Lorong Bakau'}` : (LOCNAME[scene] || '');
}

// dish icon -> dataURL (cropped from market image)
const DISH_ICON = {};
// sprite ikan HD: ukuran tampil tetap seperti sprite lama (lebar logis), gambar asli dipakai sebagai resolusi
const FISH_LW = { baronang: 92, tongkol: 122, cumi: 96, kakap: 112, layur: 132, kakatua: 108, kerapu: 114, kuwe: 126, lobster: 110, layaran: 152, paray: 84, beunteur: 78, lalawak: 112, kancra: 142, betok: 95, betutu: 126, gabus: 128, hampal: 117, ikan_mas: 109, nila: 103, nilem: 99, patin: 107, red_devil: 97, tawes: 98, mujair: 100, wader: 80, lele: 118, sidat: 140, tombro_kencana: 130 };
function fishHD() { for (const k in FISH_LW) { const im = IMG['f_' + k]; if (im) im.hd = im.width / FISH_LW[k]; } }
const fhd = im => (im && im.hd) || 1;
const FISH_REAL = {}; // ikan yang sprite aslinya sudah ada (gambar opsional)
function buildTintedFish() { // ikan khusus hujan: warnai ulang sprite ikan dasar
  for (const k in FISH) {
    const F = FISH[k]; if (!F.base || FISH_REAL[k]) continue;
    const b = IMG['f_' + F.base], c = document.createElement('canvas'); c.width = b.width; c.height = b.height;
    c.hd = b.hd; const x = c.getContext('2d'); x.filter = F.tint; x.drawImage(b, 0, 0);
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
  if (!G || inResto() || scene === 'title') return null;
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
  ctx.translate(px(x), px(feetY));
  if (flip) ctx.scale(-1, 1);
  const q = scale / (s.k || 1);
  ctx.drawImage(img, f * s.w, 0, s.w, s.h, -s.ax * q, -(s.h - 1) * q, s.w * q, s.h * q);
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
  // teks gelap (di atas balon/papan terang) tidak diberi garis hitam tebal — dulu jadi luber & tak terbaca
  const dark = /^#[0-6][0-9a-f]{5}$/i.test(color);
  if (!dark) { ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(0,0,0,.8)'; ctx.strokeText(text, x, y); }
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
const stepKind = () => scene === 'pantai' ? 'stepsand' : (inResto()) ? 'stepwood' : 'stepgrass'; // bunyi langkah sesuai pijakan
function walkUpdate(dt, speed, canStand, scaleFn) {
  if (EAT) return;
  unstick(canStand);
  let dx = 0, dy = 0;
  if (down('a', 'arrowleft')) dx -= 1; if (down('d', 'arrowright')) dx += 1;
  if (down('w', 'arrowup')) dy -= 1; if (down('s', 'arrowdown')) dy += 1;
  P.moving = !!(dx || dy);
  if (P.moving) {
    const l = Math.hypot(dx, dy); dx /= l; dy /= l;
    if (Math.abs(dx) >= Math.abs(dy)) P.dir = dx < 0 ? 'left' : 'right'; else P.dir = dy < 0 ? 'up' : 'down';
    const sp = speed * (keys['shift'] ? 1.6 : 1) * (scaleFn ? scaleFn(P.y) : 1) * energyK();
    const nx = P.x + dx * sp * dt, ny = P.y + dy * sp * dt;
    if (canStand(nx, ny)) { P.x = nx; P.y = ny; }
    P.stepT = (P.stepT || 0) - dt; if (P.stepT <= 0) { P.stepT = keys['shift'] ? 0.21 : 0.31; sfx(stepKind(), keys['shift'] ? 1.15 : 1); }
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
// papan penunjuk kayu (sprite) untuk SEMUA jalan ke area tambahan — gaya seragam
for (const k of ['lembur', 'dermaga', 'susur', 'kampung', 'puncak', 'camping', 'hutan', 'warung', 'selam']) toLoad['papan_' + k] = `assets/extra/papan_${k}.webp`;
toLoad.fx_kilau = 'assets/extra/fx_kilau.webp'; toLoad.fx_buih = 'assets/extra/fx_buih.webp';
function signPost(x, yb, k, w = 82) { // papan bertulisan sudah digambar di sprite (OpenAI)
  const im = IMG['papan_' + k]; if (!im) return; const h = w * im.height / im.width;
  ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(x, yb - 3, w * 0.22, 4, 0, 0, 7); ctx.fill();
  const cf = charFilter(); if (cf) ctx.filter = cf; ctx.drawImage(im, x - w / 2, yb - h, w, h); ctx.restore();
}
// kilau sprite (4 frame) untuk barang temuan
function drawKilau(x, y, ph, z = 18) { const im = IMG.fx_kilau; if (!im) return; const f = Math.floor(now * 6 + ph) % 6; if (f > 3) return; ctx.drawImage(im, f * 64, 0, 64, 64, x - z / 2, y - z / 2, z, z); }
// ikon barang yang dipungut melayang di atas kepala Bambi (+n), gambar sesuai barangnya
const PICK_IMG = {}, PICKS = [];
function pickImg(src) { if (!PICK_IMG[src]) { const im = new Image(); im.src = src; PICK_IMG[src] = im; } return PICK_IMG[src]; }
const icoH = (src, emo) => src ? `<img src="${src}" alt="" style="height:24px;vertical-align:-6px;margin-right:2px">` : (emo || '');
function pickGot(src, n, emo) { if (src) pickImg(src); PICKS.push({ src, n, emo, t0: now }); if (PICKS.length > 4) PICKS.shift(); }
function drawPicks(scale) {
  for (let i = PICKS.length - 1; i >= 0; i--) { const p = PICKS[i], t = now - p.t0; if (t > 1.6 || t < 0) { PICKS.splice(i, 1); continue; }
    const a = t < 1.1 ? 1 : 1 - (t - 1.1) / 0.5, y = P.y - 150 * scale - t * 30 - i * 4, x = P.x, z = 34, im = p.src && PICK_IMG[p.src];
    ctx.save(); ctx.globalAlpha = Math.max(0, a); const pop = t < 0.15 ? 0.6 + t / 0.15 * 0.4 : 1;
    if (im && im.complete && im.naturalWidth) { const w = z * pop, h = w * im.naturalHeight / im.naturalWidth; ctx.drawImage(im, x - w - 2, y - h / 2, w, h); }
    else if (p.emo) { ctx.font = `${Math.round(22 * pop)}px sans-serif`; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillText(p.emo, x - 2, y); }
    ctx.restore(); ctx.save(); ctx.globalAlpha = Math.max(0, a); label('+' + p.n, x + 14, y, 16, '#fff6c8'); ctx.restore(); }
}
function drawPlayer(scale) {
  if (boardHide()) return; // sudah naik bus
  shadow(P.x, P.y, 20 * scale); drawPicks(scale);
  if (EAT) { drawEat.sc = scale; drawEat(); return; }
  if (nap) { drawChar('sit', now * 2, P.x, P.y, scale * 0.95); return; }
  if (P.moving) drawChar('walk_' + P.dir, P.t, P.x, P.y, scale);
  else if (P.dir === 'left' || P.dir === 'right') drawChar('walk_' + P.dir, 0, P.x, P.y, scale);
  else if (P.dir === 'up') drawChar('walk_up', 0, P.x, P.y, scale);
  else drawChar('idle', now * 5, P.x, P.y, scale);
}

// =====================================================================
//  SCENES
// =====================================================================
let scene = 'title', now = 0, fade = 0, fadeTo = null, fadeCb = null;
function goto(sc, cb) { if (fadeTo) return; fadeTo = sc; fadeCb = cb; bgPrep(sc); }
// latar besar disimpan sebagai ImageBitmap (sudah ter-decode, tidak dibuang browser) hanya untuk lokasi aktif + tujuan,
// dan di-decode di latar belakang selama layar memudar → tidak patah-patah saat baru tiba
const BG_SETS = { hub: /^hub_/, dermaga: /^dermaga/, situ: /^situ_/, camp: /^camp_/, pantai: /^pantai2?_/, sarangan: /^sarangan2?_/, warung: /^warung_/, kafe: /^kafe_bg$/ };
const BG_ORIG = {}, BG_BMP = {};
function bgKeys(sc) {
  let re = BG_SETS[sc];
  if (sc === 'perahu') re = fishing.loc === 'pantai' ? /^(pano_pantai_|dalam$)/ : fishing.loc === 'sarangan' ? /^(pano_sar_|dalam$)/ : fishing.loc === 'leuwi' ? /^(pano_leuwi_|dalam$)/ : fishing.loc === 'bakau' ? /^(lorong_|dalam$)/ : fishing.loc === 'situ' ? /^(pano_(siang|sore|malam)|dalam$)/ : /^(perahu|pano_(siang|sore|malam)|dalam$)/;
  return re ? Object.keys(BG_ORIG).filter(k => re.test(k)) : [];
}
// sprite besar (bus, burung, kucing, pelanggan, Bambi HD, dst.) disimpan permanen sebagai ImageBitmap:
// kalau tidak, browser membuang hasil decode-nya saat tidak dipakai dan tiap muncul lagi patah 5–15 ms
const USE_BMP = !!window.createImageBitmap && !/^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent); // Safari: ImageBitmap kadang kosong → pakai salinan kanvas
// "pin" = simpan gambar dalam bentuk siap-gambar yang tidak dibuang browser.
// Chrome/Android: ImageBitmap (decode di thread lain). Safari: decode() lalu disalin ke kanvas; kalau Safari menolak (memori kanvas penuh) → tetap pakai gambar asli
function pinImg(im, noBmp) {
  if (USE_BMP && !noBmp) return createImageBitmap(im).catch(() => null);
  return im.decode().catch(() => {}).then(() => {
    const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
    const g = c.getContext('2d'); if (!g) { c.width = c.height = 0; return null; }
    g.drawImage(im, 0, 0); return c;
  });
}
function unpinImg(o) { if (!o || typeof o !== 'object') return; if (o.close) o.close(); else { o.width = o.height = 0; } }
function spritePin() {
  const ks = Object.keys(IMG).filter(k => { const im = IMG[k]; return im && im.src && !im.src.includes('/assets/bg/') && im.width * im.height >= 150000; });
  let i = 0; // satu per satu supaya tidak membekukan layar
  const next = () => { if (i >= ks.length) return; const k = ks[i++], im = IMG[k];
    pinImg(im).then(o => { if (o && IMG[k] === im) IMG[k] = o; else unpinImg(o); setTimeout(next, 0); }); };
  next();
}
let bgWait = 0; // layar tetap gelap ("Memuat...") sampai latar lokasi baru siap, maksimal 4 detik
function bgBusy() { return bgWait < 4 && Object.values(BG_BMP).includes('loading'); }
function bgPrep(sc) {
  if (!Object.keys(BG_ORIG).length) for (const k in IMG) if (IMG[k] && IMG[k].src && IMG[k].src.includes('/assets/bg/')) BG_ORIG[k] = IMG[k];
  const want = new Set([...bgKeys(scene), ...bgKeys(sc)]);
  for (const k in BG_BMP) if (!want.has(k)) { const o = BG_BMP[k]; delete BG_BMP[k]; IMG[k] = BG_ORIG[k]; unpinImg(o); } // lepas dulu → memori lega
  for (const k of want) if (!BG_BMP[k]) { // latar disalin ke kanvas, bukan ImageBitmap (ImageBitmap dari latar .webp bikin tab Chrome crash)
    BG_BMP[k] = 'loading';
    pinImg(BG_ORIG[k], true).then(o => { if (o && BG_BMP[k] === 'loading') { BG_BMP[k] = o; IMG[k] = o; } else { unpinImg(o); if (BG_BMP[k] === 'loading') BG_BMP[k] = 'none'; } });
  }
}
function enterScene(sc) {
  chill.on = false; chill.k = 0; chill.idle = 0; document.body.classList.remove('cinema');
  if (G) { const v = statOf().visit = statOf().visit || []; const pl = sc === 'perahu' ? 'f_' + fishing.loc : sc; if (!v.includes(pl)) v.push(pl); }
  scene = sc; G.scene = sc === 'perahu' ? (fishing.loc === 'situ' ? 'situ' : fishing.loc === 'pantai' ? 'pantai' : fishing.loc === 'sarangan' ? 'sarangan' : fishing.loc === 'leuwi' ? 'hutan' : fishing.loc === 'bakau' ? 'bedul' : 'dermaga') : sc === 'kayak' ? 'bedul' : sc === 'selam' ? 'susur' : sc; ambientReset();
  CAMP_PT = CAMP_SITES[sc === 'pantai' ? 'pantai' : sc === 'hutan' ? 'hutan' : sc === 'bedul' ? 'bedul' : 'camp'];
  if (sc === 'warung' || sc === 'kafe' || sc === 'penyetan') setVenue(sc === 'kafe' ? 'kafe' : sc === 'penyetan' ? 'kawi' : 'warung');
  if (sc !== 'penyetan') PG = null;
  if (sc === 'perahu') fishing.enter();
  if (sc === 'hub') hubEnter();
  updateHUD(); save(); bgPrep(sc);
}
function advanceTime(min) {
  const before = G.minute; G.minute += min; tourTick(); replyTick(); coldTick();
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
  pantai: (() => { const k = W / 1672, sc = pts => pts.map(([x, y]) => [x * k, y * k]); return { // laut di peta pantai (koordinat peta 1672)
    poly: sc([[230, 250], [1672, 222], [1672, 330], [1480, 345], [1260, 335], [1180, 420], [1150, 445], [640, 445], [200, 452], [110, 415], [180, 330]]),
    holes: [sc([[650, 315], [795, 315], [865, 505], [760, 505]]), sc([[120, 360], [330, 360], [330, 420], [120, 420]])],
    yTop: 222 * k, yBot: 452 * k, flowA: 1, sparkA: 1 }; })(),
  camp: (() => { const k = W / 1672, sc = pts => pts.map(([x, y]) => [x * k, y * k]); return { // danau di Area Camping (koordinat peta 1672)
    poly: sc([[0, 212], [282, 212], [272, 300], [232, 360], [240, 470], [262, 520], [300, 540], [420, 580], [520, 622], [600, 662], [640, 702], [700, 760], [760, 802], [800, 862], [860, 941], [0, 941]]),
    holes: [sc([[40, 378], [272, 378], [272, 502], [40, 502]]), sc([[226, 588], [452, 588], [452, 702], [226, 702]]), sc([[0, 640], [150, 636], [300, 770], [470, 856], [500, 941], [0, 941]])],
    yTop: 212 * k, yBot: 941 * k, flowA: 0.8, sparkA: 0.9 }; })(),
  // air beranimasi di area lain (koordinat peta 1672 → layar; ww = lebar dunia untuk peta berkamera)
  hutan: (() => { const k = W / 1672, sc = pts => pts.map(([x, y]) => [x * k, y * k]); return { // sungai di kanan Bumi Perkemahan Hutan Pinus
    poly: sc([[1460, 180], [1530, 140], [1672, 140], [1672, 941], [1380, 941], [1290, 880], [1300, 820], [1400, 780], [1470, 720], [1450, 640], [1510, 570], [1530, 480], [1490, 390], [1470, 300]]),
    holes: [sc([[1250, 600], [1600, 640], [1600, 760], [1250, 720]])], yTop: 140 * k, yBot: 941 * k, flowA: 0.5, sparkA: 0.8 }; })(),
  sarangan: (() => { const k = W / 1672, sc = pts => pts.map(([x, y]) => [x * k, y * k]), o = 1672; return { // Telaga Sarangan (peta lebar 2 bagian)
    poly: sc([[290, 330], [360, 300], [500, 292], [o + 1100, 290], [o + 1000, 330], [o + 940, 400], [o + 1000, 440], [o + 1180, 500], [o + 1240, 560], [o + 900, 580], [o + 820, 600], [1672, 600], [1250, 590], [1170, 560], [1170, 500], [560, 495], [450, 450], [340, 400]]),
    holes: [sc([[o + 530, 300], [o + 880, 300], [o + 870, 380], [o + 520, 380]])], yTop: 290 * k, yBot: 600 * k, flowA: 0.55, sparkA: 0.9, ww: (1672 + 1420) * k }; })(),
  bedul: (() => { const k = W / 1672, sc = pts => pts.map(([x, y]) => [x * k, y * k]); return { // sungai bakau di dermaga Bedul
    poly: sc([[0, 0], [560, 0], [520, 60], [560, 120], [620, 200], [700, 380], [840, 560], [860, 700], [640, 740], [560, 800], [400, 700], [280, 620], [120, 600], [0, 580]]),
    holes: [sc([[120, 340], [600, 330], [860, 560], [860, 660], [700, 660], [420, 440], [120, 420]])], yTop: 0, yBot: 800 * k, flowA: 0.55, sparkA: 0.8 }; })(),
  lembur: (() => { const k = W / 1672, sc = pts => pts.map(([x, y]) => [x * k, y * k]); return { // sawah & sungai kecil Lembur Saguling (peta lebar 3529)
    poly: sc([[2330, 405], [2700, 398], [3050, 408], [3250, 440], [3270, 480], [3210, 496], [2900, 490], [2400, 482], [2330, 452]]),
    holes: [], extra: [sc([[3005, 498], [3529, 498], [3529, 556], [3010, 552]]), sc([[2390, 312], [2950, 312], [2950, 366], [2390, 366]]), sc([[1990, 410], [2320, 410], [2320, 480], [1990, 480]]),
      sc([[1745, 300], [2000, 300], [2000, 360], [1745, 360]]), sc([[2700, 832], [3380, 832], [3400, 941], [2680, 941]]),
      sc([[1300, 290], [1360, 280], [1420, 330], [1520, 378], [1580, 395], [1560, 422], [1450, 420], [1400, 382], [1330, 332]])],
    yTop: 280 * k, yBot: 941 * k, flowA: 0.35, sparkA: 0.75, ww: 3529 * k }; })(),
  susur: (() => { const k = W / 1672, sc = pts => pts.map(([x, y]) => [x * k, y * k]); return { // laut & kolam karang Susur Pantai (peta lebar 3529)
    poly: sc([[0, 112], [2960, 112], [2920, 200], [2860, 300], [2880, 420], [2760, 470], [2560, 470], [2470, 400], [2330, 330], [1700, 320], [1460, 312], [1000, 300], [0, 290]]),
    holes: [], extra: [sc([[1730, 330], [1900, 328], [2050, 380], [2000, 462], [1850, 462], [1740, 420]]), sc([[2050, 412], [2200, 410], [2280, 470], [2100, 482]])],
    yTop: 112 * k, yBot: 480 * k, flowA: 0.5, sparkA: 0.9, ww: 3529 * k }; })(),
  kayak: { poly: [[0, 420], [W, 420], [W, H], [0, H]], holes: [], yTop: 420, yBot: H, flowA: 0.4, sparkA: 0.7 }, // lorong bakau (layar samping)
};
for (const k in LAKE) {
  const L = LAKE[k], p = new Path2D();
  const add = pts => { pts.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath(); };
  add(L.poly); L.holes.forEach(add); L.path = p;
  if (L.extra) { L.path = new Path2D(); const p2 = L.path, add2 = pts => { pts.forEach((q, i) => i ? p2.lineTo(q[0], q[1]) : p2.moveTo(q[0], q[1])); p2.closePath(); }; add2(L.poly); L.extra.forEach(add2); L.poly = [L.poly, ...L.extra].flat(); }
}
const amb = { fx: [], jumps: [], birds: [], rippleT: 0, jumpT: 3, birdT: 2 };
function ambientReset() { wind.leaves = []; wind.streaks = []; amb.fx = []; amb.jumps = []; amb.birds = []; amb.jumpT = rand(1.5, 4); amb.birdT = rand(1, 4); }
const lakeScale = (L, y) => 0.25 + clamp((y - L.yTop) / (L.yBot - L.yTop), 0, 1) * 0.75;
function lakePoint(L) {
  for (let i = 0; i < 20; i++) {
    const x = rand(20, (L.ww || W) - 20), y = rand(L.yTop + 6, L.yBot - 4);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const ok = ctx.isPointInPath(L.path, x, y, 'evenodd'); ctx.restore(); // tanpa skala layar, supaya titik benar-benar di air
    if (ok) return { x, y };
  }
  return null;
}
// ikan yang boleh melompat di tiap perairan (harus masuk akal: tidak ada ikan laut di sawah, udang/kepiting/cumi tidak melompat)
const JUMP_POOL = {
  lembur: ['wader', 'wader', 'mujair', 'betok', 'nilem'],                 // ikan kecil sawah & selokan (mina padi)
  dermaga: ['nila', 'nilem', 'tawes', 'ikan_mas', 'mujair', 'hampal'],    // Waduk Saguling
  saguling: ['nila', 'nilem', 'tawes', 'ikan_mas', 'mujair', 'hampal'],
  situ: ['nila', 'nilem', 'tawes', 'ikan_mas', 'betok'], camp: ['nila', 'nilem', 'tawes', 'ikan_mas', 'betok'], perahu_situ: ['nila', 'nilem', 'tawes', 'ikan_mas', 'betok'],
  hutan: ['paray', 'beunteur', 'wader', 'nilem'], leuwi: ['paray', 'beunteur', 'wader', 'nilem', 'tawes'],   // sungai pegunungan
  sarangan: ['nila', 'ikan_mas', 'tawes', 'nilem'],
  pantai: ['belanak', 'belanak', 'tongkol', 'baronang', 'kuwe', 'layaran'], susur: ['belanak', 'belanak', 'tongkol', 'baronang', 'kuwe'],   // laut lepas
  bedul: ['glodok', 'glodok', 'belanak', 'kakap_putih'], kayak: ['glodok', 'glodok', 'belanak', 'kakap_putih'], bakau: ['glodok', 'glodok', 'belanak', 'kakap_putih'],   // bakau
};
function jumpPool(key) { if (key === 'perahu') key = (typeof fishing !== 'undefined' && fishing.loc) || 'saguling'; return (JUMP_POOL[key] || []).filter(k => FISH[k] && IMG['f_' + k]); }
function ambientUpdate(dt, key) {
  birdsUpdate(dt); catUpdate(dt);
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
        const types = jumpPool(key), s = lakeScale(L, p.y); 
        if (types.length) { amb.jumps.push({ type: types[Math.floor(Math.random() * types.length)], x: p.x, y: p.y, s, dir: Math.random() < .5 ? -1 : 1, t: 0, dur: 0.9 });
        amb.fx.push({ kind: 'splash', x: p.x, y: p.y - 30 * s, s: s * 0.7, t: 0, a: 0.9 }); }
      }
    }
  }
  amb.birdT -= dt;
  if (amb.birdT <= 0 && amb.birds.length < 8) {
    amb.birdT = tod().sore > 0.3 ? rand(4, 7) : rand(8, 14);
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
function drawWater(key, ox = 0) { // ox = posisi kamera (peta yang bisa digulir)
  const L = LAKE[key];
  ctx.save(); ctx.clip(L.path, 'evenodd');
  const ff = Math.floor(now * 6) % 8, sf = Math.floor(now * 7) % 8;
  // baris perspektif: makin jauh makin kecil
  for (let y = L.yTop; y < L.yBot;) {
    const s = lakeScale(L, y) * 0.55, size = 512 * s, drift = (now * 14 * s) % size;
    ctx.globalAlpha = L.flowA;
    for (let x = ox - size - ((ox % size) || 0) + drift; x < ox + W; x += size) ctx.drawImage(IMG.flow, ff * 512, 0, 512, 512, x, y, size, size);
    ctx.globalAlpha = L.sparkA; ctx.globalCompositeOperation = 'lighter';
    for (let x = ox - size - ((ox % size) || 0) - drift * 0.5; x < ox + W + size; x += size) { ctx.drawImage(IMG.sparkle, sf * 512, 0, 512, 512, x, y, size, size); ctx.drawImage(IMG.sparkle, ((sf + 4) % 8) * 512, 0, 512, 512, x + size / 2, y + size / 4, size, size); }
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
    const p = j.t / j.dur, img = IMG['f_' + j.type], s = j.s * 0.45 / fhd(IMG['f_' + j.type]);
    const x = j.x + j.dir * 60 * j.s * p, y = j.y - Math.sin(p * Math.PI) * 70 * j.s;
    ctx.save(); ctx.translate(x, y); if (j.dir < 0) ctx.scale(-1, 1); ctx.rotate((p - 0.5) * 1.6);
    ctx.drawImage(img, -img.width * s / 2, -img.height * s / 2, img.width * s, img.height * s); ctx.restore();
  }
}
function drawBirds() { // walet/sriti terbang di langit (sprite baris 4)
  for (const b of amb.birds) {
    const f = [0, 1, 2, 1][Math.floor(b.ph * 0.9) % 4];
    if (!birdSpr(3, f, b.x, b.y + 8, 16, b.dir < 0)) { ctx.strokeStyle = 'rgba(30,30,40,.75)'; ctx.lineWidth = 2; const k = Math.sin(b.ph) * 5; ctx.beginPath(); ctx.moveTo(b.x - 8, b.y - k); ctx.lineTo(b.x, b.y); ctx.lineTo(b.x + 8, b.y - k); ctx.stroke(); }
  }
}
// ---------------------------------------------------------------- KUCING PELIHARAAN "Si Oyen" (kucing.png: 4×4 sel 293×335)
// baris 0 jalan ke bawah · 1 jalan ke kanan (dibalik = kiri) · 2 jalan ke atas · 3: duduk, jilat kaki, tidur, makan ikan
const CAT_CW = 293, CAT_CH = 335, CAT_FOOT = [325, 273, 312, 294];
const CAT = { x: 0, y: 0, dir: 'd', moving: false, t: 0, idle: 0, sc: null, eatT: 0, heart: 0 };
const CAT_STRAY = { x: 205, y: 655 };                       // Si Oyen liar tidur dekat perahu-perahu Dermaga
const catOwned = () => !!(G && G.cat && G.cat.owned), catFed = () => catOwned() && G.cat.fed === G.day;
const catScene = () => ['dermaga', 'situ', 'hub', 'camp', 'pantai'].includes(scene) ? scene : null;
const catScale = y => scene === 'dermaga' ? dermagaScale(y) : scene === 'situ' ? situScale(y) : scene === 'camp' || scene === 'pantai' ? campScale(y) : 0.78;
function catUpdate(dt) {
  const sc = catScene(); if (!sc) { CAT.sc = null; return; }
  if (CAT.eatT > 0) CAT.eatT -= dt; if (CAT.heart > 0) CAT.heart -= dt;
  if (!catOwned()) { // belum diadopsi: tidur di dermaga, bangun kalau didekati
    if (sc !== 'dermaga') { CAT.sc = null; return; }
    CAT.sc = sc; CAT.x = CAT_STRAY.x; CAT.y = CAT_STRAY.y; CAT.moving = false; CAT.dir = 'd';
    CAT.idle = dist(P.x, P.y, CAT.x, CAT.y) < 120 ? 3 : 99;
    if (!menuOpen && dist(P.x, P.y, CAT.x, CAT.y) < 75 && hit('k')) catInteract();
    return;
  }
  if (CAT.sc !== sc) { CAT.sc = sc; CAT.x = P.x - 40; CAT.y = P.y + 4; CAT.idle = 0; }
  if (menuOpen) return;
  const tx = P.x + (P.dir === 'left' ? 46 : P.dir === 'right' ? -46 : -30), ty = P.y + (P.dir === 'up' ? 24 : P.dir === 'down' ? -12 : 6);
  const d = dist(CAT.x, CAT.y, tx, ty);
  if (d > 420) { CAT.x = tx; CAT.y = ty; }
  if (CAT.eatT > 0) CAT.moving = false;
  else if (d > 24) {
    const sp = Math.min(260, 80 + d * 2.4) * catScale(CAT.y), dx = (tx - CAT.x) / d, dy = (ty - CAT.y) / d;
    CAT.x += dx * sp * dt; CAT.y += dy * sp * dt; CAT.moving = true; CAT.idle = 0;
    CAT.dir = Math.abs(dx) > Math.abs(dy) * 0.9 ? (dx < 0 ? 'l' : 'r') : (dy < 0 ? 'u' : 'd');
  } else { CAT.moving = false; CAT.idle += dt; }
  CAT.t += dt * (CAT.moving ? 9 : 0);
  if (dist(P.x, P.y, CAT.x, CAT.y) < 75 && hit('k')) catInteract();
}
function catTakeFish() { // ambil ikan terkecil dari cooler
  if (!G.cooler.length) return null; let i = 0; G.cooler.forEach((f, j) => { if (f.kg < G.cooler[i].kg) i = j; });
  return G.cooler.splice(i, 1)[0];
}
function catInteract() {
  if (catOwned() && catFed()) { CAT.heart = 1.6; CAT.idle = 3; sfx('purr'); toast(`😺 ${G.cat.name} mendengkur manja. Hoki hari ini sudah aktif.`, 2600); return; }
  const f = catTakeFish();
  if (!f) { sfx('meow'); toast(catOwned() ? `🐱 ${G.cat.name} lapar… tangkap ikan dulu, lalu tekan <b>K</b> untuk memberi makan.` : '🐱 Ngeong… kucing oren ini kelaparan. Tangkap ikan kecil dulu, lalu kasih (tekan <b>K</b>).', 3500); return; }
  const first = !catOwned();
  G.cat = { owned: true, name: 'Si Oyen', fed: G.day, n: ((G.cat && G.cat.n) || 0) + 1 };
  CAT.eatT = 2.4; CAT.heart = 2.4; CAT.idle = 0; sfx('meow'); updateHUD(); save();
  toast(first ? `🐱 <b>Si Oyen</b> makan ${FISH[f.type].name} lalu ikut kamu! Kasih ikan tiap hari (tekan <b>K</b>) → <b>hoki</b>: ikan langka lebih sering muncul.`
              : `🐟 ${G.cat.name} makan ${FISH[f.type].name}. <b>Hoki kucing</b> aktif hari ini: ikan langka & legenda +25%!`, 5000);
}
function catFrame() {
  if (CAT.moving) { const row = CAT.dir === 'd' ? 0 : CAT.dir === 'u' ? 2 : 1; return [row, Math.floor(CAT.t) % 4, CAT.dir === 'l']; }
  if (CAT.eatT > 0) return [3, 3, false];
  if (CAT.idle > 25) return [3, 2, false];
  if (CAT.idle > 1.5 && now % 7 < 1.2) return [3, 1, false];
  return [3, 0, false];
}
function drawCatSpr(row, col, x, y, scale, flip = false) {
  const im = IMG.kucing; if (!im) return; const h = 58 * scale, w = h * CAT_CW / CAT_CH, k = h / CAT_CH, cf = charFilter();
  ctx.save(); if (cf) ctx.filter = cf; ctx.translate(px(x), px(y + (CAT_CH - CAT_FOOT[row]) * k)); if (flip) ctx.scale(-1, 1);
  ctx.drawImage(im, col * CAT_CW, row * CAT_CH, CAT_CW, CAT_CH, -w / 2, -h, w, h); ctx.restore();
}
function drawCat() {
  if (!CAT.sc || !IMG.kucing) return;
  const s = catScale(CAT.y), [row, col, flip] = catFrame();
  shadow(CAT.x, CAT.y, 13 * s);
  drawCatSpr(row, col, CAT.x, CAT.y, s, flip);
  if (row === 3 && col === 2) label('💤', CAT.x + 16 * s, CAT.y - 40 * s + Math.sin(now * 2) * 2, 12);
  if (CAT.heart > 0) label('❤', CAT.x, CAT.y - 62 * s - (2.4 - CAT.heart) * 10, 14, '#ff6b8a');
  if (dist(P.x, P.y, CAT.x, CAT.y) < 75 && !catFed()) label(catOwned() ? 'K 🐟 kasih makan' : 'K 🐟 kasih ikan', CAT.x, CAT.y - 66 * s, 11, '#ffe9b8');
}
const drawCatBack = () => { if (CAT.sc && CAT.y <= P.y) drawCat(); }, drawCatFront = () => { if (CAT.sc && CAT.y > P.y) drawCat(); };
// ---------------------------------------------------------------- BURUNG KHAS JABAR (sprite burung.png: 4 baris × 4 frame, sel 355×265)
// baris 0 kuntul (berdiri, matuk, terbang×2) · 1 burung gereja (diri, loncat, matuk, terbang) · 2 raja udang (hinggap, nukik, terbang, bawa ikan) · 3 walet
const BIRD_CW = 355, BIRD_CH = 265;
const birdCache = {};
function birdFrame(row, f, h) { // potongan sprite yang sudah diperkecil (dibuat sekali per ukuran)
  const hh = Math.max(8, Math.round(h * RES)), key = row + '_' + f + '_' + hh; if (birdCache[key]) return birdCache[key];
  const im = IMG.burung; if (!im) return null; const ww = Math.round(hh * BIRD_CW / BIRD_CH), c = document.createElement('canvas'); c.width = ww; c.height = hh;
  const g = c.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(im, f * BIRD_CW, row * BIRD_CH, BIRD_CW, BIRD_CH, 0, 0, ww, hh);
  return (birdCache[key] = c);
}
function birdSpr(row, f, x, yb, h, flip = false, alpha = 1, rot = 0) { // x tengah, yb bawah sel, h tinggi sel di layar
  const c = birdFrame(row, f, h); if (!c) return false; const w = h * BIRD_CW / BIRD_CH;
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, yb - h / 2); if (flip) ctx.scale(-1, 1); if (rot) ctx.rotate(rot);
  ctx.drawImage(c, -w / 2, -h / 2, w, h); ctx.restore(); return true;
}
const EGRET_SPOTS = { dermaga: { h: 54, r: 140, pts: [[1196, 423], [985, 292, 26]] }, situ: { h: 42, r: 120, pts: [[760, 628], [1050, 630]] }, camp: { h: 36, r: 110, pts: [[429, 530], [521, 592]] } };
const birdz = { sc: null, egrets: [], flock: null, flockT: 4, king: null, kingT: 20 };
const dayBird = () => tod().malam < 0.45 && !isRaining();
function birdsReset(sc) {
  birdz.sc = sc; birdz.flock = null; birdz.flockT = rand(2, 6); birdz.king = null; birdz.kingT = rand(12, 30);
  const E = EGRET_SPOTS[sc]; birdz.egrets = E ? E.pts.filter(() => Math.random() < 0.8).map(([x, y, h]) => ({ x, y, h: h || E.h, hx: x, hy: y, st: 'stand', t: rand(0, 3), peck: 0, dir: Math.random() < 0.5 ? 1 : -1, back: 0 })) : [];
}
function groundPoint(sc) { // titik tanah acak untuk burung gereja
  for (let i = 0; i < 40; i++) {
    const x = rand(80, W - 80), y = rand(300, H - 40);
    if (sc === 'hub' ? hubStand(x, y) : sc === 'camp' ? campStand(x, y) : false) return { x, y };
  }
  return null;
}
function birdsUpdate(dt) {
  const sc = scene === 'perahu' ? 'perahu' : scene; if (birdz.sc !== sc) birdsReset(sc); natureSounds(dt, sc);
  const day = dayBird(), E = EGRET_SPOTS[sc];
  // kuntul: berdiri/matuk di air dangkal, kabur terbang kalau Bambi mendekat
  for (const e of birdz.egrets) {
    e.t += dt;
    if (e.st === 'stand') {
      if (e.peck > 0) e.peck -= dt; else if (Math.random() < dt * 0.25) { e.peck = 0.7; amb.fx.push({ kind: 'ripple', x: e.x + e.dir * e.h * 0.45, y: e.y, s: 0.35 * e.h / 54, t: 0, a: 0.7 }); }
      if (Math.random() < dt * 0.05) e.dir *= -1;
      if (dist(P.x, P.y, e.x, e.y) < E.r || !day) { e.st = 'fly'; e.dir = P.x > e.x ? -1 : 1; e.vx = e.dir * rand(110, 150); e.vy = -rand(55, 85); e.t = 0; if (day) sfx('egret', e.h / 54); }
    } else if (e.st === 'fly') {
      e.x += e.vx * dt; e.y += e.vy * dt; e.vy -= 8 * dt;
      if (e.x < -80 || e.x > W + 80 || e.y < -80) { e.st = 'away'; e.back = rand(35, 70); }
    } else if (e.st === 'away') { // balik lagi kalau Bambi sudah jauh
      e.back -= dt; if (e.back <= 0 && day && dist(P.x, P.y, e.hx, e.hy) > E.r * 2) { e.st = 'land'; e.t = 0; e.dir = Math.random() < 0.5 ? 1 : -1; e.x = e.hx - e.dir * 420; e.y = e.hy - 220; }
    } else if (e.st === 'land') { const k = Math.min(1, dt * 1.2); e.x += (e.hx - e.x) * k; e.y += (e.hy - e.y) * k; if (dist(e.x, e.y, e.hx, e.hy) < 4) { e.x = e.hx; e.y = e.hy; e.st = 'stand'; e.t = 0; amb.fx.push({ kind: 'ripple', x: e.x, y: e.y, s: 0.5, t: 0, a: 0.8 }); } }
  }
  // burung gereja: rombongan 3-5 ekor loncat-loncat di tanah (pasar & camping), kabur kalau didekati
  if (sc === 'hub' || sc === 'camp') {
    const F = birdz.flock;
    if (!F) { birdz.flockT -= dt; if (birdz.flockT <= 0 && day) { const p = groundPoint(sc); birdz.flockT = rand(6, 14);
        if (p && dist(P.x, P.y, p.x, p.y) > 220) birdz.flock = { x: p.x, y: p.y, flee: false, b: Array.from({ length: 3 + Math.floor(Math.random() * 3) }, () => ({ dx: rand(-34, 34), dy: rand(-12, 12), st: 0, t: rand(0, 2), hop: 0, dir: Math.random() < 0.5 ? 1 : -1, vx: 0, vy: 0, fy: 0 })) }; } }
    else {
      if (!F.flee && (dist(P.x, P.y, F.x, F.y) < 95 || !day)) { F.flee = true; if (day) { sfx('flutter'); sfx('chirp'); } for (const b of F.b) { b.dir = P.x > F.x + b.dx ? -1 : 1; b.vx = b.dir * rand(140, 200); b.vy = -rand(90, 150); } }
      for (const b of F.b) {
        b.t += dt;
        if (F.flee) { b.dx += b.vx * dt; b.fy += b.vy * dt; continue; }
        if (b.hop > 0) { b.hop -= dt; b.dx += b.dir * 38 * dt; }
        else if (b.t > 0.6) { b.t = 0; const r = Math.random(); if (r < 0.35) { b.hop = 0.25; if (Math.random() < 0.3) b.dir *= -1; } b.st = r < 0.35 ? 1 : r < 0.75 ? 2 : 0; b.dx = clamp(b.dx, -50, 50); }
      }
      if (F.flee && F.b.every(b => Math.abs(b.dx) > W || b.fy < -500)) birdz.flock = null;
    }
  }
  // raja udang: sesekali menukik ke danau di layar mancing, keluar membawa ikan kecil
  if (sc === 'perahu') {
    const K = birdz.king;
    if (!K) { birdz.kingT -= dt; if (birdz.kingT <= 0) { birdz.kingT = rand(25, 50); if (day) { const dir = Math.random() < 0.5 ? 1 : -1; birdz.king = { st: 'in', dir, x: dir > 0 ? -40 : W + 40, y: rand(70, 120), tx: rand(220, W - 220), t: 0 }; sfx('kingfisher', 0.8); } } }
    else {
      K.t += dt;
      if (K.st === 'in') { K.x += K.dir * 210 * dt; K.y += Math.sin(K.t * 4) * 0.4; if (Math.abs(K.x - K.tx) < 40) { K.st = 'dive'; K.t = 0; K.sx = K.x; K.sy = K.y; } }
      else if (K.st === 'dive') { const p = Math.min(1, K.t / 0.45); K.x = K.sx + K.dir * 50 * p; K.y = K.sy + (WATER_Y - 2 - K.sy) * p * p;
        if (p >= 1) { K.st = 'under'; K.t = 0; amb.fx.push({ kind: 'splash', x: K.x, y: WATER_Y, s: 0.6, t: 0, a: 0.9 }); amb.fx.push({ kind: 'ripple', x: K.x, y: WATER_Y + 2, s: 0.7, t: 0, a: 0.8 }); birdz.splash = { x: K.x, t: 0 }; sfx && sfx('splash'); } }
      else if (K.st === 'under') { if (K.t > 0.5) { K.st = 'out'; K.t = 0; K.got = Math.random() < 0.7; sfx('flutter', 0.6); } }
      else { K.x += K.dir * 170 * dt; K.y -= 120 * dt * Math.max(0.3, 1 - K.t * 0.5); if (K.y < -40 || K.x < -60 || K.x > W + 60) birdz.king = null; }
    }
    if (birdz.splash) { birdz.splash.t += dt; if (birdz.splash.t > 0.7) birdz.splash = null; }
  }
}
function drawEgrets() {
  const E = EGRET_SPOTS[birdz.sc]; if (!E) return; const cf = charFilter();
  for (const e of birdz.egrets) {
    if (e.st === 'away') continue;
    const fly = e.st === 'fly' || e.st === 'land', f = fly ? 2 + Math.floor(e.t * 7) % 2 : (e.peck > 0 ? 1 : 0), flip = e.dir < 0;
    ctx.save(); if (cf) ctx.filter = cf;
    if (!fly) { // pantulan samar di air + riak di kaki
      ctx.save(); ctx.translate(0, e.y * 2); ctx.scale(1, -1); birdSpr(0, f, e.x, e.y + 1, e.h * 0.95, flip, 0.16); ctx.restore();
      ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(e.x - (flip ? -4 : 4) * e.h / 54, e.y - 1, (10 + Math.sin(now * 3 + e.x) * 2) * e.h / 54, 3 * e.h / 54, 0, 0, Math.PI * 2); ctx.stroke();
    }
    birdSpr(0, f, e.x, e.y + e.h * 0.04, e.h, flip);
    ctx.restore();
  }
}
function drawSparrows() {
  const F = birdz.flock; if (!F) return; const h = birdz.sc === 'hub' ? 22 : 17, cf = charFilter();
  ctx.save(); if (cf) ctx.filter = cf;
  for (const b of F.b) {
    const x = F.x + b.dx, y = F.y + b.dy + b.fy, f = F.flee ? 3 : b.st, hopY = b.hop > 0 ? -Math.sin((0.25 - b.hop) / 0.25 * Math.PI) * 5 : 0;
    if (!F.flee) { ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(x, y, 5, 1.6, 0, 0, Math.PI * 2); ctx.fill(); }
    birdSpr(1, f, x, y + hopY + h * 0.08, h, b.dir < 0);
  }
  ctx.restore();
}
function drawKingfisher() {
  const K = birdz.king;
  if (birdz.splash) { const sp = birdz.splash, k = sp.t / 0.7; ctx.fillStyle = `rgba(230,250,255,${0.8 * (1 - k)})`;
    for (let i = 0; i < 7; i++) { const a = -Math.PI * (0.15 + 0.7 * i / 6), r = 6 + k * 26; ctx.beginPath(); ctx.arc(sp.x + Math.cos(a) * r, WATER_Y - 2 + Math.sin(a) * r * 1.2 + k * k * 30, 2.2 * (1 - k * 0.5), 0, Math.PI * 2); ctx.fill(); } }
  if (!K || K.st === 'under') return;
  const h = 40, flip = K.dir < 0;
  if (K.st === 'in') birdSpr(2, 2, K.x, K.y + h / 2, h, flip, 1, Math.sin(K.t * 9) * 0.04);
  else if (K.st === 'dive') birdSpr(2, 1, K.x, K.y + h / 2, h, flip, 1, 0.25 * (flip ? -1 : 1));
  else birdSpr(2, K.got ? 3 : 2, K.x, K.y + h / 2, h, flip, 1, -0.25 * (flip ? -1 : 1));
}
// cahaya & riak di bawah air (Lokasi 1)
// dasar air (potongan gambar 'dalam'), versi laut diwarnai pasir — dibuat sekali lalu dipakai ulang
const seabedC = {};
function seabedImg(laut) {
  const k = laut ? 'laut' : 'danau'; if (seabedC[k]) return seabedC[k];
  const c = document.createElement('canvas'); c.width = 1554; c.height = 256; const g = c.getContext('2d');
  if (laut) g.filter = 'sepia(.55) saturate(1.3) brightness(1.15) hue-rotate(-10deg)';
  g.drawImage(IMG.dalam, 14, 250, 1554, 256, 0, 0, 1554, 256); return (seabedC[k] = c);
}
// ---- siluet ikan (tanpa Kacamata Polarisasi hanya terlihat bayangan & ukurannya)
const fishSilC = {};
const seeFish = () => G && G.upg.kacamata > 0;
function fishSil(type) {
  if (fishSilC[type]) return fishSilC[type]; const im = IMG['f_' + type]; if (!im) return null;
  const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.hd = im.hd; const g = c.getContext('2d');
  g.drawImage(im, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgb(6,26,44)'; g.fillRect(0, 0, c.width, c.height);
  return (fishSilC[type] = c);
}
// ---- lapisan bawah air dari sprite: lapisan tengah (Saguling / Situ) + tanaman depan bergoyang
for (const k of ['mid_saguling', 'mid_situ', 'kelp', 'hydrilla', 'rumput', 'teratai', 'gelagah', 'batu_lumut', 'spons', 'kayu_lumut', 'karang_1', 'karang_2', 'karang_3', 'karang_4', 'karang_5', 'karang_6', 'karang_7', 'karang_8']) toLoad['uw_' + k] = `assets/uw/${k}.webp`;
const UW_PLANTS = {
  saguling: [[50, 'kelp', 250], [235, 'batu_lumut', 140], [450, 'hydrilla', 210], [690, 'kayu_lumut', 140], [915, 'rumput', 190], [1110, 'spons', 130], [1245, 'kelp', 220]],
  situ: [[45, 'rumput', 200], [225, 'teratai', 290], [440, 'hydrilla', 190], [640, 'gelagah', 270], [860, 'batu_lumut', 140], [1065, 'teratai', 250], [1230, 'rumput', 185]],
  pantai: [[40, 'karang_5', 230], [205, 'karang_1', 140], [380, 'karang_2', 200], [585, 'karang_8', 165], [770, 'karang_4', 185], [930, 'karang_7', 130], [1080, 'karang_6', 115], [1225, 'karang_3', 150]],
};
const REEF_BACK = [[90, 'karang_8'], [300, 'karang_2'], [520, 'karang_3'], [760, 'karang_1'], [980, 'karang_2'], [1180, 'karang_4']];
function uwReefBack() { // terumbu karang jauh (gelap & biru, ikut parallax perahu)
  const off = -((BOAT.x / W) * 0.25 * W);
  for (const [x, key] of REEF_BACK) { const im = uwTinted(key, 'brightness(.42) saturate(.55) hue-rotate(-20deg)'); if (!im) continue;
    const hh = 170, ww = im.width * hh / im.height; ctx.globalAlpha = 0.6; ctx.drawImage(im, ((x + off) % (W + 300) + W + 300) % (W + 300) - 150 - ww / 2, WORLD_H - 360 - hh * 0.2, ww, hh); }
  ctx.globalAlpha = 1;
}
const uwCache = {};
function uwMasked(key) { // lapisan tengah dengan tepi atas/bawah memudar (dibuat sekali)
  if (uwCache[key]) return uwCache[key]; const im = IMG['uw_' + key]; if (!im) return null;
  const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0);
  g.globalCompositeOperation = 'destination-in'; const gr = g.createLinearGradient(0, 0, 0, c.height);
  gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.2, 'rgba(0,0,0,1)'); gr.addColorStop(0.82, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, c.width, c.height); return (uwCache[key] = c);
}
// siapkan semua cache berat saat loading (supaya tidak patah-patah saat pertama masuk lokasi)
function warmCaches() {
  try {
    for (const im of Object.values(IMG)) if (im && im.decode && im.complete) im.decode().catch(() => {});
    const F = { saguling: 'brightness(.72) saturate(.85) hue-rotate(-8deg)', situ: 'brightness(.92) saturate(.95)', pantai: 'brightness(.88) saturate(1.05)' };
    for (const loc in F) for (const [, key] of UW_PLANTS[loc]) uwTinted(key, F[loc]);
    for (const [, key] of REEF_BACK) uwTinted(key, 'brightness(.42) saturate(.55) hue-rotate(-20deg)');
    seabedImg(true); seabedImg(false); uwMasked('mid_saguling'); uwMasked('mid_situ');
    for (const t in FISH) fishSil(t);
    // kirim semua gambar ke kartu grafis sekarang (digambar 1 piksel di kanvas utama lalu dihapus) → tidak patah saat pertama masuk lokasi
    // pakai pengaturan perkecil yang SAMA dengan game (kualitas tinggi, ukuran mirip) supaya versi perkecilnya ikut disiapkan
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    const pre = im => { const w = im.width || im.naturalWidth, h = im.height || im.naturalHeight; if (!w) return; const k = Math.min(1, cv.width / w) * 0.77; try { ctx.drawImage(im, 0, 0, Math.max(1, w * k), Math.max(1, h * k)); } catch (e) {} };
    for (const im of Object.values(IMG)) if (im) pre(im);
    for (const c of Object.values(uwCache)) pre(c);
    for (const c of Object.values(seabedC)) pre(c);
    ctx.clearRect(0, 0, cv.width, cv.height); ctx.restore();
  } catch (e) { console.warn('warmCaches', e); }
}
function uwTinted(key, filt) { // tanaman diberi warna kedalaman sekali saja (hemat)
  const ck = key + filt; if (uwCache[ck]) return uwCache[ck]; const im = IMG['uw_' + key]; if (!im) return null;
  const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.filter = filt; g.drawImage(im, 0, 0); return (uwCache[ck] = c);
}
function uwMidLayer(loc) {
  if (loc === 'pantai') return uwReefBack();
  const c = uwMasked(loc === 'situ' || loc === 'sarangan' || loc === 'leuwi' || loc === 'bakau' ? 'mid_situ' : 'mid_saguling'); if (!c) return;
  const top = WATER_Y + 60, h = 780, w = c.width * h / c.height, off = -((BOAT.x / W) * 0.35 * W) - w * 0.15;
  ctx.globalAlpha = loc === 'situ' || loc === 'sarangan' || loc === 'leuwi' || loc === 'bakau' ? 0.72 : 0.62;
  for (let x = off % w - w; x < W; x += w) ctx.drawImage(c, x, top, w + 1, h);
  ctx.globalAlpha = 1;
}
function uwFrontPlants(loc) {
  const L = UW_PLANTS[loc === 'situ' || loc === 'sarangan' || loc === 'leuwi' || loc === 'bakau' ? 'situ' : loc === 'pantai' ? 'pantai' : 'saguling'], filt = loc === 'situ' || loc === 'sarangan' ? 'brightness(.92) saturate(.95)' : loc === 'pantai' ? 'brightness(.88) saturate(1.05)' : 'brightness(.72) saturate(.85) hue-rotate(-8deg)';
  for (const [x, key, hh] of L) {
    const im = uwTinted(key, filt); if (!im) continue;
    const ww = im.width * hh / im.height, by = WORLD_H - 4, N = 14, sh = im.height / N;
    for (let i = 0; i < N; i++) { // irisan dari atas: makin ke atas makin bergoyang
      const k = Math.pow(1 - i / N, 1.5), off = Math.sin(now * 1.3 + x * 0.01 + i * 0.25) * 7 * k;
      ctx.drawImage(im, 0, i * sh, im.width, sh + 0.5, x - ww / 2 + off, by - hh + i * hh / N, ww, hh / N + 0.6);
    }
  }
}
// ---- efek bawah air: partikel, kaustik, siluet kawanan ikan
const uw = { parts: null, schools: [] };
function uwParticles(cam) {
  if (!uw.parts) { uw.parts = []; for (let i = 0; i < 90; i++) uw.parts.push({ x: Math.random() * W, y: WATER_Y + 20 + Math.random() * (WORLD_H - WATER_Y - 40), z: 0.4 + Math.random() * 0.9, p: Math.random() * 6 }); }
  const top = cam + WATER_Y * 0, vis0 = cam - 20, vis1 = cam + H + 20;
  for (const q of uw.parts) {
    q.x += (Math.sin(now * 0.3 + q.p) * 6 + 4) * q.z / 60; q.y += Math.sin(now * 0.7 + q.p * 2) * 0.08 - 0.04 * q.z;
    if (q.x > W + 4) q.x = -4; if (q.y < WATER_Y + 10) q.y = WORLD_H - 30;
    if (q.y < vis0 || q.y > vis1) continue;
    const a = (0.18 + Math.sin(now * 2 + q.p) * 0.1) * q.z, d = clamp((q.y - WATER_Y) / (WORLD_H - WATER_Y), 0, 1);
    ctx.fillStyle = `rgba(${200 - d * 80},${235 - d * 60},255,${a})`; const sz = q.z > 1 ? 2 : 1; ctx.fillRect(q.x, q.y, sz, sz);
  }
}
function uwCaustics(cam) { // jaring cahaya berkilau di dekat permukaan
  if (cam > 420) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineWidth = 1.2;
  for (let j = 0; j < 3; j++) {
    const y0 = WATER_Y + 10 + j * 26, a = 0.07 - j * 0.018;
    ctx.strokeStyle = `rgba(190,250,255,${a})`; ctx.beginPath();
    for (let x = 0; x <= W; x += 6) { const y = y0 + Math.sin(x * 0.045 + now * 1.6 + j * 2) * 5 + Math.sin(x * 0.017 - now * 1.1 + j) * 7; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke();
  }
  ctx.restore();
}
function uwSchools(cam) { // kawanan ikan kecil berupa siluet gelap jauh di belakang (parallax)
  if (Math.random() < 0.004 && uw.schools.length < 3) { const dir = Math.random() < .5 ? 1 : -1, n = 6 + Math.floor(Math.random() * 8);
    uw.schools.push({ dir, x: dir > 0 ? -160 : W + 160, y: WATER_Y + 160 + Math.random() * (WORLD_H - WATER_Y - 520), v: 28 + Math.random() * 22, fish: Array.from({ length: n }, () => ({ dx: Math.random() * 120, dy: (Math.random() - 0.5) * 50, p: Math.random() * 6, s: 0.7 + Math.random() * 0.5 })) }); }
  ctx.save();
  for (const sc of uw.schools) {
    sc.x += sc.dir * sc.v / 60;
    for (const f of sc.fish) {
      const x = sc.x + f.dx * -sc.dir, y = sc.y + f.dy + Math.sin(now * 2 + f.p) * 4, L = 14 * f.s;
      ctx.fillStyle = 'rgba(2,20,38,.42)'; ctx.beginPath(); ctx.ellipse(x, y, L, L * 0.38, 0, 0, Math.PI * 2); ctx.fill();
      const tx = x - sc.dir * L, w = Math.sin(now * 8 + f.p) * 2; ctx.beginPath(); ctx.moveTo(tx, y); ctx.lineTo(tx - sc.dir * L * 0.6, y - L * 0.35 + w); ctx.lineTo(tx - sc.dir * L * 0.6, y + L * 0.35 + w); ctx.fill();
    }
  }
  uw.schools = uw.schools.filter(sc => sc.x > -320 && sc.x < W + 320);
  ctx.restore();
}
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
// permukaan danau beriak: tiap baris air digambar ulang dgn geser kiri-kanan (makin dekat makin besar)
const waveBuf = document.createElement('canvas');
function surfaceWaves(keys, sx, sy, sw, sh, dh, y0, y1) {
  // gabungkan lapisan siang/sore/malam SEKALI ke kanvas kecil, lalu riak cukup menggeser baris dari kanvas itu (dulu tiap baris × 3 lapisan)
  const kx = sw / W, bw = Math.ceil((W + 16) * RES), bh = Math.ceil((y1 - y0 + 4) * RES), t = tod();
  if (waveBuf.width !== bw || waveBuf.height !== bh) { waveBuf.width = bw; waveBuf.height = bh; }
  const g = waveBuf.getContext('2d'), ssx = sx - 8 * kx, ssy = sy + y0 / dh * sh, ssw = sw + 16 * kx, ssh = (y1 - y0 + 4) / dh * sh;
  g.globalAlpha = 1; g.drawImage(IMG[keys[0]], ssx, ssy, ssw, ssh, 0, 0, bw, bh);
  if (t.sore > 0 && t.malam < 1) { g.globalAlpha = t.sore; g.drawImage(IMG[keys[1]], ssx, ssy, ssw, ssh, 0, 0, bw, bh); }
  if (t.malam > 0) { g.globalAlpha = t.malam; g.drawImage(IMG[keys[2]], ssx, ssy, ssw, ssh, 0, 0, bw, bh); }
  g.globalAlpha = 1;
  for (let y = y0; y < y1; y += 3) {
    const u = (y - y0) / (y1 - y0), amp = 0.6 + u * u * 3.2;
    const off = Math.sin(now * 1.8 + y * 0.45) * amp + Math.sin(now * 0.9 - y * 0.16) * amp * 0.55;
    ctx.drawImage(waveBuf, 0, (y - y0) * RES, bw, 3 * RES, off - 8, y, W + 16, 3.3);
  }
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
  if (n > (G.stars || 1)) { G.stars = n; sfx('catch'); gainIlham(2, 'warung naik bintang'); toast(n === 5 ? '🏆 <b>Warung Terkenal Saguling!</b> Bintang 5 tercapai!' : `⭐ Warung naik jadi <b>bintang ${n}</b>! Pelanggan makin ramai.`, 5000); }
  else G.stars = Math.max(1, Math.min(G.stars || 1, 5));
}
const MISSION_FISH = ['nila', 'nilem', 'tawes', 'ikan_mas', 'betok'];
const LOC_NAME = { situ: 'Situ Datar Buana', pantai: 'Pantai Ciletuh', sarangan: 'Telaga Sarangan' };
// kumpulan jenis misi; tiap jenis hanya muncul kalau syaratnya sudah terpenuhi (warung terbuka, lokasi terbuka, level)
function missionPool() {
  const own = Object.keys(DISH).filter(d => G.recipes && G.recipes[d] && !DISH[d].venue), base = 8000 + G.day * 1500, ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const fishOk = MISSION_FISH.concat(isUnlocked('pantai') ? Object.keys(FISH).filter(k => FISH[k].laut && FISH[k].rar === 'Umum') : []);
  const P = [
    () => ({ type: 'catch', key: fishOk[ri(0, fishOk.length - 1)], n: ri(2, 4), reward: base + 4000 }),
    () => ({ type: 'any', key: null, n: ri(5, 8), reward: base + 3000 }),
  ];
  if (G.warungOk && own.length) {
    P.push(() => ({ type: 'serve', key: own[ri(0, own.length - 1)], n: ri(2, 3), reward: base + 6000 }));
    P.push(() => ({ type: 'cook', key: null, n: ri(3, 5), reward: base + 5000 }));
    P.push(() => ({ type: 'clean', key: null, n: ri(3, 5), reward: base + 4000 }));
  }
  P.push(() => ({ type: 'earn', key: null, n: Math.round((60000 + G.day * 15000) / 5000) * 5000, reward: base + 5000 }));
  if ((G.lv || 1) >= 3) P.push(() => ({ type: 'big', key: null, kg: [1.5, 2, 2.5][ri(0, 2)], n: 1, reward: base + 7000 }));
  if ((G.lv || 1) >= 5) P.push(() => ({ type: 'rare', key: null, n: 1, reward: base + 9000 }));
  const locs = ['situ', 'pantai', 'sarangan'].filter(isUnlocked);
  if (locs.length) P.push(() => ({ type: 'loc', key: locs[ri(0, locs.length - 1)], n: ri(3, 5), reward: base + 6000 }));
  if (isUnlocked('situ')) P.push(() => ({ type: 'camp', key: null, n: ri(1, 2), reward: base + 4000 }));
  return P;
}
function missionNew(avoid) { // satu misi baru yang jenisnya belum dipakai
  const P = missionPool().map(f => f()).filter(m => !avoid.includes(m.type));
  const m = P.length ? P[Math.floor(Math.random() * P.length)] : { type: 'any', key: null, n: 5, reward: 10000 };
  m.got = 0; return m;
}
function rollMissions() {
  G.missions = [];
  for (let i = 0; i < 3; i++) G.missions.push(missionNew(G.missions.map(m => m.type)));
  // hari pertama (tutorial): misi yang ramah pemula
  if (G.day === 1 && G.tut >= 0) G.missions = [{ type: 'any', key: null, n: 3, got: 0, reward: 10000 }, { type: 'catch', key: 'nila', n: 1, got: 0, reward: 8000 }, { type: 'earn', key: null, n: 30000, got: 0, reward: 9000 }];
}
function rerollMission(i) { // ganti 1 misi yang belum selesai, sekali per hari
  const m = G.missions && G.missions[i]; if (!m || m.done || G.mReroll === G.day) return;
  G.missions[i] = missionNew(G.missions.map(o => o.type)); G.mReroll = G.day; sfx('pop'); toast(`🔄 Misi diganti: <b>${missionText(G.missions[i])}</b>`, 3000); save();
}
function missionText(m) {
  switch (m.type) {
    case 'catch': return `Tangkap ${m.n} ${FISH[m.key] ? FISH[m.key].name : 'ikan'}`;
    case 'serve': return `Sajikan ${m.n} ${DISH[m.key] ? DISH[m.key].name : 'porsi'}`;
    case 'earn': return `Dapat uang ${rp(m.n)}`;
    case 'any': return `Tangkap ${m.n} ikan apa saja`;
    case 'big': return `Tangkap ikan ≥ ${String(m.kg).replace('.', ',')} kg`;
    case 'rare': return 'Tangkap 1 ikan Langka / Legenda';
    case 'clean': return `Bersihkan ${m.n} meja kotor`;
    case 'loc': return `Tangkap ${m.n} ikan di ${LOC_NAME[m.key] || m.key}`;
    case 'camp': return `Masak ${m.n}× di api unggun`;
    default: return `Masak ${m.n} porsi`;
  }
}
const missionBonus = () => { const k = G.mAllDay === G.day ? (G.mStreak || 1) : mStreakNow() + 1; return Math.round((15000 + G.day * 2000) * (1 + Math.min(k - 1, 5) * 0.1) / 1000) * 1000; }; // +10% per hari beruntun, maks +50%
function missionProgress(type, key, amt, val) {
  statAdd(type, amt);
  if (!G.missions) return;
  for (const m of G.missions) {
    if (m.done || m.type !== type || (m.key && m.key !== key) || (m.kg && !(val >= m.kg))) continue;
    m.got = Math.min(m.n, m.got + amt);
    if (m.got >= m.n) { m.done = true; G.money += m.reward; gainXp(30, 'misi harian'); G.ilham = (G.ilham || 0) + 1; sfx('catch'); toast(`✅ Misi selesai: ${missionText(m)} · hadiah <b>${rp(m.reward)}</b> + 💡1 Ilham`, 4500); }
  }
  if (G.missions.length && G.missions.every(m => m.done) && G.mAllDay !== G.day) { // semua misi hari ini selesai → bonus harian
    G.mStreak = G.mAllDay && G.mAllDay === G.day - 1 ? (G.mStreak || 0) + 1 : 1; G.mAllDay = G.day;
    const b = missionBonus(); G.money += b; G.ilham = (G.ilham || 0) + 2;
    setTimeout(() => { jingle('level'); toast(`🎁 <b>Semua misi hari ini beres!</b> Bonus ${rp(b)} + 💡2 Ilham${G.mStreak > 1 ? ` · 🔥 <b>${G.mStreak} hari beruntun</b>` : ''}`, 6000); gainXp(40, 'bonus misi harian'); }, 1200);
  }
}
const mStreakNow = () => G.mAllDay && (G.mAllDay === G.day || G.mAllDay === G.day - 1) ? (G.mStreak || 0) : 0; // beruntun masih hidup?
const TUT = [
  ['Dekati <b>perahu</b> di dermaga (tanda ▼), tekan <kbd>E</kbd>', () => scene === 'perahu'],
  ['Tahan & lepas <kbd>SPASI</kbd> untuk melempar, sentak saat <b>!</b>, gulung sampai dapat <b>1 ikan</b>', () => G.cooler.length > 0 || Object.keys(G.dex).length > 0],
  ['Tekan <kbd>Q</kbd> ke dermaga, lalu jalan ke <b>kanan</b> sampai pasar (Lokasi 3). Ikan bisa dijual di <b>lapak ikan</b>, tapi sisakan 1 buat dimasak', () => scene === 'hub' || scene === 'warung'],
  ['Masuk <b>warung</b> & ngobrol sama <b>Mang Dadang</b> (koki) — tekan <kbd>E</kbd> di dekatnya', () => !!G.warungOk],
  ['Masuk <b>warung</b>, dekati <b>panci</b>, tekan <kbd>E</kbd> lalu masak 1 porsi', () => Object.values(G.dishes).some(n => n > 0) || (G.cookQ || []).length > 0],
  ['Tekan <kbd>N</kbd> → <b>istirahat sampai warung buka</b> (atau tunggu jam shift)', () => !!shiftNow('warung')],
  ['Buka warung di panci/papan menu & <b>layani 1 pelanggan</b>', () => resto.S && resto.S.served >= 1],
];
function tutText(i) { // teks langkah tutorial; langkah mancing diberi petunjuk sesuai tahap yang sedang terjadi
  let t = TUT[i][0];
  if (i === 1 && scene === 'perahu') {
    const st = fishing.state, H = { idle: '👉 <b>Tahan</b> <kbd>SPASI</kbd> untuk mengisi tenaga lemparan', charge: '👉 <b>Lepas</b> <kbd>SPASI</kbd> sekarang untuk melempar!',
      cast: '⏳ Tunggu umpan tenggelam & ikan mendekat…', sink: '⏳ Tunggu umpan tenggelam & ikan mendekat…', bite: '❗ <b>Ikan menggigit! Tekan <kbd>SPASI</kbd> sekarang!</b>',
      fight: '🎣 <b>Tahan</b> <kbd>SPASI</kbd> untuk gulung · <b>lepas</b> saat muncul ⚠ / ikan meronta, supaya senar tidak putus' };
    if (H[st]) t += `<div class="g-step">${H[st]}</div>`;
  }
  return t;
}
// tips pertama kali: muncul sekali saja di tiap save, satu per satu (jeda 25 detik)
const TIPS = [
  ['hujan', () => isRaining() && scene !== 'title', '🌧️ <b>Tips:</b> saat hujan, ikan <b>Langka & Legenda</b> jauh lebih sering muncul. Waktunya mancing!', true],
  ['malam', () => tod().malam > 0.5, '🌙 <b>Tips:</b> sudah malam. Tekan <kbd>N</kbd> untuk istirahat/tidur sampai waktu yang kamu pilih.', true],
  ['cooler', () => G.cooler.length >= coolerMax(), '🧊 <b>Tips:</b> cooler penuh! Jual ikan di <b>lapak ikan pasar</b> atau ke Kang Asep, atau simpan untuk dimasak di warung.', true],
  ['hp', () => G.tut < 0, '📱 <b>Tips:</b> tekan <kbd>P</kbd> untuk membuka HP Bambi: misi, peta, pesan, kemitraan & pengaturan suara.'],
  ['misi', () => G.tut < 0 && G.missions && G.missions.length, '📋 <b>Misi harian:</b> beresin ketiganya untuk <b>bonus harian</b>, dan lakukan tiap hari supaya 🔥 <b>beruntun</b> (bonus makin besar). Misi yang sulit bisa diganti 1× sehari di HP › Misi.'],
  ['tas', () => G.tut < 0 && G.day >= 2, '🎒 <b>Tips:</b> <kbd>I</kbd> = isi tas, <kbd>F</kbd> = buku ikan (Fishdex). Coba lengkapi semua jenis ikan!'],
];
function tipsTick() {
  if (!G || scene === 'title' || menuOpen || nap || fadeTo || (ujang && ujang.dlg) || chill.k > 0) return;
  G.tips = G.tips || {}; if (now < (tipsTick.next ?? 8)) return;
  for (const [id, cond, msg, anytime] of TIPS) {
    if (G.tips[id] || (!anytime && G.tut >= 0)) continue;
    let ok = false; try { ok = !!cond(); } catch (e) {}
    if (ok) { G.tips[id] = 1; tipsTick.next = now + 25; toast(msg, 8000); sfx('pop'); return; }
  }
}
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
  if (G.tut >= 0 && G.tut < TUT.length) html = `<div class="g-h">🎓 Tutorial ${G.tut + 1}/${TUT.length} <span id="g-skip" title="Lewati">✕</span></div><div class="g-bar"><i style="width:${Math.round(G.tut / TUT.length * 100)}%"></i></div><div>${tutText(G.tut)}</div>`;
  else if (G.missions && !G.guideHide) html = `<div class="g-h">📋 Misi Hari ${G.day}${mStreakNow() > 1 ? ` <span title="hari beruntun">🔥${mStreakNow()}</span>` : ''} <span id="g-skip" title="Sembunyikan">–</span></div>` + G.missions.map(m => `<div class="${m.done ? 'g-done' : ''}">${m.done ? '✅' : '▫️'} ${missionText(m)} <b>${m.type === 'earn' ? Math.round(m.got / 1000) + 'rb/' + Math.round(m.n / 1000) + 'rb' : m.got + '/' + m.n}</b></div>`).join('') + (G.missions.every(m => m.done) ? '<div class="g-sub">🎁 Bonus harian sudah diambil ✅</div>' : `<div class="g-sub">🎁 Beres semua: bonus ${rp(missionBonus())}</div>`);
  else if (G.missions) html = `<div class="g-h" id="g-show" style="cursor:pointer">📋 Misi ▸</div>`;
  if (box.dataset.h !== html) { box.innerHTML = html; box.dataset.h = html;
    const sk = $('g-skip'); if (sk) sk.onclick = () => { if (G.tut >= 0) { if (!confirm('Lewati tutorial? Hadiah tutorial (Rp 20.000) tidak akan didapat.')) return; G.tut = -1; toast('Tutorial dilewati'); } else G.guideHide = true; box.dataset.h = ''; };
    const sh = $('g-show'); if (sh) sh.onclick = () => { G.guideHide = false; box.dataset.h = ''; }; }
  box.classList.toggle('hidden', !html);
}
function rollDay() { // dipanggil tiap hari baru: cuaca, event, ikan unggulan, misi
  if (G && G.mitra) mitraRetainer();
  rollWeather();
  const ev = Math.random();
  G.today = { day: G.day, event: ev < 0.15 ? 'festival' : ev < 0.27 ? 'legenda' : null,
    featured: ['gabus', 'hampal', 'patin', 'ikan_mas'][Math.floor(Math.random() * 4)] };
  rollMissions();
  if (G.day > 1 && (G.day - 1) % 7 === 0) setTimeout(() => { const m = musimOf(G.day); toast(`${m.ic} Mulai <b>${m.name}</b> (${m.sub})! Ikan musiman baru bermunculan — cek HP › Misi.`, 5000); }, 1500);
}
function todayInfo() {
  const t = G.today || {}, L = [weatherForecast()], ms = musimOf(G.day), seas = Object.keys(FISH).filter(k => FISH[k].season && FISH[k].season.includes(ms.id)).map(k => FISH[k].name);
  if (catFed()) L.push(`🐱 Hoki ${G.cat.name}: ikan langka & legenda +25% hari ini`); else if (catOwned()) L.push(`🐱 ${G.cat.name} belum dikasih makan hari ini (tekan <b>K</b> di dekatnya)`);
  L.push(`${ms.ic} Musim: <b>${ms.name}</b> (${ms.sub}, hari ke-${(G.day - 1) % 7 + 1}/7)${seas.length ? ' · ikan musiman: ' + seas.join(', ') : ''}`);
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
  if (rain.flashT <= 0) { rain.flashT = rand(14, 30); if (r > 0.8 && Math.random() < 0.6) { rain.flash = 1; setTimeout(() => sfx('thunder', inResto() ? 0.5 : 1), rand(400, 1800)); } }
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
  for (const [x0, y0, x1, y1, base, amp = 1] of regions) {
    const h = y1 - y0;
    for (let y = y0; y < y1; y += 3) {
      const f = base === 'bottom' ? Math.pow((y1 - y) / h, 1.4) : 1;     // pangkal di bawah: makin ke atas makin goyang
      const dx = (Math.sin(now * 1.4 + y * 0.04 + x0 * 0.003) * 0.9 + Math.sin(now * 0.7 + x0 * 0.01) * 0.4) * (0.4 + wind.s) * f * amp;
      layers.forEach((k, i) => {
        if (!al[i] || !IMG[k]) return;
        ctx.globalAlpha = i ? al[i] : 1;
        ctx.drawImage(IMG[k], x0, y, x1 - x0, 3, (x0 + dx) * sc, y * sc, (x1 - x0) * sc, 3 * sc + 0.6);
      });
    }
  }
  ctx.globalAlpha = 1;
}
const SWAY_SITU = [[700, 790, 1672, 941, 'bottom'], [0, 885, 700, 941, 'bottom'], [0, 690, 120, 880, 'bottom']];
// pantai: daun kelapa (goyang lebar), pohon rindang di sudut, semak & bunga di bawah
const SWAY_PANTAI = [[0, 250, 205, 470, 'bottom', 6.5], [1110, 258, 1290, 430, 'bottom', 6], [1500, 160, 1672, 330, 'bottom', 6], [898, 548, 1036, 690, 'bottom', 5],
  [0, 0, 222, 140, 'bottom', 1.6], [1280, 0, 1672, 150, 'bottom', 1.6]];
const SWAY_DERMAGA = [[1490, 560, 1672, 941, 'bottom'], [0, 820, 330, 941, 'bottom'], [1230, 870, 1490, 941, 'bottom']];
// ---------------------------------------------------------------- LOKASI 2: DERMAGA
const DERMAGA = { boat: { x: 865, y: 598 } };
const INFO_BOARD = { x: 330, y: 646 };
let _infoBoard = null;
function infoBoardImg() { // papan pengumuman kayu bergaya pixel (digambar sekali, lalu disimpan)
  if (_infoBoard) return _infoBoard;
  const u = 2, c = document.createElement('canvas'); c.width = 40 * u; c.height = 48 * u;
  const g = c.getContext('2d'), px = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x * u, y * u, w * u, h * u); };
  // tiang
  for (const x of [7, 30]) { px(x, 28, 3, 20, '#3a2310'); px(x + 1, 28, 1, 20, '#6e4524'); px(x, 47, 3, 1, '#2a180a'); }
  // atap kecil
  px(1, 3, 38, 1, '#2a180a'); px(2, 2, 36, 1, '#2a180a'); px(3, 1, 34, 1, '#2a180a');
  px(2, 4, 36, 3, '#7a4a26'); px(3, 2, 34, 2, '#9b6234'); px(4, 1, 32, 1, '#b97b45'); px(1, 7, 38, 1, '#2a180a');
  for (let x = 4; x < 37; x += 5) px(x, 4, 1, 3, '#5e3818');
  // bingkai & papan
  px(3, 8, 34, 24, '#2a180a'); px(4, 8, 32, 23, '#6b4220'); px(5, 9, 30, 21, '#b07a44');
  for (const y of [15, 22]) px(5, y, 30, 1, '#8c5a2c');
  [[8, 11], [26, 13], [12, 18], [30, 24], [9, 26], [20, 28]].forEach(([x, y]) => px(x, y, 2, 1, '#9a6837'));
  px(4, 30, 32, 1, '#4e2f14');
  // kertas pengumuman
  px(7, 10, 11, 13, '#c9b48a'); px(7, 10, 10, 12, '#f6ecd2');
  for (let y = 13; y < 21; y += 2) px(8, y, y === 13 ? 6 : 8, 1, '#8d7d64');
  px(11, 10, 2, 2, '#d23b2f');
  px(20, 11, 12, 9, '#c9b48a'); px(20, 11, 11, 8, '#fff6c4');
  px(22, 14, 5, 2, '#3f86c6'); px(27, 13, 1, 1, '#3f86c6'); px(27, 16, 1, 1, '#3f86c6'); px(23, 14, 1, 1, '#1d3c5c'); // gambar ikan
  px(22, 17, 7, 1, '#9a8a5a'); px(25, 11, 2, 2, '#2f7bd2');
  px(21, 22, 9, 7, '#a9c4b0'); px(21, 22, 8, 6, '#dff1e4'); px(22, 24, 6, 1, '#6d8a76'); px(22, 26, 4, 1, '#6d8a76'); px(24, 22, 2, 1, '#2e9b4f');
  return (_infoBoard = c);
}
// titian (dermaga kayu & situ bambu) bisa dipijak: papan berbentuk trapesium, ujung atas ada ember → berhenti sebelum itu
function onJetty(key, x, y) {
  const j = JETTY[key]; if (!j) return false;
  const v = (y - (j.yb - j.h * 0.8)) / (j.h * 0.8); if (v < 0 || v > 1) return false;
  if (Math.abs(x - j.x) > j.w * (0.19 + 0.06 * v)) return false;
  const u = ujang.here; if (u && u.mode === 'fish' && Math.abs(u.x - j.x) < j.w && y < u.y + 8) return false; // Mang Ujang lagi duduk di ujung → berdiri di sampingnya, jangan nembus ke belakang
  return true;
}
const DERMAGA_ROCKS = [[683, 600, 34, 14], [916, 608, 30, 11], [1028, 625, 72, 42], [277, 685, 52, 22]]; // batu di jalan tanah [cx, cy, rx, ry]
const DERMAGA_GRASS = [[830, 590], [830, 562], [960, 538], [1060, 512], [1130, 494], [1262, 476], [1262, 590]]; // lereng rumput kanan (di atas batu besar)
const dermagaStand = (x, y) => ((x > 30 && x < 1262 && y > 588 && y < 705) || (inPoly(x, y, DERMAGA_GRASS) && Math.hypot(x - 1092, y - 500) > 14)) && (y > 588 || x > 828) && (
  !(x < 470 && y < 612) && !DERMAGA_ROCKS.some(([cx, cy, rx, ry]) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1) &&
  !(typeof INFO_BOARD !== 'undefined' && Math.abs(x - INFO_BOARD.x) < 30 && Math.abs(y - INFO_BOARD.y) < 9)) || onJetty('dermaga', x, y); // perahu-perahu kiri, batu, kaki papan info
const dermagaScale = y => 1.1 + (y - 588) / 117 * 0.25;
let introWalk = null; /* adegan pembuka: Bambi berjalan otomatis lalu disapa Mang Ujang */
function introWalkUpdate(dt) {
  const w = introWalk; w.t += dt;
  if (w.i < w.pts.length) { const [tx, ty] = w.pts[w.i], dx = tx - P.x, dy = ty - P.y, d = Math.hypot(dx, dy), sp = 105 * dermagaScale(P.y) * dt;
    if (d <= sp) { P.x = tx; P.y = ty; w.i++; } else { P.x += dx / d * sp; P.y += dy / d * sp; }
    if (d > 1) P.dir = Math.abs(dx) >= Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down');
    P.moving = true; P.t += dt * 9;
    if (!w.called && P.x < 820) { w.called = true; ujSay('Eh… Nak Bambi?! 👋', 3); sfx('pop'); } }
  else { P.moving = false; P.dir = 'left'; w.end = (w.end || 0) + dt; if (w.end > 0.7) { introWalk = null; if (!G.prolog && !menuOpen) prologStep(0); } }
  hint(null);
}
function dermagaUpdate(dt) {
  ambientUpdate(dt, 'dermaga'); windUpdate(dt, 'leaf'); pedUpdate(dt, 'dermaga');
  if (menuOpen) return;
  if (introWalk) { introWalkUpdate(dt); return; }
  walkUpdate(dt, 170, dermagaStand, y => dermagaScale(y));
  advanceTime(dt * 1.2);
  // jalan terus ke kanan -> langsung ke Lokasi 3
  if (P.x > 1250) { goto('hub', () => { advanceTime(10); P.x = 70 * HS; P.y = 392 * HS; P.dir = 'right'; }); return; }
  if (P.x < 58 && P.y > 620) { hint('<kbd>E</kbd> / terus ke kiri ← <b>Lembur Saguling</b> · cari rebung, genjer, jamur & bahan liar'); if (hit('e') || P.x < 36) { goto('lembur', () => { advanceTime(5); P.x = (LB_W - 90) * SS; P.y = 660 * SS; P.dir = 'left'; lbCam = lbWW() - W; }); } return; }
  if (pasCheck('dermaga')) return;
  if (ujangCheck(Math.min(dist(P.x, P.y, INFO_BOARD.x, INFO_BOARD.y + 30), dist(P.x, P.y, DERMAGA.boat.x, DERMAGA.boat.y)))) return;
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
  signPost(1222, 610, 'warung');
  signPost(74, 628, 'lembur');
  // papan info harian (sprite) — digambar urut kedalaman dengan Bambi
  const boardFront = INFO_BOARD.y > P.y;
  if (!boardFront) drawInfoBoard();
  const bob = Math.sin(now * 4) * 4;
  actMark(DERMAGA.boat.x, 530, DERMAGA.boat.y); actMark(INFO_BOARD.x, INFO_BOARD.y - 75, INFO_BOARD.y + 30);
  drawJetty(JETTY.dermaga); drawEgrets();
  drawPedestrians('dermaga');
  if (ujang.here && ujang.here.y <= P.y) drawUjang();
  if (PAS_SPOT.nirmala.y <= P.y) pasDraw('dermaga');
  drawCatBack(); drawPlayer(dermagaScale(P.y)); drawCatFront();
  if (ujang.here && ujang.here.y > P.y) drawUjang();
  if (PAS_SPOT.nirmala.y > P.y) pasDraw('dermaga');
  if (boardFront) drawInfoBoard();
  drawWind();
  drawRain();
}
function drawInfoBoard() {
  const bx = INFO_BOARD.x, by = INFO_BOARD.y, im = IMG.papan_info; if (!im) return;
  const w = 100, h = w * im.height / im.width, cf = charFilter();
  ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(bx, by + 2, 36, 7, 0, 0, Math.PI * 2); ctx.fill();
  if (cf) ctx.filter = cf; ctx.drawImage(im, bx - w / 2, by + 4 - h, w, h); ctx.restore();
  if (G.today && G.today.event && IMG.papan_seru) { // ada kabar/event hari ini → tanda seru memantul
    const s = IMG.papan_seru, k = 1 + Math.max(0, Math.sin(now * 5)) * 0.08, iw = 52 * k, ih = iw * s.height / s.width;
    ctx.drawImage(s, bx - iw / 2, by + 4 - h - ih * 0.62 + Math.sin(now * 4) * 2, iw, ih);
  }
}

// ---------------------------------------------------------------- LOKASI 4: SITU DATAR BUANA (lewat bus dari halte pasar)
const SS = W / 1672; // skala gambar situ
// jalan setapak (koordinat gambar asli): dari halte di bawah, melengkung ke kiri, sampai jalan depan rumah
const SITU_PATH = [[1640, 852], [1400, 854], [1100, 856], [900, 858], [760, 862], [600, 850], [420, 828], [250, 785], [120, 718], [45, 625], [28, 520], [58, 440], [150, 398], [320, 384], [620, 381], [950, 386], [1250, 394], [1600, 404]];
const SITU = { halte: { x: 735 * SS, y: 858 * SS }, boat: { x: 560 * SS, y: 846 * SS } };
const SAR_FISH = { nila: 22, ikan_mas: 16, tawes: 12, nilem: 6, gabus: 3 }; // ikan Telaga Sarangan (+ ikan khas: bobot 'sar')
const LEUWI_FISH = { paray: 18, beunteur: 16, wader: 12, nilem: 10, tawes: 8, soro: 9, baung: 8, lalawak: 6, hampal: 3.5, sidat: 2, kancra: 1.0 }; // ikan Leuwi (sungai Hutan Pinus)
const SITU_FISH = { nila: 30, ikan_mas: 28, nilem: 22, tawes: 16, betok: 10, gabus: 7, patin: 5 }; // ikan khas situ
function situStand(x, y) {
  if (onJetty('situ', x, y)) return true;
  const ix = x / SS, iy = y / SS;
  for (let i = 0; i < SITU_PATH.length - 1; i++) {
    const [ax, ay] = SITU_PATH[i], [bx, by] = SITU_PATH[i + 1], dx = bx - ax, dy = by - ay;
    const t = clamp(((ix - ax) * dx + (iy - ay) * dy) / (dx * dx + dy * dy), 0, 1);
    const w = iy > 600 ? 42 : 26;                          // jalan depan lebih lebar (dekat kamera)
    if (Math.hypot(ix - ax - dx * t, iy - ay - dy * t) < w) return true;
  }
  return false;
}
const situScale = y => (0.55 + clamp((y / SS - 380) / 480, 0, 1) * 0.65) * 0.75; // orang di danau Situ (dikecilkan supaya proporsional dgn rakit & titian)
function situUpdate(dt) {
  ambientUpdate(dt, 'situ'); windUpdate(dt, 'leaf');
  if (menuOpen) return;
  walkUpdate(dt, 170, situStand, y => situScale(y));
  advanceTime(dt * 1.2);
  if (P.x / SS > 1610 && P.y / SS > 780) { goto('camp', () => { P.x = 852 * SS; P.y = 262 * SS; P.dir = 'down'; }); return; }   // pojok kanan bawah → gerbang Area Camping
  if (ujangCheck(dist(P.x, P.y, SITU.boat.x, SITU.boat.y))) return;
  if (dist(P.x, P.y, SITU.boat.x, SITU.boat.y) < 60) {
    if (G.minute >= 18 * 60) hint('Sudah gelap, tidak bisa naik perahu. Ke Area Camping (kanan) untuk naik bus pulang.');
    else hint('<kbd>E</kbd> Naik perahu → mancing di <b>Situ Datar Buana</b>');
    if (hit('e') && G.minute < 18 * 60) { fishing.loc = 'situ'; goto('perahu'); }
  } else if (P.x / SS > 1420 && P.y / SS > 780) hint('➡ Jalan terus → <b>Area Camping</b> & halte bus');
  else hint(null);
}
function menuHalteSitu() { menuBus('situ'); }
const RAKIT_SITU = { x: 600 * SS, y: 802 * SS, w: 165 }; // rakit bambu tertambat di tepi situ
function drawRakitSitu() {
  const im = IMG.rakit; if (!im) return;
  const { x, y, w } = RAKIT_SITU, h = w * im.height / im.width, b = Math.sin(now * 1.6) * 1.5, r = Math.sin(now * 1.1) * 0.012;
  ctx.save(); ctx.fillStyle = 'rgba(10,40,60,.22)'; ctx.beginPath(); ctx.ellipse(x, y - 4, w * 0.52, 12, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = `rgba(255,255,255,${0.25 + Math.sin(now * 2) * 0.1})`; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.ellipse(x, y - 4, w * 0.56 + Math.sin(now * 2) * 3, 14, 0, 0, Math.PI * 2); ctx.stroke();
  const cf = charFilter(); if (cf) ctx.filter = cf;
  ctx.translate(x, y + b); ctx.rotate(r); ctx.drawImage(im, -w / 2, -h, w, h); ctx.restore();
}
function situDraw() {
  drawTOD('situ_siang', 'situ_sore', 'situ_malam', 0, 0, 1672, 941, 0, 0, W, H);
  drawSway(['situ_siang', 'situ_sore', 'situ_malam'], SS, SWAY_SITU);
  drawWater('situ'); if (tod().malam < 0.5 && !isRaining()) drawBirds();
  drawRakitSitu(); drawJetty(JETTY.situ); drawEgrets();
  const bob = Math.sin(now * 4) * 3;
  actMark(SITU.boat.x, SITU.boat.y - 70, SITU.boat.y); actMark(SITU.halte.x, SITU.halte.y - 90, SITU.halte.y);
  if (ujang.here && ujang.here.y <= P.y) drawUjang();
  drawCatBack(); drawPlayer(situScale(P.y)); drawCatFront();
  if (ujang.here && ujang.here.y > P.y) drawUjang();
  label('🏕️ AREA CAMPING & HALTE ➜', 1500 * SS, 752 * SS + Math.sin(now * 3) * 2, 12, '#ffe9b8');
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
  halte:  { x: 1440 * HS, y: 440 * HS, label: 'Halte — bus ke Situ & Pantai Ciletuh', r: 112 },
};
function hubEnter() { }
function hubUpdate(dt) {
  ambientUpdate(dt, null); windUpdate(dt, 'petal'); busUpdate(dt); pedUpdate(dt, 'hub');
  if (menuOpen) return;
  walkUpdate(dt, 150, hubStand);
  advanceTime(dt * 1.2);
  if (P.x / HS < 40) { goto('dermaga', () => { advanceTime(10); P.x = 1205; P.y = 650; P.dir = 'left'; }); return; }
  if (ujangCheck(Math.min(...Object.values(HUB_SPOTS).map(s => dist(P.x, P.y, s.x, s.y))))) return;
  let near = null;
  for (const k in HUB_SPOTS) if (dist(P.x, P.y, HUB_SPOTS[k].x, HUB_SPOTS[k].y) < (HUB_SPOTS[k].r || 55)) near = k;
  if (near) {
    hint((near === 'segar' || near === 'olahan') && !pasarOpen() ? `🌙 ${HUB_SPOTS[near].label.split(' — ')[0]} — <b>tutup</b> (buka 05:00–18:00)` : `<kbd>E</kbd> ${HUB_SPOTS[near].label}`);
    if (hit('e')) {
      if (near === 'warung') goto('warung', () => { R.x = WR.door.x; R.y = WR.door.y - 12; R.dir = 'u'; });
      else if ((near === 'segar' || near === 'olahan') && !pasarOpen()) pasarClosedMsg(near === 'segar' ? 'Lapak Ikan Segar' : 'Toko Bumbu & Resep');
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
  ctx.drawImage(im, f * M.fw, row * M.fh, M.fw, M.fh, px(SX(ix) - M.ax * k), px(SX(iy) - M.feet * k), w, h);
  ctx.filter = 'none';
}
// ---- lapak ikan segar: ikan HD di atas es + akuarium berisi ikan HD yang berenang (menutupi ikan buram di gambar latar)
const ICE_TRAYS = [ // bagian dalam nampan es di gambar pasar: [x0, y0, x1, y1, ikan, filter]
  [382, 637, 449, 673, 'nila'], [452, 637, 523, 673, 'ikan_mas'],
  [349, 706, 424, 741, 'patin'], [428, 706, 503, 741, 'patin', 'brightness(.5) saturate(.5) sepia(.35)'],
];
const TANK = { x0: 418, y0: 579, x1: 535, y1: 622 };               // kaca depan akuarium (satu ruang)
const TANK_SWIM = [{ t: 'ikan_mas', w: 30, sp: 0.36, ph: 0, y: 0.38 }, { t: 'nila', w: 27, sp: 0.3, ph: 2.2, y: 0.62 }, { t: 'ikan_mas', w: 17, sp: 0.52, ph: 4.1, y: 0.28 }, { t: 'nilem', w: 19, sp: 0.45, ph: 1.3, y: 0.74 }];
let _iceTex = null;
function iceTex() { // tekstur es serut (digambar sekali)
  if (_iceTex) return _iceTex; const c = document.createElement('canvas'); c.width = 96; c.height = 48; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 48); gr.addColorStop(0, '#e6f4fa'); gr.addColorStop(1, '#cde5ef'); g.fillStyle = gr; g.fillRect(0, 0, 96, 48);
  for (let i = 0; i < 170; i++) { const x = Math.random() * 96, y = Math.random() * 48, r = 1 + Math.random() * 2.4;
    g.fillStyle = `rgba(${Math.random() < 0.5 ? '255,255,255' : '170,205,222'},${0.5 + Math.random() * 0.5})`; g.beginPath(); g.ellipse(x, y, r, r * 0.7, Math.random() * 3, 0, 7); g.fill(); }
  return (_iceTex = c);
}
function drawFishStallHD(night) {
  const dim = night ? 'brightness(.72) saturate(.9)' : null;
  for (const [x0, y0, x1, y1, t, flt] of ICE_TRAYS) {
    const X = SX(x0), Y = SY(y0), Wd = SX(x1 - x0), Ht = SY(y1 - y0);
    ctx.save(); ctx.beginPath(); ctx.roundRect ? ctx.roundRect(X, Y, Wd, Ht, 3) : ctx.rect(X, Y, Wd, Ht); ctx.clip();
    if (dim) ctx.filter = dim; ctx.drawImage(iceTex(), X, Y, Wd, Ht); ctx.filter = 'none';
    ctx.fillStyle = 'rgba(70,110,130,.2)'; ctx.fillRect(X, Y, Wd, 2.5); ctx.fillRect(X, Y, 2, Ht);   // bayangan bibir nampan
    const im = pasarOpen() ? IMG['f_' + t] : null; // malam: ikan sudah diangkat, nampan kosong
    if (im) { const fw = Math.min(Wd * 0.84, Ht * 0.86 * im.width / im.height), fh = fw * im.height / im.width, cx = X + Wd / 2, cy = Y + Ht / 2 + 1;
      ctx.fillStyle = 'rgba(60,100,120,.18)'; ctx.beginPath(); ctx.ellipse(cx + 1, cy + fh * 0.32, fw * 0.42, fh * 0.16, 0, 0, 7); ctx.fill(); // bayangan ikan di es
      ctx.filter = [flt, dim].filter(Boolean).join(' ') || 'none'; ctx.drawImage(im, cx - fw / 2, cy - fh / 2, fw, fh); ctx.filter = 'none';
      const sp = (now * 0.6 + x0 * 0.01) % 3; if (sp < 0.25 && !night) { ctx.fillStyle = `rgba(255,255,255,${0.9 * Math.sin(sp / 0.25 * Math.PI)})`; ctx.beginPath(); ctx.arc(cx + fw * 0.18, cy - fh * 0.15, 1.6, 0, 7); ctx.fill(); } }
    ctx.restore();
  }
  // akuarium: air jernih, pasir, rumput air bergoyang, ikan HD berenang, gelembung & pantulan kaca
  const { x0, y0, x1, y1 } = TANK, X = SX(x0), Y = SY(y0), Wd = SX(x1 - x0), Ht = SY(y1 - y0);
  ctx.save(); ctx.beginPath(); ctx.rect(X, Y, Wd, Ht); ctx.clip();
  const g = ctx.createLinearGradient(0, Y, 0, Y + Ht); g.addColorStop(0, night ? '#2a7d97' : '#62d2ec'); g.addColorStop(1, night ? '#14506a' : '#2a98bf');
  ctx.fillStyle = g; ctx.fillRect(X, Y, Wd, Ht);
  ctx.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 3; i++) { const lx = X + ((now * 6 + i * 37) % (Wd + 20)) - 10; ctx.beginPath(); ctx.moveTo(lx, Y); ctx.lineTo(lx + 6, Y); ctx.lineTo(lx - 4, Y + Ht); ctx.lineTo(lx - 9, Y + Ht); ctx.fill(); } // sinar cahaya
  ctx.fillStyle = night ? '#77705a' : '#e2cf95'; ctx.beginPath(); ctx.moveTo(X, Y + Ht); for (let x = 0; x <= Wd; x += 6) ctx.lineTo(X + x, Y + Ht - 4 - Math.sin(x * 0.15) * 1.5); ctx.lineTo(X + Wd, Y + Ht); ctx.fill(); // pasir
  ctx.fillStyle = night ? '#8a8a8a' : '#a9a49a'; for (const [px0, r] of [[0.12, 3], [0.2, 2], [0.82, 3.5]]) { ctx.beginPath(); ctx.ellipse(X + Wd * px0, Y + Ht - 4, r * 1.4, r, 0, 0, 7); ctx.fill(); } // batu
  ctx.strokeStyle = night ? '#2f7a45' : '#3fae5c'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (const [px0, h] of [[0.06, 0.7], [0.1, 0.5], [0.9, 0.75], [0.94, 0.5], [0.5, 0.35]]) { const bx = X + Wd * px0, by = Y + Ht - 4; ctx.beginPath(); ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx + Math.sin(now * 1.6 + px0 * 9) * 4, by - Ht * h / 2, bx + Math.sin(now * 1.6 + px0 * 9 + 1) * 5, by - Ht * h); ctx.stroke(); }
  for (const f of TANK_SWIM) {
    const im = IMG['f_' + f.t]; if (!im) continue;
    const u = Math.sin(now * f.sp + f.ph), dir = Math.cos(now * f.sp + f.ph) >= 0 ? 1 : -1, w = SX(f.w), h = w * im.height / im.width;
    const x = X + w / 2 + 3 + (u + 1) / 2 * (Wd - w - 6), y = Y + Ht * f.y + Math.sin(now * 1.3 + f.ph) * 1.5;
    ctx.save(); if (dim) ctx.filter = dim; ctx.translate(x, y); ctx.scale(dir, 1); ctx.rotate(Math.sin(now * 6 + f.ph) * 0.04); ctx.drawImage(im, -w / 2, -h / 2, w, h); ctx.restore();
  }
  ctx.fillStyle = 'rgba(235,250,255,.7)';
  for (let i = 0; i < 6; i++) { const b = (now * 0.4 + i * 0.17) % 1, bx = X + Wd * (0.15 + i * 0.14) + Math.sin(now * 3 + i) * 2; ctx.beginPath(); ctx.arc(bx, Y + Ht - 6 - b * (Ht - 8), 1 + (i % 2) * 0.6, 0, 7); ctx.fill(); }
  ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(X + 3, Y + 2, 4, Ht - 8); ctx.fillRect(X + 9, Y + 2, 1.5, Ht - 12); // pantulan kaca
  ctx.restore();
  ctx.strokeStyle = 'rgba(40,70,90,.55)'; ctx.lineWidth = 1; ctx.strokeRect(X + 0.5, Y + 0.5, Wd - 1, Ht - 1);   // tepi kaca
}
function drawStalls(night) {
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  const nearToko = dist(P.x, P.y, HUB_SPOTS.olahan.x, HUB_SPOTS.olahan.y) < 90;
  const nearIkan = dist(P.x, P.y, HUB_SPOTS.segar.x, HUB_SPOTS.segar.y) < 90;
  drawFishStallHD(night);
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
  const closed = !pasarOpen(); // malam: lapak pasar tutup, penjual pulang
  if (!closed) { const cyc = now % 14, chop = !nearIkan && cyc > 11.6;            // memotong ikan ±2,4 dtk tiap 14 dtk
    const row = nearIkan ? 2 : chop ? 1 : 0;
    const f = row === 0 ? IDLE_SEQ[Math.floor(now * 1.6) % IDLE_SEQ.length] : Math.floor(now * (row === 1 ? 3.2 : 2)) % 4;
    drawSheetNPC('npc_ikan', row, f, 322, 706, 112); }
  if (nearIkan && !closed) speech(SX(330), SX(598), 'Ikan segar, Mas!');
  // ---- penjual bumbu (lapak kanan): ibu berhijab hijau
  if (!closed) { // ibu penjual sayur: diam / melambai saat Bambi dekat / sesekali menawarkan sayur
    const cyc = (now + 5) % 16, offer = !nearToko && cyc > 13.8;         // menawarkan sayur ±2 dtk tiap 16 dtk
    const row = nearToko ? 1 : offer ? 2 : 0;
    const f = row === 0 ? IDLE_SEQ[Math.floor((now + 0.7) * 1.6) % IDLE_SEQ.length] : Math.floor(now * 2.2) % 4;
    drawSheetNPC('npc_sayur', row, f, 960, 668, 112); }
  // isi nampan: ikut bentuk miring nampan asli, bahan ditumpuk dengan perspektif
  STALL_TRAYS.forEach((tr, ti) => {
    const q = tr.q.map(([x, y]) => [SX(x), SY(y)]);
    ctx.save(); ctx.beginPath(); q.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath();
    const g = ctx.createLinearGradient(0, q[0][1], 0, q[3][1]); g.addColorStop(0, '#d9ded8'); g.addColorStop(1, '#f3f5f1');
    ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = 'rgba(90,96,100,.55)'; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
    if (!closed) PILE.forEach(([u, v, sz, rot], i) => {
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
  if (nearToko && !closed) speech(SX(958), SX(560), 'Silakan, Mas Bambi!');
  if (closed) for (const [x, y] of [[330, 640], [960, 610]]) { const X = SX(x), Y = SX(y); ctx.save(); ctx.translate(X, Y); ctx.rotate(-0.06); roundRect(-46, -15, 92, 30, 5, '#7a4a22', '#3a2310'); label('TUTUP', 0, 6, 15, '#ffe2a0'); ctx.restore(); }
  if (night) { ctx.fillStyle = 'rgba(20,12,50,.28)'; for (const tr of STALL_TRAYS) { ctx.beginPath(); tr.q.forEach(([x, y], i) => i ? ctx.lineTo(SX(x), SX(y)) : ctx.moveTo(SX(x), SX(y))); ctx.closePath(); ctx.fill(); } ctx.fillRect(SX(1128), SX(622), SX(130), SX(200)); }
  ctx.imageSmoothingEnabled = false;
}
function hubDraw() {
  const night = G.minute >= 18 * 60 || G.servedToday;
  ctx.drawImage(night ? IMG.hub_malam : IMG.hub_siang, 0, 0, W, 942 * HS);
  { const t = tod(); if (!night && t.sore > 0) { ctx.fillStyle = `rgba(255,120,40,${t.sore * 0.18})`; ctx.fillRect(0, 0, W, H); } }
  drawStalls(night);
  drawHubWater(); if (!night && !isRaining()) drawBirds(); drawSparrows();
  const bob = Math.sin(now * 4) * 3;
  for (const k in HUB_SPOTS) { const s = HUB_SPOTS[k]; if ((k === 'segar' || k === 'olahan') && !pasarOpen()) continue; actMark(s.x, s.y - 78, s.y); }
  label('⬅ DERMAGA', 62, 282, 13, '#ffe9b8');
  if (G.today && G.today.event === 'festival') { // umbul-umbul festival
    const cols = ['#e74c3c', '#f1c40f', '#27ae60', '#3498db', '#e67e22'];
    for (const [x0, x1, yy] of [[60, 600, 168], [690, 1230, 168]]) { ctx.strokeStyle = '#5a3412'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, yy); ctx.quadraticCurveTo((x0 + x1) / 2, yy + 26, x1, yy); ctx.stroke();
      for (let i = 0, n = 14; i < n; i++) { const u = (i + 0.5) / n, x = x0 + (x1 - x0) * u, y = yy + Math.sin(u * Math.PI) * 13, sw = Math.sin(now * 3 + i) * 2;
        ctx.fillStyle = cols[i % 5]; ctx.beginPath(); ctx.moveTo(x - 9, y); ctx.lineTo(x + 9, y); ctx.lineTo(x + sw, y + 18); ctx.fill(); } }
  }
  drawBus();
  drawPedestrians('hub');
  if (ujang.here && ujang.here.y <= P.y) drawUjang();
  drawCatBack(); drawPlayer(HUB_K); drawCatFront();
  if (ujang.here && ujang.here.y > P.y) drawUjang();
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
  if (bus.state === 'wait') { bus.t -= dt; if (bus.t <= 0) { bus.state = 'in'; bus.y = -260; bus.po = 'baraya'; } }
  else if (bus.state === 'in') { bus.y += 220 * dt; if (bus.y >= 420) { bus.y = 420; bus.state = 'stop'; bus.t = 3.5; } }
  else if (bus.state === 'stop') { bus.t -= dt; if (bus.t <= 0) bus.state = 'out'; }
  else { bus.y += 260 * dt; if (bus.y > 1150) { bus.state = 'wait'; bus.t = rand(35, 60); } }
}
for (const k of ['baraya', 'doaema', 'sugeng', 'gandroeng']) toLoad['busatas_' + k] = `assets/bus/atas_${k}.webp`;
function drawBus() { // bus tampak atas (sprite), lewat di jalur kiri pengemudi & berhenti di halte (koordinat gambar pasar)
  if (bus.state === 'wait') return;
  const im = IMG['busatas_' + (bus.po || 'baraya')] || IMG.bus_atas; if (!im) return;
  const w = SX(66), h = w * im.height / im.width, x = SX(1372), y = SX(bus.y) + (bus.state === 'stop' ? Math.sin(now * 30) * 0.4 : 0);
  ctx.save(); const cf = charFilter();
  ctx.fillStyle = 'rgba(0,0,0,.28)'; roundRect(x - w / 2 + 5, y - h / 2 + 8, w - 2, h - 4, 10, 'rgba(0,0,0,.28)'); // bayangan
  if (cf) ctx.filter = cf; ctx.drawImage(im, x - w / 2, y - h / 2, w, h); ctx.filter = 'none';
  { const tm = tod().malam; if (tm > 0.05 && IMG.bus_atas_malam && false) { ctx.globalAlpha = Math.min(1, tm * 1.3); ctx.drawImage(IMG.bus_atas_malam, x - w / 2, y - h / 2, w, h); ctx.globalAlpha = 1; } } // versi malam: jendela & lampu menyala
  const t = tod(); if (t.malam > 0.2) { // lampu depan menyala saat gelap
    ctx.globalCompositeOperation = 'lighter'; const gy = y + h / 2 + 4;
    for (const dx of [-w * 0.3, w * 0.3]) { const g = ctx.createRadialGradient(x + dx, gy, 1, x + dx, gy + 26, 46); g.addColorStop(0, `rgba(255,230,160,${0.55 * t.malam})`); g.addColorStop(1, 'rgba(255,230,160,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x + dx, gy + 22, 22, 40, 0, 0, Math.PI * 2); ctx.fill(); }
  }
  ctx.restore();
}
// pejalan kaki: pelanggan yang lalu-lalang (pakai sprite pelanggan)
const peds = { hub: [], dermaga: [], sarangan: [] };
// pelanggan dengan sprite jalan 4 arah: [gambar, baris atas kepala di frame]
const WALKSHEET = { 17: ['wh_walk_blue', 5], 18: ['wh_walk_hijab', 6], 19: ['wh_walk_bapak', 10], 20: ['wh_walk_topi', 31],
  21: ['wh_walk_turis', 10], 22: ['wh_walk_anak_sd', 31], 23: ['wh_walk_petani', 6], 24: ['wh_walk_ibu', 11], 25: ['wh_walk_ujang', 8],
  40: ['pk_walk1', 10], 41: ['pk_walk2', 10], 42: ['pk_walk3', 10], 43: ['pk_walk4', 10], 44: ['pk_walk5', 10], 45: ['pk_walk6', 10], // 40-45 = pekemah (ransel, jaket outdoor)
  30: ['tw_walk0', 8], 31: ['tw_walk1', 8], 32: ['tw_walk2', 8], 33: ['tw_walk3', 8], 34: ['tw_walk4', 8], 35: ['tw_walk5', 8] }; // 30-35 = pengunjung pantai (Saung Seafood) // 25 = Mang Ujang (khusus)
toLoad.kayak_samping = 'assets/bakau/kayak_samping.webp';
for (let i = 1; i <= 6; i++) toLoad['pk_walk' + i] = `assets/npc/walk_pekemah${i}.webp?s3`;
// NPC khas daerah (look 46-51): 46 nelayan & 47 wisatawan pantai Ciletuh, 48 bapak & 49 ibu wisatawan Jawa Timur (Sarangan), 50 warga Osing Banyuwangi & 51 backpacker taman nasional (Bedul)
for (let i = 1; i <= 11; i++) { toLoad['nd_walk' + i] = `assets/npc/walk_daerah${i}.webp?s3`; WALKSHEET[45 + i] = ['nd_walk' + i, 10]; } // 52-56: nenek bakul, pemuda jaket merah, siswi SMP, bapak berpeci, ibu menggendong anak
const REGION_LOOKS = { sunda: [40, 41, 42, 43, 44, 45], pantai: [46, 47, 46, 47, 40, 43], sarangan: [48, 49, 48, 49, 53, 54, 56], bedul: [50, 51, 50, 51, 42, 45], pasar: [17, 18, 19, 20, 21, 22, 23, 24, 52, 53, 54, 55, 56] };
const LOOK_REGION = { camp: 'sunda', situ: 'sunda', hutan: 'sunda', dermaga: 'pasar', hub: 'pasar', pantai: 'pantai', sarangan: 'sarangan', bedul: 'bedul' };
function regionLook(where, r1, r2) { // sesekali (±12%) tamu dari daerah lain
  const home = LOOK_REGION[where] || 'sunda', keys = Object.keys(REGION_LOOKS).filter(k => k !== home && k !== 'pasar');
  const pool = r2 < 0.12 ? REGION_LOOKS[keys[Math.floor(r2 / 0.12 * keys.length) % keys.length]] : REGION_LOOKS[home];
  return pool[Math.floor(r1 * pool.length) % pool.length];
}
function pickLook() { return 17 + Math.floor(Math.random() * 8); } // hanya karakter yang punya animasi jalan 4 arah
const PED_PATHS = {
  hub: [[[80, 395], [1260, 395]], [[675, 410], [675, 820]], [[1250, 380], [120, 380]]],      // koordinat gambar pasar
  dermaga: [[[60, 668], [1230, 668]], [[1230, 640], [520, 640]]],                             // koordinat layar
  sarangan: [[[150, 845], [3050, 845]], [[3050, 875], [150, 875]], [[400, 820], [2400, 820]]].map(p => p.map(([x, y]) => [x * SS, y * SS])), // promenade Telaga Sarangan (dunia)
};
function pedUpdate(dt, where) {
  const L = peds[where];
  if (L.length < (where === 'hub' ? 6 : where === 'sarangan' ? 7 : 2) && Math.random() < dt * (where === 'sarangan' ? 0.7 : where === 'hub' ? 0.6 : 0.25) && !isRaining()) {
    const path = PED_PATHS[where][Math.floor(Math.random() * PED_PATHS[where].length)], rev = Math.random() < 0.5;
    const [a, b] = rev ? [path[1], path[0]] : path;
    // jangan muncul berdempetan di jalur yang sama, dan jangan ada dua orang kembar di layar
    if (!L.some(p => p.a === a && p.u < 0.12)) {
      const pool = where === 'sarangan' ? null : REGION_LOOKS.pasar; let look = 0;
      for (let i = 0; i < 14; i++) { look = pool ? pool[Math.floor(Math.random() * pool.length)] : regionLook('sarangan', Math.random(), Math.random()); if (!L.some(p => p.look === look) && look !== peds['_last' + where]) break; }
      peds['_last' + where] = look;
      L.push({ a, b, u: 0, look, sp: rand(0.05, 0.08), t: 0, v: rand(0.85, 1.15) });
    }
  }
  for (const p of L) { const len = Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]); p.u += dt * 70 * (p.v || 1) / len; p.t += dt; }
  peds[where] = L.filter(p => p.u < 1);
}
function drawPedestrians(where) {
  const sc = where === 'hub' ? HS : 1, tall = where === 'hub' ? 85 : where === 'sarangan' ? 92 : 104;
  const cf = charFilter();
  for (const p of peds[where]) {
    const x = (p.a[0] + (p.b[0] - p.a[0]) * p.u) * sc, y = (p.a[1] + (p.b[1] - p.a[1]) * p.u) * sc;
    const dx = p.b[0] - p.a[0], dy = p.b[1] - p.a[1], dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'l' : 'r') : (dy < 0 ? 'u' : 'd');
    shadow(x, y, tall * 0.17);
    ctx.save(); if (cf) ctx.filter = cf;
    const ws = WALKSHEET[p.look];
    if (ws && IMG[ws[0]]) {
      const row = { d: 0, l: 1, r: 2, u: 3 }[dir], f = Math.floor(p.t * 8) % 4, k = tall / 184;
      ctx.drawImage(IMG[ws[0]], (row * 4 + f) * 112, 0, 112, 184, x - 56 * k, y - 184 * k, 112 * k, 184 * k);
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
// ---------------------------------------------------------------- NPC: MANG UJANG (pemancing tua, punya jadwal harian)
// Posisi dihitung dari jam game → selalu konsisten walau pindah scene / tidur / naik bus.
const UJ_SPEED = 55;                                  // px/detik di layar
const ujH = p => p.map(([x, y]) => [x * HS, y * HS]), ujS = p => p.map(([x, y]) => [x * SS, y * SS]);
// titian kayu kecil yang menjorok ke air (tempat Mang Ujang mancing)
const JETTY = { dermaga: { x: 548, yb: 596, w: 92, img: 'titian_kayu' }, situ: { x: 330, yb: 620, w: 96, img: 'titian_bambu' } };
for (const j of Object.values(JETTY)) j.h = j.w * 420 / 232;            // ukuran sprite titian (232x420)
// Mang Ujang duduk di bagian atas titian (bukan di ujung paling depan karena ada ember/keranjang)
const UJ_ST = { dermaga: [JETTY.dermaga.x + JETTY.dermaga.w * 0.12, JETTY.dermaga.yb - JETTY.dermaga.h * 0.66], situ: [JETTY.situ.x + JETTY.situ.w * 0.12, JETTY.situ.yb - JETTY.situ.h * 0.66], lapak: [650 * HS, 730 * HS] };
function drawJetty(j) {
  const im = IMG[j.img]; if (!im) return;
  const cf = charFilter(), wob = Math.sin(now * 1.4) * 0.6;
  ctx.save(); if (cf) ctx.filter = cf;
  ctx.fillStyle = 'rgba(0,20,40,.22)'; ctx.fillRect(j.x - j.w * 0.36 + 4, j.yb - j.h + 10, j.w * 0.72, j.h - 14); // bayangan di air
  ctx.drawImage(im, j.x - j.w / 2, j.yb - j.h + wob * 0, j.w, j.h);
  ctx.restore();
}
function ujSituDay() { return G.day % 2 === 0; }      // selang-seling: hari genap siangnya ke Situ
function ujSchedule() {
  const situ = ujSituDay(), D = UJ_ST.dermaga, S = UJ_ST.situ, L = UJ_ST.lapak;
  const dIn = [[-40, 676], [D[0], 676], D], dOutR = [D, [D[0], 676], [1300, 676]], dInR = [[1300, 676], [D[0], 676], D]; // lurus naik ke titian
  const seg = [
    { from: 360, to: 660, scene: 'dermaga', act: 'fish', inP: dIn, outP: dOutR },
    { from: 672, to: 750, scene: 'hub', act: 'jual', inP: ujH([[10, 392], [650, 392], [650, 730]]),
      outP: situ ? ujH([[650, 730], [650, 392], [1330, 392], [1330, 470], [1400, 470]]) : ujH([[650, 730], [650, 392], [10, 392]]) },
    situ ? { from: 795, to: 1035, scene: 'situ', act: 'fish', inP: ujS([[735, 858], [600, 850], [430, 830]]).concat([S]), outP: [S].concat(ujS([[430, 830], [600, 850], [735, 858]])) }
         : { from: 762, to: 1050, scene: 'dermaga', act: 'fish', inP: dInR, outP: dOutR },
    { from: situ ? 1080 : 1062, to: situ ? 1100 : 1085, scene: 'hub', act: 'walk',
      inP: situ ? ujH([[1400, 470], [1330, 470], [1330, 392], [568, 392], [568, 372]]) : ujH([[10, 392], [568, 392], [568, 372]]) },
  ];
  return seg;
}
const ujLen = p => p.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
function ujAlong(p, d) { // titik & arah pada jarak d sepanjang jalur
  for (let i = 0; i < p.length - 1; i++) {
    const [ax, ay] = p[i], [bx, by] = p[i + 1], l = Math.hypot(bx - ax, by - ay);
    if (d <= l || i === p.length - 2) { const u = l ? clamp(d / l, 0, 1) : 1, dx = bx - ax, dy = by - ay;
      return { x: ax + dx * u, y: ay + dy * u, dir: Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'l' : 'r') : (dy < 0 ? 'u' : 'd') }; }
    d -= l;
  }
  return { x: p[0][0], y: p[0][1], dir: 'd' };
}
const ujang = { pose: 0, t: 0, poseT: 8, next: null, fishT: 0, say: null, sayT: 0, greeted: '', rope: null };
function ujangWhere() { // {scene, x, y, mode:'walk'|'fish'|'jual', dir} atau null
  if (!G) return null;
  const m = G.minute, perMin = UJ_SPEED / 1.2;           // px per menit game
  for (const s of ujSchedule()) {
    if (m < s.from || m >= s.to) continue;
    const inL = ujLen(s.inP), inDur = inL / perMin;
    if (m < s.from + inDur) { const a = ujAlong(s.inP, (m - s.from) * perMin); return { scene: s.scene, x: a.x, y: a.y, mode: 'walk', dir: a.dir }; }
    if (s.act === 'walk') return null;                     // sudah masuk (warung)
    if (s.outP) { const outDur = ujLen(s.outP) / perMin;
      if (m >= s.to - outDur) { const a = ujAlong(s.outP, (m - (s.to - outDur)) * perMin); return { scene: s.scene, x: a.x, y: a.y, mode: 'walk', dir: a.dir }; } }
    const st = s.inP[s.inP.length - 1];
    return { scene: s.scene, x: st[0], y: st[1], mode: s.act, dir: s.act === 'jual' ? 'l' : 'r' };
  }
  return null;
}
const HUB_K = 0.9; // skala orang di Pasar (27 Des 2026: dulu 0.78, terlalu kecil dibanding lapak)
const ujTall = (sc, y) => 110 * (sc === 'dermaga' ? dermagaScale(y) : sc === 'situ' ? situScale(y) : sc === 'hub' ? HUB_K : 0.78);
let ujOv = null; /* posisi Mang Ujang saat adegan pembuka (menunggu di kaki titian, lalu jalan ke tempat mancing) */
function ujangUpdate(dt) {
  if (ujOv && scene === 'dermaga') { if (ujang.sayT > 0) ujang.sayT -= dt; const o = ujOv; let mode = 'stand';
    if (o.pts && o.pts.length) { const [tx, ty] = o.pts[0], dx = tx - o.x, dy = ty - o.y, d = Math.hypot(dx, dy), sp = UJ_SPEED * dt; mode = 'walk';
      if (d <= sp) { o.x = tx; o.y = ty; o.pts.shift(); } else { o.x += dx / d * sp; o.y += dy / d * sp; o.dir = Math.abs(dx) >= Math.abs(dy) ? (dx < 0 ? 'l' : 'r') : (dy < 0 ? 'u' : 'd'); } }
    else if (o.pts) { ujOv = null; return; }
    ujang.here = { scene: 'dermaga', x: o.x, y: o.y, mode, dir: o.dir }; ujang.pose = 0; return; }
  const w = ujangWhere(); ujang.here = w && w.scene === scene ? w : null;
  if (ujang.sayT > 0) ujang.sayT -= dt;
  if (!ujang.here) { ujang.rope = null; return; }
  const u = ujang.here;
  // sapaan saat Bambi mendekat (sekali per kunjungan scene)
  const key = scene + G.day + Math.floor(G.minute / 120);
  if (ujang.greeted !== key && dist(P.x, P.y, u.x, u.y) < 150) { ujang.greeted = key; ujSay(G.minute < 660 ? 'Selamat pagi, Nak! 👋' : G.minute < 900 ? 'Selamat siang, Nak!' : 'Selamat sore, Nak!'); }
  if (u.mode !== 'fish') { ujang.pose = 0; return; }
  // siklus mancing: tunggu → (benerin caping) → sambaran → dapat / lepas
  ujang.t += dt; ujang.poseT -= dt;
  if (ujang.pose === 0 && ujang.poseT <= 0) {
    if (Math.random() < 0.35) { ujang.pose = 1; ujang.poseT = 1.8; }
    else { ujang.pose = 2; ujang.poseT = 0.9; sfx('bite'); }
  } else if (ujang.pose === 1 && ujang.poseT <= 0) { ujang.pose = 0; ujang.poseT = rand(5, 12); }
  else if (ujang.pose === 2 && ujang.poseT <= 0) {
    if (Math.random() < 0.6) { ujang.pose = 3; ujang.poseT = 2.6; ujSay(['Dapat! 🐟', 'Alhamdulillah, nila!', 'Hehe, lumayan buat lauk makan', 'Nah, begitu!'][Math.floor(Math.random() * 4)]); }
    else { ujang.pose = 0; ujang.poseT = rand(6, 14); ujSay(['Yah, lepas…', 'Aduh, cuma makan umpannya doang', 'Susah juga ya!'][Math.floor(Math.random() * 3)]); }
  } else if (ujang.pose === 3 && ujang.poseT <= 0) { ujang.pose = 0; ujang.poseT = rand(8, 18); }
  // senar lentur (verlet kecil) dari ujung joran ke pelampung
  const tip = ujTip(), fl = ujFloat(), N = 10;
  if (!ujang.rope) { ujang.rope = []; for (let i = 0; i < N; i++) { const k = i / (N - 1), x = tip.x + (fl.x - tip.x) * k, y = tip.y + (fl.y - tip.y) * k; ujang.rope.push({ x, y, px: x, py: y }); } }
  const R = ujang.rope, seg = Math.hypot(fl.x - tip.x, fl.y - tip.y) * (ujang.pose === 2 ? 1.0 : 1.08) / (N - 1);
  for (let i = 1; i < N - 1; i++) { const p = R[i], vx = (p.x - p.px) * 0.97, vy = (p.y - p.py) * 0.97; p.px = p.x; p.py = p.y; p.x += vx + Math.sin(now * 1.3 + i) * 2 * dt * dt; p.y += vy + 600 * dt * dt; }
  for (let it = 0; it < 10; it++) { R[0].x = tip.x; R[0].y = tip.y; R[N - 1].x = fl.x; R[N - 1].y = fl.y;
    for (let i = 0; i < N - 1; i++) { const a = R[i], b = R[i + 1], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 0.01, df = (l - seg) / l;
      const wa = i > 0 ? 1 : 0, wb = i + 1 < N - 1 ? 1 : 0, ws = wa + wb; if (!ws) continue;
      a.x += dx * df * wa / ws; a.y += dy * df * wa / ws; b.x -= dx * df * wb / ws; b.y -= dy * df * wb / ws; } }
}
const UJ_TIP = [[205, 99], [205, 100], [206, 26], [206, 122]];   // ujung joran tiap pose (piksel sheet, kaki di y=225, badan x≈108)
function ujK() { const u = ujang.here; return ujTall(scene, u.y) * 161 / 184 * 0.95 / 186; }
function ujTip() { const u = ujang.here, k = ujK(), [tx, ty] = UJ_TIP[ujang.pose]; return { x: u.x + (tx - 108) * k, y: u.y + (ty - 225) * k }; }
function ujFloat() { const u = ujang.here, k = ujK(), tip = ujTip();
  const wy = u.y - 4, dip = ujang.pose === 2 ? 4 : Math.sin(now * 2.2) * 1;
  return { x: tip.x + 30 * k, y: wy + dip, wy }; }
function ujSay(t, sec = 2.8) { ujang.say = t; ujang.sayT = sec; }
function drawUjang() {
  const u = ujang.here; if (!u) return;
  const cf = charFilter(), tall = ujTall(scene, u.y);
  if (u.mode === 'fish' && IMG.ujang_mancing) {
    const k = ujK(), im = IMG.ujang_mancing, fl = ujFloat();
    // pelampung + riak
    ctx.strokeStyle = `rgba(255,255,255,${0.35 + Math.sin(now * 2) * 0.15})`; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(fl.x, fl.wy + 1, 7 + Math.sin(now * 2) * 2 + (ujang.pose === 2 ? 6 : 0), 2.5, 0, 0, Math.PI * 2); ctx.stroke();
    shadow(u.x, u.y, tall * 0.2);
    ctx.save(); if (cf) ctx.filter = cf;
    ctx.drawImage(im, ujang.pose * 300, 0, 300, 230, u.x - 108 * k, u.y - 225 * k, 300 * k, 230 * k);
    ctx.restore();
    if (ujang.rope) { ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 1; ctx.beginPath(); const R = ujang.rope; ctx.moveTo(R[0].x, R[0].y);
      for (let i = 1; i < R.length - 1; i++) ctx.quadraticCurveTo(R[i].x, R[i].y, (R[i].x + R[i + 1].x) / 2, (R[i].y + R[i + 1].y) / 2); ctx.lineTo(fl.x, fl.y); ctx.stroke(); }
    ctx.fillStyle = '#e74c3c'; ctx.beginPath(); ctx.arc(fl.x, fl.y, 2.6, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(fl.x, fl.y - 1.6, 1.4, 0, 7); ctx.fill();
  } else if (IMG.wh_walk_ujang) {
    const row = { d: 0, l: 1, r: 2, u: 3 }[u.dir], f = u.mode === 'walk' ? Math.floor(now * 7) % 4 : 0, k = tall / 184;
    shadow(u.x, u.y, tall * 0.17);
    ctx.save(); if (cf) ctx.filter = cf;
    ctx.drawImage(IMG.wh_walk_ujang, (row * 4 + f) * 112, 0, 112, 184, u.x - 56 * k, u.y - 184 * k + (u.mode === 'jual' ? Math.sin(now * 2) * 0.6 : 0), 112 * k, 184 * k);
    ctx.restore();
  }
  // nama + gelembung omongan
  const top = u.y - (u.mode === 'fish' ? tall * 0.7 : tall * 0.92);
  friendMark('ujang', u.x, top, 120);
  if (ujang.sayT > 0 && ujang.say) {
    ctx.font = 'bold 13px "Trebuchet MS", sans-serif'; const tw = ctx.measureText(ujang.say).width + 22, by = top - 40;
    roundRect(u.x - tw / 2, by, tw, 24, 8, 'rgba(255,250,235,.95)', '#7a4a20');
    ctx.fillStyle = 'rgba(255,250,235,.95)'; ctx.beginPath(); ctx.moveTo(u.x - 5, by + 24); ctx.lineTo(u.x + 5, by + 24); ctx.lineTo(u.x, by + 31); ctx.fill();
    label(ujang.say, u.x, by + 12, 13, '#3a2310');
  }
}
// ---- obrolan, keakraban ❤️, permintaan
const UJ_HEART = 3;                                     // poin per hati
const HEART_MAX = 10, HEART_PTS = 3;                    // keakraban terpadu: 10 hati, 3 poin per hati (semua tokoh)
const ujHearts = () => Math.min(HEART_MAX, Math.floor(((G.ujang && G.ujang.f) || 0) / UJ_HEART));
const ujPerk = k => ({ sentak: 2, umpan: 4, ilham: 5 }[k] <= ujHearts());
function ujangNear() { const u = ujang.here; return u && dist(P.x, P.y, u.x, u.y) < 70 ? u : null; }
function ujangCheck(otherD = 1e9) { // dipanggil dari update scene; true = interaksi Mang Ujang diprioritaskan
  const u = ujangNear(); if (!u || dist(P.x, P.y, u.x, u.y) > otherD) return false;
  hint(sceneReady('ujang') ? '<kbd>E</kbd> ✨ Mang Ujang ingin bercerita…' : '<kbd>E</kbd> Ngobrol sama <b>Mang Ujang</b>');
  if (hit('e')) ujangTalk();
  return true;
}
function ujLines(u) {
  const F = G.today && G.today.featured, L = [];
  if (F) L.push([`Katanya hari ini ${FISH[F].name} lagi banyak. Coba saja, Nak!`, 0]);
  if (isRaining()) L.push(['Kalau hujan begini ikan rajin makan umpan. Jangan diam di rumah!', 1]);
  else if (G.weather && G.weather.rain) L.push([`Nanti jam ${clock(G.weather.start)} bakal hujan. Ikan langka suka naik.`, 0]);
  const caught = Object.keys(G.dex), t = caught[Math.floor(Math.random() * caught.length)];
  if (t) L.push([`${FISH[t].name} itu tipenya ${patOf(t).name.toLowerCase()}. ${patOf(t).desc}`, 0]);
  if (G.upg.line < 2) L.push(['Ikan besar ada di tempat dalam, Nak. Ganti senar dulu di pasar, yang panjang.', 0]);
  L.push(['Dulu, sebelum ada bendungan, di bawah air itu kampung Mamang. Sekarang jadi rumah ikan 😄', 1]);
  L.push(['Ada kabar Betutu Emas cuma muncul kalau hujan. Mamang belum pernah dapat… belum!', 2]);
  L.push(['Mancing itu bukan cuma soal dapat ikan, tapi melatih sabar. Hehe.', 1]);
  if (u.mode === 'jual') L.push(['Mamang mau jual ikan dulu ke lapak. Harga nila lagi bagus!', 0]);
  if (u.scene === 'situ') L.push(['Di Situ airnya tenang, banyak Ikan Mas. Kalau hujan, ada Mas Merah!', 2]);
  return L;
}
function ujangTalk() {
  { const sc = sceneReady('ujang'); if (sc) return scenePlay('ujang', sc); } // adegan hati didahulukan
  if (talkAskMaybe('ujang')) return; // pilihan bicara
  const u = ujang.here, U = G.ujang;
  const first = U.lastTalk !== G.day; let gain = 0;
  if (first) { U.lastTalk = G.day; gain = 1; }
  // permintaan baru: kadang-kadang, kalau belum ada
  if (!U.req && first && G.day >= 2 && Math.random() < 0.5) { const t = ['nilem', 'nila', 'tawes', 'betok'][Math.floor(Math.random() * 4)]; U.req = { type: t, n: 2, day: G.day }; }
  const lines = ujLines(u), [txt, face] = lines[Math.floor(Math.random() * lines.length)];
  ujDialog(first ? `${['Eh, Nak Bambi!', 'Gimana kabarnya, Nak? Sehat?', 'Hei, juragan warung!'][G.day % 3]} ${txt}` : txt, face, gain);
}
function ujDialog(text, face, gain = 0) {
  const U = G.ujang, before = ujHearts(); U.f += gain;
  const after = ujHearts(); menuOpen = true; hint(null); ujang.dlg = true;
  const box = $('dlg'); box.classList.remove('hidden');
  $('dlg-face').style.backgroundImage = 'url(assets/warung_hd/ujang_potret.webp)'; $('dlg-face').style.backgroundPosition = `${face * 50}% 0`;
  $('dlg-name').innerHTML = `Mang Ujang <span class="dlg-heart">${heartStr(after)}</span>`;
  let html = text;
  if (after > before) html += `<div class="dlg-perk">${ujPerkText(after)}</div>`;
  $('dlg-text').innerHTML = html;
  const bt = $('dlg-btns'); bt.innerHTML = '';
  if (U.req) {
    const have = G.cooler.map((f, i) => i).filter(i => G.cooler[i].type === U.req.type);
    const b = el('button', { class: 'btn green' }, `🐟 Kasih ${U.req.n} ${FISH[U.req.type].name} (punya ${have.length})`);
    b.disabled = have.length < U.req.n;
    b.onclick = () => { removeFish(have.slice(0, U.req.n)); U.req = null; G.ilham = (G.ilham || 0) + 1; sfx('catch'); gainXp(40, 'bantu Mang Ujang');
      ujDialog('Terima kasih banyak, Nak! Ini buat umpan. Nah, Mamang kasih ilmu sedikit… (💡 +1 Ilham Koki)', 1, 2); };
    $('dlg-text').innerHTML += `<div class="dlg-req">🙏 Mang butuh <b>${U.req.n} ${FISH[U.req.type].name}</b> buat umpan. Kalau ada, bagi ya?</div>`;
    bt.append(b);
  }
  giftBtn(bt, 'ujang');
  const c = el('button', { class: 'btn' }, 'Siap, Mang 👋 (E)'); c.onclick = ujDialogClose; bt.append(c);
}
function ujPerkText(h) {
  if (h === 2) return '⭐ Akrab! Mang Ujang ngajarin <b>Élmu Sentak</b>: waktu sentak kail lebih lama (+0,3 detik).';
  if (h === 4) return '⭐ Makin akrab! Dapat <b>Umpan Rahasia Mang Ujang</b>: ikan langka lebih sering datang.';
  if (h === 5) { G.ilham = (G.ilham || 0) + 3; return '⭐ Sahabat mancing! Mang Ujang berbagi resep warisan → <b>💡 +3 Ilham Koki</b>.'; }
  return `⭐ Keakraban naik (${h}/${HEART_MAX}).`;
}
function ujDialogClose() { document.body.classList.remove('scene-mode'); $('dlg-face').classList.remove('emo'); $('dlg-face').textContent = ''; $('dlg-face').style.backgroundSize = ''; $('dlg').classList.add('hidden'); ujang.dlg = false; ujang.next = null; menuOpen = false; save(); }
// ---- PROLOG: Bambi baru tiba di dermaga, cuma ingin liburan menikmati pemandangan; Mang Ujang menawarkan mancing & memberi joran
const PROLOG = [
  ['u', 1, 'Selamat datang, Nak Bambi! Ya Allah, sudah besar sekarang. Masih ingat Mang Ujang? Dulu kamu sering ikut mancing di sini, kan.'],
  ['b', 1, 'Mang Ujang! Iya, masih inget dong. Tapi kali ini saya cuma mau liburan, Mang… duduk, lihat danau, nggak mikirin kerjaan.'],
  ['u', 0, 'Bagus, bagus. Kota memang bikin capek ya, Nak. Tapi bengong di pinggir danau tanpa mancing rasanya rugi. Ikan di Saguling lagi banyak sekali, lho.'],
  ['b', 0, 'Hehe, saya udah lupa caranya, Mang. Lagian nggak bawa pancingan.'],
  ['u', 2, 'Nah, ini! Joran bambu lama punya Mamang — pakai saja, gratis. Mamang yang ajari lagi seperti dulu.', 'rod'],
  ['b', 1, 'Waduh, makasih, Mang! Ya udah… sekalian santai, sekalian mancing deh.'],
  ['u', 1, 'Ayo! Itu perahu di dermaga — naik, terus lempar. Kalau dapat ikan, bawa ke pasar buat dijual. Siapa tahu jadi rezeki!'],
];
function prologStep(i) {
  if (i >= PROLOG.length) { G.prolog = true; ujDialogClose(); if (ujOv) { ujOv.pts = [[UJ_ST.dermaga[0], 660], UJ_ST.dermaga.slice()]; ujSay('Ayo, Nak! Mamang ke titian dulu 🎣', 3); } toast('🎣 Liburan dimulai! Ikuti petunjuk tutorial di kiri atas.', 4000); return; }
  const [who, face, text, fx] = PROLOG[i];
  menuOpen = true; hint(null); ujang.dlg = true; $('dlg').classList.remove('hidden');
  $('dlg-face').style.backgroundImage = `url(assets/${who === 'u' ? 'warung_hd/ujang_potret.webp' : 'bambi_hd/bambi_potret.webp?v=3'})`; $('dlg-face').style.backgroundPosition = `${face * 50}% 0`;
  $('dlg-name').innerHTML = who === 'u' ? 'Mang Ujang <span class="dlg-heart">🎣 Nelayan Saguling</span>' : 'Bambi <span class="dlg-heart">🏖️ lagi cuti</span>';
  $('dlg-text').innerHTML = text + (fx === 'rod' ? '<div class="dlg-perk">🎁 Dapat <b>Joran Awi Mang Ujang</b>!</div>' : '');
  if (fx === 'rod') { sfx('catch'); G.joranUjang = true; }
  else sfx('pop');
  const bt = $('dlg-btns'); bt.innerHTML = '';
  const n = el('button', { class: 'btn green' }, i === PROLOG.length - 1 ? 'Ayo, Mang! 🎣 (E)' : 'Lanjut ▶ (E)'); n.onclick = () => prologStep(i + 1);
  bt.append(n); ujang.next = () => prologStep(i + 1);
}
const DADANG_TALK = [ /* ngobrol pertama dengan Mang Dadang: membuka fitur warung */
  ['d', 1, 'Eh, ini Nak Bambi, keponakan Mang Ujang? Selamat datang di Warung Sambelan Sunda!'],
  ['b', 0, 'Iya, Mang. Saya lagi cuti, dikasih joran sama Mang Ujang. Ikannya sejauh ini cuma saya jual ke lapak pasar.'],
  ['d', 0, 'Ikan segar sayang kalau dijual murah, Nak. Di sini bisa dibikin pepes, goreng, sambal — harganya bisa dua kali lipat!'],
  ['b', 2, 'Wah, serius, Mang? Tapi saya nggak jago masak…'],
  ['d', 2, 'Tidak apa-apa! Mamang yang ajari. Pakai saja dapur Mamang: masak di panci, buka warung pas jam shift, layani pelanggan. Untungnya buat kamu!', 'warung'],
  ['b', 1, 'Siap, Mang Dadang! Mulai hari ini saya bantu di warung.'],
  ['d', 1, 'Bagus! Isi panci dulu pakai ikan, terus buka di papan menu kalau sudah waktunya. Ayo!'],
];
function dadangStep(i) {
  if (i >= DADANG_TALK.length) { ujDialogClose(); toast('🍲 <b>Warung terbuka!</b> Masak ikan di panci, lalu buka warung di papan menu saat jam shift.', 5000); return; }
  const [who, face, text, fx] = DADANG_TALK[i];
  menuOpen = true; hint(null); ujang.dlg = true; $('dlg').classList.remove('hidden');
  $('dlg-face').style.backgroundImage = `url(assets/${who === 'd' ? 'warung_hd/dadang_potret.webp?v=2' : 'bambi_hd/bambi_potret.webp?v=3'})`; $('dlg-face').style.backgroundPosition = `${face * 50}% 0`;
  $('dlg-name').innerHTML = who === 'd' ? 'Mang Dadang <span class="dlg-heart">👨‍🍳 Koki Warung Sambelan Sunda</span>' : 'Bambi <span class="dlg-heart">🏖️ lagi cuti</span>';
  $('dlg-text').innerHTML = text + (fx === 'warung' ? '<div class="dlg-perk">🔓 Fitur <b>Warung</b> terbuka: masak & jualan!</div>' : '');
  if (fx === 'warung') { sfx('catch'); G.warungOk = true; gainXp(40, 'warung terbuka'); save(); } else sfx('pop');
  const bt = $('dlg-btns'); bt.innerHTML = '';
  const n = el('button', { class: 'btn green' }, i === DADANG_TALK.length - 1 ? 'Ayo, Mang! 🍲 (E)' : 'Lanjut ▶ (E)'); n.onclick = () => dadangStep(i + 1);
  bt.append(n); ujang.next = () => dadangStep(i + 1);
}
// ---------------------------------------------------------------- CAMPING DI SITU: api unggun, masak, tenda, tidur, pekemah
// Koordinat gambar Situ (x SS). Nanti tinggal diganti saat peta camping baru masuk.
// AREA CAMPING (scene 'camp', peta 1672x941, masuk lewat gerbang "SITU DATAR BUANA" dari Situ / halte)
const CAMP_SITES = {
  camp: { fire: [905, 1049], seatB: [902, 973], seatN: [1032, 1052], seatN2: [774, 1052], stall: [1105, 356], knot: [470, 440], gate: [850, 240],
    halte: [1480, 470], boat: [600, 612], shore: [560, 560], fireBase: [905, 1022],
    spots: [{ id: 'A', x: 638, y: 827, big: { cx: 638, cy: 835, rx: 178, ry: 74 } }, { id: 'B', x: 1203, y: 826, big: { cx: 1203, cy: 834, rx: 175, ry: 74 } },
      { id: 'C', x: 510, y: 1150, big: { cx: 510, cy: 1158, rx: 175, ry: 78 } }, { id: 'D', x: 1283, y: 1150, big: { cx: 1283, cy: 1158, rx: 168, ry: 76 } },
      { id: 'E', x: 910, y: 1286, big: { cx: 910, cy: 1295, rx: 190, ry: 84 } }] }, // peta diperpanjang ke bawah: api unggun di tengah, 5 kavling besar (B khusus Bambi)
  pantai: { fire: [495, 699], seatB: [413, 722], stall: [1333, 578], halte: [1240, 748], pier: [722, 362], fireBase: [495, 673],
    spots: [{ id: 'A', x: 233, y: 643, big: { cx: 233, cy: 650, rx: 140, ry: 45 } }, { id: 'B', x: 332, y: 800, big: { cx: 332, cy: 808, rx: 225, ry: 66 } },
      { id: 'C', x: 697, y: 735, big: { cx: 697, cy: 742, rx: 108, ry: 42 } }] }, // api unggun di tengah, 3 kavling (B paling besar, khusus Bambi)
};
let CAMP_PT = CAMP_SITES.camp;                                      // lokasi camping aktif (ikut scene)
const campSite = () => scene === 'pantai' ? 'pantai' : scene === 'hutan' ? 'hutan' : scene === 'bedul' ? 'bedul' : 'camp';
const CP = k => ({ x: CAMP_PT[k][0] * SS, y: CAMP_PT[k][1] * SS });
const CAMP_ZONE = [[815, 222], [890, 222], [905, 300], [1000, 342], [1230, 354], [1365, 402], [1400, 386], [1580, 386], [1612, 470], [1580, 560], [1430, 560], [1380, 600], [1360, 700], [1420, 780], [1500, 800], [1505, 1000], [1495, 1330], [1350, 1370], [1050, 1390], [1010, 1674], [890, 1674], [870, 1420], [560, 1420], [360, 1330], [320, 1150], [330, 950], [400, 790], [640, 745], [790, 712], [700, 640], [560, 560], [420, 500], [250, 446], [300, 412], [380, 402], [420, 412], [560, 398], [640, 362], [700, 332], [780, 300]];
const campObjScale = y => (0.95 + clamp((y / SS - 300) / 400, -0.3, 1.2) * 0.35) * (scene === 'hutan' || scene === 'puncak' || scene === 'bedul' ? 1.15 : 1);   // ukuran benda (tenda, makanan)
const campScale = y => campObjScale(y) * (scene === 'camp' ? 0.65 : scene === 'hutan' || scene === 'puncak' || scene === 'bedul' ? 0.7 : 0.72); // camp: orang lebih kecil supaya sebanding pos jaga & halte                                        // ukuran orang (lebih kecil supaya proporsional)
function inPoly(x, y, P) { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; }
const fireBase = () => ({ x: CAMP_PT.fireBase[0] * SS, y: CAMP_PT.fireBase[1] * SS }); // pusat tumpukan kayu api unggun di peta aktif
const CAMP_OBST = [[902, 955, 62, 15], [899, 1106, 64, 15], [774, 1031, 17, 42], [1032, 1031, 17, 42], [400, 958, 14, 10], [1495, 1243, 14, 10], [1355, 703, 14, 10]]; // kayu duduk & tiang lampu (koordinat gambar)
const CAMP_HH = 1674; let campCamY = 0; // tinggi peta Area Camping (diperpanjang ke bawah) & kamera naik-turun
const CAMP_LAMPS = [[400, 930], [1495, 1214], [1355, 676]];
const campStand = (x, y) => { const F = fireBase(), ix = x / SS, iy = y / SS; return inPoly(ix, iy, CAMP_ZONE) && Math.hypot((x - F.x) / 48, (y - F.y - 4) / 26) > 1 && !CAMP_OBST.some(([cx, cy, rx, ry]) => ((ix - cx) / rx) ** 2 + ((iy - cy) / ry) ** 2 < 1); }; // lingkaran batu api tidak bisa dimasuki
// ---- PANTAI PALANGPANG (Geopark Ciletuh): zona pijak (koordinat peta 1672)
const PANTAI_ZONES = [
  [[80, 477], [200, 450], [640, 447], [1160, 447], [1187, 554], [1667, 559], [1667, 599], [1207, 607], [960, 603], [800, 583], [747, 575], [400, 562], [80, 572]],
  [[660, 335], [780, 330], [862, 500], [765, 500]],                                    // dermaga kayu
  [[760, 575], [960, 599], [1067, 737], [1580, 741], [1580, 857], [1207, 861], [1147, 837], [1053, 803], [933, 690], [827, 662], [747, 650]], // jalan ke halte & parkir
  [[80, 600], [400, 592], [693, 637], [827, 663], [800, 730], [720, 757], [667, 810], [627, 877], [440, 877], [240, 883], [80, 850], [40, 757]], // padang camping
];
const PANTAI_BLOCKS = [[395, 470, 545, 545], [590, 470, 720, 552], [905, 430, 1065, 527], [725, 520, 830, 577], [1085, 440, 1190, 560], [380, 686, 448, 726], [420, 638, 498, 666], [530, 646, 600, 676], [515, 702, 595, 738],
  [45, 548, 318, 608], [312, 522, 402, 588], [398, 560, 505, 628], [505, 588, 705, 648], [590, 845, 720, 941], [0, 875, 175, 941]]; // perahu, peti, rak ikan, kayu duduk · pagar tali + batu + semak antara pantai & camping (masuk lewat jalan setapak kanan) · batu bawah
// ---- peta pantai lebar (kamera mengikuti Bambi) — aktif kalau gambar perluasan pantai2_* ada
const PANTAI_EXT = () => !!(IMG.pantai2_siang && IMG.pantai2_sore && IMG.pantai2_malam);
const pantaiExtW = () => PANTAI_EXT() ? IMG.pantai2_siang.width * (941 / IMG.pantai2_siang.height) * SS : 0; // lebar perluasan (bisa ½ atau 1 layar)
const pantaiW = () => W + pantaiExtW();
let pantaiCam = 0;
// koordinat gambar GABUNGAN (peta lama 0–1672 + perluasan 1672–2508)
const PANTAI_ZONES_EXT = [
  [[1640, 555], [1760, 560], [1780, 630], [1700, 700], [1660, 770], [1590, 770], [1620, 700], [1660, 620], [1640, 600]], // jalan setapak pasir dari halte ke kampung
  [[1700, 600], [1745, 545], [2000, 548], [2280, 540], [2290, 330], [2508, 300], [2508, 645], [1820, 645]],               // pasir kampung nelayan
  [[1560, 768], [2508, 768], [2508, 872], [1560, 872]],                                                                 // jalan aspal pinggir pantai
];
const PANTAI_BLOCKS_EXT = [[1745, 230, 2280, 545], [2275, 340, 2395, 415], [2335, 440, 2470, 522], [1990, 500, 2360, 612], [2090, 470, 2160, 525]]; // rumah panggung, rak jaring, rak ikan asin, perahu, pelampung
function drawPantaiBG() { // gambar hanya bagian yang terlihat dari tiap separuh peta
  const halves = PANTAI_EXT() ? [['pantai', 0, W], ['pantai2', W, pantaiExtW()]] : [['pantai', 0, W]];
  for (const [k, off, wd] of halves) {
    const a = Math.max(pantaiCam, off), b = Math.min(pantaiCam + W, off + wd); if (b <= a) continue;
    const k2 = IMG[k + '_siang'].height / 941, sx = (a - off) / SS * k2, sw = (b - a) / SS * k2;
    drawTOD(k + '_siang', k + '_sore', k + '_malam', sx, 0, sw, 941 * k2, a, 0, b - a, H);
  }
}
// ---------------------------------------------------------------- KAMPUNG NELAYAN (perluasan pantai): lelang juragan, rak ikan asin, cari kerang, warga
const KP = (X, Y) => ({ x: X * SS, y: Y * SS }); // koordinat gambar gabungan → dunia
const KAMPUNG = { juragan: [1965, 566], rak: [2402, 548], kerang: [[2335, 356], [2405, 342], [2475, 326]] };
const ASIN_JAM = 6, ASIN_MAX = 4;
const absMin = () => G.day * 1440 + G.minute;
const FORAGE = { kerang: { name: 'Kerang', ic: '🐚', price: 6000, src: 'assets/camp/ss_kerang.webp' }, kepiting: { name: 'Kepiting', ic: '🦀', price: 15000, src: 'assets/fish/kepiting.webp' }, mutiara: { name: 'Mutiara Kecil', ic: '⚪', price: 50000, src: 'assets/camp/ss_mutiara.webp' } };
const WARGA = [
  { id: 'karta', name: 'Mang Karta', look: 32, at: [2080, 632], lines: ['Laut lagi tenang, Nak. Pagi-pagi enak cari kerang di pantai sebelah kanan, pas lagi surut.', 'Juragan di rumah merah beli ikan laut lebih mahal dari yang lain!', 'Perahu kami jukung, kuat dipakai ke tengah laut.'] },
  { id: 'onah', name: 'Bi Onah', look: 24, at: [2290, 580], lines: ['Ayo Nak, jemur ikan di rak. Enam jam lagi jadi ikan asin, mahal!', 'Ikan asin Ciletuh terkenal sampai Sukabumi.', 'Jangan lupa, ikan asin tidak boleh kehujanan ya.'] },
  { id: 'dede', name: 'Dede', look: 22, at: [1900, 618], walk: [1820, 2240], lines: ['Kak Bambi! Aku tadi nemu kepiting di batu-batu!', 'Mercusuar di sana tinggi sekali, pengen ke sana…'] },
];
function lelangToday() { // ikan laut yang lagi dicari juragan hari ini
  if (!G.lelang || G.lelang.day !== G.day) { const sea = Object.keys(FISH).filter(k => FISH[k].laut); G.lelang = { day: G.day, want: sea[Math.floor(hash01(G.day * 3.7) * sea.length)] }; }
  return G.lelang;
}
const lelangMult = t => FISH[t].laut ? (t === lelangToday().want ? 1.6 : 1.15) : 0.85;
function menuLelang() {
  openMenu('🐟 Lelang Ikan — Juragan Haji Darsa', body => {
    const L = lelangToday(), F = (G.forage = G.forage || {});
    body.append(el('div', { class: 'sub', html: `Juragan kampung nelayan Ciletuh. <b>Ikan laut ×1,15</b>, ikan danau ×0,85.<br>🔥 Hari ini dicari: <b>${FISH[L.want].name}</b> — dibayar <b>×1,6</b>!` }));
    const g = groupCooler(); let total = 0;
    for (const t in g) {
      const items = g[t].map(i => G.cooler[i]), pr = f => Math.round(fishPrice(f) * lelangMult(t) / 500) * 500, sum = items.reduce((a, f) => a + pr(f), 0); total += sum;
      body.append(el('div', { class: 'row' }, el('img', { src: toLoad['f_' + t] }),
        el('div', { class: 'grow', html: `<b>${FISH[t].name}</b> ×${items.length}${t === L.want ? ' 🔥' : ''}<div class="sub">${FISH[t].laut ? 'ikan laut' : 'ikan danau'} · ×${lelangMult(t).toString().replace('.', ',')}</div>` }),
        button(`Jual (${rp(sum)})`, 'green', () => { lelangSell(g[t], sum, FISH[t].name); })));
    }
    if (!G.cooler.length) body.append(el('div', { class: 'empty' }, 'Cooler kosong. Melaut dulu di dermaga kayu!'));
    if (total) body.append(el('div', { class: 'big-actions' }, button(`🔨 Lelang semua (${rp(total)})`, 'orange', () => lelangSell(G.cooler.map((_, i) => i), total, 'semua ikan'))));
    // hasil kampung: ikan asin & kerang
    const asinN = (G.asinBag || []).length, fk = Object.keys(FORAGE).filter(k => F[k] > 0);
    if (asinN || fk.length) body.append(el('h3', {}, 'Hasil kampung'));
    if (asinN) { const v = G.asinBag.reduce((a, f) => a + asinPrice(f), 0); body.append(el('div', { class: 'row' }, el('div', { class: 'grow', html: `🐟 <b>Ikan Asin</b> ×${asinN}` }), button(`Jual (${rp(v)})`, 'green', () => { G.money += v; missionProgress('earn', null, v); G.asinBag = []; sfx('coin'); toast(`🐟 Ikan asin laku ${rp(v)}!`); menuRefresh(); }))); }
    for (const k of fk) { const v = F[k] * FORAGE[k].price; body.append(el('div', { class: 'row' }, el('div', { class: 'grow', html: `${FORAGE[k].ic} <b>${FORAGE[k].name}</b> ×${F[k]}` }), button(`Jual (${rp(v)})`, 'green', () => { G.money += v; missionProgress('earn', null, v); F[k] = 0; sfx('coin'); menuRefresh(); }))); }
  });
}
function lelangSell(idxs, sum, what) {
  const steps = [0.82, 0.93, 1].map(f => Math.round(sum * f / 500) * 500);
  removeFish(idxs); G.money += sum; missionProgress('earn', null, sum); gainXp(Math.min(30, Math.round(sum / 10000)), 'lelang ikan'); sfx('bell');
  toast(`🔨 Lelang ${what}: ${steps.map(rp).join(' → ')} — <b>Laku!</b>`, 4000); menuRefresh();
}
const asinPrice = f => Math.round(fishPrice(f) * 1.7 / 500) * 500;
function menuRakAsin() {
  openMenu('🐟 Rak Jemur Ikan Asin', body => {
    const R0 = (G.asin = G.asin || { items: [], ready: 0 }), done = R0.items.length && absMin() >= R0.ready;
    body.append(el('div', { class: 'sub', html: `Jemur ikan laut <b>${ASIN_JAM} jam</b> → jadi ikan asin, harga ×1,7. Maks ${ASIN_MAX} ekor sekali jemur. Hujan memperlambat.` }));
    if (R0.items.length) {
      const left = Math.max(0, R0.ready - absMin());
      body.append(el('div', { html: `Di rak: ${R0.items.map(f => FISH[f.type].name).join(', ')}<br>${done ? '✅ <b>Sudah kering!</b>' : `⏳ Kering sekitar <b>${Math.floor(left / 60)} jam ${left % 60} menit</b> lagi`}` }));
      if (done) body.append(el('div', { class: 'big-actions' }, button('🧺 Angkat ikan asin', 'green', () => { G.asinBag = (G.asinBag || []).concat(R0.items); R0.items = []; sfx('catch'); gainXp(10, 'ikan asin'); toast('🐟 Ikan asin diangkat! Jual ke juragan di rumah merah.'); menuRefresh(); })));
      return;
    }
    const g = groupCooler(), sea = Object.keys(g).filter(t => FISH[t].laut);
    if (!sea.length) { body.append(el('div', { class: 'empty' }, 'Belum ada ikan laut di cooler.')); return; }
    const pick = [];
    for (const t of sea) for (const i of g[t]) {
      const f = G.cooler[i];
      const cb = el('input', { type: 'checkbox' }); cb.onchange = () => { if (cb.checked) pick.push(i); else pick.splice(pick.indexOf(i), 1); };
      body.append(el('label', { class: 'row' }, cb,
        el('div', { class: 'grow', html: `${FISH[t].name} ${f.kg.toFixed(1)} kg <span class="sub">segar ${rp(fishPrice(f))} → asin ${rp(asinPrice(f))}</span>` })));
    }
    body.append(el('div', { class: 'big-actions' }, button('☀️ Jemur yang dipilih', 'orange', () => {
      if (!pick.length) { toast('Pilih ikannya dulu'); return; } if (pick.length > ASIN_MAX) { toast(`Rak cuma muat ${ASIN_MAX} ekor`); return; }
      R0.items = pick.map(i => G.cooler[i]); R0.ready = absMin() + ASIN_JAM * 60 * (isRaining() ? 1.5 : 1); removeFish(pick); sfx('cast'); toast('☀️ Ikan dijemur di rak. Balik lagi nanti ya!'); menuRefresh(); })));
  });
}
function kerangHere() { const m = G.minute; return m >= 5 * 60 && m < 9 * 60 + 30; } // air surut pagi
function kerangDig(i) {
  G.kerangDay = G.kerangDay && G.kerangDay.day === G.day ? G.kerangDay : { day: G.day, done: [] };
  if (G.kerangDay.done.includes(i)) { toast('Batu ini sudah dicari hari ini. Coba besok pagi!'); return; }
  G.kerangDay.done.push(i); const r = Math.random(), F = (G.forage = G.forage || {});
  const k = r < 0.03 ? 'mutiara' : r < 0.33 ? 'kepiting' : r < 0.93 ? 'kerang' : null, n = k === 'kerang' ? 2 + Math.floor(Math.random() * 3) : 1;
  if (!k) { toast('🌊 Cuma pasir & ombak… tidak dapat apa-apa.'); sfx('splash'); return; }
  F[k] = (F[k] || 0) + n; sfx('catch'); gainXp(5, 'cari ' + FORAGE[k].name.toLowerCase());
  pickGot(FORAGE[k].src, n, FORAGE[k].ic); toast(`${icoH(FORAGE[k].src, FORAGE[k].ic)} Dapat <b>${FORAGE[k].name}</b> ×${n}! ${k === 'mutiara' ? '✨ Wah, langka!' : ''} Jual ke juragan.`, 3500);
}
const kerangSpots = () => KAMPUNG.kerang.map(([X, Y], i) => ({ ...KP(X, Y), i }));
function wargaPos(w) { // Dede mondar-mandir, yang lain diam
  const [X, Y] = w.at; if (!w.walk) return { x: X * SS, y: Y * SS, dir: 'd', moving: false };
  const [a, b] = w.walk, span = b - a, ph = (now * 22) % (span * 2), x = ph < span ? a + ph : b - (ph - span);
  return { x: x * SS, y: Y * SS, dir: ph < span ? 'r' : 'l', moving: true };
}
function drawWarga(w) {
  const p = wargaPos(w), ws = WALKSHEET[w.look]; if (!ws || !IMG[ws[0]]) return;
  const k = campScale(p.y), row = { d: 0, l: 1, r: 2, u: 3 }[p.dir], f = p.moving ? Math.floor(now * 7) % 4 : 0;
  shadow(p.x, p.y, 14 * k); ctx.drawImage(IMG[ws[0]], (row * 4 + f) * 112, 0, 112, 184, p.x - 28 * k, p.y - 92 * k, 56 * k, 92 * k);
  if (w.say && w.say.t > now) speech(p.x, p.y - 100 * k, w.say.text);
}
function kampungInteract() { // true kalau sedang dekat titik kampung
  if (!PANTAI_EXT()) return false;
  const opts = [];
  { const p = KP(...KAMPUNG.juragan); opts.push({ d: dist(P.x, P.y, p.x, p.y), k: 'juragan' }); }
  { const p = KP(...KAMPUNG.rak); opts.push({ d: dist(P.x, P.y, p.x, p.y), k: 'rak' }); }
  if (kerangHere()) for (const s of kerangSpots()) opts.push({ d: dist(P.x, P.y, s.x, s.y), k: 'kerang', i: s.i });
  for (const w of WARGA) { const p = wargaPos(w); opts.push({ d: dist(P.x, P.y, p.x, p.y), k: 'warga', w }); }
  const n = opts.sort((a, b) => a.d - b.d)[0]; if (!n || n.d > 52) return false;
  if (n.k === 'juragan') { hint('<kbd>E</kbd> Juragan Haji Darsa — <b>lelang ikan</b> & jual hasil kampung'); if (hit('e')) menuLelang(); }
  else if (n.k === 'rak') { const R0 = G.asin, done = R0 && R0.items.length && absMin() >= R0.ready; hint(`<kbd>E</kbd> Rak jemur ikan asin${done ? ' — <b>sudah kering!</b>' : R0 && R0.items.length ? ' (sedang dijemur)' : ''}`); if (hit('e')) menuRakAsin(); }
  else if (n.k === 'kerang') { hint('<kbd>E</kbd> Cari kerang & kepiting di sela batu (air surut)'); if (hit('e')) kerangDig(n.i); }
  else { hint(`<kbd>E</kbd> Ngobrol sama <b>${n.w.name}</b>`); if (hit('e')) { const w = n.w; w.li = ((w.li ?? -1) + 1) % w.lines.length; w.say = { text: w.lines[w.li], t: now + 4 }; sfx('pop'); } }
  return true;
}
function drawKampungMarks() {
  if (!PANTAI_EXT()) return; const b = Math.sin(now * 4) * 3;
  { const p = KP(...KAMPUNG.juragan); actMark(p.x, p.y - 70, p.y); }
  { const p = KP(...KAMPUNG.rak); const R0 = G.asin, done = R0 && R0.items.length && absMin() >= R0.ready; label(done ? '✅' : '▼', p.x, p.y - 70 + b, done ? 16 : 14, '#ffd76a'); }
  if (kerangHere()) for (const s of kerangSpots()) if (!(G.kerangDay && G.kerangDay.day === G.day && G.kerangDay.done.includes(s.i))) label('🐚', s.x, s.y - 24 + b, 14);
}
function pantaiStand(x, y) {
  const ext = PANTAI_EXT(); if (x < 8 || x > pantaiW() - 12) return false;
  const ix = x / SS, iy = y / SS;
  if (!PANTAI_ZONES.some(z => inPoly(ix, iy, z)) && !(ext && PANTAI_ZONES_EXT.some(z => inPoly(ix, iy, z)))) return false;
  if (PANTAI_BLOCKS.some(([a, b, c, d]) => ix > a && ix < c && iy > b && iy < d)) return false;
  if (ext && PANTAI_BLOCKS_EXT.some(([a, b, c, d]) => ix > a && ix < c && iy > b && iy < d)) return false;
  return Math.hypot(ix - 495, (iy - 686) / 0.55) > 50;                                  // lingkaran batu api unggun
}
const TENTS = {
  segitiga_krem: ['Tenda Segitiga Krem', 45000], segitiga_kuning: ['Tenda Segitiga Pinus', 45000], segitiga_hijau: ['Tenda Segitiga Daun', 50000],
  dome_biru: ['Tenda Dome Biru', 60000], dome_oranye: ['Tenda Dome Oranye', 60000], dome_hijau: ['Tenda Dome Hijau', 60000], dome_merah: ['Tenda Dome Merah', 60000],
  segitiga_batik: ['Tenda Segitiga Batik', 75000], tunnel_putih: ['Tenda Tunnel Putih', 120000], tunnel_gelap: ['Tenda Tunnel Malam', 120000],
  tipi: ['Tenda Tipi ✨', 180000, 1], bell: ['Tenda Bell ✨', 220000, 1], geodome: ['Geodome ✨', 260000, 1], kabin_hijau: ['Tenda Kabin ✨', 300000, 1],
  glamping: ['Glamping Mewah ✨', 450000, 1], rumah_panggung: ['Rumah Panggung ✨', 550000, 1],
};
const CAMP_FOOD = { // bahan di lapak camping
  jagung: ['Jagung', 3000, 'jagung_mentah'], singkong: ['Singkong', 2000, 'singkong_mentah'], liwet: ['Paket Nasi Liwet', 10000, 'paket_liwet'], kopi: ['Kopi Tubruk', 2000, 'kopi_tubruk'],
};
const COOK = { // durasi (detik) & tahap gambar: [mentah, setengah, matang, gosong]
  ikan: { name: 'Ikan Bakar', dur: 7, img: ['ikan_tusuk_mentah', 'ikan_tusuk_setengah', 'ikan_tusuk_matang', 'ikan_tusuk_gosong'], pose: [1, 2], eat: 4 },
  jagung: { name: 'Jagung Bakar', dur: 6, img: ['jagung_mentah', 'jagung_mentah', 'jagung_bakar', 'jagung_bakar'], pose: [1, 2], eat: 4 },
  singkong: { name: 'Singkong Bakar', dur: 6, img: ['singkong_mentah', 'singkong_mentah', 'singkong_bakar', 'singkong_bakar'], pose: [1, 2], eat: 4 },
  liwet: { name: 'Nasi Liwet', dur: 9, img: ['kastrol_beras', 'kastrol_beras', 'nasi_liwet', 'kastrol_gosong'], pose: [3, 3], eat: 4 },
  kopi: { name: 'Kopi Tubruk', dur: 5, img: ['ceret', 'ceret', 'kopi_tubruk', 'ceret'], pose: [0, 0], eat: 5 },
};
for (const k of ['api_unggun', 'api_saja', 'bambi_camping', 'ikan_tusuk_mentah', 'ikan_tusuk_setengah', 'ikan_tusuk_matang', 'ikan_tusuk_gosong', 'jagung_mentah', 'jagung_bakar', 'singkong_mentah', 'singkong_bakar',
  'kastrol_beras', 'nasi_liwet', 'kastrol_gosong', 'ceret', 'kopi_tubruk', 'paket_liwet', 'kayu_duduk', 'tunggul', 'unggun_padam', 'piring_daun'])
  toLoad['cp_' + k] = `assets/camp/${k}.webp`;
for (const k of [...Object.keys(TENTS), 'segitiga_biru', 'tenda_tutup', 'tenda_lipat', 'meja', 'lentera', 'cooler', 'peti', 'kursi', 'ransel']) toLoad['tn_' + k] = `assets/tenda/${k}.webp`;
const campBuff = k => G.buff && G.buff[k] >= G.day;
const campState = () => (G.camp = G.camp || { owned: [], tent: null, items: {}, album: {} });
const campFireLit = () => G.minute >= 17 * 60 || G.minute < 7 * 60 || myFireOn();
const camp = { cook: null, pitch: null, sit: false, sparks: [] };
function campOcc(id) { const C = campState(); if (C.tent && C.tent.spot === id && (C.tent.site || 'camp') === campSite()) return 'player'; const o = campOwners().find(o => o.pad === id && o.show); return o ? o.who : null; }
// ---- pemilik tenda selain Bambi: Kang Dimas (Sab–Min), Neng Sari (Sabtu), pekemah tamu (acak per hari)
const hash01 = n => { const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
const TAMU_TENTS = ['dome_biru', 'dome_merah', 'dome_oranye', 'tunnel_putih', 'segitiga_kuning', 'segitiga_batik', 'tunnel_gelap', 'segitiga_krem'];
function tamuPlan(day) { if (day < 1 || hash01(day * 3.1) > 0.5) return null;
  return { look: 40 + Math.floor(hash01(day * 5.7) * 6), tent: TAMU_TENTS[Math.floor(hash01(day * 9.3) * TAMU_TENTS.length)], arr: 13 * 60 + 30 + Math.floor(hash01(day * 2.2) * 150), prefs: hash01(day * 4.4) < 0.5 ? ['D', 'E', 'A', 'C'] : ['E', 'D', 'C', 'A'] }; }
function campOwners() {
  if (G && scene === 'hutan') return hutanOwners();
  if (G && scene === 'bedul') return bedulOwners();
  if (G && scene === 'pantai') { const C = campState(); return extraCampers('pantai', new Set([C.tent && C.tent.site === 'pantai' && C.tent.spot, camp.pitch && camp.pitch.spot, CAMP_MINE.pantai].filter(Boolean)), 0.6, 1); }
  if (!G || scene !== 'camp') return []; const m = G.minute, w = dow(G.day), out = [];
  if ((w === 6 || w === 7) && m >= 15 * 60) out.push({ who: 'dimas', tent: 'segitiga_biru', prefs: ['A', 'C', 'E', 'D'], arr: 15 * 60, pitch: [15 * 60 + 4, 15 * 60 + 20] });
  if ((w === 7 || w === 1) && m < 6 * 60 + 40) out.push({ who: 'dimas', tent: 'segitiga_biru', prefs: ['A', 'C', 'E', 'D'], pack: [6 * 60 + 30, 6 * 60 + 40] });
  if (w === 6 && m >= 16 * 60) out.push({ who: 'sari', tent: 'segitiga_hijau', prefs: ['C', 'A', 'D', 'E'], arr: 16 * 60, pitch: [16 * 60 + 5, 16 * 60 + 20] });
  if (w === 7 && m < 6 * 60 + 15) out.push({ who: 'sari', tent: 'segitiga_hijau', prefs: ['C', 'A', 'D', 'E'], pack: [6 * 60, 6 * 60 + 15] });
  const tp = tamuPlan(G.day - 1); if (tp && m < 7 * 60 + 12) out.push({ who: 'tamu', ...tp, pack: [7 * 60, 7 * 60 + 12] });
  const tt = tamuPlan(G.day); if (tt && m >= tt.arr) out.push({ who: 'tamu', ...tt, pitch: [tt.arr + 6, tt.arr + 20] });
  const C = campState(), taken = new Set([C.tent && (C.tent.site || 'camp') === 'camp' && C.tent.spot, camp.pitch && camp.pitch.spot, CAMP_MINE.camp].filter(Boolean));
  for (const o of out) {
    o.pad = o.prefs.find(p => !taken.has(p)); if (!o.pad) { o.skip = true; continue; } taken.add(o.pad);
    o.prog = o.pitch ? clamp((m - o.pitch[0]) / (o.pitch[1] - o.pitch[0]), 0, 1) : 1 - clamp((m - o.pack[0]) / (o.pack[1] - o.pack[0]), 0, 1);
    o.busy = o.pitch ? m >= o.pitch[0] && m < o.pitch[1] : m >= o.pack[0] && m < o.pack[1];   // sedang pasang/bongkar
    o.show = o.prog > 0 || o.busy;
    const sp = CAMP_PT.spots.find(q => q.id === o.pad), k = campObjScale(sp.y * SS);
    o.tx = sp.x * SS; o.ty = sp.y * SS; o.side = [sp.x * SS + 62 * k, sp.y * SS + 6];
  }
  return [...out.filter(o => !o.skip), ...extraCampers('camp', taken, 0.5, Math.max(1, 3 - taken.size + 1))];
}
const campOwner = who => campOwners().find(o => o.who === who);
function campNearest() {
  const C = campState(), out = [];
  const f = CP('fire'), st = CP('stall'), sb = CP('seatB');
  out.push({ d: dist(P.x, P.y, st.x, st.y), k: 'stall' });
  { const h = CP('halte'); out.push({ d: dist(P.x, P.y, h.x, h.y), k: 'halte' }); }
  out.push({ d: dist(P.x, P.y, sb.x, sb.y + 4), k: 'seat' });
  for (const s of CAMP_PT.spots) out.push({ d: dist(P.x, P.y, s.x * SS + 30, s.y * SS + 6), k: 'spot', s });
  return out.sort((a, b) => a.d - b.d)[0];
}
function campTick(dt) { // dipanggil tiap frame di Situ; true = Bambi sedang sibuk (masak/pasang tenda/duduk)
  chillUpdate(dt); // momen santai (mulai sendiri kalau duduk diam di api unggun)
  campFriendTick(dt); // teman kemah ngobrol di api unggun
  for (const s of camp.sparks) { s.y -= s.v * dt; s.x += Math.sin(now * 3 + s.p) * 8 * dt; s.t -= dt; } camp.sparks = camp.sparks.filter(s => s.t > 0);
  if (campFireLit() && Math.random() < dt * 6) { const f = CP('fire'); camp.sparks.push({ x: f.x + rand(-8, 8), y: f.y - 30, v: rand(25, 55), t: rand(0.6, 1.4), p: rand(0, 6) }); }
  if (camp.pitch) { camp.pitch.t -= dt; if (camp.pitch.t <= 0) { const C = campState(); C.tent = { type: camp.pitch.type, spot: camp.pitch.spot, site: campSite() }; camp.pitch = null; sfx('catch'); toast(`🏕️ ${TENTS[C.tent.type] ? TENTS[C.tent.type][0] : 'Tenda'} terpasang!`); save(); } return true; }
  if (camp.cook) { cookUpdate2(dt); return true; }
  if (camp.sit) { if (down('a', 'arrowleft', 'd', 'arrowright', 'w', 'arrowup', 's', 'arrowdown')) camp.sit = false; else { hint(chill.on ? null : `<kbd>E</kbd> Masak lagi · gerak untuk berdiri · <i>diam sebentar untuk bersantai…</i>`); if (hit('e') && !menuOpen) { chill.idle = 0; chill.on = false; menuCampCook(); } return true; } }
  return false;
}
// ---------------------------------------------------------------- MOMEN SANTAI (duduk diam di api unggun → kamera "menengadah" ke langit)
// langit dilukis lewat kode sesuai jam: malam (bintang, bulan, bima sakti, bintang jatuh, kunang-kunang), subuh (matahari terbit),
// siang (awan), sore (matahari terbenam). Waktu berjalan lebih cepat. Meter 😌 Santai penuh → buff 🌿 Segar.
const chill = { idle: 0, k: 0, on: false, stars: null, shoot: null, shootT: 4, caption: '', capT: 0, flies: [] };
const SANTAI_MAX = 100;
function santaiState() { if (!G.santai || G.santai.day !== G.day) G.santai = { day: G.day, v: 0, got: {} }; return G.santai; }
function santaiAdd(n, why) {
  const S = santaiState(); if (S.full) return; if (n > 0 && hperk('lensa')) n *= 1.25; if (n > 0 && (scene === 'camp' || scene === 'pantai' || scene === 'hutan' || scene === 'bedul') && hasGear('kursi')) n *= 1.3; if (n > 0 && campCold() && !campWarm()) n *= 0.5; else if (n > 0 && scene === 'camp' && campSolo()) n *= 1.15; S.v = Math.min(SANTAI_MAX, S.v + n);
  if (why) { chill.caption = why; chill.capT = 4.5; }
  if (S.v >= SANTAI_MAX) { S.full = true; G.buff = G.buff || {}; G.buff.segar = G.day + 1; jingle('level');
    setTimeout(() => toast('🌿 <b>Pikiran segar!</b> Sampai besok: XP +15% & ikan lebih cepat mendekati umpan.', 6000), 400); gainXp(15, 'momen santai'); save(); }
}
const chillOk = () => camp.sit && !camp.cook && !menuOpen && !nap && !fadeTo && (scene === 'camp' || scene === 'pantai' || scene === 'hutan' || scene === 'puncak' || scene === 'bedul');
const chillSpeed = () => chill.on && G.minute < 23 * 60 + 30 ? 6 : 1.2; // waktu ×5 saat bersantai (berhenti dipercepat menjelang tengah malam)
function chillPhase() { const m = G.minute;
  if (m >= 4 * 60 + 30 && m < 6 * 60 + 45) return 'subuh';
  if (m >= 16 * 60 + 45 && m < 18 * 60 + 45) return 'sore';
  if (m >= 6 * 60 + 45 && m < 16 * 60 + 45) return 'siang';
  return 'malam'; }
const CHILL_LINES = {
  malam: ['Langit penuh bintang… sudah lama tidak melihat yang seperti ini.', 'Api unggun berderak pelan. Hangat.', 'Di kota, bintang kalah oleh lampu gedung.', 'Kunang-kunang menari di antara rumput.'],
  subuh: ['Langit mulai merona jingga…', 'Udara subuh dingin, tapi segar sekali.', 'Kabut tipis naik dari permukaan air.'],
  siang: ['Awan berarak pelan. Tidak ada yang perlu dikejar hari ini.', 'Angin sepoi-sepoi. Enaknya bengong saja.', 'Suara air dan burung… tenang.'],
  sore: ['Matahari pelan-pelan tenggelam…', 'Langit berubah ungu keemasan.', 'Satu hari lagi berlalu dengan damai.'],
};
function chillUpdate(dt) {
  const ok = chillOk();
  chill.idle = ok ? chill.idle + dt : 0;
  const want = ok && chill.idle > 3.5;
  if (want && !chill.on) { chill.on = true; chill.caption = 'Bambi menengadah ke langit…'; chill.capT = 3.5; chill.lineT = 9; }
  if (!want && chill.on) chill.on = false;
  chill.k = clamp(chill.k + (chill.on ? dt / 2.2 : -dt / 0.6), 0, 1);
  document.body.classList.toggle('cinema', chill.k > 0.05);
  chillExtra(dt);
  if (!chill.on) return;
  const ph = chillPhase(), S = santaiState();
  santaiAdd(dt * (campFireLit() ? 2.4 : 1.8) * (isRaining() ? 0.6 : 1));
  chill.capT -= dt; chill.lineT -= dt;
  if (chill.lineT <= 0 && chill.capT <= 0) { const L = CHILL_LINES[ph]; chill.caption = L[Math.floor(Math.random() * L.length)]; chill.capT = 6; chill.lineT = 14; }
  // momen spesial (sekali sehari masing-masing)
  if (ph === 'subuh' && G.minute >= 5 * 60 + 40 && !S.got.sunrise) { S.got.sunrise = 1; santaiAdd(25, '🌅 Matahari terbit! Indah sekali…'); sfx('chime'); }
  if (ph === 'sore' && G.minute >= 17 * 60 + 50 && !S.got.sunset) { S.got.sunset = 1; santaiAdd(20, '🌇 Matahari terbenam di balik bukit…'); sfx('chime'); }
  // bintang jatuh
  if (ph === 'malam' && !isRaining()) {
    chill.shootT -= dt;
    if (!chill.shoot && chill.shootT <= 0) { chill.shootT = rand(7, 14); chill.shoot = { x: rand(W * 0.2, W * 0.9), y: rand(40, H * 0.3), vx: -rand(520, 700), vy: rand(160, 240), t: 0, life: 1.3 }; sfx('sparkle', 0.5); }
  }
  if (chill.shoot) { const sh = chill.shoot; sh.t += dt; sh.x += sh.vx * dt; sh.y += sh.vy * dt; if (sh.t > sh.life + 0.8) chill.shoot = null; }
  if (chill.shoot && hit('e')) { // buat permintaan
    pressed['e'] = false; chill.shoot = null;
    if (!S.got.wish) { S.got.wish = 1; G.buff = G.buff || {}; G.buff.bintang = G.day + 1; santaiAdd(15, '🌠 Bambi memejamkan mata dan membuat permintaan…'); toast('🌠 <b>Permintaan terucap.</b> Sampai besok ikan Langka & Legenda sedikit lebih sering muncul.', 5000); }
    else santaiAdd(5, '🌠 Satu lagi! Permintaan tambahan…');
    sfx('chime');
  }
  // kunang-kunang (malam, di camping danau)
  if (ph === 'malam' && scene === 'camp' && chill.flies.length < 14 && Math.random() < dt * 3) chill.flies.push({ x: rand(0, W), y: rand(H * 0.62, H * 0.86), p: rand(0, 6), t: 0, life: rand(4, 8) });
  for (const f of chill.flies) { f.t += dt; f.x += Math.sin(now * 0.7 + f.p) * 12 * dt; f.y += Math.cos(now * 0.9 + f.p) * 8 * dt; }
  chill.flies = chill.flies.filter(f => f.t < f.life);
}
function skyCols(m) { // warna langit [atas, tengah, cakrawala] menurut jam
  const K = [[0, ['#050818', '#0d1838', '#1c2a55']], [270, ['#070b22', '#18204a', '#3a3366']], [330, ['#1d2457', '#7a4e86', '#f39a6b']], [390, ['#3d78c2', '#8fbbe3', '#ffd9a0']],
    [480, ['#3f86d6', '#86bdf0', '#cfe6f7']], [960, ['#3b7fcf', '#8cbbe6', '#e7e1c8']], [1035, ['#2c3f86', '#c0627a', '#ffa24f']], [1110, ['#151a4a', '#4d2e66', '#c25a50']], [1170, ['#070b22', '#141c42', '#26305c']], [1440, ['#050818', '#0d1838', '#1c2a55']]];
  let i = 0; while (i < K.length - 2 && K[i + 1][0] <= m) i++;
  const [m0, a] = K[i], [m1, b] = K[i + 1], t = clamp((m - m0) / (m1 - m0), 0, 1);
  const mix = (x, y) => { const p = c => [1, 3, 5].map(j => parseInt(c.slice(j, j + 2), 16)); const A = p(x), B = p(y); return `rgb(${A.map((v, j) => Math.round(v + (B[j] - v) * t)).join(',')})`; };
  return a.map((c, j) => mix(c, b[j]));
}
function drawChill() {
  if (chill.k <= 0 || (scene !== 'camp' && scene !== 'pantai')) return;
  const k = chill.k, ease = k * k * (3 - 2 * k), m = G.minute % 1440, night = tod().malam, pan = (1 - ease) * 140; // pan: langit "turun" saat menengadah
  ctx.save(); ctx.globalAlpha = ease;
  const c = skyCols(m), g = ctx.createLinearGradient(0, 0, 0, H * 0.78); g.addColorStop(0, c[0]); g.addColorStop(0.55, c[1]); g.addColorStop(1, c[2]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.translate(0, -pan);
  // bintang & bima sakti
  if (!chill.stars) { chill.stars = []; let sd = 7; const R = () => (sd = (sd * 9301 + 49297) % 233280) / 233280; for (let i = 0; i < 260; i++) chill.stars.push({ x: R() * W, y: R() * H * 0.72, r: R() < 0.08 ? 1.8 : R() * 1.1 + 0.3, p: R() * 6 }); }
  const sa = clamp(night * 1.2 - 0.15, 0, 1) * (isRaining() ? 0.15 : 1);
  if (sa > 0) {
    ctx.save(); ctx.globalAlpha = ease * sa * 0.35; ctx.translate(W * 0.55, H * 0.3); ctx.rotate(-0.5);
    const mw = ctx.createRadialGradient(0, 0, 10, 0, 0, W * 0.45); mw.addColorStop(0, 'rgba(200,190,255,.55)'); mw.addColorStop(1, 'rgba(120,110,200,0)');
    ctx.scale(1, 0.18); ctx.fillStyle = mw; ctx.beginPath(); ctx.arc(0, 0, W * 0.45, 0, 7); ctx.fill(); ctx.restore();
    for (const st of chill.stars) { ctx.globalAlpha = ease * sa * (0.55 + 0.45 * Math.sin(now * 2 + st.p)); ctx.fillStyle = '#fff'; ctx.fillRect(st.x, st.y, st.r, st.r); }
    // bulan
    ctx.globalAlpha = ease * sa; const mx = W * 0.78, my = H * 0.18;
    const mg = ctx.createRadialGradient(mx, my, 10, mx, my, 90); mg.addColorStop(0, 'rgba(255,248,220,.35)'); mg.addColorStop(1, 'rgba(255,248,220,0)'); ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, 90, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff6da'; ctx.beginPath(); ctx.arc(mx, my, 24, 0, 7); ctx.fill(); ctx.fillStyle = c[0]; ctx.beginPath(); ctx.arc(mx + 11, my - 6, 21, 0, 7); ctx.fill();
  }
  if (chill.shoot) { const sh = chill.shoot, a = sh.t < sh.life ? 1 : Math.max(0, 1 - (sh.t - sh.life) / 0.8);
    ctx.globalAlpha = ease * a; const tl = ctx.createLinearGradient(sh.x, sh.y, sh.x - sh.vx * 0.25, sh.y - sh.vy * 0.25); tl.addColorStop(0, '#fff'); tl.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.strokeStyle = tl; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(sh.x, sh.y); ctx.lineTo(sh.x - sh.vx * 0.25, sh.y - sh.vy * 0.25); ctx.stroke(); }
  // matahari (terbit / siang / terbenam)
  const sunUp = m >= 5 * 60 + 10 && m <= 18 * 60 + 30;
  if (sunUp) { const t = (m - (5 * 60 + 10)) / (13 * 60 + 20), sx = W * (0.12 + t * 0.76), sy = H * 0.7 - Math.sin(t * Math.PI) * H * 0.58, low = 1 - Math.sin(t * Math.PI);
    ctx.globalAlpha = ease * (isRaining() ? 0.25 : 1);
    const sg = ctx.createRadialGradient(sx, sy, 5, sx, sy, 160 + low * 120); sg.addColorStop(0, low > 0.6 ? 'rgba(255,190,120,.8)' : 'rgba(255,250,220,.7)'); sg.addColorStop(1, 'rgba(255,200,140,0)');
    ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sx, sy, 280, 0, 7); ctx.fill(); ctx.fillStyle = low > 0.6 ? '#ffb070' : '#fffbe6'; ctx.beginPath(); ctx.arc(sx, sy, 30, 0, 7); ctx.fill(); }
  // awan siang/sore
  if (night < 0.6) { ctx.globalAlpha = ease * (1 - night) * (isRaining() ? 1 : 0.85); ctx.fillStyle = isRaining() ? '#6e7686' : night > 0.2 || m > 16 * 60 || m < 7 * 60 ? '#f6c9a8' : '#ffffff';
    for (let i = 0; i < 6; i++) { const cx = ((i * 260 + now * (8 + i * 2)) % (W + 400)) - 200, cy = 70 + (i % 3) * 70; for (let j = 0; j < 4; j++) { ctx.beginPath(); ctx.ellipse(cx + j * 38, cy + Math.sin(j * 2 + i) * 6, 46, 20, 0, 0, 7); ctx.fill(); } } }
  ctx.translate(0, pan);
  // siluet bawah: bukit & pepohonan (danau) atau laut & nyiur (pantai), lalu cahaya api unggun
  ctx.globalAlpha = ease; const sil = night > 0.5 ? '#05070f' : m > 16 * 60 || m < 7 * 60 ? '#1d1426' : '#20352a';
  ctx.fillStyle = sil; ctx.beginPath(); ctx.moveTo(0, H);
  if (scene === 'pantai') { ctx.lineTo(0, H * 0.74); ctx.lineTo(W, H * 0.74); ctx.lineTo(W, H); ctx.fill();
    ctx.globalAlpha = ease * 0.5; ctx.fillStyle = c[2]; for (let i = 0; i < 5; i++) ctx.fillRect(W * 0.1 + i * 90 + Math.sin(now + i) * 6, H * 0.76 + i * 9, 160 - i * 20, 2); ctx.globalAlpha = ease; ctx.fillStyle = sil;
    for (const [bx, h, lean] of [[90, 260, 0.25], [1180, 230, -0.3]]) { ctx.lineWidth = 9; ctx.strokeStyle = sil; ctx.beginPath(); ctx.moveTo(bx, H); ctx.quadraticCurveTo(bx + lean * 120, H - h * 0.5, bx + lean * 160, H - h); ctx.stroke();
      for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 + Math.sin(now * 0.8) * 0.05; ctx.beginPath(); ctx.ellipse(bx + lean * 160 + Math.cos(a) * 46, H - h + Math.sin(a) * 18 + 10, 50, 9, a, 0, 7); ctx.fill(); } } }
  else { for (let x = 0; x <= W; x += 40) ctx.lineTo(x, H * 0.72 - Math.sin(x * 0.006) * 40 - Math.sin(x * 0.017) * 18); ctx.lineTo(W, H); ctx.fill();
    for (let x = -20; x < W + 40; x += 34) { const h = 70 + ((x * 37) % 60); ctx.beginPath(); ctx.moveTo(x, H * 0.86); ctx.lineTo(x + 17, H * 0.86 - h); ctx.lineTo(x + 34, H * 0.86); ctx.fill(); }
    ctx.fillRect(0, H * 0.86, W, H * 0.14); }
  if (campFireLit()) { const fg = ctx.createRadialGradient(W / 2, H + 40, 20, W / 2, H + 40, 380); fg.addColorStop(0, `rgba(255,150,60,${0.55 + Math.sin(now * 9) * 0.05})`); fg.addColorStop(1, 'rgba(255,120,40,0)');
    ctx.fillStyle = fg; ctx.fillRect(0, H * 0.5, W, H * 0.5);
    for (let i = 0; i < 10; i++) { const t = (now * 0.35 + i / 10) % 1; ctx.globalAlpha = ease * (1 - t); ctx.fillStyle = '#ffc070'; ctx.fillRect(W / 2 + Math.sin(i * 7 + now) * (30 + t * 90), H - t * 300, 2.5, 2.5); } }
  for (const f of chill.flies) { const a = Math.max(0, Math.sin(f.t / f.life * Math.PI)) * (0.6 + 0.4 * Math.sin(now * 6 + f.p)); ctx.globalAlpha = ease * a; ctx.fillStyle = '#e8ff8a'; ctx.beginPath(); ctx.arc(f.x, f.y, 2.2, 0, 7); ctx.fill(); ctx.globalAlpha = ease * a * 0.3; ctx.beginPath(); ctx.arc(f.x, f.y, 8, 0, 7); ctx.fill(); }
  // pita film + teks + meter santai
  ctx.globalAlpha = 1; const bh = 62 * ease; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, bh); ctx.fillRect(0, H - bh, W, bh);
  if (ease > 0.6) { ctx.globalAlpha = (ease - 0.6) / 0.4; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'italic 19px system-ui, sans-serif';
    if (chill.capT > 0 && chill.caption) { ctx.globalAlpha *= Math.min(1, chill.capT); ctx.fillStyle = '#f5ead0'; ctx.fillText(chill.caption, W / 2, H - 31); ctx.globalAlpha = (ease - 0.6) / 0.4; }
    const S = santaiState(), w = 180; ctx.font = '600 14px system-ui, sans-serif'; ctx.textAlign = 'left'; ctx.fillStyle = '#ffe9b8'; ctx.fillText(S.full ? '🌿 Segar!' : '😌 Santai', 24, 31);
    ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(110, 25, w, 10); ctx.fillStyle = S.full ? '#8fe388' : '#ffd76a'; ctx.fillRect(110, 25, w * S.v / SANTAI_MAX, 10);
    ctx.textAlign = 'right'; ctx.fillStyle = 'rgba(255,240,210,.75)'; ctx.fillText(chill.shoot ? '🌠 Tekan E: buat permintaan!' : 'C foto · E masak · gerak untuk berdiri', W - 24, 31);
    ctx.textAlign = 'left'; }
  ctx.restore();
}
// ---------------------------------------------------------------- MODE FOTO (tombol C): simpan pemandangan ke album HP
const ALBUM_KEY = 'bambi_album', ALBUM_MAX = 24;
let photoReq = false, photoFlash = 0;
const albumGet = () => { try { return JSON.parse(localStorage.getItem(ALBUM_KEY)) || []; } catch (e) { return []; } };
const PLACE_NAME = { dermaga: 'Dermaga Saguling', hub: 'Pasar Saguling', warung: 'Warung Sambelan', situ: 'Situ Datar Buana', camp: 'Camping Situ Datar Buana', pantai: 'Pantai Ciletuh', kafe: 'Saung Seafood', sarangan: 'Telaga Sarangan', perahu: 'Di atas perahu' };
function photoTake() { // dipanggil di akhir frame, setelah semua digambar
  photoReq = false;
  try {
    const cv = document.createElement('canvas'); cv.width = 640; cv.height = 360; cv.getContext('2d').drawImage($('game'), 0, 0, 640, 360);
    const item = { d: cv.toDataURL('image/jpeg', 0.82), day: G.day, t: clock(G.minute), at: chill.on ? 'langit' : (PLACE_NAME[scene] || scene) + '' };
    if (chill.on) item.at = (PLACE_NAME[scene] || scene) + ' · ' + { malam: 'langit malam', subuh: 'matahari terbit', siang: 'langit siang', sore: 'senja' }[chillPhase()];
    let A = albumGet(); A.unshift(item); A = A.slice(0, ALBUM_MAX);
    for (;;) { try { localStorage.setItem(ALBUM_KEY, JSON.stringify(A)); break; } catch (e) { if (A.length <= 1) throw e; A.pop(); } } // memori penuh → buang foto terlama
    photoFlash = 1; sfx('shutter'); toast(`📷 Foto tersimpan di HP › Album (${A.length}/${ALBUM_MAX})`, 2500);
    const S = santaiState(); if (chill.on && !S.got.photo) { S.got.photo = 1; santaiAdd(8, '📷 Momen ini harus diabadikan.'); }
  } catch (e) { toast('📷 Gagal menyimpan foto (memori browser penuh?)', 3000); }
}
function drawPhotoFlash(dt) { if (photoFlash <= 0) return; ctx.fillStyle = `rgba(255,255,255,${photoFlash * 0.8})`; ctx.fillRect(0, 0, W, H); photoFlash = Math.max(0, photoFlash - dt * 3); }
function campInteract() {
  if (trashInteract() || woodInteract() || forageInteract()) return true;
  const n = campNearest(); if (!n || n.d > 58) return false;
  if (n.k === 'halte') { const hk = scene === 'pantai' ? 'pantai' : 'situ'; hint(`<kbd>E</kbd> Halte — jadwal bus ke pasar${busNext(hk) ? ' · berikutnya ' + clock(busNext(hk).t) : ' · sudah habis'}`); if (hit('e')) menuBus(hk); return true; }
  if (n.k === 'stall') { if (scene === 'pantai') { hint('<kbd>E</kbd> 🐟 Saung Seafood Ciletuh — jual ikan & perlengkapan camping'); if (hit('e')) menuSaungPantai(); return true; }
    { const K = KIOSK[scene]; hint(K ? `<kbd>E</kbd> 🛒 ${K.name} (${K.role}) — tenda, perlengkapan & bahan masak` : '<kbd>E</kbd> 🏕️ Pos Jaga — tenda & bahan masak'); if (hit('e')) menuCampShop(); return true; } }
  if (n.k === 'seat') { hint(`<kbd>E</kbd> Duduk di api unggun & masak${campFireLit() ? '' : ' (nyalakan api)'}`); if (hit('e')) { camp.sit = true; P.x = CP('seatB').x; P.y = CP('seatB').y; menuCampCook(); } return true; }
  if (n.k === 'spot') {
    const occ = campOcc(n.s.id), C = campState();
    if (occ && occ !== 'player') { hint(`Petak ini dipakai tenda ${occ === 'dimas' ? 'Kang Dimas' : occ === 'sari' ? 'regu Neng Sari' : 'pekemah lain'}`); return true; }
    if (occ === 'player') { hint('<kbd>E</kbd> Tenda Bambi — tidur / bongkar'); if (hit('e')) menuTent(); return true; }
    hint(C.owned.length ? '<kbd>E</kbd> Pasang tenda di petak ini' : 'Petak tenda kosong — beli tenda di Pos Jaga'); if (hit('e') && C.owned.length) menuPitch(n.s.id); return true;
  }
  return false;
}
// ---- TAHAP 4 CAMPING: perlengkapan, resep api unggun, rasi bintang, jurnal kemah, hujan di tenda (27 Des 2026)
const CAMP_GEAR = {
  kursi:      { name: 'Kursi Lipat', ic: '🪑', price: 60000, img: 'assets/tenda/kursi.webp', desc: 'Duduk santai di depan tenda: meter santai terisi 30% lebih cepat.' },
  lentera:    { name: 'Lentera Minyak', ic: '🏮', price: 45000, img: 'assets/tenda/lentera.webp', desc: 'Tenda terang di malam hari. Mancing malam (18:30–05:00): ikan mendekat 20% lebih cepat.' },
  matras:     { name: 'Matras Gulung', ic: '🛏️', price: 50000, img: 'assets/tenda/matras.webp', desc: 'Tidur di tenda lebih pulas: besoknya XP +10%.' },
  kompor:     { name: 'Kompor Portabel', ic: '🔥', price: 90000, img: 'assets/tenda/kompor.webp', desc: 'Bisa masak di api unggun kapan saja, tidak perlu menunggu sore.' },
  pemanggang: { name: 'Pemanggang Kawat', ic: '🍢', price: 70000, img: 'assets/camp/pemanggang.webp', desc: 'Buka resep Sate Ikan. Masakan bakar lebih susah gosong.' },
  kuali:      { name: 'Tungku Kuali', ic: '🍲', price: 80000, img: 'assets/camp/tungku_kuali.webp', desc: 'Buka resep Sop Ikan Kuali & Bandrek Jahe.' },
  hammock:    { name: 'Hammock', ic: '🌴', price: 120000, img: 'assets/camp/hammock.webp', desc: 'Tidur siang di hammock dekat tenda (10:00–17:00). Meter santai +25.' },
  teleskop:   { name: 'Teleskop', ic: '🔭', price: 150000, img: 'assets/camp/teleskop.webp', desc: 'Malam cerah: cari & sambungkan rasi bintang. Dapat santai, XP & catatan jurnal.' },
};
for (const k of ['hammock', 'teleskop', 'sate_ikan', 'pepes_daun', 'sop_ikan', 'bandrek', 'ubi_madu', 'pemanggang', 'tungku_kuali']) toLoad['cp_' + k] = `assets/camp/${k}.webp`;
for (const k of ['kompor', 'matras']) toLoad['tn_' + k] = `assets/tenda/${k}.webp`;
for (const k of ['fx_asap', 'fx_api', 'hammock_bambi']) toLoad[k] = `assets/camp/${k}.webp`;
// perlengkapan dipajang per tempat (supaya kavling tidak penuh seperti pasar); semua barang yang dimiliki tetap memberi efek
const GEAR_SLOT = { masak: ['pemanggang', 'kuali', 'kompor'], santai: ['hammock', 'kursi'], ekstra: ['lentera', 'teleskop'] };
const SLOT_NAME = { masak: '🍳 Tempat masak', santai: '🌴 Tempat santai', ekstra: '✨ Tambahan' };
function gearShown(C) { C.slot = C.slot || {}; const g = C.gear || [], out = [];
  for (const sl in GEAR_SLOT) { const own = GEAR_SLOT[sl].filter(k => g.includes(k)); if (!own.length) continue; out.push(own.includes(C.slot[sl]) ? C.slot[sl] : own[0]); }
  return out; }
function gearArrange() { // menu atur perlengkapan yang dipajang di kavling
  const C = campState(); C.slot = C.slot || {};
  openMenu('🎒 Atur perlengkapan di kavling', body => {
    body.append(el('div', { class: 'sub', html: 'Pilih satu barang untuk tiap tempat. Barang lain disimpan di tenda, efeknya <b>tetap berlaku</b>. Matras selalu di dalam tenda.' }));
    const shown = gearShown(C);
    for (const sl in GEAR_SLOT) { const own = GEAR_SLOT[sl].filter(k => C.gear.includes(k)); if (!own.length) continue;
      body.append(el('h3', {}, SLOT_NAME[sl]));
      body.append(el('div', { class: 'big-actions' }, ...own.map(k => button(`${CAMP_GEAR[k].ic} ${CAMP_GEAR[k].name}${shown.includes(k) ? ' ✅' : ''}`, shown.includes(k) ? 'green' : '', () => { C.slot[sl] = k; sfx('click'); closeMenu(); setTimeout(gearArrange, 40); })))); }
  });
}
const gearActive = () => !!camp.cook || campFireLit() || (G.minute >= 6 * 60 && G.minute < 8 * 60) || (G.minute >= 17 * 60 && G.minute < 21 * 60);
function gearFx(g, x, y, w, h, k, night) { // animasi alat saat dipakai
  const fr = Math.floor(now * 7) % 4;
  if ((g === 'kuali' || g === 'kompor' || g === 'pemanggang') && gearActive() && !isRaining()) {
    if (IMG.fx_api && g !== 'pemanggang') { const fw = w * (g === 'kuali' ? 0.34 : 0.26); ctx.drawImage(IMG.fx_api, fr * 128, 0, 128, 128, x - fw / 2, y - fw * (g === 'kuali' ? 0.95 : 0.9) - h * (g === 'kompor' ? 0.12 : 0.02), fw, fw); }
    if (IMG.fx_asap) { const sf = Math.floor(now * 4) % 4, sw = w * 0.5; ctx.save(); ctx.globalAlpha = 0.55 + Math.sin(now * 2) * 0.1; ctx.drawImage(IMG.fx_asap, sf * 128, 0, 128, 128, x - sw / 2 + Math.sin(now * 1.5) * 3, y - h - sw * 0.85, sw, sw); ctx.restore(); } }
  if (g === 'teleskop' && night && IMG.sparkle) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.6 + Math.sin(now * 4) * 0.3; const ss = 26 * k; ctx.drawImage(IMG.sparkle, (Math.floor(now * 6) % 8) * 512, 0, 512, 512, x + w * 0.18 - ss / 2, y - h * 0.95 - ss / 2, ss, ss); ctx.restore(); }
}
const hasGear = k => (campState().gear || []).includes(k);
const campCanCook = () => campFireLit() || hasGear('kompor');
Object.assign(CAMP_FOOD, { daun: ['Daun Pisang & Bumbu Pepes', 2000, 'pepes_daun'], jahe: ['Jahe & Gula Aren', 3000, 'bandrek'], ubi: ['Ubi Cilembu & Madu', 5000, 'ubi_madu'] });
Object.assign(COOK, {
  sate:    { name: 'Sate Ikan', dur: 7, img: ['ikan_tusuk_mentah', 'ikan_tusuk_setengah', 'sate_ikan', 'ikan_tusuk_gosong'], pose: [1, 2], eat: 4 },
  pepes:   { name: 'Pepes Daun Pisang', dur: 8, img: ['pepes_daun', 'pepes_daun', 'pepes_daun', 'pepes_daun'], pose: [1, 2], eat: 4, raw: true },
  sop:     { name: 'Sop Ikan Kuali', dur: 9, img: ['tungku_kuali', 'tungku_kuali', 'sop_ikan', 'kastrol_gosong'], pose: [3, 3], eat: 4 },
  bandrek: { name: 'Bandrek Jahe', dur: 5, img: ['ceret', 'ceret', 'bandrek', 'ceret'], pose: [0, 0], eat: 5 },
  ubi:     { name: 'Ubi Bakar Madu', dur: 6, img: ['ubi_madu', 'ubi_madu', 'ubi_madu', 'ubi_madu'], pose: [1, 2], eat: 4, raw: true },
});
function gearShop(body) {
  const C = campState(); C.gear = C.gear || [];
  body.append(el('h3', {}, '🎒 Perlengkapan Kemah'));
  body.append(el('div', { class: 'sub', html: 'Dibeli sekali, efeknya berlaku terus. Di kavling dipajang satu barang per tempat (masak, santai, tambahan); ganti lewat menu Tenda › Atur perlengkapan.' }));
  for (const k in CAMP_GEAR) { const G2 = CAMP_GEAR[k], own = C.gear.includes(k);
    body.append(el('div', { class: 'row' }, el('img', { src: G2.img, style: 'width:56px;height:50px;object-fit:contain;image-rendering:pixelated' }),
      el('div', { class: 'grow', html: `${G2.ic} <b>${G2.name}</b> ${own ? '✅' : ''}<div class="sub">${G2.desc}</div>` }),
      own ? el('b', {}, 'Dimiliki') : button(`Beli ${rp(Math.round(G2.price * gearDisc()))}${gearDisc() < 1 ? ' 🏅' : ''}`, 'orange', () => { G.money -= Math.round(G2.price * gearDisc()); C.gear.push(k); sfx('coin'); toast(`${G2.ic} ${G2.name} dibeli! Ikut dipasang di samping tenda.`); }, G.money < G2.price))); }
}
// gambar perlengkapan di samping tenda Bambi
const GEAR_POS = { kursi: [-70, 44, 42], lentera: [72, 10, 26], matras: [-26, 52, 46], kompor: [74, 44, 32], pemanggang: [-114, 22, 62], kuali: [114, 20, 56], hammock: [132, -12, 84], teleskop: [-106, -22, 54] };
// tempat cadangan kalau tempat utama menabrak tenda, barang lain, atau papan/kayu di peta (dicoba dari yang terdekat)
const GEAR_ALT = [[-150, 12], [150, 12], [-140, 54], [140, 54], [0, 74], [-84, 80], [84, 80], [-150, -30], [150, -30], [-42, 88], [42, 88], [-190, 34], [190, 34], [-120, 96], [120, 96]];
// benda di peta yang tidak boleh ditimpa perlengkapan (koordinat gambar: x1, y1, x2, y2)
const GEAR_AVOID = { bedul: [[800, 190, 905, 372], [1245, 130, 1450, 326], [940, 402, 1062, 466], [1158, 400, 1266, 470], [1030, 425, 1200, 520], [1318, 480, 1372, 525], [1255, 525, 1318, 575]] };
function gearAvoid() { const site = campSite(), out = (GEAR_AVOID[site] || []).map(r => r.map(v => v * SS));
  const ob = site === 'hutan' ? HUTAN_OBST : site === 'bedul' ? [] : site === 'camp' ? CAMP_OBST : [];
  for (const [x, y, rx, ry] of ob) out.push([(x - rx) * SS, (y - ry * 2.5) * SS, (x + rx) * SS, (y + ry) * SS]);
  if (CAMP_PT && CAMP_PT.fire) { const [fx, fy] = CAMP_PT.fire; out.push([(fx - 70) * SS, (fy - 60) * SS, (fx + 70) * SS, (fy + 30) * SS]); }
  return out; }
function gearLayout(x0, y0, k, C) { // susun perlengkapan: tempat utama dulu, kalau bertabrakan cari tempat cadangan terdekat
  const hit = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
  const shrink = (r, f) => { const dx = (r[2] - r[0]) * f, dy = (r[3] - r[1]) * f; return [r[0] + dx, r[1] + dy, r[2] - dx, r[3] - dy]; };
  const taken = [[x0 - 58 * k, y0 - 92 * k, x0 + 58 * k, y0 + 6 * k], ...gearAvoid()], out = [];
  const order = [...C.gear].sort((a, b) => (GEAR_POS[b] ? GEAR_POS[b][2] : 0) - (GEAR_POS[a] ? GEAR_POS[a][2] : 0)); // barang besar dulu
  for (const g of order) { const p = GEAR_POS[g], im = IMG[(g === 'kursi' || g === 'lentera' || g === 'kompor' || g === 'matras' ? 'tn_' : 'cp_') + ({ kuali: 'tungku_kuali' }[g] || g)]; if (!p || !im) continue;
    const w = p[2] * k, h = w * im.height / im.width;
    const cands = [[p[0], p[1]], ...GEAR_ALT.slice().sort((a, b) => Math.hypot(a[0] - p[0], a[1] - p[1]) - Math.hypot(b[0] - p[0], b[1] - p[1]))];
    for (const [cx, cy] of cands) { if (Math.hypot(cx - p[0], cy - p[1]) > 62 || Math.abs(cx) > 165) continue; // tetap dekat tenda, jangan terlempar jauh
      const x = x0 + cx * k, y = y0 + cy * k, box = [x - w / 2, y - h, x + w / 2, y];
      if (box[0] < 4 || box[2] > W - 4 || taken.some(t => hit(shrink(box, 0.14), t))) continue;
      taken.push(shrink(box, 0.06)); out.push({ g, im, x, y, w, h }); break; } // tidak muat → disimpan di tenda (tampil di mode tenda)
  }
  return out; }
function drawGear(items) {
  const C = campState(); if (!C.tent || (C.tent.site || 'camp') !== campSite() || !C.gear || !C.gear.length) return;
  const s = CAMP_PT.spots.find(q => q.id === C.tent.spot); if (!s) return;
  const x0 = s.x * SS, y0 = s.y * SS, k = campObjScale(y0), night = tod().malam > 0.4;
  const BIG = { pemanggang: [-0.42, 0.45], kuali: [-0.42, 0.42], kompor: [-0.38, 0.48], hammock: [0.66, 0.12], kursi: [0.5, 0.5], lentera: [-0.8, -0.12], teleskop: [-0.8, -0.18] }, shown = gearShown(C);
  const list = s.big ? shown.map(g => { const p = GEAR_POS[g], im = IMG[(g === 'kursi' || g === 'lentera' || g === 'kompor' || g === 'matras' ? 'tn_' : 'cp_') + ({ kuali: 'tungku_kuali' }[g] || g)], f = BIG[g]; if (!p || !im || !f) return null;
    const w = p[2] * k, h = w * im.height / im.width; return { g, im, x: (s.big.cx + f[0] * s.big.rx) * SS, y: (s.big.cy + f[1] * s.big.ry) * SS, w, h }; }).filter(Boolean) : gearLayout(x0, y0, k, { gear: shown });
  for (const { g, im, x, y, w, h } of list) {
    items.push({ y, d: () => { const cf = charFilter(); ctx.save(); if (cf && !(g === 'lentera' && night)) ctx.filter = cf;
      if (g === 'hammock') { const nap2 = camp.hamT > now && IMG.hammock_bambi, im2 = nap2 ? IMG.hammock_bambi : im, w2 = nap2 ? w * 1.35 : w, h2 = w2 * im2.height / im2.width; ctx.translate(x, y - h2); ctx.rotate(Math.sin(now * 1.4) * (nap2 ? 0.05 : 0.025)); ctx.drawImage(im2, -w2 / 2, 0, w2, h2); }
      else ctx.drawImage(im, x - w / 2, y - h, w, h); ctx.restore(); gearFx(g, x, y, w, h, k, night);
      if (g === 'lentera' && night) { const gr = ctx.createRadialGradient(x, y - h * 0.6, 2, x, y - h * 0.6, 90 * k); gr.addColorStop(0, `rgba(255,200,110,${0.38 + Math.sin(now * 9) * 0.05 + Math.sin(now * 23) * 0.04})`); gr.addColorStop(1, 'rgba(255,200,110,0)'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = gr; ctx.fillRect(x - 90 * k, y - h * 0.6 - 90 * k, 180 * k, 180 * k); ctx.restore(); } } });
  }
}
// narasi pendek (pakai kotak dialog adegan)
function narrate(title, lines, onEnd) {
  document.body.classList.add('scene-mode'); let i = 0;
  const step = () => { if (i >= lines.length) { ujDialogClose(); if (onEnd) onEnd(); return; }
    const L = lines[i++], n = el('button', { class: 'btn green' }, i >= lines.length ? 'Selesai ▶ (E)' : 'Lanjut ▶ (E)'); n.onclick = step;
    sceneShow(L[0], L[1], L[2], [n]); if (L[0] === 'n') $('dlg-name').innerHTML = `<span class="dlg-heart">${title}</span>`; ujang.next = step; sfx('pop'); };
  step();
}
// jurnal kemah
function campLogToday() { const L = (G.campLog = G.campLog || { today: null, list: [] }); if (!L.today || L.today.day !== G.day) L.today = { day: G.day, dishes: [], rasi: null }; return L.today; }
function campJournalWrite(site) {
  const L = (G.campLog = G.campLog || { today: null, list: [] }), T = campLogToday();
  const fr = CAMP_FRIENDS.filter(id => inviteNow(id) || campOwner(id)).map(id => FRIENDS[id].name);
  L.list.unshift({ day: G.day, site: site === 'pantai' ? 'Pantai Ciletuh' : site === 'hutan' ? 'Hutan Pinus' : site === 'bedul' ? 'Bedul, Alas Purwo' : 'Situ Datar Buana', w: isRaining() ? '🌧️ hujan' : tod().malam > 0.5 ? '🌙 cerah' : '☀️ cerah', fr, dishes: [...new Set(T.dishes)], rasi: T.rasi, tent: TENTS[campState().tent.type] ? TENTS[campState().tent.type][0] : 'Tenda Gunung' });
  L.list = L.list.slice(0, 60);
}
// rasi bintang (teleskop)
const RASI = [
  { id: 'waluku', name: 'Lintang Waluku', desc: 'Bentuknya seperti bajak sawah. Dulu petani Sunda mulai menggarap sawah saat Waluku terlihat di timur.', pts: [[.18, .62], [.32, .56], [.46, .52], [.58, .40], [.72, .34], [.60, .66], [.76, .72]], path: [0, 1, 2, 3, 4, -1, 2, 5, 6] },
  { id: 'kidang', name: 'Lintang Kidang', desc: 'Si kijang yang berlari. Tiga bintang sejajar di tengahnya disebut sabuk kidang.', pts: [[.30, .20], [.62, .22], [.40, .48], [.47, .50], [.54, .52], [.28, .80], [.66, .78]], path: [0, 2, 3, 4, 1, -1, 2, 5, -1, 4, 6] },
  { id: 'wuluh', name: 'Lintang Wuluh', desc: 'Gugus bintang kecil yang rapat, seperti ayam dengan anak-anaknya. Tandanya musim tanam.', pts: [[.40, .40], [.48, .34], [.56, .38], [.60, .48], [.52, .55], [.43, .52], [.50, .45]], path: [0, 1, 2, 3, 4, 5, 0, -1, 6, 1] },
  { id: 'gubuk', name: 'Gubuk Penceng', desc: 'Empat bintang membentuk salib miring, penunjuk arah selatan bagi nelayan.', pts: [[.50, .16], [.50, .82], [.30, .50], [.68, .44], [.59, .64]], path: [0, 1, -1, 2, 3] },
  { id: 'banyak', name: 'Banyak Angrem', desc: 'Angsa yang sedang mengeram. Ekornya melengkung panjang di langit selatan.', pts: [[.22, .30], [.32, .36], [.40, .44], [.46, .56], [.52, .66], [.62, .72], [.72, .68], [.76, .58]], path: [0, 1, 2, 3, 4, 5, 6, 7] },
];
const rasiTonight = () => RASI[(G.day * 7 + 3) % RASI.length];
const starOk = () => !isRaining() && (G.minute >= 19 * 60 + 30 || G.minute < 4 * 60 + 30);
function starGame() {
  const R = rasiTonight(), seen = (G.rasi = G.rasi || {}), T = campLogToday();
  if (T.starDone) { toast('🔭 Rasi malam ini sudah ketemu. Coba lagi besok malam!'); return; }
  let step = 0, miss = 0; const segs = [];
  openMenu(`🔭 Teleskop — cari rasi malam ini`, body => {
    body.append(el('div', { class: 'sub', html: `Ketuk/klik bintang <b>terang</b> satu per satu untuk menyambung bentuk rasi. Bintang berikutnya akan berkedip kalau kamu bingung.` }));
    const box = el('div', { style: 'position:relative;width:100%;max-width:560px;aspect-ratio:16/10;margin:8px auto;border-radius:12px;overflow:hidden;background:radial-gradient(ellipse at 50% 120%,#1e3a6b,#070d22 70%)' });
    let bg = ''; for (let i = 0; i < 90; i++) { const x = hash01(i * 3.3 + G.day) * 100, y = hash01(i * 7.1 + G.day) * 100, r = 0.4 + hash01(i * 1.7) * 1.1; bg += `<circle cx="${x}" cy="${y * 0.625}" r="${r * 0.18}" fill="#fff" opacity="${0.3 + hash01(i * 9.9) * 0.5}"/>`; }
    box.innerHTML = `<svg viewBox="0 0 100 62.5" style="position:absolute;inset:0;width:100%;height:100%">${bg}<g id="rs-lines"></g><g id="rs-stars"></g></svg><div id="rs-info" style="position:absolute;left:0;right:0;bottom:6px;text-align:center;color:#ffe9b8;font-size:13px;text-shadow:0 1px 2px #000"></div>`;
    body.append(box);
    const nextIdx = () => { while (R.path[step] === -1) step++; return R.path[step]; };
    const draw = () => {
      const ln = box.querySelector('#rs-lines'), st = box.querySelector('#rs-stars'); ln.innerHTML = segs.map(([a, b]) => `<line x1="${R.pts[a][0] * 100}" y1="${R.pts[a][1] * 62.5}" x2="${R.pts[b][0] * 100}" y2="${R.pts[b][1] * 62.5}" stroke="#ffe38a" stroke-width=".5" stroke-linecap="round" opacity=".9"/>`).join('');
      const nx = step < R.path.length ? nextIdx() : -9;
      st.innerHTML = R.pts.map(([x, y], i) => `<circle data-i="${i}" cx="${x * 100}" cy="${y * 62.5}" r="2.6" fill="transparent" style="cursor:pointer"/><circle cx="${x * 100}" cy="${y * 62.5}" r="${i === nx && miss >= 2 ? 1.3 + Math.abs(Math.sin(now * 5)) * 0.6 : 1.05}" fill="${i === nx && miss >= 2 ? '#fff6a0' : '#ffffff'}" style="pointer-events:none;filter:drop-shadow(0 0 1.2px #9cf)"/>`).join('');
      st.querySelectorAll('circle[data-i]').forEach(c => c.onclick = () => tap(+c.dataset.i));
      box.querySelector('#rs-info').textContent = step >= R.path.length ? `✨ ${R.name}` : `Bintang tersambung: ${segs.length}`;
    };
    let prev = null;
    const tap = i => {
      if (step >= R.path.length) return; const want = nextIdx();
      if (i !== want) { miss++; sfx('click'); draw(); return; }
      if (prev !== null && R.path[step - 1] !== -1) segs.push([prev, i]); prev = i; step++; sfx('chime'); miss = 0;
      if (step < R.path.length && R.path[step] === -1) prev = null;
      draw(); if (step >= R.path.length) done();
    };
    const done = () => {
      T.starDone = true; T.rasi = R.name; const isNew = !seen[R.id]; seen[R.id] = G.day;
      santaiAdd(isNew ? 30 : 15, `🔭 ${R.name} terlihat jelas malam ini.`); gainXp(isNew ? 40 : 15, 'rasi bintang'); jingle('level');
      body.append(el('div', { class: 'dlg-perk', html: `✨ <b>${R.name}</b>${isNew ? ' — rasi baru!' : ''}<br>${R.desc}<br>Rasi yang sudah ditemukan: <b>${Object.keys(seen).length}/${RASI.length}</b>` }));
      if (Object.keys(seen).length === RASI.length && !G.rasiAll) { G.rasiAll = 1; G.money += 100000; toast('🌌 <b>Semua rasi ditemukan!</b> +Rp 100.000', 5000); }
      save();
    };
    draw(); const tm = setInterval(() => { if (!menuOpen || !document.body.contains(box)) return clearInterval(tm); if (miss >= 2) draw(); }, 120);
  });
}
function rainTent() {
  const C = campState(), kopi = (C.items.kopi || 0) > 0 || (C.items.jahe || 0) > 0;
  closeMenu(); camp.sit = false;
  narrate('☔ Hujan di tenda', [
    ['n', 0, 'Bambi masuk ke tenda dan menarik resletingnya. Tetes hujan mengetuk-ngetuk kain tenda, pelan… lalu makin deras.'],
    ['b', 1, kopi ? 'Pas banget bawa minuman hangat. Seduh dulu ah…' : 'Coba tadi bawa kopi ya… tapi dengar hujan begini saja sudah enak.'],
    ['n', 0, `${kopi ? 'Uap hangat mengepul dari gelas. ' : ''}Bau tanah basah masuk lewat celah tenda. Di kejauhan, kodok mulai bernyanyi.`],
    ['b', 2, 'Di kantor dulu, hujan artinya macet. Di sini… hujan artinya istirahat.'],
  ], () => {
    if ((C.items.kopi || 0) > 0) { C.items.kopi--; G.buff = G.buff || {}; G.buff.melek = G.day; } else if ((C.items.jahe || 0) > 0) { C.items.jahe--; G.buff = G.buff || {}; G.buff.melek = G.day; }
    santaiAdd(20, '☔ Mendengar hujan dari dalam tenda.'); campLogToday().rain = true; startNap(Math.min(G.minute + 60, 23 * 60 + 59));
  });
}
// ---- CAMPING SANTAI PAKET A: kayu bakar, nyalakan api sendiri, masak bertahap, momen makan (27 Des 2026)
for (const k of ['kayu', 'ranting', 'daun']) toLoad['wood_' + k] = `assets/camp/wood_${k}.webp`; // gambar kayu bakar (OpenAI)
const WOOD = { daun: { name: 'Daun Pinus Kering', ic: '🍂' }, ranting: { name: 'Ranting Kering', ic: '🌿' }, kayu: { name: 'Kayu Bakar', ic: '🪵' } };
const WOOD_SPOTS = [[350, 440], [600, 412], [700, 960], [1150, 980], [1350, 470], [935, 335], [470, 470], [1400, 1300]]; // koordinat gambar area camping
function woodBag() { const C = campState(); return (C.wood = C.wood || { daun: 0, ranting: 0, kayu: 0 }); }
function woodToday() { if (!G.woodDay || G.woodDay.day !== G.day) G.woodDay = { day: G.day, done: [] }; return G.woodDay; }
const woodKind = i => ['daun', 'ranting', 'ranting', 'kayu'][Math.floor(hash01(G.day * 2.9 + i * 5.3) * 4)];
function woodSpots() { if (scene !== 'camp' && scene !== 'hutan' && scene !== 'bedul') return []; const T = woodToday(), off = scene === 'hutan' ? 20 : scene === 'bedul' ? 40 : 0; return (scene === 'hutan' ? HUTAN_WOOD : scene === 'bedul' ? BEDUL_WOOD : WOOD_SPOTS).map(([x, y], i) => ({ x: x * SS, y: y * SS, i: i + off, k: woodKind(i + off) })).filter(s => !T.done.includes(s.i)); }
function woodInteract() {
  const s = woodSpots().map(s => ({ ...s, d: dist(P.x, P.y, s.x, s.y) })).sort((a, b) => a.d - b.d)[0];
  if (!s || s.d > 44) return false;
  hint(`<kbd>E</kbd> Pungut ${WOOD[s.k].ic} ${WOOD[s.k].name}`);
  if (hit('e')) { const n = s.k === 'kayu' ? 1 : 2; woodBag()[s.k] += n; woodToday().done.push(s.i); sfx('pop'); pickGot(`assets/camp/wood_${s.k}.webp`, n); toast(`${icoH(`assets/camp/wood_${s.k}.webp`)} +${n} ${WOOD[s.k].name} · tas: 🍂${woodBag().daun} 🌿${woodBag().ranting} 🪵${woodBag().kayu}`, 2600); if (chill.on) santaiAdd(3, '🌿 Memungut ranting sambil menghirup udara hutan.'); }
  return true;
}
function drawWood(items) {
  for (const s of woodSpots()) items.push({ y: s.y, d: () => {
    const k = campScale(s.y) * 1.6, tw = Math.sin(now * 3 + s.i) * 0.5 + 0.5;
    ctx.save(); ctx.translate(s.x, s.y); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(0, 2, 14 * k, 4 * k, 0, 0, 7); ctx.fill();
    const wim = IMG['wood_' + s.k]; if (wim) { const ww = 30 * k, wh = ww * wim.height / wim.width, cf = charFilter(); if (cf) ctx.filter = cf; ctx.drawImage(wim, -ww / 2, -wh + 3 * k, ww, wh); ctx.filter = 'none'; }
    else if (s.k === 'kayu') { ctx.fillStyle = '#7a4a26'; ctx.strokeStyle = '#3a2210'; ctx.lineWidth = 1.5; for (const [dx, dy, r] of [[-7, -3, -0.2], [5, -4, 0.25], [-1, -9, 0.05]]) { ctx.save(); ctx.translate(dx * k, dy * k); ctx.rotate(r); ctx.fillRect(-10 * k, -3 * k, 20 * k, 6 * k); ctx.strokeRect(-10 * k, -3 * k, 20 * k, 6 * k); ctx.fillStyle = '#c99a62'; ctx.beginPath(); ctx.arc(10 * k, 0, 3 * k, 0, 7); ctx.fill(); ctx.fillStyle = '#7a4a26'; ctx.restore(); } }
    else if (s.k === 'ranting') { ctx.strokeStyle = '#6b4424'; ctx.lineWidth = 2; ctx.lineCap = 'round'; for (const [a, b, c, d] of [[-12, -2, 10, -6], [-8, -7, 12, 0], [-3, -1, 4, -9]]) { ctx.beginPath(); ctx.moveTo(a * k, b * k); ctx.lineTo(c * k, d * k); ctx.stroke(); } }
    else { for (let j = 0; j < 7; j++) { ctx.fillStyle = j % 2 ? '#c98a3a' : '#a8692a'; ctx.beginPath(); ctx.ellipse((j * 4 - 12) * k, (-2 - (j % 3) * 2) * k, 5 * k, 2 * k, j * 0.7, 0, 7); ctx.fill(); } }
    ctx.restore();
    ctx.fillStyle = `rgba(255,240,170,${0.4 + tw * 0.6})`; ctx.fillRect(s.x + 8 * k, s.y - 16 * k - tw * 4, 2.5, 2.5);
  } });
}
// api buatan sendiri: menyala 6 jam (lebih awet dari api umum sore)
const myFireOn = () => { const F = campState().myFire; return !!(F && absMin() < F.until && (F.site || 'camp') === campSite()); };
function fireGame() {
  const B = woodBag();
  if (B.daun < 1 || B.ranting < 2 || B.kayu < 1) { toast('🔥 Butuh 🍂1 daun, 🌿2 ranting, 🪵1 kayu. Pungut di sekitar area kemah (titik berkilau).', 3800); return; }
  let step = 0, order = [], tries = 3, flame = 0, good = 0, blowing = false, raf = 0, mark = 0, dir = 1;
  const pieces = [['daun', '🍂 Daun kering'], ['ranting', '🌿 Ranting'], ['kayu', '🪵 Kayu besar']];
  openMenu('🔥 Menyalakan Api Unggun', body => {
    const info = el('div', { class: 'sub' }), stage = el('div', { style: 'margin:10px 0;min-height:150px' }); body.append(info, stage);
    const stop = () => cancelAnimationFrame(raf);
    const s1 = () => { info.innerHTML = '<b>1. Susun kayu</b> — dari yang paling kecil ke paling besar, supaya api gampang merambat.'; stage.innerHTML = '';
      const row = el('div', { class: 'big-actions' }); const sh = pieces.slice().sort((a, b) => hash01(a[0].length * 7.7 + G.day) - hash01(b[0].length * 7.7 + G.day));
      const pile = el('div', { style: 'font-size:28px;margin:8px 0;min-height:36px' });
      for (const [k, lbl] of sh) { const b = el('button', { class: 'btn' }, lbl); b.onclick = () => {
        if (k !== pieces[order.length][0]) { order = []; pile.textContent = ''; sfx('click'); toast('Hmm, kayu besar di bawah bikin api susah menyala. Mulai dari yang kecil!', 2400); return; }
        order.push(k); pile.textContent += lbl.split(' ')[0] + ' '; sfx('pop'); b.disabled = true;
        if (order.length === 3) setTimeout(s2, 400); }; row.append(b); }
      stage.append(pile, row); };
    const s2 = () => { info.innerHTML = `<b>2. Pantik korek</b> — tekan saat penanda di zona <b style="color:#e67e22">oranye</b>. Kesempatan: ${tries}`; stage.innerHTML = '';
      const bar = el('div', { style: 'position:relative;height:26px;border-radius:13px;background:#3a2a1a;overflow:hidden;margin:16px 0' });
      const zone = el('div', { style: 'position:absolute;left:58%;width:16%;top:0;bottom:0;background:#e67e22' }), m = el('div', { style: 'position:absolute;top:0;bottom:0;width:6px;background:#fff;left:0' });
      bar.append(zone, m); const b = el('button', { class: 'btn orange' }, '🔥 Pantik!'); stage.append(bar, el('div', { class: 'big-actions' }, b));
      const loop = () => { mark += dir * 1.6; if (mark > 100 || mark < 0) dir *= -1; m.style.left = mark + '%'; raf = requestAnimationFrame(loop); }; loop();
      b.onclick = () => { stop(); if (mark >= 57 && mark <= 75) { sfx('strike'); setTimeout(s3, 300); } else { tries--; sfx('click'); if (tries <= 0) { toast('Koreknya basah… coba lagi nanti 😅', 2500); closeMenu(); return; } s2(); } }; };
    const s3 = () => { info.innerHTML = '<b>3. Tiup pelan-pelan</b> — tahan tombol untuk meniup. Jaga api di zona <b style="color:#27ae60">hijau</b> sampai penuh. Terlalu kuat, apinya padam!'; stage.innerHTML = '';
      const meter = el('div', { style: 'position:relative;height:150px;width:46px;margin:0 auto;border-radius:10px;background:#2a1a10;overflow:hidden;display:inline-block' });
      const gz = el('div', { style: 'position:absolute;left:0;right:0;bottom:40%;height:35%;background:rgba(39,174,96,.35)' }), fl = el('div', { style: 'position:absolute;left:4px;right:4px;bottom:0;border-radius:8px;background:linear-gradient(#ffd34d,#e8541b)' });
      meter.append(gz, fl); const prog = el('div', { style: 'height:12px;border-radius:6px;background:#ddd;overflow:hidden;width:220px;display:inline-block;margin-left:16px;vertical-align:middle' }), pf = el('div', { style: 'height:100%;width:0;background:#27ae60' }); prog.append(pf);
      const emo = el('div', { style: 'font-size:40px;display:inline-block;margin-left:14px;vertical-align:middle' }, '💨');
      const b = el('button', { class: 'btn green', style: 'user-select:none;touch-action:none' }, '💨 Tahan untuk meniup');
      b.onpointerdown = e => { e.preventDefault(); blowing = true; }; b.onpointerup = b.onpointerleave = () => { blowing = false; };
      stage.append(el('div', {}, meter, prog, emo), el('div', { class: 'big-actions' }, b));
      let last = performance.now();
      const loop = t => { const dt = Math.min(0.05, (t - last) / 1000); last = t; flame += (blowing ? 55 : -22) * dt; flame = clamp(flame, 0, 100);
        if (flame >= 98) { flame = 0; good = Math.max(0, good - 1); sfx('splash'); toast('💨 Kekencangan! Apinya padam, ulangi pelan-pelan.', 1800); }
        if (flame >= 40 && flame <= 75) good += dt; emo.textContent = flame < 15 ? '💨' : flame < 40 ? '🕯️' : flame <= 75 ? '🔥' : '⚠️🔥';
        fl.style.height = flame + '%'; pf.style.width = Math.min(100, good / 3 * 100) + '%';
        if (good >= 3) { done(); return; } if (!document.body.contains(meter)) return; raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop); };
    const done = () => { stop(); B.daun--; B.ranting -= 2; B.kayu--; const C = campState(); C.myFire = { until: absMin() + 360, site: campSite(), day: G.day };
      sfx('sizzle'); jingle('level'); santaiAdd(15, '🔥 Api pertama yang dinyalakan sendiri… rasanya beda.'); gainXp(15, 'menyalakan api');
      stage.innerHTML = ''; info.innerHTML = '🔥 <b>Api menyala!</b> Api buatan sendiri awet 6 jam dan lebih stabil — masakan lebih gampang matang.';
      stage.append(el('div', { class: 'big-actions' }, button('🍳 Mulai masak', 'orange', () => { closeMenu(); menuCampCook(); }))); };
    if (step === 0) { step = 1; s1(); }
  });
}
// masak bertahap: langkah persiapan singkat sebelum ke api
const PREP = {
  liwet: [['tap', 'Cuci beras sampai airnya bening', 4, '🍚'], ['stop', 'Takar air: satu ruas jari di atas beras'], ['order', 'Masukkan bumbu', ['🌿 Serai', '🍃 Daun salam', '🐟 Teri']]],
  sop: [['tap', 'Potong ikan jadi beberapa bagian', 3, '🔪'], ['order', 'Urutan masuk kuali', ['💧 Air', '🧄 Bumbu', '🐟 Ikan', '🍅 Sayur']]],
  pepes: [['order', 'Susun di daun pisang', ['🍃 Daun pisang', '🧄 Bumbu kuning', '🐟 Ikan', '🌿 Kemangi']], ['tap', 'Lipat & sematkan lidi', 3, '🥢']],
  ikan: [['tap', 'Bersihkan sisik ikan', 3, '🐟'], ['stop', 'Olesi bumbu secukupnya']],
  sate: [['tap', 'Tusuk potongan ikan', 3, '🍢'], ['stop', 'Olesi kecap & bumbu']],
  jamur: [['tap', 'Tusuk jamur ke bilah bambu', 3, '🍄'], ['stop', 'Olesi kecap & mentega']],
  tumis: [['tap', 'Siangi pucuk pakis', 3, '🌿'], ['order', 'Urutan masuk kuali', ['🧄 Bawang', '🌶️ Cabai', '🍄 Jamur', '🌿 Pakis']]],
  kopi: [['stop', 'Tuang air mendidih ke bubuk kopi']], bandrek: [['order', 'Rebus bahan', ['💧 Air', '🫚 Jahe bakar', '🟤 Gula aren']]],
};
function prepGame(k, onDone) {
  const steps = PREP[k]; if (!steps) return onDone(1);
  let i = 0, score = 0, raf = 0;
  openMenu(`🍳 Persiapan — ${COOK[k].name}`, body => {
    const info = el('div', { class: 'sub' }), stage = el('div', { style: 'margin:10px 0;min-height:110px' }); body.append(info, stage);
    const next = ok => { cancelAnimationFrame(raf); if (ok) score++; i++; sfx(ok ? 'chime' : 'click'); if (i >= steps.length) { closeMenu(); onDone(score / steps.length); } else setTimeout(run, 250); };
    const run = () => { const [type, label, a, b] = steps[i]; stage.innerHTML = ''; info.innerHTML = `<b>Langkah ${i + 1}/${steps.length}:</b> ${label}`;
      if (type === 'tap') { let n = 0; const bt = el('button', { class: 'btn orange', style: 'font-size:20px' }, `${b} ×${a}`); bt.onclick = () => { n++; sfx('pop'); bt.textContent = `${b} ×${a - n}`; if (n >= a) next(true); }; stage.append(el('div', { class: 'big-actions' }, bt)); }
      if (type === 'stop') { let m = 0, d = 1; const bar = el('div', { style: 'position:relative;height:24px;border-radius:12px;background:#3a2a1a;overflow:hidden;margin:14px 0' }), z = el('div', { style: 'position:absolute;left:42%;width:18%;top:0;bottom:0;background:#27ae60' }), mk = el('div', { style: 'position:absolute;top:0;bottom:0;width:6px;background:#fff' });
        bar.append(z, mk); const bt = el('button', { class: 'btn green' }, '✋ Pas!'); stage.append(bar, el('div', { class: 'big-actions' }, bt));
        const loop = () => { m += d * 1.3; if (m > 100 || m < 0) d *= -1; mk.style.left = m + '%'; raf = requestAnimationFrame(loop); }; loop();
        bt.onclick = () => next(m >= 41 && m <= 61); }
      if (type === 'order') { const got = []; let miss = false; const pile = el('div', { style: 'font-size:22px;min-height:30px;margin:6px 0' }); const row = el('div', { class: 'big-actions' });
        for (const it of a.slice().sort((x, y) => hash01(x.length + G.day * 1.3) - hash01(y.length + G.day * 1.3))) { const bt = el('button', { class: 'btn' }, it); bt.onclick = () => {
          if (it !== a[got.length]) { miss = true; sfx('click'); bt.animate([{ transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'none' }], 200); return; }
          got.push(it); pile.textContent += it.split(' ')[0] + ' '; bt.disabled = true; sfx('pop'); if (got.length === a.length) next(!miss); }; row.append(bt); }
        stage.append(pile, row); if (i === 0) stage.append(el('div', { class: 'sub' }, 'Tips: urutan yang benar membuat rasa lebih meresap.')); }
    };
    run();
  });
}
// momen makan: gambar close-up + reaksi
const MEAL_CG = { liwet: 'liwet', ikan: 'ikan', sop: 'sop', pepes: 'pepes', sate: 'sate', kopi: 'kopi', bandrek: 'kopi' };
const MEAL_SAY = {
  jamur: ['Gurih, harum asap… jamur yang tadi pagi masih di batang kayu.', 'Ternyata hutan menyediakan makan siang gratis.'],
  tumis: ['Pakisnya renyah, jamurnya lembut, pedasnya pas.', 'Di kota, sayur ini cuma kulihat di daftar menu yang mahal.'],
  liwet: ['Nasinya pulen, wangi serai… dan keraknya! Ini bagian paling enak.', 'Dulu makan siang di depan laptop. Sekarang makan liwet di pinggir danau.'],
  ikan: ['Kulitnya garing, dagingnya lembut. Ikan hasil pancingan sendiri memang beda.', 'Pantas Mang Ujang betah di sini.'],
  sop: ['Kuahnya hangat sampai ke perut. Pas sekali buat udara dingin begini.', 'Rasanya seperti dimasakin Ibu di rumah.'],
  pepes: ['Wangi daun pisang bakarnya keluar waktu dibuka… bumbunya meresap.', 'Masak pelan-pelan ternyata menyenangkan.'],
  sate: ['Manis kecap, sedikit gosong di pinggir — sempurna!', 'Harus kasih tahu Mang Dadang resep ini.'],
  kopi: ['Seruput pertama… pahit, harum, hangat.', 'Tidak ada rapat, tidak ada email. Cuma kopi dan kabut danau.'],
  bandrek: ['Jahenya menghangatkan badan. Manis gula arennya pas.', 'Malam ini terasa panjang, dan itu tidak apa-apa.'],
};
function mealShow(k, perfect) {
  const C = campState(); C.meals = C.meals || {}; const first = !C.meals[k]; C.meals[k] = G.day;
  const cg = MEAL_CG[k], ov = el('div', { class: 'meal-cg' });
  ov.innerHTML = (cg ? `<img src="assets/makan/${cg}.webp" alt="">` : `<div class="meal-plain"><img src="assets/camp/${COOK[k].img[2]}.webp" alt=""></div>`) + '<div class="meal-steam"><i></i><i></i><i></i></div>' + `<div class="meal-title">${COOK[k].name}${perfect ? ' · ✨ sempurna' : ''}${first ? ' · 🆕' : ''}</div>`;
  $('wrap').append(ov); sfx('sizzle');
  const S = MEAL_SAY[k] || ['Hmm… enak sekali.', 'Makan di alam memang beda.'];
  narrate('🍽️ Momen makan', [['b', 2, 'Ayo makan, rek! 🙏'], ['b', 1, S[0]], ['n', 0, S[1]]], () => { ov.remove(); document.body.classList.remove('scene-mode'); if (first) santaiAdd(10, '🍽️ Masakan kemah baru tercatat di jurnal.'); aromaVisit(); save(); });
}
function aromaVisit() {
  const C = campState(); if (scene !== 'camp' || C.aromaDay === G.day) return;
  const tamu = campOwners().find(o => o.who === 'tamu' && o.prog >= 1); if (!tamu) return;
  C.aromaDay = G.day; const gift = hash01(G.day * 6.1) < 0.5 ? ['kopi', 2, '☕ 2 bungkus kopi tubruk'] : ['jagung', 2, '🌽 2 jagung'];
  setTimeout(() => narrate('🏕️ Tetangga kemah', [
    ['n', 0, 'Seorang pekemah dari tenda sebelah mendekat sambil tersenyum malu-malu.'],
    ['n', 0, '"Maaf, Kang… wanginya sampai ke tenda saya. Boleh nyicip sedikit? Ini, saya bawa sesuatu buat tukeran."'],
    ['b', 1, 'Boleh banget, Mas! Makan bareng lebih enak.'],
  ], () => { C.items[gift[0]] = (C.items[gift[0]] || 0) + gift[1]; santaiAdd(10, '🏕️ Berbagi makanan dengan tetangga kemah.'); toast(`🎁 Dapat ${gift[2]} dari tetangga kemah`, 3000); document.body.classList.remove('scene-mode'); }), 400);
}
// ---- CAMPING SANTAI PAKET B & C: kemah solo, kirim foto, masak bareng, timelapse, matahari terbit, dingin-hangat, pulang bersih (27 Des 2026)
const campFriendsHere = () => scene === 'camp' ? [...new Set([...npcAtFire(), ...CAMP_FRIENDS.filter(id => inviteNow(id) && invSite() === 'camp')])] : scene === 'hutan' ? [...new Set([...npcAtFire(), ...hutanTonight()])] : [];
const campSolo = () => (scene === 'camp' || scene === 'pantai') && !campFriendsHere().length;
// -- kemah solo: renungan malam (berurutan, satu per malam)
const SOLO_TALK = [
  ['Pertama kali kemah sendirian. Ternyata sepi itu tidak menakutkan… malah tenang.', 'Bunyi kayu terbakar, jangkrik, air danau. Tidak ada notifikasi grup kantor.'],
  ['Dulu tiap malam aku masih buka laptop jam segini. Kerjaan tidak pernah selesai.', 'Sekarang yang belum selesai cuma ikan bakar ini. Hehe.'],
  ['Kenapa ya dulu aku jarang lihat bintang? Padahal langitnya dari dulu ada.', 'Mungkin karena kepalaku selalu menunduk ke layar.'],
  ['Mang Ujang, Mang Dadang, Abah Odo… orang-orang di sini kerja keras, tapi wajahnya tenang.', 'Mungkin bukan kerjanya yang bikin capek, tapi caranya.'],
  ['Cutiku tinggal sebentar lagi. Balik ke kantor, atau…', 'Belum tahu. Tapi api unggun ini bilang: tidak usah buru-buru memutuskan.'],
];
function soloReflect() {
  const C = campState(), i = Math.min(C.soloN || 0, SOLO_TALK.length - 1), L = SOLO_TALK[i]; C.soloDay = G.day; C.soloN = (C.soloN || 0) + 1;
  closeMenu(); narrate('💭 Kemah sendirian', [['n', 0, 'Api berderak pelan. Tidak ada siapa-siapa, hanya Bambi dan malam.'], ['b', 0, L[0]], ['b', 1, L[1]]],
    () => { santaiAdd(20, '💭 Merenung sendirian di depan api.'); gainXp(20, 'kemah solo'); document.body.classList.remove('scene-mode'); save(); });
}
const soloOk = () => campSolo() && G.minute >= 19 * 60 && campFireLit() && campState().soloDay !== G.day;
// -- masak bareng teman (sekali sehari, butuh 1 paket liwet)
const BAWA = { dimas: ['🐟 ikan asin jambal', 'Aku bawa ikan asin, biar liwetnya makin gurih!'], sari: ['🥬 lalapan & sambal terasi', 'Lalapan segar dari kebun pramuka, Kak!'], ujang: ['🐟 ikan mas segar', 'Mamang bawa ikan, baru naik tadi sore.'], asep: ['🍋 jeruk limau', 'Ini, biar seger!'] };
const bareng = () => campFriendsHere().filter(id => FRIENDS[id]);
const barengOk = () => bareng().length > 0 && (campState().items.liwet || 0) > 0 && campState().barengDay !== G.day && campCanCook();
function cookBareng() {
  const fr = bareng(), C = campState(); C.items.liwet--; C.barengDay = G.day; closeMenu();
  setTimeout(() => prepGame('liwet', sc => {
    const lines = [['n', 0, `${fr.map(id => FRIENDS[id].name).join(' & ')} ikut berkumpul di api unggun. Masing-masing membawa sesuatu.`]];
    for (const id of fr) { const B = BAWA[id] || ['🧺 camilan', 'Aku bawa camilan!']; lines.push(['n', 0, `${FRIENDS[id].name}: "${B[1]}" (${B[0]})`]); }
    lines.push(['b', 2, 'Wah, jadi liwet komplit! Ayo, makan bareng, rek!'], ['n', 0, 'Nasi dibagi di atas daun pisang panjang. Tawa, cerita, dan asap api unggun naik ke langit malam.']);
    const ov = el('div', { class: 'meal-cg' }); ov.innerHTML = '<img src="assets/makan/liwet.webp" alt=""><div class="meal-steam"><i></i><i></i><i></i></div><div class="meal-title">🍚 Liwet Bareng' + (sc >= 1 ? ' · ✨ sempurna' : '') + '</div>'; $('wrap').append(ov); sfx('sizzle');
    narrate('🍲 Masak bareng', lines, () => { ov.remove(); document.body.classList.remove('scene-mode');
      for (const id of fr) fAdd(id, sc >= 1 ? 3 : 2); G.buff = G.buff || {}; G.buff.kenyang = G.day + 1; G.buff.hangat = G.day;
      C.meals = C.meals || {}; C.meals.bareng = G.day; campLogToday().dishes.push('Liwet Bareng'); C.trash = Math.min(4, (C.trash || 0) + 2);
      santaiAdd(25, '🍲 Makan bareng teman di api unggun.'); gainXp(40, 'masak bareng'); toast(`🍲 Liwet Bareng! ${fr.map(id => FRIENDS[id].name).join(' & ')} ❤️ +${sc >= 1 ? 3 : 2} · Kenyang 💪 · Hangat 🔥`, 4000); save(); });
  }), 60);
}
// -- kirim foto ke teman (HP › Album › foto)
function photoKind(at) { return at === 'langit' ? 'langit' : /Camping|Situ/.test(at) ? 'kemah' : /Pantai|Saung/.test(at) ? 'laut' : /Warung|Pasar/.test(at) ? 'warung' : 'alam'; }
const PHOTO_REPLY = {
  rani: { langit: 'Ya ampun langitnya… di sini cuma kelihatan lampu gedung 😭', kemah: 'KEMAH?? Bam, kamu cuti atau liburan di iklan sih 😭', laut: 'Pantaiii! Aku lagi rapat jam 7 malam btw. Iri level dewa.', warung: 'Kelihatannya enak banget. Bawain oleh-oleh ya!', alam: 'Hijau banget! Mataku yang tiap hari lihat Excel jadi seger.' },
  ibu: { langit: 'Indah ya, Nak. Jangan lupa pakai jaket kalau malam.', kemah: 'Tidur di tenda? Hati-hati ya Nak, jangan lupa makan.', laut: 'Masya Allah lautnya biru. Ibu jadi ingat waktu kamu kecil main pasir.', warung: 'Kamu masak sendiri? Ibu bangga, Nak.', alam: 'Wajahmu kelihatan lebih segar sekarang. Ibu senang.' },
  dimas: { langit: 'Komposisinya oke! Coba lain kali pakai foreground pohon, biar ada kedalaman.', kemah: 'Mantap! Tenda di sepertiga kiri, api di tengah — fotografer kemah sejati!', laut: 'Cahaya sore di pantai itu emas, Bam. Kamu dapat momennya.', warung: 'Foto makanan harus dari samping 45 derajat. Tapi ini sudah bikin lapar.', alam: 'Warnanya natural. Jangan kebanyakan filter ya!' },
};
function photoSend(p, idx, to) {
  p.sent = p.sent || []; if (p.sent.includes(to)) return; p.sent.push(to);
  const A = albumGet(); A[idx] = p; try { localStorage.setItem(ALBUM_KEY, JSON.stringify(A)); } catch (e) { }
  const R = (G.replyQ = G.replyQ || []); R.push({ from: to, text: PHOTO_REPLY[to][photoKind(p.at)], at: absMin() + 15 + Math.floor(Math.random() * 30) });
  if (to === 'rani') { G.raniPhoto = (G.raniPhoto || 0) + 1; if (G.raniPhoto === 3) R.push({ from: 'rani', text: 'Oke aku sudah memutuskan. Aku ajukan cuti 3 hari bulan depan. KAMU HARUS AJAK AKU KEMAH. Janji ya! 🏕️', at: absMin() + 90 }); }
  if (to === 'dimas') fAdd('dimas', 1);
  sfx('pop'); toast(`📤 Foto terkirim ke ${CONTACTS[to].name}`, 2000);
}
function replyTick() {
  const R = G.replyQ; if (!R || !R.length) return; const t = absMin();
  for (const r of R.filter(r => t >= r.at)) { G.msgs = G.msgs || []; G.msgs.push({ id: 'ph_' + t + Math.floor(Math.random() * 1e4), from: r.from, text: r.text, day: G.day, time: G.minute, read: false }); toast(`📩 Balasan dari <b>${CONTACTS[r.from].name}</b> — buka HP › Pesan`, 3500); }
  G.replyQ = R.filter(r => t < r.at);
}
// -- timelapse saat duduk diam lama + matahari terbit
function chillExtra(dt) {
  if (!chill.on) { chill.lapse = 0; return; } chill.lapse = (chill.lapse || 0) + dt;
  if (chill.lapse > 10 && (scene === 'camp' || scene === 'pantai')) advanceTime(dt * 3); // langit bergerak lebih cepat
  if (scene === 'camp' && chillPhase() === 'subuh' && G.minute >= 5 * 60 + 30 && G.minute < 6 * 60 + 40 && campState().sunDay !== G.day) sunriseScene();
}
function sunriseScene() {
  const C = campState(); C.sunDay = G.day; chill.on = false; chill.idle = 0;
  const kopi = (C.items.kopi || 0) > 0; if (kopi) C.items.kopi--;
  const ov = el('div', { class: 'meal-cg' }); ov.innerHTML = '<img src="assets/makan/kopi.webp" alt=""><div class="meal-steam"><i></i><i></i><i></i></div><div class="meal-title">🌅 Matahari terbit di Situ Datar Buana</div>'; $('wrap').append(ov);
  narrate('🌅 Pagi di danau', [
    ['n', 0, 'Kabut tipis melayang di atas danau. Ujung bukit pelan-pelan berubah jingga.'],
    ['b', 1, kopi ? 'Seduh kopi dulu… nah, pas. Hangatnya sampai ke tangan.' : 'Andai bawa kopi… tapi pemandangan begini saja sudah cukup.'],
    ['n', 0, 'Burung pertama berkicau. Hari baru dimulai — tanpa alarm, tanpa terburu-buru.'],
  ], () => { ov.remove(); document.body.classList.remove('scene-mode'); santaiAdd(kopi ? 25 : 15, '🌅 Pagi yang tenang.'); G.buff = G.buff || {}; if (kopi) G.buff.melek = G.day; G.buff.hangat = G.day; gainXp(20, 'matahari terbit'); save(); });
}
// -- dingin & hangat (malam musim hujan / hujan)
const campCold = () => (scene === 'camp' || scene === 'pantai') && (G.minute >= 21 * 60 || G.minute < 5 * 60) && (musim() === 'ngijih' || isRaining());
const campWarm = () => campBuff('hangat') || camp.sit;
function coldTick() { if (campCold() && !campWarm() && G.coldTip !== G.day) { G.coldTip = G.day; toast('🥶 Malam ini dingin sekali… Duduk dekat api unggun atau minum yang hangat (kopi, bandrek, sop).', 4500); } }
// -- pulang bersih
const TRASH_OFF = [[-78, 40], [70, 46], [-24, 64], [96, 14]];
function trashSpots() { const n = Math.min(4, campState().trash || 0); if (scene !== 'camp' && scene !== 'pantai') return []; const f = CP('fire'); return TRASH_OFF.slice(0, n).map(([dx, dy], i) => ({ x: f.x + dx, y: f.y + dy, i })); }
function trashInteract() {
  if (camp.sit) return false; const s = trashSpots().map(s => ({ ...s, d: dist(P.x, P.y, s.x, s.y) })).sort((a, b) => a.d - b.d)[0];
  if (!s || s.d > 34) return false; hint('<kbd>E</kbd> 🗑️ Pungut sampah bekas masak');
  if (hit('e')) { const C = campState(); C.trash = Math.max(0, (C.trash || 0) - 1); sfx('pop'); toast(C.trash ? `🗑️ Sampah dipungut (sisa ${C.trash})` : '✨ Area api unggun bersih!', 2000); }
  return true;
}
function drawTrash(items) { for (const s of trashSpots()) items.push({ y: s.y, d: () => {
  ctx.save(); ctx.translate(s.x, s.y); ctx.scale(1.5, 1.5); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(0, 2, 9, 3, 0, 0, 7); ctx.fill();
  if (s.i % 2) { ctx.fillStyle = '#4f8a3a'; ctx.beginPath(); ctx.ellipse(0, -2, 9, 4, 0.4, 0, 7); ctx.fill(); ctx.strokeStyle = '#2d5a20'; ctx.stroke(); }
  else { ctx.fillStyle = '#e8e2d0'; ctx.fillRect(-6, -7, 9, 6); ctx.fillStyle = '#c9b48a'; ctx.fillRect(1, -4, 6, 4); }
  ctx.restore(); } }); }
function campPackCheck() { // dipanggil saat bongkar tenda
  const C = campState(), dirty = C.trash > 0;
  if (myFireOn()) { C.myFire = null; toast('💧 Api unggun dipadamkan dengan air sebelum pulang.', 2500); }
  if (dirty) { toast(`🗑️ Masih ada ${C.trash} sampah di dekat api unggun. Pekemah yang baik membawa pulang sampahnya!`, 4000); return; }
  if (C.packDay === G.day) return; C.packDay = G.day; C.teladan = (C.teladan || 0) + 1; gainXp(15, 'pulang bersih');
  if (C.teladan === 3) toast('🏅 <b>Pekemah Teladan!</b> Petugas Pos Jaga memberi diskon 10% untuk semua perlengkapan kemah.', 5000);
  else toast(`🌿 Area kemah bersih seperti semula. Poin Pekemah Teladan: ${C.teladan}${C.teladan < 3 ? '/3' : ''}`, 3000);
}
const gearDisc = () => (campState().teladan || 0) >= 3 ? 0.9 : 1;
// ---- BUMI PERKEMAHAN HUTAN PINUS + PUNCAK BUKIT (27 Des 2026) — peta 1672x941, koordinat gambar
for (const t of ['siang', 'sore', 'malam']) { toLoad['hutan_' + t] = `assets/bg/hutan_${t}.webp?k2`; toLoad['puncak_' + t] = `assets/bg/puncak_${t}.webp`; }
toLoad.rusa = 'assets/npc/rusa.webp';
Object.assign(BG_SETS, { hutan: /^hutan_/, puncak: /^puncak_/ });
Object.assign(LOCNAME, { hutan: 'Lokasi 4 · Bumi Perkemahan Hutan Pinus', puncak: 'Lokasi 4 · Puncak Bukit Lautan Awan' });
Object.assign(PLACE_NAME, { hutan: 'Camping Hutan Pinus', puncak: 'Puncak Bukit' });
CAMP_SITES.hutan = { fire: [825, 500], fireBase: [825, 472], seatB: [722, 468], seatN: [925, 468], seatN2: [950, 565], stall: [335, 600], halte: [-9999, -9999],
  spots: [{ id: 'A', x: 480, y: 392, big: { cx: 480, cy: 400, rx: 165, ry: 60 } }, { id: 'B', x: 825, y: 292, big: { cx: 825, cy: 300, rx: 165, ry: 58 } },
    { id: 'C', x: 1150, y: 392, big: { cx: 1150, cy: 400, rx: 150, ry: 58 } }, { id: 'D', x: 520, y: 642, big: { cx: 520, cy: 650, rx: 165, ry: 60 } },
    { id: 'E', x: 1080, y: 632, big: { cx: 1080, cy: 640, rx: 150, ry: 58 } }] }; // 5 kavling besar mengelilingi api unggun (B khusus Bambi)
const HUTAN_ZONE = [[110, 600], [260, 592], [305, 560], [305, 330], [380, 282], [560, 236], [700, 218], [900, 218], [1050, 232], [1150, 252], [1205, 178], [1250, 105], [1300, 96], [1322, 140], [1252, 232], [1302, 322], [1332, 402], [1302, 472], [1292, 562], [1236, 640], [1562, 698], [1584, 748], [1502, 762], [1212, 702], [1102, 762], [962, 792], [802, 802], [762, 941], [540, 941], [462, 832], [300, 722], [140, 682]];
const HUTAN_OBST = [[825, 485, 78, 34], [730, 448, 50, 12], [922, 448, 50, 12], [750, 553, 50, 12], [662, 507, 20, 10], [995, 505, 20, 10], [945, 550, 20, 10]];
const hutanStand = (x, y) => { const ix = x / SS, iy = y / SS; return inPoly(ix, iy, HUTAN_ZONE) && !HUTAN_OBST.some(([cx, cy, rx, ry]) => Math.hypot((ix - cx) / rx, (iy - cy) / ry) < 1); };
const HUTAN_WOOD = [[420, 300], [620, 255], [985, 255], [1180, 330], [360, 560], [1180, 520], [350, 500], [700, 700], [1000, 700], [560, 560]];
const HUTAN_EXIT = { camp: [650, 935], puncak: [1275, 100] };
// rusa di padang rumput (berkeliaran pelan, kabur kalau Bambi lari)
const DEER = [{ x: 470, y: 660, tx: 470, ty: 660, t: 0, f: 1, mode: 'graze' }, { x: 900, y: 700, tx: 900, ty: 700, t: 2, f: -1, mode: 'graze' }];
const deerTime = () => G.minute >= 5 * 60 && G.minute < 18 * 60 + 30;
function deerUpdate(dt) {
  if (!deerTime()) return;
  for (const d of DEER) {
    d.t -= dt; const px = P.x / SS, py = P.y / SS, near = Math.hypot(px - d.x, py - d.y);
    if (near < 120 && keys['shift'] && d.mode !== 'run') { d.mode = 'run'; d.tx = clamp(d.x + (d.x - px) * 2, 380, 1100); d.ty = clamp(d.y + (d.y - py), 600, 760); d.t = 3; }
    if (d.t <= 0) { if (d.mode === 'graze' && Math.random() < 0.5) { d.mode = 'walk'; d.tx = clamp(d.x + rand(-160, 160), 380, 1100); d.ty = clamp(d.y + rand(-50, 50), 610, 750); d.t = 6; } else { d.mode = Math.random() < 0.7 ? 'graze' : 'stand'; d.t = rand(3, 7); } }
    if (d.mode === 'walk' || d.mode === 'run') { const dx = d.tx - d.x, dy = d.ty - d.y, l = Math.hypot(dx, dy), sp = d.mode === 'run' ? 150 : 28; if (l < 4) { d.mode = 'graze'; d.t = rand(3, 6); } else { d.x += dx / l * sp * dt; d.y += dy / l * sp * dt; d.f = dx < 0 ? -1 : 1; } }
  }
}
function drawDeer(items) {
  const im = IMG.rusa; if (!im || !deerTime()) return; const fw = im.width / 4;
  for (const d of DEER) { const x = d.x * SS, y = d.y * SS; items.push({ y, d: () => {
    const fr = d.mode === 'graze' ? 1 : d.mode === 'stand' ? 0 : 2 + Math.floor(now * (d.mode === 'run' ? 10 : 4)) % 2, h = 64 * campScale(y) / 0.8, w = h * fw / im.height;
    shadow(x, y, w * 0.32); const cf = charFilter(); ctx.save(); if (cf) ctx.filter = cf; ctx.translate(x, y); if (d.f < 0) ctx.scale(-1, 1); ctx.drawImage(im, fr * fw, 0, fw, im.height, -w / 2, -h, w, h); ctx.restore();
  } }); }
}
function deerInteract() {
  if (!deerTime()) return false; const d = DEER.map(d => ({ d, r: dist(P.x, P.y, d.x * SS, d.y * SS) })).sort((a, b) => a.r - b.r)[0]; if (!d || d.r > 60) return false;
  const C = campState(), fed = (C.deerDay === G.day);
  hint(fed ? '🦌 Rusa sudah kenyang, ia menatap Bambi dengan tenang.' : (C.items.jagung || 0) > 0 ? '<kbd>E</kbd> 🦌 Beri rusa sebatang jagung' : '🦌 Rusa liar… (bawa jagung dari Pos Jaga untuk memberi makan)');
  if (hit('e') && !fed && (C.items.jagung || 0) > 0) { C.items.jagung--; C.deerDay = G.day; d.d.mode = 'graze'; d.d.t = 8; sfx('pop'); santaiAdd(20, '🦌 Rusa mengunyah jagung dari tangan Bambi. Lembut sekali…'); gainXp(15, 'memberi makan rusa'); toast('🦌 Rusa makan dari tanganmu! (tekan C untuk memotret)', 3500); }
  return true;
}
function hutanEnter() { }
function hutanUpdate(dt) {
  if (!G.hutanSeen) G.hutanSeen = G.day;
  ambientUpdate(dt, 'hutan'); windUpdate(dt, 'leaf'); deerUpdate(dt);
  if (campTick(dt) || menuOpen) { if (!menuOpen) advanceTime(dt * chillSpeed()); return; }
  walkUpdate(dt, 170, hutanStand, y => campScale(y));
  advanceTime(dt * 1.2);
  if (pasCheck('hutan')) return;
  const ex = HUTAN_EXIT, px = P.x / SS, py = P.y / SS;
  if (py > 915 && Math.abs(px - ex.camp[0]) < 80) { goto('camp', () => { advanceTime(25); P.x = 950 * SS; P.y = 1600 * SS; P.dir = 'up'; toast('🏕️ Kembali ke Area Camping Situ Datar Buana (jalan kaki 25 menit)', 3000); }); return; }
  if (py < 118 && Math.abs(px - ex.puncak[0]) < 60) { goto('puncak', () => { advanceTime(35); P.x = 230 * SS; P.y = 880 * SS; P.dir = 'up'; toast('⛰️ Mendaki 35 menit… sampai di <b>Puncak Bukit</b>!', 3000); }); return; }
  if (deerInteract()) return;
  { const n = npcNear(); if (n) { hint(`<kbd>E</kbd> Ngobrol sama <b>${NPCS[n.id].name}</b>`); if (hit('e')) npcTalk(n.id); return; } }
  if (Math.hypot(px - LEUWI_PT[0], py - LEUWI_PT[1]) < 55) { hint('<kbd>E</kbd> 🎣 Naik perahu kecil → <b>mancing di Leuwi</b> (lubuk sungai)'); if (hit('e')) { fishing.loc = 'leuwi'; goto('perahu'); } return; }
  if (dist(P.x, P.y, CP('stall').x, CP('stall').y) < 60) { { const K = KIOSK[scene]; hint(K ? `<kbd>E</kbd> 🛒 ${K.name} (${K.role}) — tenda, perlengkapan & bahan masak` : '<kbd>E</kbd> 🪧 Papan Ranger — tenda, bahan & perlengkapan'); } if (hit('e')) menuCampShop(); return; }
  if (campInteract()) return;
  if (py > 860 && Math.abs(px - ex.camp[0]) < 110) hint('⬇ Jalan setapak → <b>Area Camping Situ Datar Buana</b>');
  else if (py < 190 && Math.abs(px - ex.puncak[0]) < 90) hint('⬆ Jalur pendakian → <b>Puncak Bukit</b> (35 menit)');
  else hint(null);
}
function hutanDraw() {
  drawTOD('hutan_siang', 'hutan_sore', 'hutan_malam', 0, 0, 1672, 941, 0, 0, W, H); drawWater('hutan');
  if (tod().malam < 0.5 && !isRaining()) drawBirds();
  signPost(HUTAN_EXIT.puncak[0] * SS + 75, 175 * SS, 'puncak');
  label('🎣 LEUWI', LEUWI_PT[0] * SS, (LEUWI_PT[1] - 70) * SS + Math.sin(now * 3) * 2, 12, '#ffe9b8');
  signPost(HUTAN_EXIT.camp[0] * SS + 85, 925 * SS, 'camping');
  { const items = []; drawCamp(items); drawDeer(items); drawNpcs(items); drawExtraCampers(items); pasDraw('hutan', items, charFilter());
    if (camp.wakeT > 0 && !P.moving) { camp.wakeT -= 1 / 60; items.push({ y: P.y, d: () => drawBambiCamp(11, P.x, P.y) }); }
    else if (!camp.sit && !camp.pitch) { camp.wakeT = 0; items.push({ y: P.y, d: () => drawPlayer(campScale(P.y)) }); }
    campMarks(items); items.sort((a, b) => a.y - b.y).forEach(i => i.d()); }
  if (tod().malam > 0.5) fireflyCamp();
  drawCampGlow(); drawCookBar(); drawWind(); drawRain();
}
function fireflyCamp() { ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 30; i++) { const x = (hash01(i * 4.1) * W + Math.sin(now * 0.3 + i) * 30), y = H * 0.25 + hash01(i * 2.7) * H * 0.6 + Math.sin(now * 0.8 + i * 1.7) * 12, a = 0.3 + 0.7 * Math.max(0, Math.sin(now * 2 + i * 2.3));
    ctx.fillStyle = `rgba(210,255,130,${a * 0.22})`; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill(); ctx.fillStyle = `rgba(235,255,170,${a})`; ctx.fillRect(x - 1, y - 1, 2.5, 2.5); }
  ctx.restore(); }
// ---- PUNCAK BUKIT: lautan awan
const PUNCAK = { zone: [[90, 941], [110, 760], [70, 600], [120, 440], [160, 332], [540, 322], [722, 302], [760, 250], [1190, 255], [1200, 335], [1262, 400], [1292, 480], [1232, 540], [1002, 620], [882, 700], [702, 760], [482, 800], [380, 941]], deck: [980, 300], bench: [800, 445], obst: [[600, 380, 72, 36], [800, 415, 78, 22]] };
const puncakStand = (x, y) => { const ix = x / SS, iy = y / SS; return inPoly(ix, iy, PUNCAK.zone) && !PUNCAK.obst.some(([cx, cy, rx, ry]) => Math.hypot((ix - cx) / rx, (iy - cy) / ry) < 1); };
function puncakUpdate(dt) {
  ambientUpdate(dt, null); windUpdate(dt, 'leaf');
  if (camp.sit) { if (down('a', 'arrowleft', 'd', 'arrowright', 'w', 'arrowup', 's', 'arrowdown')) camp.sit = false; else { hint(chill.on ? null : '<i>Duduk diam, nikmati pemandangan…</i> · gerak untuk berdiri'); advanceTime(dt * chillSpeed()); return; } }
  if (menuOpen) return;
  walkUpdate(dt, 150, puncakStand, y => campScale(y));
  advanceTime(dt * 1.2);
  const px = P.x / SS, py = P.y / SS;
  if (py > 925) { goto('hutan', () => { advanceTime(25); P.x = 1262 * SS; P.y = 150 * SS; P.dir = 'down'; toast('🥾 Turun ke Bumi Perkemahan Hutan Pinus', 2500); }); return; }
  const dk = PUNCAK.deck, bn = PUNCAK.bench;
  if (Math.hypot(px - 1090, py - 470) < 110) { hint('⛺ Angin di puncak terlalu kencang untuk tenda. Dirikan tenda di Hutan Pinus ya.'); return; }
  if (Math.hypot(px - dk[0], py - dk[1]) < 120 || Math.hypot(px - bn[0], py - bn[1]) < 70) {
    const m = G.minute, dawn = m >= 4 * 60 + 45 && m < 7 * 60, S = campState();
    hint(dawn && S.awanDay !== G.day ? '<kbd>E</kbd> 🌄 Duduk & saksikan lautan awan' : '<kbd>E</kbd> Duduk menikmati pemandangan');
    if (hit('e')) { camp.sit = true; chill.idle = 3; if (dawn && S.awanDay !== G.day) awanScene(); }
    return;
  }
  if (py > 860) hint('⬇ Turun ke <b>Hutan Pinus</b>'); else hint(null);
}
function awanScene() {
  const S = campState(); S.awanDay = G.day; const frId = puncakFriends(), fr = frId.map(id => FRIENDS[id].name); if (frId.length) G.puncakWith = G.day;
  narrate('🌄 Lautan awan', [
    ['n', 0, 'Langit timur perlahan memerah. Di bawah sana, lembah-lembah tertutup awan putih seperti lautan kapas.'],
    ['b', 2, 'Wah… jadi ini yang namanya lautan awan.'],
    ['n', 0, fr.length ? `${fr.join(' & ')} berdiri di samping Bambi, sama-sama diam. Tidak ada yang perlu dikatakan.` : 'Angin dingin menyapu wajah. Bambi menarik napas panjang, sangat panjang.'],
    ['b', 1, 'Dulu aku kira pemandangan begini cuma ada di wallpaper laptop kantor.'],
  ], () => { document.body.classList.remove('scene-mode'); santaiAdd(35, '🌄 Lautan awan di puncak bukit.'); for (const id of frId) fAdd(id, 2); if (frId.length) toast(`🌄 Melihat lautan awan bareng ${fr.join(' & ')} · ❤️ +`, 3500); gainXp(40, 'lautan awan'); G.buff = G.buff || {}; G.buff.segar = G.day; (G.awanN = (G.awanN || 0) + 1) === 1 && toast('📔 Tercatat di jurnal: pertama kali melihat lautan awan!', 3500); campLogToday().awan = true; save(); });
}
function puncakDraw() {
  drawTOD('puncak_siang', 'puncak_sore', 'puncak_malam', 0, 0, 1672, 941, 0, 0, W, H);
  signPost(230 * SS + 85, 930 * SS, 'hutan');
  const items = []; drawPuncakFriends(items);
  if (camp.sit) items.push({ y: P.y, d: () => drawBambiCamp(tod().malam > 0.4 ? 9 : 0, P.x, P.y) }); else items.push({ y: P.y, d: () => drawPlayer(campScale(P.y)) });
  items.sort((a, b) => a.y - b.y).forEach(i => i.d());
  drawWind(); drawRain();
}

// ---- LEUWI (mancing sungai) + JAMUR & PAKIS HUTAN (27 Des 2026)
for (const t of ['siang', 'sore', 'malam']) toLoad['pano_leuwi_' + t] = `assets/bg/pano_leuwi_${t}.webp?t2`;
for (const k of ['jamur', 'pakis', 'jamur_bakar', 'tumis_pakis']) toLoad['cp_' + k] = `assets/camp/${k}.webp`;
const LEUWI_PT = [1262, 525]; // tepi sungai di Hutan Pinus → naik perahu kecil ke leuwi (lubuk dalam di bawah curug)
const HFORAGE = { jamur: ['Jamur Tiram Liar', '🍄'], pakis: ['Pucuk Pakis', '🌿'] };
const FORAGE_PTS = [[335, 335], [470, 255], [640, 232], [1010, 232], [1170, 295], [345, 520], [300, 650], [560, 790], [880, 770], [960, 740], [1215, 430], [700, 610]];
function forageToday() { const C = campState(); if (!C.forage || C.forage.day !== G.day) C.forage = { day: G.day, done: [] }; return C.forage; }
function forageSpots() {
  if (scene !== 'hutan') return []; const T = forageToday(), p = musim() === 'ngijih' ? 0.45 : 0.3; // musim hujan: jamur lebih banyak
  return FORAGE_PTS.map(([x, y], i) => ({ i, x: x * SS, y: y * SS, k: hash01(G.day * 2.3 + i * 1.7) < 0.55 ? 'jamur' : 'pakis', on: hash01(G.day * 7.7 + i * 3.1) < p })).filter(s => s.on && !T.done.includes(s.i));
}
function forageInteract() {
  const s = forageSpots().map(s => ({ ...s, d: dist(P.x, P.y, s.x, s.y) })).sort((a, b) => a.d - b.d)[0];
  if (!s || s.d > 44) return false; const F = HFORAGE[s.k], C = campState();
  hint(`<kbd>E</kbd> Petik ${F[1]} ${F[0]}`);
  if (hit('e')) { C.items[s.k] = (C.items[s.k] || 0) + 1; forageToday().done.push(s.i); sfx('pop'); santaiAdd(3, '🍃 Memetik hasil hutan pelan-pelan…'); pickGot(`assets/camp/${s.k}.webp`, 1); toast(`${icoH(`assets/camp/${s.k}.webp`)} +1 ${F[0]} · punya 🍄${C.items.jamur || 0} 🌿${C.items.pakis || 0} · masak di api unggun`, 2800); }
  return true;
}
function drawForage(items) {
  for (const s of forageSpots()) items.push({ y: s.y, d: () => { const im = IMG['cp_' + s.k]; if (!im) return; const z = 30 * campObjScale(s.y), tw = Math.sin(now * 3 + s.i) * 0.5 + 0.5;
    ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(s.x, s.y, z * 0.4, z * 0.12, 0, 0, 7); ctx.fill();
    ctx.drawImage(im, s.x - z / 2, s.y - z * 0.9, z, z);
    ctx.fillStyle = `rgba(255,250,200,${0.4 + tw * 0.6})`; ctx.fillRect(s.x + z * 0.3, s.y - z * (0.9 + tw * 0.2), 3, 3); } });
}
Object.assign(COOK, {
  jamur: { name: 'Jamur Bakar', dur: 6, img: ['jamur', 'jamur', 'jamur_bakar', 'ikan_tusuk_gosong'], pose: [1, 2], eat: 4 },
  tumis: { name: 'Tumis Pakis Jamur', dur: 8, img: ['tungku_kuali', 'tungku_kuali', 'tumis_pakis', 'kastrol_gosong'], pose: [3, 3], eat: 4 },
});

// ---- TEMAN KEMAH DI HUTAN PINUS (27 Des 2026): diajak lewat HP › Kenalan › "🌲 Ajak ke Hutan Pinus".
// Datang 17:00 lewat jalan setapak, dirikan tenda sendiri, ngobrol di api unggun, tidur di hutan, subuh ikut ke Puncak.
const invSite = () => (G.invite && G.invite.site) || 'camp';
const hGuest = (id, day) => !!(G && G.invite && G.invite.site === 'hutan' && G.invite.day === day && (G.invite.id === id || (hperk('regu') && CAMP_FRIENDS.includes(id))));
const hutanTonight = () => CAMP_FRIENDS.filter(id => hGuest(id, G.day) && G.minute >= 17 * 60);
const hutanMorning = () => CAMP_FRIENDS.filter(id => hGuest(id, G.day - 1) && G.minute < 7 * 60 + 45);
const HUTAN_TENT = { dimas: 'segitiga_biru', sari: 'segitiga_hijau' };
function hutanOwners() {
  const C = campState(), taken = new Set([C.tent && C.tent.site === 'hutan' && C.tent.spot, camp.pitch && camp.pitch.spot, CAMP_MINE.hutan].filter(Boolean)), out = [];
  for (const id of [...new Set([...hutanTonight().filter(() => G.minute >= 17 * 60 + 25), ...hutanMorning()])]) {
    const pad = (id === 'dimas' ? ['A', 'C', 'D', 'E'] : ['C', 'A', 'E', 'D']).find(p => !taken.has(p)); if (!pad) continue; taken.add(pad);
    const sp = CAMP_SITES.hutan.spots.find(q => q.id === pad), k = campObjScale(sp.y * SS);
    out.push({ who: id, tent: HUTAN_TENT[id], pad, prog: 1, show: true, tx: sp.x * SS, ty: sp.y * SS, side: [sp.x * SS + 62 * k, sp.y * SS + 6] });
  }
  out.push(...extraCampers('hutan', taken, 0.5, 2)); // pekemah lain supaya bumi perkemahan tidak sepi
  return out;
}
function hutanWhere(id) {
  if (!CAMP_FRIENDS.includes(id)) return null;
  const m = G.minute, S = (x, y) => [x * SS, y * SS], seat = id === 'dimas' ? CP('seatN') : CP('seatN2'), st = [seat.x, seat.y], path = [S(650, 935), S(700, 700), st];
  if (hGuest(id, G.day)) {
    if (m < 17 * 60) return null;
    const a = walkAt(path, 17 * 60, 55); if (a) return a;
    if (m < (id === 'sari' ? 22 * 60 : 22 * 60 + 30)) return { x: seat.x, y: seat.y, mode: 'pose', pose: id === 'dimas' ? [0, 1, 2, 3][Math.floor(m / 20) % 4] : [0, 1, 2, 1][Math.floor(m / 15) % 4], dir: 'l', fire: true };
    return null; // tidur di tenda
  }
  if (hGuest(id, G.day - 1)) {
    if (m < 5 * 60 + 30 || G.puncakWith === G.day && m < 7 * 60) return null;
    if (m < 7 * 60 + 30) return { x: seat.x, y: seat.y, mode: 'pose', pose: 3, dir: 'l', fire: true }; // ngopi pagi
    return walkAt(path.slice().reverse(), 7 * 60 + 45, 55);
  }
  return null;
}
const HUTAN_TALK = {
  dimas: ['Dengar itu? Burung hantu. Di Situ nggak ada suara begini.', 'Pinus ini wangi banget kalau malam, ya.', 'Tadi aku lihat jejak rusa dekat sungai. Besok pagi kita intip, yuk.', 'Bintangnya kelihatan di sela-sela pucuk pinus. Cakep.', 'Kalau subuh cerah, kita naik ke puncak. Lautan awannya juara.'],
  sari: ['Kak, jamur yang putih itu aman, yang merah jangan dipetik ya!', 'Kata pembinaku, kayu pinus cepat nyala karena ada getahnya.', 'Aku pernah jambore di hutan kayak gini. Seru tapi dingin!', 'Hihi, tadi aku kaget, kirain babi hutan, ternyata rusa.', 'Besok subuh bangunin aku ya, Kak. Aku mau lihat lautan awan lagi!'],
};
const HUTAN_FIRST = {
  dimas: [['n', 0, 'Malam pertama Kang Dimas di Hutan Pinus. Ia mengeluarkan kamera, membidik langit di sela pucuk pinus.'],
    ['m', 1, 'Bambi, lihat ini. Bintangnya kayak terjebak di antara ranting. Foto begini nggak bisa didapat di Situ.'],
    ['b', 2, 'Wah… boleh aku minta satu, Kang?'],
    ['m', 2, 'Tentu! Nanti aku cetak. Makasih sudah ngajak ke sini, tempatnya bikin pikiran adem.']],
  sari: [['n', 0, 'Neng Sari menunjuk ke arah pepohonan, ke tumpukan jamur kecil di batang kayu tumbang.'],
    ['s', 2, 'Kak! Itu jamur tiram liar. Besok pagi kita petik ya, buat tumis!'],
    ['b', 1, 'Kamu tahu banyak soal hutan, ya.'],
    ['s', 1, 'Hehe, pelajaran pramuka. Nih, aku bawain pakis dari jalan tadi. Buat Kakak!']],
};
function hutanFirstNight(id) {
  G.hutanFirst = G.hutanFirst || {}; if (G.hutanFirst[id]) return false; G.hutanFirst[id] = G.day;
  narrate(id === 'dimas' ? '🌲 Bintang di Sela Pinus' : '🌲 Ilmu Hutan Neng Sari', HUTAN_FIRST[id], () => {
    document.body.classList.remove('scene-mode'); fAdd(id, 3); const C = campState();
    if (id === 'dimas') { photoReq = true; toast('📷 Kang Dimas memotret langit hutan · ⭐ +1 · foto tersimpan di Album', 4000); }
    else { C.items.pakis = (C.items.pakis || 0) + 2; C.items.jamur = (C.items.jamur || 0) + 1; toast('🌿 +2 Pucuk Pakis, 🍄 +1 Jamur dari Neng Sari · ❤️ +1', 4000); }
    save(); });
  return true;
}
// di Puncak saat subuh: teman yang semalam kemah di hutan ikut naik
const PUNCAK_FR = { dimas: [900, 330], sari: [1060, 320] };
function puncakFriends() { const m = G.minute; return m >= 4 * 60 + 45 && m < 7 * 60 ? CAMP_FRIENDS.filter(id => hGuest(id, G.day - 1)) : []; }
function drawPuncakFriends(items) {
  for (const id of puncakFriends()) { const N = NPCS[id], [px, py] = PUNCAK_FR[id], x = px * SS, y = py * SS, tall = 110 * campScale(y) * N.scale; if (!IMG[N.pose]) continue;
    items.push({ y, d: () => { shadow(x, y, tall * 0.16); const k = tall * 0.92 / 226, cf = charFilter(); ctx.save(); if (cf) ctx.filter = cf; ctx.drawImage(IMG[N.pose], 0, 0, 260, 226, x - 130 * k, y - 224 * k, 260 * k, 226 * k); ctx.restore(); } }); }
}
function menuCampShop() {
  const C = campState();
  openMenu(KIOSK[scene] ? `🛒 Warung ${KIOSK[scene].name}` : '🏕️ Pos Jaga Area Camping', body => {
    if (KIOSK[scene]) body.append(el('div', { class: 'sub', html: `<b>${KIOSK[scene].name}:</b> “${KIOSK[scene].say[G.day % KIOSK[scene].say.length]}”` }));
    body.append(el('div', { class: 'sub', html: 'Beli tenda sekali, bisa dipasang berkali-kali di petak ▼. Tenda ✨ mewah: tidur lebih nyenyak (bonus 💡 Ilham).' }));
    body.append(el('h3', {}, '🔥 Bahan masak api unggun'));
    for (const [k, [nm, pr, im]] of Object.entries(CAMP_FOOD))
      body.append(el('div', { class: 'row' }, el('img', { src: `assets/camp/${im}.webp` }), el('div', { class: 'grow', html: `<b>${nm}</b> — ${rp(pr)}<div class="sub">Punya: <b>${C.items[k] || 0}</b></div>` }),
        button('+1', '', () => { G.money -= pr; C.items[k] = (C.items[k] || 0) + 1; }, G.money < pr), button(`+3 (${rp(pr * 3)})`, 'green', () => { G.money -= pr * 3; C.items[k] = (C.items[k] || 0) + 3; }, G.money < pr * 3)));
    snackShop(body);
    gearShop(body);
    body.append(el('h3', {}, '⛺ Tenda'));
    for (const [k, [nm, pr, lux]] of Object.entries(TENTS)) {
      const own = C.owned.includes(k);
      body.append(el('div', { class: 'row' }, el('img', { src: `assets/tenda/${k}.webp`, style: 'width:64px;height:46px;object-fit:contain' }),
        el('div', { class: 'grow', html: `<b>${nm}</b> ${own ? '✅' : ''}<div class="sub">${rp(pr)}${lux ? ' · tidur nyenyak: +1 💡 Ilham' : ''}</div>` }),
        own ? el('b', {}, 'Dimiliki') : button(`Beli ${rp(pr)}`, 'orange', () => { G.money -= pr; C.owned.push(k); toast(`⛺ ${nm} dibeli! Pasang di petak ▼ dekat api unggun.`); }, G.money < pr)));
    }
  });
}
function menuPitch(spot) {
  const C = campState();
  openMenu('⛺ Pasang Tenda', body => {
    body.append(el('div', { class: 'sub', html: 'Pilih tenda yang mau dipasang. Tenda lama otomatis dibongkar.' }));
    for (const k of C.owned) body.append(el('div', { class: 'row' }, el('img', { src: `assets/tenda/${k}.webp`, style: 'width:64px;height:46px;object-fit:contain' }),
      el('div', { class: 'grow', html: `<b>${TENTS[k] ? TENTS[k][0] : 'Tenda Gunung (hadiah Kang Dimas)'}</b>` }),
      button('Pasang', 'green', () => { closeMenu(); C.tent = null; camp.pitch = { type: k, spot, t: npcPerk('sari', 2) ? 1.2 : 3, dur: npcPerk('sari', 2) ? 1.2 : 3 }; sfx('cast'); })));
  });
}
function menuTent() {
  const C = campState(), lux = TENTS[C.tent.type] && TENTS[C.tent.type][2];
  openMenu('⛺ Tenda Bambi', body => {
    const night = G.minute >= 19 * 60;
    body.append(el('div', { html: `Sekarang jam <b>${clock(G.minute)}</b>. Tidur di tenda → bangun <b>subuh 04:45</b> di sini.<br><span class="sub">Bonus subuh: ikan lebih rajin menyambar sampai jam 08:00${lux ? ' · tenda mewah: +1 💡 Ilham' : ''}.</span>` }));
    body.append(el('div', { class: 'big-actions' },
      button('🌙 Tidur di tenda', 'green', () => { closeMenu(); campSleep(); }, !night),
      button('📦 Bongkar tenda', '', () => { C.tent = null; closeMenu(); toast('📦 Tenda dibongkar & disimpan di tas'); setTimeout(campPackCheck, 900); })));
    const ex = [];
    if (isRaining()) ex.push(button('☔ Masuk tenda, dengar hujan', 'green', rainTent));
    if (hasGear('teleskop')) ex.push(button('🔭 Lihat bintang', 'green', () => { closeMenu(); setTimeout(starGame, 60); }, !starOk()));
    if (hasGear('hammock')) ex.push(button('🌴 Rebahan di hammock (1 jam)', '', () => { const S = santaiState(); if (S.hammock !== G.day) { S.hammock = G.day; santaiAdd(25, '🌴 Berayun pelan di hammock…'); } C.slot = C.slot || {}; C.slot.santai = 'hammock'; closeMenu(); camp.hamT = now + 3.2; setTimeout(() => startNap(G.minute + 60), 3000); }, !(G.minute >= 10 * 60 && G.minute < 17 * 60)));
    if ((C.gear || []).length > 1) ex.push(button('🎒 Atur perlengkapan', '', () => { closeMenu(); setTimeout(gearArrange, 40); }));
    if (ex.length) { body.append(el('h3', {}, '🏕️ Santai di kemah')); body.append(el('div', { class: 'big-actions' }, ...ex)); }
    if (hasGear('teleskop') && !starOk()) body.append(el('div', { class: 'sub' }, `🔭 Teleskop: malam cerah 19:30–04:30. Rasi malam ini: ${rasiTonight().name}.`));
    if (hasGear('hammock') && !(G.minute >= 10 * 60 && G.minute < 17 * 60)) body.append(el('div', { class: 'sub' }, '🌴 Hammock: enaknya siang, 10:00–17:00.'));
    if (!night) body.append(el('div', { class: 'sub' }, 'Tidur di tenda baru bisa mulai jam 19:00.'));
    if (!G.servedToday) body.append(el('div', { class: 'sub' }, '⚠️ Warung belum buka hari ini — kalau tidur sekarang, tidak ada penjualan malam ini.'));
  });
}
function campSleep() {
  const C = campState(), lux = TENTS[C.tent.type] && TENTS[C.tent.type][2];
  campJournalWrite(C.tent.site || 'camp');
  camp.sit = false; camp.cook = null;
  G.day++; G.minute = 4 * 60 + 45; G.servedToday = false; resto.S = null; rollDay(); G.energy = 100;
  G.buff = G.buff || {}; G.buff.subuh = G.day; if (hasGear('matras')) G.buff.segar = Math.max(G.buff.segar || 0, G.day);
  if (lux) G.ilham = (G.ilham || 0) + 1;
  setTimeout(() => gainXp(20, 'camping semalam'), 1500);
  toast(`🌄 Hari ${G.day} — bangun subuh di tenda. Udara segar, ikan lagi rajin!${lux ? ' · 💡 +1 Ilham (tidur nyenyak)' : ''}`, 4500);
  const site = C.tent.site || 'camp';
  goto(site, () => { const s = CAMP_SITES[site].spots.find(s => s.id === C.tent.spot); P.x = s.x * SS + 40; P.y = s.y * SS + 12; P.dir = 'down'; camp.wakeT = 2.6; });
}
function menuCampCook() {
  const C = campState();
  openMenu('🔥 Masak di Api Unggun', body => {
    body.append(el('div', { class: 'sub', html: 'Masak buat dimakan sendiri. Siapkan bahan dulu, lalu angkat (<kbd>E</kbd>/<kbd>Spasi</kbd>) saat bar di zona <b style="color:#27ae60">MATANG</b> — telat sedikit bisa gosong 😅' }));
    { const B = woodBag(), can = B.daun >= 1 && B.ranting >= 2 && B.kayu >= 1, F = campState().myFire;
      const c = el('div', { class: 'row' }, el('div', { class: 'grow', html: myFireOn() ? `🔥 <b>Api buatanmu menyala</b> — awet sampai ${clock((F.until % 1440))}. Masakan lebih stabil.` : `🔥 <b>Nyalakan api sendiri</b> — tas: 🍂${B.daun} 🌿${B.ranting} 🪵${B.kayu} <span class="sub">(butuh 🍂1 🌿2 🪵1 · pungut di titik berkilau sekitar kemah)</span>` }));
      if (!myFireOn()) c.append(button('🔥 Nyalakan', 'orange', () => { closeMenu(); setTimeout(fireGame, 60); }, !can));
      body.append(c); }
    if (soloOk()) body.append(el('div', { class: 'row' }, el('div', { class: 'grow', html: '💭 <b>Malam sendirian</b><div class="sub">Tidak ada siapa-siapa di api unggun. Saat yang pas untuk merenung.</div>' }), button('💭 Merenung', 'green', soloReflect)));
    if (bareng().length && campState().barengDay !== G.day) body.append(el('div', { class: 'row' }, el('div', { class: 'grow', html: `🍲 <b>Masak bareng</b> — ${bareng().map(id => FRIENDS[id].name).join(' & ')} ada di sini<div class="sub">Liwet Bareng: tiap teman membawa bahan · ❤️ +2–3 tiap teman · butuh 1 paket liwet (punya ${campState().items.liwet || 0})</div>` }), button('🍲 Masak bareng', 'orange', cookBareng, !barengOk())));
    const fishI = G.cooler.map((f, i) => i).sort((a, b) => fishPrice(G.cooler[a]) - fishPrice(G.cooler[b]))[0], udI = coolerIdx(['udang_galah', 'udang_windu']), kpI = coolerIdx(['kepiting']);
    const opts = [
      ['ikan', fishI !== undefined, fishI !== undefined ? `pakai 1 ${FISH[G.cooler[fishI].type].name} dari cooler` : 'butuh 1 ikan di cooler', 'Kenyang 💪: tarikan joran lebih ringan sampai besok'],
      ['jagung', (C.items.jagung || 0) > 0, `punya ${C.items.jagung || 0}`, 'dibagi ke teman di api unggun (❤️ +1)'],
      ['singkong', (C.items.singkong || 0) > 0, `punya ${C.items.singkong || 0}`, 'dibagi ke teman di api unggun (❤️ +1)'],
      ['liwet', (C.items.liwet || 0) > 0, `punya ${C.items.liwet || 0} paket`, 'Kenyang 💪 + 💡 +1 Ilham (sekali sehari)'],
      ['kopi', (C.items.kopi || 0) > 0, `punya ${C.items.kopi || 0}`, 'Melek ☕: waktu sentak kail +0,25 detik hari ini'],
      ['sate', fishI !== undefined && hasGear('pemanggang'), hasGear('pemanggang') ? (fishI !== undefined ? 'pakai 1 ikan' : 'butuh 1 ikan') : '🔒 butuh Pemanggang Kawat', 'Kenyang 💪 + dibagi ke teman (❤️ +1)'],
      ['pepes', fishI !== undefined && (C.items.daun || 0) > 0, `1 ikan + daun pisang (punya ${C.items.daun || 0})`, 'Kenyang 💪 + 🎣 ikan langka sedikit lebih sering besok'],
      ['sop', fishI !== undefined && hasGear('kuali'), hasGear('kuali') ? '1 ikan' : '🔒 butuh Tungku Kuali', 'Hangat 🍲: meter santai +20, Kenyang 💪'],
      ['bandrek', (C.items.jahe || 0) > 0 && hasGear('kuali'), hasGear('kuali') ? `jahe (punya ${C.items.jahe || 0})` : '🔒 butuh Tungku Kuali', 'Melek ☕ + hangat: santai +10, dibagi ke teman (❤️ +1)'],
      ['ubi', (C.items.ubi || 0) > 0, `punya ${C.items.ubi || 0}`, 'Manis 🍠: santai +15, dibagi ke teman (❤️ +1)'],
      ...((C.items.jamur || C.items.pakis) ? [['jamur', (C.items.jamur || 0) >= 2, `2 jamur (punya ${C.items.jamur || 0})`, 'Gurih 🍄: santai +10, dibagi ke teman (❤️ +1)'],
        ['tumis', (C.items.jamur || 0) >= 1 && (C.items.pakis || 0) >= 1 && hasGear('kuali'), hasGear('kuali') ? `1 jamur + 1 pakis (punya 🍄${C.items.jamur || 0} 🌿${C.items.pakis || 0})` : '🔒 butuh Tungku Kuali', 'Kenyang 💪 + santai +15, dibagi ke teman (❤️ +1)']] : []),
      ...Object.keys(LB_COOK_FX).filter(k => COOK[k].use.some(([it]) => C.items[it] > 0)).map(k => { const U = COOK[k].use, ok = U.every(([it, n]) => (C.items[it] || 0) >= n), kl = COOK[k].kuali && !hasGear('kuali');
        return [k, ok && !kl, kl ? '🔒 butuh Tungku Kuali' : U.map(([it, n]) => `${n} ${LBAHAN[it][0]} (punya ${C.items[it] || 0})`).join(' + '), `Kenyang 💪 + santai +${LB_COOK_FX[k][0]}, dibagi ke teman (❤️ +1)`]; }),
      ...(udI !== undefined || kpI !== undefined ? [['udang', udI !== undefined, udI !== undefined ? `pakai 1 ${FISH[G.cooler[udI].type].name}` : 'butuh udang galah/windu', 'Kenyang 💪 + santai +12, dibagi ke teman (❤️ +1)'],
        ['kepiting', kpI !== undefined && hasGear('kuali'), hasGear('kuali') ? (kpI !== undefined ? '1 kepiting bakau' : 'butuh kepiting bakau') : '🔒 butuh Tungku Kuali', 'Kenyang 💪 + santai +18'],
        ['supkep', kpI !== undefined && hasGear('kuali'), hasGear('kuali') ? (kpI !== undefined ? '1 kepiting bakau' : 'butuh kepiting bakau') : '🔒 butuh Tungku Kuali', 'Hangat 🍲: santai +20, Kenyang 💪']] : []),
    ];
    for (const [k, ok, have, eff] of opts) body.append(el('div', { class: 'row' }, el('img', { src: `assets/camp/${COOK[k].img[2]}.webp`, style: 'width:56px;height:46px;object-fit:contain' }),
      el('div', { class: 'grow', html: `<b>${COOK[k].name}</b> — <span class="sub">${have}</span><div class="sub">${eff}</div>` }),
      button('Masak', 'orange', () => { closeMenu(); setTimeout(() => prepGame(k, sc => campStartCook(k, k === 'udang' ? udI : k === 'kepiting' || k === 'supkep' ? kpI : fishI, sc)), 60); }, !ok || !campCanCook())));
    if (!campCanCook()) body.append(el('div', { class: 'sub' }, '🔥 Api unggun baru dinyalakan sore (17:00) sampai pagi (07:00). Punya Kompor Portabel? Bisa masak kapan saja.'));
    else if (!campFireLit()) body.append(el('div', { class: 'sub' }, '🔥 Api belum menyala — masak pakai Kompor Portabel.'));
  });
}
function campStartCook(k, fishI, prep = 1) {
  const C = campState();
  if (COOK[k].use) for (const [it, n] of COOK[k].use) C.items[it] = Math.max(0, (C.items[it] || 0) - n);
  if (k === 'ikan' || k === 'sate' || k === 'sop' || k === 'udang' || k === 'kepiting' || k === 'supkep') removeFish([fishI]); else if (k === 'pepes') { removeFish([fishI]); C.items.daun--; } else if (k === 'bandrek') C.items.jahe--; else if (k === 'jamur') C.items.jamur -= 2; else if (k === 'tumis') { C.items.jamur--; C.items.pakis--; } else C.items[k]--;
  const liwetEasy = k === 'liwet' && npcPerk('dimas', 2);
  camp.sit = true; camp.cook = { k, t: 0, phase: 'cook', z: liwetEasy ? [0.6, 0.95] : hasGear('pemanggang') && ['ikan', 'sate', 'jagung', 'singkong', 'ubi'].includes(k) ? [0.66, 0.96] : [0.7, 0.9], perfect: prep >= 1 };
  { const z = camp.cook.z; if (prep >= 1) { z[0] -= 0.03; z[1] += 0.03; } else if (prep < 0.5) { z[0] += 0.03; z[1] -= 0.02; } if (myFireOn()) { z[0] -= 0.02; z[1] += 0.02; } z[0] = Math.max(0.55, z[0]); z[1] = Math.min(0.97, z[1]); } sfx('cast');
}
function cookStage(c) { const d = c.t / COOK[c.k].dur; return d < 0.45 ? 0 : d < c.z[0] ? 1 : d <= c.z[1] ? 2 : 3; }
function cookUpdate2(dt) {
  const c = camp.cook, D = COOK[c.k];
  c.t += dt;
  if (c.phase === 'cook') {
    hint('<kbd>E</kbd>/<kbd>Spasi</kbd> Angkat!');
    const d = c.t / D.dur;
    if (hit('e', ' ') || d > 1.25) { c.res = cookStage(c); c.phase = 'eat'; c.t = 0; campCookDone(c); }
  } else if (c.t > 2.4) { camp.cook = null; save(); }
}
function campCookDone(c) {
  const C = campState(), D = COOK[c.k], r = c.res; G.buff = G.buff || {};
  if (r === 3) { toast(`💨 ${D.name} gosong! Hehe, coba lagi ya 😅`, 3000); c.eatPose = 0; return; }
  missionProgress('camp', null, 1);
  c.eatPose = D.eat;
  if (r === 2) C.album[c.k] = (C.album[c.k] || 0) + 1;
  let msg = r === 2 ? `😋 ${D.name} matang sempurna!` : `🙂 ${D.name} agak kurang matang, tapi tetap enak.`;
  if (c.k === 'ikan' || c.k === 'liwet') { G.buff.kenyang = G.day + 1; msg += ' · <b>Kenyang 💪</b>'; }
  if (c.k === 'liwet' && r === 2 && C.liwetIlham !== G.day) { C.liwetIlham = G.day; G.ilham = (G.ilham || 0) + 1; msg += ' · 💡 +1 Ilham'; }
  if (c.k === 'kopi') { G.buff.melek = G.day; msg += ' · <b>Melek ☕</b>'; }
  campLogToday().dishes.push(D.name); C.trash = Math.min(4, (C.trash || 0) + 1);
  if (['sop', 'bandrek', 'kopi'].includes(c.k)) G.buff.hangat = G.day;
  if (c.k === 'sate' || c.k === 'pepes' || c.k === 'sop') { G.buff.kenyang = G.day + 1; msg += ' · <b>Kenyang 💪</b>'; }
  if (c.k === 'pepes' && r === 2) { G.buff.pepes = G.day + 1; msg += ' · 🎣 besok ikan langka lebih sering'; }
  if (c.k === 'sop') santaiAdd(20, '🍲 Sop hangat di udara dingin…');
  if (c.k === 'bandrek') { G.buff.melek = G.day; santaiAdd(10, '🫚 Bandrek jahe, hangat sampai ke dada.'); msg += ' · <b>Melek ☕</b>'; }
  energyAdd(c.k === 'kopi' ? 10 : c.k === 'jagung' || c.k === 'singkong' || c.k === 'ubi' || c.k === 'jamur' ? 18 : 28);
  if (c.k === 'ubi') santaiAdd(15, '🍠 Ubi madu manis legit.');
  if (c.k === 'jagung') { santaiAdd(8, '🌽 Jagung bakar manis, bau arangnya khas.'); G.buff.manis = G.day; msg += ' · 🎣 umpan lebih menarik hari ini'; }
  if (c.k === 'singkong') { if ((G.buff.kenyang || 0) < G.day) G.buff.kenyang = G.day; santaiAdd(6, '🍠 Singkong bakar sederhana, bikin kenyang.'); msg += ' · <b>Kenyang 💪</b>'; }
  if (c.k === 'jamur') santaiAdd(10, '🍄 Jamur bakar gurih, hasil petik sendiri.');
  if (c.k === 'udang' || c.k === 'kepiting' || c.k === 'supkep') { G.buff.kenyang = G.day + 1; msg += ' · <b>Kenyang 💪</b>'; santaiAdd(c.k === 'udang' ? 12 : c.k === 'kepiting' ? 18 : 20, c.k === 'udang' ? '🦐 Udang galah bakar, manis dan gurih.' : c.k === 'kepiting' ? '🦀 Kepiting saus pedas di tepi hutan bakau.' : '🍲 Sup kepiting hangat, wangi serai.'); if (c.k === 'supkep') G.buff.hangat = G.day; }
  if (LB_COOK_FX[c.k]) { santaiAdd(LB_COOK_FX[c.k][0], LB_COOK_FX[c.k][1]); G.buff.kenyang = G.day + 1; msg += ' · <b>Kenyang 💪</b>'; const fr = npcAtFire(); if (fr.length) { for (const id of fr) npcF(id, 1); msg += ` · dibagi ke ${fr.map(id => NPCS[id].name).join(' & ')} ❤️`; } }
  if (c.k === 'tumis') { santaiAdd(15, '🌿 Tumis pakis jamur, rasa hutan di atas piring.'); G.buff.kenyang = G.day + 1; msg += ' · <b>Kenyang 💪</b>'; }
  if (c.k === 'jagung' || c.k === 'singkong' || c.k === 'sate' || c.k === 'bandrek' || c.k === 'ubi' || c.k === 'jamur' || c.k === 'tumis') { const fr = npcAtFire(); if (fr.length) { for (const id of fr) npcF(id, 1); msg += ` · dibagi ke ${fr.map(id => NPCS[id].name).join(' & ')} ❤️`; } }
  if (r === 2 && c.k === 'liwet' && c.perfect) { msg += ' · ✨ <b>Kerak sempurna!</b>'; santaiAdd(8, '✨ Kerak liwet kecokelatan, renyah…'); }
  toast(msg, 3800); sfx('catch');
  if (r === 2) setTimeout(() => mealShow(c.k, c.perfect), 900);
}
function drawCamp(items) { // menambahkan objek camping ke daftar gambar (diurut kedalaman)
  const C = campState(), lit = campFireLit(), f = CP('fire'), sc = y => campObjScale(y);
  // lapak camping
  if (!drawKiosk(items)) { const s = CP('stall'), k = sc(s.y); items.push({ y: s.y, d: () => drawCampStall(s.x, s.y, k) }); }
  // petak tenda
  const owners = campOwners();
  for (const s of CAMP_PT.spots) {
    const x = s.x * SS, y = s.y * SS, k = sc(y), occ = campOcc(s.id), ow = owners.find(o => o.pad === s.id && o.show);
    if (!occ && !(camp.pitch && camp.pitch.spot === s.id)) actMark(x, y - 40, y, items);
    // tenda yang sedang dipasang / dibongkar (Bambi atau NPC)
    const growing = camp.pitch && camp.pitch.spot === s.id ? { type: camp.pitch.type, u: 1 - camp.pitch.t / camp.pitch.dur } : ow && ow.prog < 1 ? { type: ow.tent, u: ow.prog } : null;
    if (growing) { items.push({ y, d: () => {
      const im = IMG.tn_tenda_lipat; if (im && growing.u < 0.85) { const w = 70 * k; ctx.globalAlpha = Math.min(1, (0.85 - growing.u) * 4); ctx.drawImage(im, x - w / 2, y - w * im.height / im.width, w, w * im.height / im.width); ctx.globalAlpha = 1; }
      const t = IMG['tn_' + growing.type]; if (t && growing.u > 0.3) { const w = 128 * k * (growing.u - 0.3) / 0.7, h = w * t.height / t.width; ctx.globalAlpha = Math.min(1, (growing.u - 0.3) * 2); ctx.drawImage(t, x - w / 2, y - h, w, h); ctx.globalAlpha = 1; } } });
      if (camp.pitch && camp.pitch.spot === s.id) { const bx = x + 60 * k, by = y + 4; items.push({ y: by, d: () => drawBambiCamp(Math.floor(now * 6) % 2 ? 6 : 7, bx, by, true) }); }
      continue; }
    const type = occ === 'player' ? C.tent.type : ow ? ow.tent : null;
    if (type) { const t = IMG['tn_' + type]; if (t) items.push({ y, d: () => {
      const w = 128 * k, h = w * t.height / t.width, cf = charFilter(); ctx.save(); if (cf) ctx.filter = cf; ctx.drawImage(t, x - w / 2, y - h, w, h); ctx.restore();
      const asleep = ow && (ow.who === 'tamu' || ow.who === 'bkemah' ? G.minute >= 21 * 60 + 30 || G.minute < 6 * 60 + 45 : ow.who === 'sari' ? G.minute >= 22 * 60 || G.minute < 6 * 60 : G.minute >= 22 * 60 + 30 || G.minute < 6 * 60);
      if (asleep) for (let i = 0; i < 3; i++) { const tt = (now * 0.6 + i / 3) % 1; label('z', x + 20 + tt * 18, y - h - tt * 30, 12 + i * 3, `rgba(255,255,255,${1 - tt})`); }
    } }); }
  }
  drawGear(items); drawWood(items); drawForage(items); drawTrash(items);
  // api unggun
  items.push({ y: f.y, d: () => {
    const k = 0.5, cf = charFilter(); ctx.save(); if (cf) ctx.filter = cf.replace(/brightness\(([\d.]+)\)/, (m, b) => `brightness(${Math.min(1, +b + 0.25)})`);
    if (lit && IMG.cp_api_saja) { // hanya lidah api, berdiri di tumpukan kayu yang sudah tergambar di peta (lingkaran batu peta tetap terlihat)
      const fr = [1, 2, 3, 4, 5, 3, 2, 4][Math.floor(now * 9) % 8], q = 0.4, FB = fireBase(), bx = FB.x, by = FB.y;
      ctx.imageSmoothingEnabled = true; ctx.drawImage(IMG.cp_api_saja, fr * 230, 0, 230, 104, bx - 114 * q, by - 100 * q, 230 * q, 104 * q); }
    ctx.restore();
    if (lit) { for (const s of camp.sparks) { ctx.fillStyle = `rgba(255,${150 + Math.floor(s.t * 60)},60,${Math.min(1, s.t)})`; ctx.fillRect(s.x, s.y, 2, 2); } }
    if (camp.cook) { // masakan di atas api
      const c = camp.cook, st = c.phase === 'cook' ? cookStage(c) : c.res, im = IMG['cp_' + COOK[c.k].img[st]];
      if (im && c.phase === 'cook') { const w = 38 * sc(f.y) * 0.8, h = w * im.height / im.width; ctx.save(); if (st === 3 && (c.k === 'jagung' || c.k === 'singkong' || COOK[c.k].raw)) ctx.filter = 'brightness(.45)'; else if (st < 2 && COOK[c.k].raw) ctx.filter = 'saturate(.6) brightness(.9)'; ctx.drawImage(im, f.x - w / 2, f.y - 84 * sc(f.y) * 0.8 - h / 2, w, h); ctx.restore(); }
    }
  } });
  // Bambi duduk / masak
  if (camp.sit) { const s = CP('seatB'), c = camp.cook; let pose = tod().malam > 0.4 ? (now % 14 < 7 ? 8 : 9) : 0; // malam: hangatkan tangan / lihat bintang
    if (c && c.phase === 'cook') { const D = COOK[c.k]; pose = D.pose[Math.floor(now * 3) % 2]; }
    else if (c && c.phase === 'eat') pose = c.eatPose;
    items.push({ y: s.y, d: () => { drawBambiCamp(pose, s.x, s.y);
      if (c && c.phase === 'eat' && c.res !== 3) { const im = IMG['cp_' + COOK[c.k].img[c.res]]; }
      if (c && c.res === 3 && c.phase === 'eat') for (let i = 0; i < 3; i++) { const tt = (now * 0.8 + i / 3) % 1; ctx.fillStyle = `rgba(80,80,80,${0.5 * (1 - tt)})`; ctx.beginPath(); ctx.arc(CP('fire').x + Math.sin(tt * 6) * 6, CP('fire').y - 40 - tt * 50, 6 + tt * 10, 0, 7); ctx.fill(); }
    } });
  }
}
// Bambi camping HD (bambi_hd/camp.png, 12 pose): 0 duduk, 1-2 panggang ikan, 3 aduk kuali, 4 makan, 5 ngopi, 6-7 palu pasak, 8 hangatkan tangan, 9 lihat bintang, 10 tidur di sleeping bag, 11 bangun menggeliat
const CAMP_HD = { w: 295, h: 377, ax: 157, k: 4.023 };
toLoad.bambi_camp_hd = 'assets/bambi_hd/camp.webp?s3';
function drawBambiCamp(pose, x, y, kneel) {
  const im = IMG.bambi_camp_hd, cf = charFilter();
  if (!im) { const o = IMG.cp_bambi_camping; if (!o) return; const k = 96 * campScale(y) * 0.9 / 206; ctx.drawImage(o, Math.min(pose, 7) * 240, 0, 240, 206, x - 120 * k, y - 204 * k, 240 * k, 206 * k); return; }
  const M = CAMP_HD, q = campScale(y) / M.k;
  shadow(x, y, 18 * campScale(y)); ctx.save(); if (cf) ctx.filter = cf;
  ctx.drawImage(im, pose * M.w, 0, M.w, M.h, px(x - M.ax * q), px(y - (M.h - 1) * q), M.w * q, M.h * q); ctx.restore();
}
// kios perlengkapan + penjualnya (Hutan Pinus & Bedul), menggantikan papan peta sebagai toko
const KIOSK = {
  hutan: { img: 'kios_hutan', x: 205, y: 580, w: 270, npc: 'imas', nx: 335, ny: 592, name: 'Teh Ratna', role: 'penjaga bumi perkemahan',
    say: ['Mangga, kayu bakar sama bahan masak lengkap!', 'Pinusnya wangi ya, Kang Bambi.', 'Jangan lupa matikan api sebelum tidur, nya.', 'Rusa suka jagung, tapi jangan kebanyakan.'] },
  bedul: { img: 'kios_bedul', x: 1345, y: 324, w: 260, npc: 'sum', nx: 1478, ny: 336, name: 'Mbok Sum', role: 'warung perlengkapan Bedul',
    say: ['Monggo, Le, mampir dulu!', 'Bubu sama umpan udang ada, lengkap.', 'Kalau sore hati-hati di lubuk, ada buaya.', 'Kelapa muda seger, cocok habis dayung.'] } };
for (const k of ['kios_hutan', 'kios_bedul']) toLoad[k] = `assets/camp/${k}.webp`;
for (const k of ['imas', 'sum']) toLoad['pj_' + k] = `assets/npc/${k}.webp`;
function drawKiosk(items) {
  const K = KIOSK[scene]; if (!K) return false; const im = IMG[K.img], ws = IMG['pj_' + K.npc];
  if (im) { const w = K.w * SS, h = w * im.height / im.width, x = K.x * SS, y = K.y * SS;
    items.push({ y, d: () => { const cf = charFilter(); ctx.save(); if (cf) ctx.filter = cf; ctx.drawImage(im, x - w / 2, y - h, w, h); ctx.restore(); } }); }
  if (ws) { const x = K.nx * SS, y = K.ny * SS, tall = 110 * campScale(y), kk = tall / 184, near = dist(P.x, P.y, x, y) < 90 * SS / 0.7655;
    const t = now % 15, fr = near ? (now % 3 < 1.2 ? 2 : 0) : t > 11 && t < 13 ? 3 : (now % 4 < 0.15 ? 1 : 0);
    items.push({ y, d: () => { const cf = charFilter(); ctx.save(); if (cf) ctx.filter = cf; ctx.drawImage(ws, fr * 112, 0, 112, 184, x - 56 * kk, y - 184 * kk + Math.sin(now * 1.6) * 0.6, 112 * kk, 184 * kk); ctx.restore();
      actMark(x, y - tall - 10, y);
      if (near && now % 10 < 3.5) speech(x, y - tall - 20, K.say[Math.floor(now / 10) % K.say.length]); } }); }
  return true; }
function drawCampStall(x, y, k) { actMark(x, y - 70 * k, y); }
// cahaya api unggun saat malam (dipanggil setelah semua objek digambar)
function drawCampGlow() {
  if (!campFireLit()) return; const t = tod(), dark = Math.max(t.malam, t.sore * 0.5); if (dark < 0.1) return;
  const f = CP('fire'), fl = 1 + Math.sin(now * 9) * 0.06 + Math.sin(now * 23) * 0.03;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(f.x, f.y - 20, 4, f.x, f.y - 20, 150 * fl); g.addColorStop(0, `rgba(255,160,60,${0.16 * dark})`); g.addColorStop(0.35, `rgba(255,150,60,${0.2 * dark})`); g.addColorStop(1, 'rgba(255,120,40,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.x, f.y - 20, 150 * fl, 0, 7); ctx.fill(); ctx.restore();
}
function drawCookBar() {
  const c = camp.cook; if (!c || c.phase !== 'cook') return;
  const d = Math.min(1.2, c.t / COOK[c.k].dur) / 1.2, x = W / 2 - 160, y = H - 150, w = 320;
  roundRect(x - 10, y - 30, w + 20, 62, 10, 'rgba(25,14,4,.85)', '#ffd76a');
  label(`🔥 ${COOK[c.k].name}`, W / 2, y - 16, 14, '#ffe9b8');
  const zs = [[0, 0.45 / 1.2, '#8d8d8d'], [0.45 / 1.2, c.z[0] / 1.2, '#e3b33b'], [c.z[0] / 1.2, c.z[1] / 1.2, '#27ae60'], [c.z[1] / 1.2, 1, '#c0392b']];
  for (const [a, b, col] of zs) { ctx.fillStyle = col; ctx.fillRect(x + a * w, y, (b - a) * w, 14); }
  label('MATANG', x + (c.z[0] + c.z[1]) / 2.4 * w, y + 24, 10, '#bff5c9');
  ctx.fillStyle = '#fff'; ctx.fillRect(x + d * w - 2, y - 4, 4, 22);
}
// ---------------------------------------------------------------- PEKEMAH: KANG DIMAS & NENG SARI
const NPCS = {
  dimas: { name: 'Kang Dimas', walk: 'np_walk_dimas', pose: 'np_dimas_pose', face: 'assets/npc/dimas_potret.webp', scale: 1.0 },
  sari: { name: 'Neng Sari', walk: 'np_walk_sari', pose: 'np_sari_pose', face: 'assets/npc/sari_potret.webp', scale: 0.86 },
};
for (const id in NPCS) { toLoad[NPCS[id].walk] = `assets/npc/walk_${id}.webp?s3`; toLoad[NPCS[id].pose] = `assets/npc/${id}_pose.webp`; }
const npcData = id => { G.npc = G.npc || {}; return (G.npc[id] = G.npc[id] || { f: 0, lastTalk: -1, req: null }); };
const npcHearts = id => Math.min(HEART_MAX, Math.floor(npcData(id).f / HEART_PTS));
const npcPerk = (id, h) => G && npcHearts(id) >= h;
function npcF(id, n) { const D = npcData(id), b = npcHearts(id); D.f += n; const a = npcHearts(id); if (a > b) npcPerkGain(id, a); }
const dow = d => ((d - 1) % 7) + 1;                       // hari ke-1..7 dalam minggu (6 = Sabtu, 7 = Minggu)
function dimasStaying() { return !!campOwner('dimas'); }
function walkAt(path, t0, sp = 50) { const L = ujLen(path), dur = L / (sp / 1.2), m = G.minute; if (m < t0 || m >= t0 + dur) return null; const a = ujAlong(path, (m - t0) * sp / 1.2); return { x: a.x, y: a.y, mode: 'walk', dir: a.dir }; }
function npcWhere(id) {
  if (!G) return null; if (scene === 'hutan') return hutanWhere(id); const m = G.minute, w = dow(G.day);
  const halte = [CAMP_PT.halte[0] * SS, CAMP_PT.halte[1] * SS], seat = id === 'dimas' ? CP('seatN') : CP('seatN2'), S = (x, y) => [x * SS, y * SS];
  const o = campOwner(id); if (!o) return inviteWhere(id, seat, halte, S);
  const side = o.side, in2 = [halte, S(1400, 470), S(950, 700), side], out2 = [side, S(950, 700), S(1400, 470), halte];
  if (id === 'dimas') {
    if (o.pitch) {
      const a = walkAt(in2, o.arr); if (a) return a;
      if (m < o.pitch[1]) return { x: side[0], y: side[1], mode: 'pose', pose: 5, dir: 'l', bob: true };                         // pasang tenda
      if (m < 17 * 60 + 30) return { x: CAMP_PT.shore[0] * SS, y: CAMP_PT.shore[1] * SS - 18, mode: 'pose', pose: 4, dir: 'l' };   // memotret danau
      if (m < 22 * 60 + 30) return { x: seat.x, y: seat.y, mode: 'pose', pose: [0, 1, 2, 3][Math.floor(m / 20) % 4], dir: 'l', fire: true };
      return null;                                                                                                      // tidur di tenda
    }
    if (m < 6 * 60) return null;
    if (m < o.pack[0]) return { x: seat.x, y: seat.y, mode: 'pose', pose: 3, dir: 'l', fire: true };                     // ngopi pagi
    if (m < o.pack[1]) return { x: side[0], y: side[1], mode: 'pose', pose: 5, dir: 'l', bob: true };                    // bongkar tenda
    return walkAt(out2, o.pack[1]);
  }
  if (id === 'sari') {
    if (o.pitch) {
      const a = walkAt(in2, o.arr, 60); if (a) return a;
      if (m < o.pitch[1]) return { x: side[0], y: side[1], mode: 'pose', pose: 3, dir: 'l', bob: true };                         // ikat tali tenda
      const knot = S(...CAMP_PT.knot);
      if (m < 18 * 60) return { x: knot[0], y: knot[1], mode: 'pose', pose: Math.floor(m / 15) % 2 ? 3 : 4, dir: 'l' };          // tali-temali / bendera
      if (m < 22 * 60) return { x: seat.x, y: seat.y, mode: 'pose', pose: [0, 1, 2, 1][Math.floor(m / 15) % 4], dir: 'l', fire: true };
      return null;
    }
    if (m < o.pack[0]) return null;
    if (m < o.pack[1]) return { x: side[0], y: side[1], mode: 'pose', pose: 3, dir: 'l', bob: true };
    return walkAt(out2, o.pack[1], 60);
  }
  return null;
}
// pekemah tamu (karakter jalan acak)
function tamuWhere() {
  const o = campOwner('tamu'); if (!o) return null; const m = G.minute, halte = [CAMP_PT.halte[0] * SS, CAMP_PT.halte[1] * SS], S = (x, y) => [x * SS, y * SS];
  const side = o.side, front = [o.tx + 10, o.ty + 22], fire = [CP('fire').x + 10, CP('fire').y + 100 * SS]; // di depan bangku bawah, tidak menginjak api
  if (o.pitch) {
    const a = walkAt([halte, S(1400, 470), S(950, 700), side], o.arr, 50); if (a) return { ...a, look: o.look };
    if (m < o.pitch[1]) return { x: side[0], y: side[1], mode: 'stand', dir: 'l', bob: true, look: o.look };
    if (m < 18 * 60 + 30) return { x: front[0], y: front[1], mode: 'stand', dir: 'd', look: o.look };
    if (m < 18 * 60 + 40) { const a = walkAt([front, fire], 18 * 60 + 30, 50); if (a) return { ...a, look: o.look }; }
    if (m < 21 * 60 + 30) return { x: fire[0], y: fire[1], mode: 'stand', dir: 'u', look: o.look, fire: true };
    return null;
  }
  if (m < 6 * 60 + 45) return null;
  if (m < o.pack[0]) return { x: front[0], y: front[1], mode: 'stand', dir: 'd', look: o.look };
  if (m < o.pack[1]) return { x: side[0], y: side[1], mode: 'stand', dir: 'l', bob: true, look: o.look };
  const a = walkAt([side, S(950, 700), S(1400, 470), halte], o.pack[1], 50); return a ? { ...a, look: o.look } : null;
}
function drawTamu(items) {
  if (scene !== 'camp') return; const w = tamuWhere(); if (!w) return; const ws = WALKSHEET[w.look]; if (!ws || !IMG[ws[0]]) return;
  const tall = 110 * campScale(w.y), k = tall / 184, cf = charFilter(), row = { d: 0, l: 1, r: 2, u: 3 }[w.dir], f = w.mode === 'walk' ? Math.floor(now * 7) % 4 : 0;
  const bob = w.bob ? Math.abs(Math.sin(now * 8)) * 3 : 0;
  items.push({ y: w.y, d: () => { shadow(w.x, w.y, tall * 0.16); ctx.save(); if (cf) ctx.filter = cf; ctx.drawImage(IMG[ws[0]], (row * 4 + f) * 112, 0, 112, 184, w.x - 56 * k, w.y - 184 * k - bob, 112 * k, 184 * k); ctx.restore();
    if (w.bob && Math.floor(now * 4) % 2) label('🔨', w.x - 22 * k * 3, w.y - tall * 0.5, 12, '#fff'); } });
}
const npcAtFire = () => Object.keys(NPCS).filter(id => { const w = npcWhere(id); return w && w.fire && (scene === 'camp' || scene === 'hutan'); });
function drawNpcs(items) {
  if (scene !== 'camp' && scene !== 'hutan') return;
  for (const id in NPCS) {
    const w = npcWhere(id); if (!w) continue; const N = NPCS[id], cf = charFilter(), tall = 110 * campScale(w.y) * N.scale;
    items.push({ y: w.y, d: () => {
      shadow(w.x, w.y, tall * 0.16); ctx.save(); if (cf) ctx.filter = cf;
      if (w.mode === 'walk' && IMG[N.walk]) { const row = { d: 0, l: 1, r: 2, u: 3 }[w.dir], f = Math.floor(now * 7) % 4, k = tall / 184; ctx.drawImage(IMG[N.walk], (row * 4 + f) * 112, 0, 112, 184, w.x - 56 * k, w.y - 184 * k, 112 * k, 184 * k); }
      else if (IMG[N.pose]) { const k = tall * 0.92 / 226, bob = w.bob ? Math.abs(Math.sin(now * 8)) * 3 : 0; ctx.drawImage(IMG[N.pose], w.pose * 260, 0, 260, 226, w.x - 130 * k, w.y - 224 * k - bob, 260 * k, 226 * k); }
      ctx.restore();
      if (FRIENDS[id]) friendMark(id, w.x, w.y - tall * (w.mode === 'walk' ? 0.92 : 0.84), 110, N.name);
      else if (dist(P.x, P.y, w.x, w.y) < 110) label(N.name, w.x, w.y - tall * (w.mode === 'walk' ? 0.92 : 0.82) - 6, 11, '#ffe9b8');
      if (campTalk.id === id && campTalk.until > now) speech(w.x, w.y - tall * 0.9 - 14, campTalk.text);
    } });
  }
}
function npcNear() { if (scene !== 'camp' && scene !== 'hutan') return null; let best = null; for (const id in NPCS) { const w = npcWhere(id); if (!w) continue; const d = dist(P.x, P.y, w.x, w.y); if (d < 70 && (!best || d < best.d)) best = { id, d }; } return best; }
function npcLines(id) {
  const L = [];
  if (id === 'dimas') {
    L.push(['Saya baru turun dari Papandayan, terus mampir ke sini. Situ ini juara buat ngopi pagi!', 0]);
    L.push(['Tips camping: pasang tenda jangan di cekungan, kalau hujan airnya ngumpul di situ.', 0]);
    L.push(['Kabut di kebun teh subuh-subuh itu cakep banget. Bangun pagi, Bambi!', 1]);
    L.push(['Pernah ke Tangkuban Parahu? Kawahnya bau belerang, tapi pemandangannya mantap.', 2]);
    if (isRaining()) L.push(['Wah hujan. Untung tenda saya pakai flysheet, aman!', 1]);
    L.push(['Ikan bakar di api unggun itu rasanya beda, ada wangi asapnya. Coba deh!', 1]);
  } else {
    L.push(['Kak Bambi! Regu kami lagi kemah Sabtu-Minggu. Aku lagi ngumpulin TKK!', 1]);
    L.push(['Tahu nggak, kalau semut jalan beriringan bawa telur, katanya mau hujan.', 0]);
    L.push(['Simpul pangkal itu buat ngikat tiang tenda. Aku udah bisa tanpa lihat!', 1]);
    L.push(['Dasa Dharma yang kedua: cinta alam dan kasih sayang sesama manusia 🌿', 0]);
    L.push(['Malam ini api unggun! Nanti kita nyanyi "Api Kecil" bareng ya.', 1]);
    L.push(['Aki Ujang jago banget mancing. Aku mau belajar juga!', 2]);
  }
  return L;
}
const NPC_REQ = {
  dimas: [{ type: 'fish', key: 'ikan_mas', n: 1, text: 'Bawain 1 Ikan Mas ya, nanti kita bakar bareng di api unggun!' }, { type: 'fish', key: 'nila', n: 2, text: 'Mau 2 Nila buat bekal pendakian besok. Ada?' }],
  sari: [{ type: 'fish', key: 'nila', n: 2, text: 'Buat TKK Pemancing, aku harus bawa 2 Nila hasil mancing bareng. Bantu ya, Kak!' }, { type: 'album', key: 'jagung', n: 1, text: 'Buat TKK Juru Masak: masak jagung bakar yang MATANG di api unggun, terus ceritain ke aku!' }],
};
function npcTalk(id) {
  { const sc = sceneReady(id); if (sc) return scenePlay(id, sc); } // adegan hati didahulukan
  if (FRIENDS[id] && talkAskMaybe(id)) return;
  const D = npcData(id), first = D.lastTalk !== G.day; let gain = 0;
  if (first) { D.lastTalk = G.day; gain = 1; }
  if (!D.req && first && Math.random() < 0.6) { const R = NPC_REQ[id]; D.req = { ...R[Math.floor(Math.random() * R.length)], base: (campState().album.jagung || 0) }; }
  const L = npcLines(id); let [t, face] = L[Math.floor(Math.random() * L.length)];
  if (first) { t = talkFlavor(id) + t; D.flavDay = G.day; D.talkN = (D.talkN || 0) + 1; }
  npcDialog(id, t, face, gain);
}
function npcPerkGain(id, h) {
  const msg = { dimas: { 2: '⭐ Kang Dimas ngajarin <b>trik liwet anti gosong</b>: zona matang nasi liwet lebih lebar.', 4: '⭐ Kang Dimas ngasih <b>Tenda Segitiga Gunung</b>! Cek di menu pasang tenda.', 5: '⭐ Foto bareng Kang Dimas di tepi Situ 📸 → 💡 +3 Ilham.' },
    sari: { 2: '❤️ Neng Sari ngajarin <b>tali-temali</b>: pasang tenda jadi jauh lebih cepat.', 4: '❤️ Dapat <b>Bendera Regu</b> dari Neng Sari — terpasang di samping tendamu!', 5: '❤️ Lencana <b>Sahabat Pramuka</b> 🏅 → 💡 +3 Ilham.' } }[id][h];
  if (id === 'dimas' && h === 4) { const C = campState(); if (!C.owned.includes('segitiga_biru')) C.owned.push('segitiga_biru'); }
  if (h === 5) G.ilham = (G.ilham || 0) + 3;
  setTimeout(() => toast(msg || `${fIc(id)} Makin akrab dengan <b>${NPCS[id].name}</b> (${h}/${HEART_MAX}).`, 5000), 400);
}
function npcDialog(id, text, face, gain = 0) {
  const N = NPCS[id], D = npcData(id);
  if (gain) npcF(id, gain);
  const h = npcHearts(id); menuOpen = true; hint(null); ujang.dlg = true;
  $('dlg').classList.remove('hidden');
  $('dlg-face').style.backgroundImage = `url(${N.face})`; $('dlg-face').style.backgroundPosition = `${face * 50}% 0`;
  $('dlg-name').innerHTML = `${N.name} <span class="dlg-heart">${heartStr(h, id)}</span>`;
  $('dlg-text').innerHTML = text;
  const bt = $('dlg-btns'); bt.innerHTML = '';
  if (D.req) {
    const R = D.req; $('dlg-text').innerHTML += `<div class="dlg-req">🙏 ${R.text}</div>`;
    let ok = false, give = null;
    if (R.type === 'fish') { const have = G.cooler.map((f, i) => i).filter(i => G.cooler[i].type === R.key); ok = have.length >= R.n; give = () => removeFish(have.slice(0, R.n)); }
    else ok = (campState().album[R.key] || 0) > R.base;
    const b = el('button', { class: 'btn green' }, R.type === 'fish' ? `🐟 Kasih ${R.n} ${FISH[R.key].name}` : '🌽 Udah aku masak!'); b.disabled = !ok;
    b.onclick = () => { if (give) give(); D.req = null; G.ilham = (G.ilham || 0) + 1; sfx('catch'); gainXp(40, 'bantu tetangga'); npcDialog(id, id === 'dimas' ? 'Mantap, makasih banyak! Nanti malam kita bakar bareng ya. (💡 +1 Ilham)' : 'Yeay! Satu TKK lagi terkumpul! Makasih, Kak Bambi! (💡 +1 Ilham)', 1, 2); };
    bt.append(b);
  }
  giftBtn(bt, id);
  const c = el('button', { class: 'btn' }, 'Oke! 👋 (E)'); c.onclick = ujDialogClose; bt.append(c);
}

// =====================================================================
//  KEAKRABAN TERPADU (0–10 ❤️) · HADIAH · ADEGAN HATI  (ala Story of Seasons — tahap 1)
//  Poin per hati = 3. Mang Ujang menyimpan poin di G.ujang.f, tokoh lain di G.npc[id].f.
//  Adegan hati: G.scenes[id] = hari ditonton. Hadiah adegan (perk permanen): G.hperk.
// =====================================================================
const FRIENDS = {
  ujang:  { name: 'Mang Ujang',  ic: '🎣', face: 'assets/warung_hd/ujang_potret.webp', role: 'Nelayan Saguling', where: 'Dermaga Saguling (pagi & sore), kadang di Situ', day: 5 },
  dadang: { name: 'Mang Dadang', ic: '👨‍🍳', face: 'assets/warung_hd/dadang_potret.webp?v=2', role: 'Koki Warung Sambelan Sunda', where: 'Dapur warung — dekati koki lalu tekan E', day: 1 },
  odo:    { name: 'Abah Odo',    ic: '🧓', face: null, role: 'Koki Saung Seafood Ciletuh', where: 'Dapur Saung Seafood, Pantai Ciletuh', day: 3 },
  asep:   { name: 'Kang Asep',   ic: '🛒', face: 'assets/npc/keliling_potret.webp', role: 'Pedagang ikan keliling', where: 'Gerobak di Area Camping', day: 2 },
  dimas:  { name: 'Kang Dimas',  ic: '📷', face: 'assets/npc/dimas_potret.webp', role: 'Pekemah & fotografer', where: 'Area Camping, akhir pekan', day: 6 },
  sari:   { name: 'Neng Sari',   ic: '🏕️', face: 'assets/npc/sari_potret.webp', role: 'Anak pramuka', where: 'Area Camping, akhir pekan', day: 7 },
};
const HARI = ['', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
const hperk = k => !!(G && G.hperk && G.hperk[k]);
const fData = id => id === 'ujang' ? G.ujang : npcData(id);
const fPts = id => (fData(id) && fData(id).f) || 0;
const fHearts = id => Math.min(HEART_MAX, Math.floor(fPts(id) / HEART_PTS));
// simbol keakraban: tokoh perempuan ♥ hati, tokoh laki-laki ★ bintang (persahabatan)
const FEM_F = new Set(['euis', 'sari']);
const fIc = id => FEM_F.has(id) ? '❤️' : '⭐', fIcS = id => FEM_F.has(id) ? '♥' : '★';
const heartStr = (h, id) => { const c = id && !FEM_F.has(id) ? '★' : '♥'; return `<span class="hearts${c === '★' ? ' stars' : ''}">${c.repeat(h)}<i>${c.repeat(HEART_MAX - h)}</i></span>`; };
const fSpecial = id => dow(G.day) === FRIENDS[id].day;
function fAdd(id, n) {
  if (id === 'dimas' || id === 'sari') { if (n > 0) npcF(id, n); else npcData(id).f = Math.max(0, npcData(id).f + n); return; }
  const D = fData(id), b = fHearts(id); D.f = Math.max(0, (D.f || 0) + n); const a = fHearts(id);
  if (a <= b) return;
  const t = id === 'ujang' ? ujPerkText(a) : `${fIc(id)} Makin akrab dengan <b>${FRIENDS[id].name}</b> (${a}/${HEART_MAX}).`;
  setTimeout(() => toast(t + (sceneReadySoon(id) ? '<br>✨ Sepertinya ada cerita baru menunggu…' : ''), 5000), 400);
}
function fTalk(id) { const D = fData(id); if (D.lastTalk === G.day) return false; D.lastTalk = G.day; fAdd(id, 1); D.talkN = (D.talkN || 0) + 1;
  setTimeout(() => { toast(`💬 Ngobrol hari ini dengan <b>${FRIENDS[id] ? FRIENDS[id].name : id}</b> · <b style="color:${FEM_F.has(id) ? '#ff8fa3' : '#f5c542'}">${fIcS(id)} +1</b>${D.talkN % 7 === 0 ? ' · sudah ' + D.talkN + ' hari ngobrol!' : ''}`, 2600); sfx('pop'); }, 350);
  return true; }
// sapaan pembuka harian (sekali sehari, berubah menurut cuaca, musim, waktu & keakraban) — gaya Story of Seasons
function talkFlavor(id) { const h = fHearts(id), m = musim(), t = G.minute, r = hash01(G.day * 3.7 + id.length), L = [];
  if (isRaining()) L.push('Hujan lagi, ya. Enaknya ngopi sambil dengar suara air.', 'Basah semua nih, hati-hati licin, Bambi.');
  else if (t < 9 * 60) L.push('Pagi, Bambi! Udaranya masih segar banget.', 'Wah, pagi-pagi sudah keliling. Rajin!');
  else if (t >= 17 * 60 && t < 19 * 60) L.push('Langit sorenya bagus, ya.', 'Sudah sore. Hari ini dapat ikan banyak?');
  else if (t >= 19 * 60 || t < 4 * 60) L.push('Malam-malam begini enaknya dekat api.', 'Bintangnya kelihatan jelas malam ini.');
  else L.push('Siang, Bambi! Panas juga, ya.', 'Eh, Bambi. Lagi sibuk apa hari ini?');
  if (m === 'ngijih') L.push('Musim hujan begini ikan di sungai lagi rakus, lho.');
  if (m === 'halodo') L.push('Musim kemarau, airnya surut. Ikan ngumpul di lubuk.');
  if (h >= 6) L.push('Senang deh tiap hari kamu mampir.', 'Rasanya aneh kalau sehari nggak ngobrol sama kamu.');
  else if (h >= 3) L.push('Kamu makin sering mampir, ya. Senang aku.');
  return `<i>${L[Math.floor(r * L.length)]}</i><br>`; }

// ---- HADIAH: 1× sehari per tokoh. 3 = suka banget, 2 = suka, 1 = biasa, -1 = tidak suka
const isRare = t => FISH[t].rar === 'Langka' || FISH[t].rar === 'Legenda';
const GIFT_PREF = {
  ujang:  (it) => it.k === 'fish' ? (it.key === 'red_devil' ? -1 : isRare(it.key) ? 3 : FISH[it.key].rar === 'Sedang' ? 2 : 1) : (['pepes', 'pindang', 'pecak'].includes(it.key) ? 3 : 2),
  dadang: (it, f) => it.k === 'fish' ? (['ikan_mas', 'gabus', 'mas_merah'].includes(it.key) || (f && f.kg >= 1.5) ? 3 : f && f.kg < 0.35 ? -1 : 2) : (['sambal', 'lalapan'].includes(it.key) ? 2 : 1),
  odo:    (it) => it.k === 'fish' ? (['lobster', 'kuwe', 'kerapu', 'cumi', 'layaran'].includes(it.key) ? 3 : FISH[it.key].laut ? 2 : FISH[it.key].rar === 'Umum' ? -1 : 1) : (DISH[it.key].venue === 'kafe' ? 2 : 1),
  asep:   (it) => it.k === 'fish' ? (['ikan_mas', 'patin'].includes(it.key) ? 3 : isRare(it.key) ? 2 : 1) : 1,
  dimas:  (it) => it.k === 'dish' ? (['bakar', 'pecak', 'asap'].includes(it.key) ? 3 : 2) : 1,
  sari:   (it) => it.k === 'dish' ? (['sayurasem', 'tumiskangkung', 'sayurlodeh', 'lalapan', 'tahutempe'].includes(it.key) ? 3 : 2) : it.key === 'red_devil' ? -1 : 1,
};
const GIFT_SAY = {
  ujang:  { 3: 'Masya Allah, ini mah luar biasa, Nak! Mamang terharu…', 2: 'Wah, makasih, Nak! Nanti Mamang masak di rumah.', 1: 'Hehe, makasih ya, Nak.', '-1': 'Aduh, Red Devil mah ikan hama, Nak… tapi makasih niatnya.' },
  dadang: { 3: 'Ikan sebesar ini?! Bisa jadi menu spesial! Hatur nuhun, Nak!', 2: 'Segar! Mamang suka bahan begini.', 1: 'Lho, ini kan masakan Mamang sendiri, hehe. Makasih ya.', '-1': 'Ikan sekecil ini mah buat umpan saja, Nak…' },
  odo:    { 3: 'Hahaha! Ini rezeki laut kelas satu! Abah senang sekali!', 2: 'Ikan laut segar, Abah suka.', 1: 'Terima kasih, Nak.', '-1': 'Ikan empang, ya… Abah lebih suka ikan laut, Nak.' },
  asep:   { 3: 'Wah, yang begini laku keras di kota! Makasih, Mas!', 2: 'Mantap, ikannya bagus!', 1: 'Makasih, Mas!', '-1': 'Hmm, makasih, Mas.' },
  dimas:  { 3: 'Wangi banget! Cocok dimakan sambil lihat danau. Makasih!', 2: 'Enak nih, makasih ya!', 1: 'Ikan mentah? Nanti aku bakar deh. Makasih!', '-1': 'Hmm…' },
  sari:   { 3: 'Waaah, sayur! Kesukaan aku! Makasih, Kak!', 2: 'Makasih, Kak Bambi!', 1: 'Ikan? Makasih, Kak, nanti dibakar bareng regu.', '-1': 'Iiih, Red Devil… itu ikan invasif, Kak!' },
};
const GIFT_PTS = { 3: 3, 2: 2, 1: 1, '-1': -1 }, GIFT_TAG = { 3: '💖 suka banget', 2: '😊 suka', 1: '🙂 biasa', '-1': '😖 tidak suka' };
function giftItems() {
  const L = [], g = groupCooler();
  for (const t in g) L.push({ k: 'fish', key: t, name: FISH[t].name, n: g[t].length, img: toLoad['f_' + t], idx: g[t] });
  for (const d in G.dishes) if (G.dishes[d] > 0 && DISH[d]) L.push({ k: 'dish', key: d, name: DISH[d].name, n: G.dishes[d], img: DISH_ICON[d] && DISH_ICON[d].src });
  return L;
}
function giftBtn(bt, id) {
  const done = fData(id).giftDay === G.day, b = el('button', { class: 'btn' }, done ? '🎁 Sudah diberi hari ini' : '🎁 Beri hadiah');
  b.disabled = done; b.onclick = () => giftMenu(id); bt.append(b);
}
function giftMenu(id) {
  const F = FRIENDS[id]; if (ujang.dlg) ujDialogClose();
  openMenu(`🎁 Hadiah untuk ${F.name}`, body => {
    if (fData(id).giftDay === G.day) { body.append(el('div', { class: 'empty' }, `Hari ini sudah memberi hadiah ke ${F.name}. Besok lagi ya!`)); return; }
    body.append(el('div', { class: 'sub', html: `Pilih satu hadiah (1× sehari). Hadiah kesukaan bikin jauh lebih akrab ❤️${fSpecial(id) ? `<br>🎉 Hari ini <b>hari spesial ${F.name}</b>: hadiah yang disukai bernilai 2×!` : ''}` }));
    const L = giftItems();
    if (!L.length) { body.append(el('div', { class: 'empty' }, 'Belum ada yang bisa diberikan. Bawa ikan di cooler atau masakan dari warung.')); return; }
    const K = ((G.giftKnow = G.giftKnow || {})[id]) || {};
    for (const it of L) {
      const kn = K[it.k + ':' + it.key];
      body.append(el('div', { class: 'row' }, el('img', { src: it.img || '', style: 'width:56px;height:40px;object-fit:contain' }),
        el('div', { class: 'grow', html: `<b>${it.name}</b> ×${it.n}${kn !== undefined ? `<div class="sub">${GIFT_TAG[kn]}</div>` : ''}` }),
        button('Beri', 'green', () => giveGift(id, it))));
    }
  });
}
function giveGift(id, it) {
  let f = null;
  if (it.k === 'fish') { const best = it.idx.reduce((a, i) => (G.cooler[i].kg > G.cooler[a].kg ? i : a), it.idx[0]); f = G.cooler[best]; removeFish([best]); }
  else G.dishes[it.key]--;
  const lv = GIFT_PREF[id](it, f), D = fData(id); D.giftDay = G.day;
  ((G.giftKnow = G.giftKnow || {})[id] = G.giftKnow[id] || {})[it.k + ':' + it.key] = lv;
  let pts = GIFT_PTS[lv]; if (pts > 1 && fSpecial(id)) pts *= 2;
  closeMenu(); sfx(lv >= 2 ? 'sparkle' : lv < 0 ? 'pop' : 'coin'); fAdd(id, pts);
  if (lv >= 2) gainXp(10, 'hadiah');
  friendSay(id, `<i>"${GIFT_SAY[id][lv]}"</i><div class="dlg-req">${GIFT_TAG[lv]} · ${fIc(id)} ${pts > 0 ? '+' : ''}${pts}${pts > 1 && fSpecial(id) ? ' (hari spesial 2×)' : ''}</div>`, lv >= 2 ? 2 : lv < 0 ? 0 : 1);
  updateHUD(); save();
}
function dlgFace(src, face, ic, fs = 3) {
  const d = $('dlg-face');
  if (src) { d.classList.remove('emo'); d.textContent = ''; d.style.backgroundImage = `url(${src})`; d.style.backgroundSize = fs === 2 ? '200% auto' : ''; d.style.backgroundPosition = fs === 2 ? `${face ? 100 : 0}% 8%` : `${face * 50}% 0`; }
  else { d.classList.add('emo'); d.style.backgroundImage = 'none'; d.textContent = ic || '💬'; }
}
function friendSay(id, text, face = 1, gift = false) {
  const F = FRIENDS[id]; menuOpen = true; hint(null); ujang.dlg = true; ujang.next = null; $('dlg').classList.remove('hidden');
  dlgFace(F.face, face, F.ic, F.fs);
  $('dlg-name').innerHTML = `${F.name} <span class="dlg-heart">${heartStr(fHearts(id), id)}</span>`;
  $('dlg-text').innerHTML = text;
  const bt = $('dlg-btns'); bt.innerHTML = ''; if (gift) giftBtn(bt, id);
  const c = el('button', { class: 'btn' }, 'Oke 👋 (E)'); c.onclick = ujDialogClose; bt.append(c);
}
// =====================================================================
//  PILIHAN BICARA (gaya Story of Seasons): sesekali tokoh bertanya, Bambi memilih jawaban.
//  Jawaban yang cocok dengan watak tokoh = ❤ lebih banyak (hati tidak pernah turun). Sebagian jawaban diingat & diungkit beberapa hari kemudian.
//  Bentuk: [pertanyaan, wajah, [[jawaban Bambi, poin 0-2, balasan, wajah], ...], ingat?]
// =====================================================================
const TALK_Q = {
  ujang: [
    ['Nak, kalau mancing teh lebih suka subuh atau sore?', 0, [['Subuh, Mang! Ikannya lagi lapar.', 2, 'Hehe, betul pisan! Ikan subuh mah rakus. Mamang dulu ngajarin kamu begitu, inget?', 1], ['Sore aja, sambil lihat matahari tenggelam.', 1, 'Sore juga enak, Nak. Danau jadi oranye, hati jadi adem.', 1], ['Yang penting dapet, Mang, hehe.', 1, 'Hahaha! Jujur pisan kamu mah.', 1]]],
    ['Kamu masih inget waktu kecil jatuh dari perahu Mamang?', 0, [['Inget, Mang! Basah kuyup, tapi seru.', 2, 'Hahaha, kamu nangis tapi tetap pegang joran! Dari situ Mamang tahu kamu bakal jadi pemancing.', 1], ['Waduh, malu aku, Mang…', 1, 'Ah, semua pemancing pernah nyebur, Nak. Itu tandanya sudah dibaptis danau, hehe.', 1], ['Lupa, Mang. Yang mana ya?', 0, 'Yeuh, gampang lupa. Ya sudah, nanti Mamang ceritain lagi.', 0]]],
    ['Menurut kamu, Saguling sekarang masih seindah dulu?', 0, [['Masih, Mang. Bedanya aku sekarang lebih menghargai.', 2, 'Ah… kalimatmu bikin Mamang terharu. Kota memang bikin orang rindu yang begini.', 1], ['Agak berubah, tapi tetap rumah.', 2, 'Iya, Nak. Air boleh naik turun, tapi Saguling tetap rumah.', 1], ['Lebih rame sekarang, Mang.', 1, 'Rame ya rame, asal sampahnya jangan ikut rame.', 0]]],
    ['Umpan paling ampuh menurutmu apa, Nak?', 0, [['Cacing tanah, Mang. Klasik!', 2, 'Nah! Cacing mah tidak pernah bohong. Murid Mamang memang!', 1], ['Pelet racikan sendiri.', 1, 'Boleh, boleh. Asal racikannya jangan kebanyakan micin, hehe.', 1], ['Doa, Mang.', 1, 'Hahaha! Doa itu umpan nomor satu, cacing nomor dua.', 1]]],
    ['Kamu kangen kerja di kota, Nak?', 0, [['Kadang, Mang. Tapi di sini aku bisa napas.', 2, 'Itu yang penting, Nak. Napas yang lega lebih mahal dari gaji.', 1], ['Nggak sama sekali!', 1, 'Hehe, kelihatan dari mukamu yang sekarang cerah.', 1], ['Kangen gajinya aja, Mang.', 1, 'Hahaha, gaji mah bisa dicari dari ikan juga, Nak.', 1]]],
  ],
  dadang: [
    ['Nak, sambal yang paling enak itu yang kumaha?', 0, [['Sambal terasi yang diulek dadakan, Mang!', 2, 'Tah, itu dia! Diulek pas ada yang pesan, wanginya beda.', 1], ['Yang pedes banget sampai keringetan.', 1, 'Hehe, kamu kuat cabe ya. Ati-ati perut, Nak.', 1], ['Aku sebenarnya nggak kuat pedes, Mang…', 0, 'Waduh, anak Malang kok nggak kuat pedes? Nanti Mamang bikinin sambal tomat yang manis.', 1]], 'sambal'],
    ['Ikan bakar itu lebih enak pakai kecap atau bumbu kuning?', 0, [['Kecap sama mentega, Mang. Manis gurih!', 2, 'Setuju! Olesan terakhir pas di bara, itu rahasianya.', 1], ['Bumbu kuning, lebih wangi.', 1, 'Bumbu kuning juga mantap. Kunyitnya harus segar ya.', 1], ['Polos aja, biar rasa ikannya kerasa.', 1, 'Wah, lidahmu lidah koki. Ikan segar memang tidak perlu banyak dandan.', 1]]],
    ['Kalau warung lagi rame banget, kamu panik nggak?', 0, [['Panik, tapi seru, Mang!', 2, 'Hahaha, itu namanya semangat dapur! Mamang juga begitu dulu.', 1], ['Santai, Mang. Satu-satu aja.', 1, 'Bagus. Koki yang panik, sambalnya ikut berantakan.', 1], ['Pengin kabur ke danau, Mang.', 0, 'Hehe, jangan dong. Nanti siapa yang nganter?', 0]]],
    ['Masakan ibumu di Malang yang paling kamu kangenin apa?', 0, [['Rawon, Mang! Item pekat, mantap.', 2, 'Rawon… Mamang belum pernah bikin. Nanti ajarin Mamang ya, kita coba versi ikan!', 1], ['Bakso Malang yang di gerobak.', 1, 'Ah, bakso! Kuahnya pasti bening wangi ya. Kapan-kapan Mamang coba.', 1], ['Mie instan bikinan sendiri, hehe.', 0, 'Hahaha, itu mah masakan anak kos!', 1]]],
    ['Menurutmu warung kita perlu menu baru nggak?', 0, [['Perlu, Mang! Ikan dari lokasi lain biar beda.', 2, 'Ide bagus! Kamu yang cari ikannya, Mamang yang masak. Tumbuh bareng!', 1], ['Menu sekarang udah juara.', 1, 'Hehe, makasih. Tapi koki harus terus belajar, Nak.', 1], ['Tambah es teh jumbo!', 1, 'Hahaha, itu bagian Ceu Euis, bilang ke dia.', 1]]],
  ],
  odo: [
    ['Kamu pernah lihat laut malam dari perahu, Nak?', 0, [['Belum, Bah. Pasti indah ya?', 2, 'Indah pisan. Bintang di atas, plankton nyala di bawah. Nanti kalau berani, ikut Abah.', 1], ['Pernah, tapi agak takut.', 1, 'Takut itu wajar. Laut harus dihormati, bukan dilawan.', 1], ['Laut malam serem, Bah.', 0, 'Hehe, serem tapi sayang kalau tidak pernah lihat.', 0]]],
    ['Ikan laut paling enak menurutmu?', 0, [['Kakap bakar, Bah!', 2, 'Nah, kakap! Dagingnya tebal, cocok dibakar sederhana.', 1], ['Cumi, kenyal-kenyal.', 1, 'Cumi juga laris sama turis. Jangan kelamaan dibakar ya, nanti alot.', 1], ['Tongkol, murah meriah.', 1, 'Hehe, tongkol itu ikan rakyat. Tidak kalah enak.', 1]]],
    ['Abah sudah tua… menurutmu Abah masih kuat melaut?', 0, [['Masih, Bah! Tapi sekarang biar aku yang bantu.', 2, 'Ah, Nak… kamu bikin Abah tenang. Ternyata laut masih punya penerus.', 1], ['Abah istirahat aja, masak aja di saung.', 1, 'Hehe, iya, iya. Tapi kalau laut memanggil, susah nolaknya.', 1], ['Kuat lah, Bah, Abah kan sakti.', 1, 'Hahaha, sakti apaan, encok mah iya!', 1]]],
    ['Turis paling suka apa di saung ini?', 0, [['Ikan bakar sambil lihat sunset!', 2, 'Betul! Makanan enak tambah pemandangan, turis pasti balik lagi.', 1], ['Harganya murah, Bah.', 1, 'Murah tapi jangan murahan, Nak. Kualitas tetap nomor satu.', 1], ['Wifi-nya, Bah.', 0, 'Wifi? Di sini mah adanya angin laut, hehe.', 1]]],
    ['Kalau ombak besar, kamu lebih milih nunggu atau tetap melaut?', 0, [['Nunggu, Bah. Selamat dulu.', 2, 'Itu jawaban nelayan pintar. Ikan besok masih ada, nyawa cuma satu.', 1], ['Tetap melaut, tantangan!', 0, 'Eh, jangan sembrono, Nak. Laut tidak kenal kata nekat.', 0], ['Mancing di pinggir aja.', 1, 'Nah, itu jalan tengah yang bagus.', 1]]],
  ],
  asep: [
    ['Mas, menurutmu ikan apa yang paling laku sekarang?', 0, [['Nila, Kang. Semua orang suka.', 2, 'Betul pisan! Nila mah tidak pernah sepi pembeli.', 1], ['Ikan langka dong, Kang, mahal!', 1, 'Mahal sih, tapi jarang yang beli. Dagang itu harus muter, Mas.', 1], ['Yang paling segar, Kang.', 2, 'Nah, itu prinsip pedagang jujur. Segar nomor satu!', 1]]],
    ['Gerobak saya ini enaknya dicat warna apa ya?', 0, [['Biru laut, Kang, biar kelihatan segar!', 2, 'Wah, cocok! Biru laut, ikan segar. Nanti saya cat!', 1], ['Merah, biar mencolok.', 1, 'Merah juga mantap, biar keliatan dari jauh.', 1], ['Nggak usah, Kang, udah keren.', 1, 'Hehe, bisa aja Mas memuji.', 1]]],
    ['Mas Bambi lebih suka ditawar atau nawar?', 0, [['Nawar dikit, biar akrab, Kang.', 2, 'Hahaha, itu seninya dagang! Tawar-menawar itu silaturahmi.', 1], ['Nggak tega nawar, Kang.', 1, 'Wah, hati baik. Tapi kadang harus berani juga, Mas.', 1], ['Ditawar terus, rugi aku, Kang.', 0, 'Hehe, makanya timbang yang bener!', 1]]],
    ['Kalau saya buka lapak tetap di pasar, gimana menurut Mas?', 0, [['Gas, Kang! Pelanggan udah banyak.', 2, 'Aamiin! Doain ya, Mas. Nanti ikanmu saya jual paling depan.', 1], ['Keliling aja, lebih seru.', 1, 'Iya juga, keliling itu ketemu banyak orang.', 1], ['Mahal sewanya, Kang.', 1, 'Iya, itu yang bikin mikir. Nabung dulu, deh.', 1]]],
    ['Mas, ikan mana yang paling susah ditangkap?', 0, [['Gabus, Kang, liar banget!', 2, 'Hahaha, gabus mah tarikannya kayak kerbau. Hebat kalau dapet!', 1], ['Ikan legenda dong, Kang.', 1, 'Wah, itu mah urusan pemancing sakti. Kalau dapet, kabarin saya ya!', 1], ['Ikan mas, licik.', 1, 'Iya, ikan mas itu pinter makan umpan tanpa kena kail.', 1]]],
  ],
  dimas: [
    ['Bambi, kamu lebih suka foto pemandangan atau foto orang?', 0, [['Pemandangan, Kang. Alamnya bicara sendiri.', 2, 'Wah, kamu ngerti! Alam itu model yang tidak pernah minta dibayar, hehe.', 1], ['Foto orang, biar ada ceritanya.', 2, 'Setuju juga. Wajah orang di alam itu cerita yang lengkap.', 1], ['Selfie, Kang, hehe.', 1, 'Hahaha, boleh! Asal latarnya keren.', 1]]],
    ['Jam berapa cahaya paling bagus buat foto?', 0, [['Golden hour, sore menjelang magrib!', 2, 'Tepat! Cahaya keemasan bikin semuanya hangat.', 1], ['Subuh, pas kabut turun.', 2, 'Ah, kabut subuh… itu favoritku juga. Magis!', 1], ['Siang bolong, terang.', 0, 'Hehe, siang terlalu keras cahayanya. Coba sore deh.', 1]]],
    ['Tenda paling nyaman menurutmu yang kayak gimana?', 0, [['Yang kecil tapi rapi, deket api unggun.', 2, 'Setuju! Kemah itu soal suasana, bukan ukuran.', 1], ['Yang gede, bisa selonjoran.', 1, 'Haha, glamping style ya. Nyaman juga.', 1], ['Hammock aja, Kang!', 1, 'Wah, berani! Asal tidak hujan ya.', 1]]],
    ['Kamu pernah kemah sendirian?', 0, [['Pernah, Kang. Sepi tapi damai.', 2, 'Itu momen paling jujur, ngobrol sama diri sendiri di depan api.', 1], ['Belum, takut gelap.', 1, 'Hehe, nanti kemah bareng aku dulu aja.', 1], ['Ngapain sendirian, mending rame.', 1, 'Rame juga seru! Tiap orang punya cara healing sendiri.', 1]]],
    ['Kalau bisa motret satu tempat di Indonesia, mau ke mana?', 0, [['Bromo, lautan pasirnya!', 2, 'Wah, impianku juga! Kapan-kapan kita trip bareng.', 1], ['Raja Ampat.', 1, 'Mantap, tapi tabungan harus kuat, hehe.', 1], ['Di sini aja, Situ udah cantik.', 2, 'Ah, kamu bikin aku sadar. Yang dekat pun indah kalau diperhatikan.', 1]]],
  ],
  sari: [
    ['Kak Bambi, makanan kemah paling enak apa?', 0, [['Jagung bakar!', 2, 'Aaa sama! Jagung bakar pakai mentega, nyam!', 1], ['Ikan bakar di api unggun.', 2, 'Wih, kayak koki beneran! Ajarin Sari ya, Kak.', 1], ['Mie instan rebus.', 1, 'Hehe, itu menu wajib anak pramuka!', 1]], 'makan'],
    ['Kakak bisa bikin simpul pangkal nggak?', 0, [['Bisa dong, diajarin waktu SD!', 2, 'Wah, keren! Kakak pramuka juga dulu ya?', 1], ['Lupa, ajarin dong, Sari.', 2, 'Siap, Kak! Tali dililit dua kali, terus disilang… gampang!', 1], ['Simpul tali sepatu aja, hehe.', 1, 'Hihi, itu juga simpul kok, Kak!', 1]]],
    ['Kalau kemah, Kakak lebih suka di danau atau di hutan?', 0, [['Hutan pinus, adem!', 2, 'Sari juga! Wangi pinusnya bikin tidur nyenyak.', 1], ['Danau, bisa sambil mancing.', 1, 'Hehe, Kakak memang nggak bisa jauh dari joran ya.', 1], ['Pantai, ada sunset.', 1, 'Pantai juga seru, tapi pasirnya masuk tenda, hihi.', 1]]],
    ['Kakak pernah lihat bintang jatuh?', 0, [['Pernah! Langsung bikin permohonan.', 2, 'Wah! Permohonannya apa, Kak? Eh jangan bilang, nanti nggak terkabul!', 1], ['Belum, pengin banget.', 1, 'Nanti kita begadang di kemah, pasti lihat!', 1], ['Itu mah satelit, Sari.', 0, 'Iih, Kakak nggak romantis!', 0]]],
    ['Cita-cita Sari jadi penjaga hutan. Menurut Kakak bagus nggak?', 0, [['Bagus banget! Hutan butuh orang kayak kamu.', 2, 'Makasih, Kak! Sari makin semangat belajar!', 1], ['Bagus, tapi berat lho kerjanya.', 1, 'Iya, Sari tahu. Tapi Sari sayang hutan.', 1], ['Mending kerja kantoran.', 0, 'Hmm… Kakak aja kabur dari kantor, hihi.', 0]]],
  ],
  euis: [
    ['Nak, menurutmu minuman yang paling cocok sama ikan bakar apa?', 0, [['Es teh manis, Ceu!', 2, 'Nah, betul! Es teh mah pasangan sejati ikan bakar.', 1], ['Bandrek anget.', 1, 'Bandrek juga mantap, apalagi kalau hujan.', 1], ['Air putih aja, Ceu.', 1, 'Sehat ya, Nak. Ceu Euis jadi malu jualan es teh.', 1]]],
    ['Ceu Euis kemarin ganti kerudung, sadar nggak?', 0, [['Sadar, Ceu! Warnanya cocok.', 2, 'Ih, perhatian pisan! Ceu jadi senang.', 1], ['Eh… iya ya? Bagus kok, Ceu.', 1, 'Hehe, telat, tapi tetap makasih.', 1], ['Nggak sadar, Ceu, maaf.', 0, 'Yeuh, laki-laki mah gitu semua.', 0]]],
    ['Kalau warung sepi, Ceu Euis enaknya ngapain ya?', 0, [['Ngobrol sama pelanggan, Ceu.', 2, 'Iya ya, pelanggan senang diajak ngobrol. Nanti mereka balik lagi.', 1], ['Ngitung uang, hehe.', 1, 'Hihi, kalau sepi mah uangnya sedikit, cepet ngitungnya!', 1], ['Tidur siang, Ceu.', 1, 'Aduh, nanti Kang Dadang ngomel.', 1]]],
    ['Nak, kamu sudah punya pacar belum?', 0, [['Fokus kerja dulu, Ceu, hehe.', 2, 'Bagus, bagus. Tapi jangan kelamaan, nanti Ceu jodohin!', 1], ['Rahasia, Ceu.', 1, 'Ih, main rahasia-rahasiaan!', 1], ['Ikan dulu, Ceu, pacar nanti.', 1, 'Hahaha, jodohmu ikan!', 1]]],
    ['Pelanggan paling berkesan buatmu siapa, Nak?', 0, [['Mang Ujang, tiap malam setia mampir.', 2, 'Iya, Mang Ujang itu pelanggan sejati warung ini.', 1], ['Turis yang kasih tip gede.', 1, 'Hehe, yang itu Ceu juga ingat!', 1], ['Pengulas makanan, deg-degan.', 1, 'Iya, kemarin Ceu juga gemetar pas dia datang.', 1]]],
  ],
  slamet: [
    ['Mas Bambi, kalau lihat tanda buaya, apa yang Mas lakukan?', 0, [['Diam dan menjauh pelan-pelan, Pak.', 2, 'Pinter! Buaya itu penghuni asli sini, kita tamunya.', 1], ['Pukul kentongan!', 1, 'Iya, kentongan bantu. Tapi tetap menjauh ya, Mas.', 1], ['Tetap mancing, Pak, sayang.', 0, 'Waduh, jangan, Mas. Nyawa lebih penting dari udang.', 0]]],
    ['Menurut Mas, apa yang paling penting dijaga di Alas Purwo?', 0, [['Bakaunya, Pak. Rumah banyak makhluk.', 2, 'Betul. Bakau itu benteng pantai dan tempat lahirnya ikan.', 1], ['Penyunya, biar tukiknya selamat.', 2, 'Iya, Mas. Tiap tukik yang menetas itu harapan.', 1], ['Wisatanya, Pak.', 1, 'Wisata boleh, asal alamnya tidak dikorbankan.', 1]]],
    ['Mas pernah nyasar di hutan?', 0, [['Pernah, Pak, untung ketemu jalan.', 1, 'Lain kali bawa peta dan bilang ke ranger mau ke mana ya.', 1], ['Belum, aku selalu ikut jalur.', 2, 'Bagus, Mas. Jalur itu dibuat supaya alam dan kita sama-sama aman.', 1], ['Nyasar itu seru, Pak!', 0, 'Seru kalau ketemu jalan pulang, Mas.', 0]]],
    ['Tukik yang dilepas, menurut Mas berapa yang selamat sampai besar?', 0, [['Sedikit, Pak. Makanya harus dijaga.', 2, 'Iya, cuma sekitar satu dari seribu. Makanya tiap tukik berharga.', 1], ['Semua dong, Pak.', 0, 'Andai saja, Mas. Laut itu keras.', 0], ['Separuh mungkin.', 1, 'Lebih sedikit dari itu, Mas. Tapi tetap ada harapan.', 1]]],
    ['Mas Bambi suka kerja di alam begini?', 0, [['Suka banget, Pak. Hati jadi tenang.', 2, 'Sama, Mas. Gaji ranger tidak besar, tapi hatinya kaya.', 1], ['Suka, tapi nyamuknya, Pak!', 1, 'Hahaha, itu iuran wajib hutan, Mas.', 1], ['Lebih suka AC, Pak.', 0, 'Hehe, AC-nya di sini angin laut, Mas.', 0]]],
  ],
};
const TALK_MEM = { // jawaban yang diingat, diungkit beberapa hari kemudian
  sambal: ['Nak, Mamang ingat kamu suka sambal terasi dadakan. Ini, Mamang ulek khusus buat kamu! 🌶️', 'Nak, Mamang ingat kamu suka yang pedes. Nih, sambal level setan, hehe!', 'Nak, Mamang ingat kamu nggak kuat pedes. Ini sambal tomat manis khusus buatmu.'],
  makan: ['Kak! Sari bawain jagung bakar, katanya Kakak suka! 🌽', 'Kak, Sari belajar bakar ikan di api unggun, kayak kata Kakak! Cobain ya!', 'Kak, Sari bawa mie instan buat begadang kemah nanti, hihi!'],
};
function talkAskMaybe(id) { // dipanggil di awal obrolan harian; true kalau pertanyaan/ungkitan ditampilkan
  const Q = TALK_Q[id], D = fData(id); if (!Q || !D || D.lastTalk === G.day || !FRIENDS[id]) return false;
  const T = (G.talkQ = G.talkQ || {})[id] = G.talkQ[id] || { done: [], mem: {} };
  for (const k in T.mem) { const m = T.mem[k]; if (!m.said && G.day >= m.day + 2) { m.said = true; fTalk(id); D.flavDay = G.day; fAdd(id, 1); friendChat(id, TALK_MEM[k][m.a] + `<div class="dlg-req">${fIcS(id)} Diingat! keakraban +1</div>`, 1); return true; } }
  const left = Q.map((q, i) => i).filter(i => !T.done.includes(i)); if (!left.length || hash01(G.day * 7.3 + id.length * 3.1) > 0.5) return false;
  const qi = left[Math.floor(hash01(G.day * 1.7 + id.length) * left.length)], [q, qf, A, mem] = Q[qi], F = FRIENDS[id];
  fTalk(id); D.flavDay = G.day;
  menuOpen = true; hint(null); ujang.dlg = true; ujang.next = null; $('dlg').classList.remove('hidden'); dlgFace(F.face, qf, F.ic, F.fs);
  $('dlg-name').innerHTML = `${F.name} <span class="dlg-heart">${heartStr(fHearts(id), id)}</span>`; $('dlg-text').innerHTML = q;
  const bt = $('dlg-btns'); bt.innerHTML = '';
  A.forEach(([a, pts, rep, rf], ai) => { const b = el('button', { class: 'btn' }, '▸ ' + a); b.onclick = () => { ujDialogClose(); T.done.push(qi); if (mem) T.mem[mem] = { a: ai, day: G.day };
    if (pts) fAdd(id, pts); sfx(pts >= 2 ? 'coin' : 'bell');
    setTimeout(() => friendChat(id, rep + `<div class="dlg-req">${pts >= 2 ? (FEM_F.has(id) ? '💖' : '🌟') + ' Jawaban yang pas! ' + fIcS(id) + ' +' + pts : pts ? fIcS(id) + ' +1' : '😅 Kurang pas…'}</div>`, rf), 40); }; bt.append(b); });
  return true;
}
function friendChat(id, text, face = 0, extra = []) { // obrolan teman: bar dialog + foto (gaya Story of Seasons), tombol aksi tambahan
  const F = FRIENDS[id]; menuOpen = true; hint(null); ujang.dlg = true; ujang.next = null; $('dlg').classList.remove('hidden');
  dlgFace(F.face, face, F.ic, F.fs);
  $('dlg-name').innerHTML = `${F.name} <span class="dlg-heart">${heartStr(fHearts(id), id)}</span>`;
  { const D = fData(id); if (D && D.lastTalk === G.day && D.flavDay !== G.day) { D.flavDay = G.day; text = talkFlavor(id) + text; } }
  $('dlg-text').innerHTML = text;
  const bt = $('dlg-btns'); bt.innerHTML = '';
  for (const [label, cls, fn] of extra) { const b = el('button', { class: 'btn ' + (cls || '') }, label); b.onclick = () => { ujDialogClose(); setTimeout(fn, 30); }; bt.append(b); }
  giftBtn(bt, id); const c = el('button', { class: 'btn' }, 'Oke 👋 (E)'); c.onclick = ujDialogClose; bt.append(c);
}
function chefTalk() {
  if (talkAskMaybe(VENUE === 'kafe' ? 'odo' : 'dadang')) return;
  const k = VENUE === 'kafe' ? 'kafe' : 'warung', id = k === 'kafe' ? 'odo' : 'dadang', M = MITRA[k], m = (G.mitra || {})[k], first = fTalk(id);
  const kafe = k === 'kafe', hi = first ? (kafe ? 'Eh, sudah datang! ' : 'Nah, ini dia! ') : '';
  let t, act = '🤝 Kemitraan & pesanan';
  if (!M.ok()) { t = kafe ? 'Iya, Nak. Kamu dari mana?' : 'Ayo, Nak! Istirahat dulu, besok kita ngobrol lagi ya.'; act = null; }
  else if (!m || (!m.active && !m.intro)) t = MITRA_INTRO[k].offer, act = '🤝 Dengar tawarannya';
  else if (!m.active) t = 'Gimana, Nak? Sudah dapat ikannya?', act = '🐟 Serahkan ikan';
  else if (m.order) t = (kafe ? 'Turis lagi ramai, Nak. ' : 'Pelanggan lagi banyak, Nak. ') + 'Pesanan minggu ini sudah siap kamu antar?', act = '📦 Lihat pesanan';
  else { const L = kafe ? ['Turis suka sekali sama ikan dari kamu, Nak!', 'Abah senang, Saung makin ramai.', 'Angin laut enak ya, Nak.', 'Bara yang bagus itu warnanya jingga, bukan merah. Ingat itu, Nak.'] : ['Pelanggan nanyain terus ikan dari kamu, Nak!', 'Sambalnya makin enak kalau ikannya segar.', 'Hari ini mau masak apa, Nak? Mamang siap!', 'Capek? Duduk dulu, Mamang bikinin teh manis.'];
    t = L[(G.day + (first ? 0 : 1)) % L.length]; }
  friendChat(id, hi + t, first ? 1 : 0, act ? [[act, 'green', menuChef]] : []);
}
function friendHead(body, id) { // dipakai di menu koki (Mang Dadang / Abah Odo)
  const F = FRIENDS[id]; fTalk(id);
  const done = fData(id).giftDay === G.day;
  body.append(el('div', { class: 'fr-head', html: `${fFace(id, 30)} <b>${F.name}</b> ${heartStr(fHearts(id), id)}${fSpecial(id) ? ' · 🎉 hari spesial' : ''}` },
    button(done ? '🎁 Sudah diberi' : '🎁 Beri hadiah', '', () => { closeMenu(); giftMenu(id); }, done)));
}

// ---- ADEGAN HATI: baris = [pembicara, wajah, teks]; pembicara u = Mang Ujang, b = Bambi, n = narasi
//      pilihan = { ask, opts: [{ t, gain, then: [baris…], need?, act?, later? }] } — later: adegan ditunda (dicoba lagi lain waktu)
const SPK = { u: { name: 'Mang Ujang', face: 'assets/warung_hd/ujang_potret.webp' }, b: { name: 'Bambi', face: 'assets/bambi_hd/bambi_potret.webp?v=3' }, n: { name: '', face: null, ic: '🌿' } };
const ujFishing = () => ujang.here && ujang.here.mode === 'fish';
const WARM_DISH = ['pepes', 'pindang', 'pecak', 'sayurasem', 'sayurlodeh'];
const SCENES = {
  ujang: [
    { id: 'uj2', h: 2, title: 'Kampung di Bawah Air', hint: 'Mang Ujang sering melamun di dermaga waktu pagi…',
      when: () => ujFishing() && ujang.here.scene === 'dermaga' && G.minute < 9 * 60,
      lines: [
        ['n', 0, 'Kabut pagi masih menutupi Waduk Saguling. Mang Ujang duduk diam, kailnya tidak bergerak sedikit pun.'],
        ['b', 0, 'Mang? Dari tadi ngelamun terus. Ikannya nggak makan?'],
        ['u', 0, 'Eh, Nak Bambi. Mamang lagi lihat ke sana… ke tengah waduk.'],
        ['u', 0, 'Dulu, sebelum ada bendungan, di bawah air itu kampung Mamang. Ada sawah, ada masjid kecil, ada pohon jambu di depan rumah.'],
        ['u', 1, 'Waktu air mulai naik, Mamang masih kecil. Semua orang pindah ke atas bukit, bawa barang seadanya.'],
        { ask: 'Bambi menjawab…', opts: [
          { t: 'Pasti kangen ya, Mang…', gain: 2, then: [['u', 1, 'Kangen, Nak. Tapi tiap pagi Mamang mancing di sini, rasanya seperti pulang ke rumah.']] },
          { t: 'Tapi sekarang jadi rumah ikan, Mang!', gain: 0, then: [['u', 2, 'Hahaha! Betul juga! Ikan-ikan sekarang numpang di rumah Mamang. Makanya Mamang rajin nengok, hehe.']] }] },
        ['u', 1, 'Makasih sudah mau dengar cerita orang tua, Nak. Jarang ada yang nanya.'],
        ['n', 0, 'Kabut perlahan terangkat. Tiba-tiba pelampung Mang Ujang bergoyang.'],
        ['u', 2, 'Nah! Tuh kan, ikannya juga ikut dengar! Ayo mancing, Nak!'],
      ],
      reward: () => { gainXp(60, 'adegan Mang Ujang'); return '📖 Kamu mengenal masa lalu Mang Ujang. <b>+60 XP</b>'; } },
    { id: 'uj4', h: 4, title: 'Hujan di Atas Waduk', hint: 'Katanya Mang Ujang paling semangat kalau hujan turun.',
      when: () => ujFishing() && isRaining(),
      lines: [
        ['n', 0, 'Hujan turun deras. Orang-orang berteduh, tapi Mang Ujang malah membetulkan capingnya sambil tersenyum lebar.'],
        ['u', 2, 'Nak Bambi! Jangan masuk dulu! Hujan begini justru waktunya!'],
        ['b', 2, 'Mang, basah kuyup gini masih mau mancing?'],
        ['u', 1, 'Ikan itu suka hujan, Nak. Airnya jadi sejuk, serangga jatuh ke air, mereka naik semua. Dari kecil Mamang mancing pas hujan.'],
        ['u', 0, 'Nih, pakai caping Mamang yang satu lagi. Anyaman bambu, buatan Ema-nya Mamang dulu.'],
        { ask: 'Bambi menerima caping itu…', opts: [
          { t: 'Wah, makasih, Mang! Saya jaga baik-baik.', gain: 2, then: [['u', 1, 'Hehe, cocok di kepalamu. Sekarang kita lihat siapa yang dapat ikan duluan!']] },
          { t: 'Nggak usah, Mang, saya pakai payung aja.', gain: 0, then: [['u', 2, 'Payung mah repot sambil pegang joran, Nak! Sudah, pakai saja, hehe.']] }] },
        ['n', 0, 'Di bawah caping, suara hujan terdengar seperti musik. Mang Ujang bersenandung pelan, lagu Sunda lama.'],
      ],
      reward: () => { (G.hperk = G.hperk || {}).caping = true; return '🎁 Dapat <b>Caping Mang Ujang</b>: saat hujan, ikan mendekat lebih cepat (+15%).'; } },
    { id: 'uj6', h: 6, title: 'Mang Ujang Masuk Angin', hint: 'Mang Ujang kelihatan kurang sehat siang hari. Bawakan masakan hangat dari warung (pepes, pindang, pecak, sayur asem/lodeh).',
      when: () => ujFishing() && G.minute >= 12 * 60 && !isRaining(),
      lines: [
        ['n', 0, 'Siang ini Mang Ujang terlihat pucat. Ia batuk-batuk sambil menggulung senar.'],
        ['b', 2, 'Mang, mukanya pucat banget. Sakit ya?'],
        ['u', 0, 'Ah, cuma masuk angin, Nak. Kemarin kehujanan terus… uhuk! Umur nggak bisa bohong, hehe.'],
        ['u', 0, 'Kalau ada yang anget-anget, pasti cepat sembuh. Tapi Mamang males masak sendiri.'],
        { ask: 'Bambi memeriksa bawaannya…', dyn: () => [
          ...WARM_DISH.filter(d => G.dishes[d] > 0).map(d => ({ t: `🍲 Kasih ${DISH[d].name}`, gain: 3, act: () => { G.dishes[d]--; },
            then: [['u', 1, 'Masya Allah… anget, wangi. Rasanya kayak masakan Ema dulu. Hatur nuhun, Nak.'],
                   ['u', 2, 'Sebagai gantinya, Mamang kasih tahu rahasia pepes Mamang: kemangi dimasukkan paling akhir, biar wanginya nggak hilang!']] })),
          { t: 'Nanti saya bawakan dari warung, Mang.', later: true, then: [['u', 1, 'Iya, Nak… jangan repot-repot ya. Uhuk!']] }] },
      ],
      reward: () => { (G.hperk = G.hperk || {}).pepes = true; G.ilham = (G.ilham || 0) + 2; return '🎁 <b>Rahasia Pepes Mang Ujang</b>: harga Pepes Ikan +10% · 💡 +2 Ilham Koki'; } },
    { id: 'uj8', h: 8, title: 'Lubuk Rahasia', hint: 'Sore hari Mang Ujang seperti ingin membisikkan sesuatu.',
      when: () => ujFishing() && G.minute >= 15 * 60 + 30,
      lines: [
        ['n', 0, 'Matahari mulai condong ke barat. Mang Ujang memberi isyarat agar Bambi mendekat, lalu berbisik.'],
        ['u', 0, 'Nak, Mamang mau kasih tahu sesuatu. Tapi jangan bilang siapa-siapa, ya.'],
        ['b', 1, 'Siap, Mang. Rahasia aman!'],
        ['u', 1, 'Di dekat bekas jembatan kampung, di bawah air itu ada lubuk yang dalam. Ikan-ikan besar suka sembunyi di sana.'],
        ['u', 0, 'Dulu cuma almarhum bapak Mamang yang tahu. Sekarang Mamang kasih tahu kamu… soalnya kamu sudah Mamang anggap anak sendiri.'],
        { ask: 'Bambi terdiam sebentar…', opts: [
          { t: 'Mang… makasih. Saya nggak akan lupa.', gain: 2, then: [['u', 1, 'Halah, jangan sampai nangis, Nak. Nanti ikannya ikut sedih, hehe.']] },
          { t: 'Berarti saya bisa dapat ikan lebih banyak dari Mamang!', gain: 1, then: [['u', 2, 'Hahaha! Coba saja kalau bisa! Mamang masih juara di Saguling!']] }] },
        ['n', 0, 'Langit sore berwarna jingga. Dua pemancing duduk berdampingan, menunggu pelampung bergerak.'],
      ],
      reward: () => { (G.hperk = G.hperk || {}).lubuk = true; return '🗺️ Membuka <b>Lubuk Rahasia</b>: ikan Langka & Legenda lebih sering di Waduk Saguling (+25%).'; } },
    { id: 'uj10', h: 10, title: 'Joran Warisan', hint: 'Mang Ujang menyimpan sesuatu yang berharga untukmu.',
      when: () => ujFishing() && !isRaining(),
      lines: [
        ['n', 0, 'Hari ini Mang Ujang datang membawa joran bambu tua yang dibungkus kain batik.'],
        ['u', 1, 'Nak Bambi, sini. Mamang mau kasih ini.'],
        ['b', 2, 'Ini… joran siapa, Mang? Kelihatannya tua banget.'],
        ['u', 0, 'Joran bapak Mamang. Dibuat dari awi tali di kampung yang sekarang ada di bawah air itu. Sudah tiga turunan dipakai mancing di Saguling.'],
        ['u', 0, 'Mamang nggak punya anak, Nak. Mamang mau joran ini dipegang orang yang benar-benar sayang sama waduk ini.'],
        ['b', 1, 'Mang… saya…'],
        { ask: 'Bambi menggenggam joran itu…', opts: [
          { t: 'Saya akan menjaganya, Mang. Janji.', gain: 3, then: [['u', 1, 'Mamang percaya. Sejak kamu datang, Saguling rasanya hidup lagi.']] },
          { t: 'Kita mancing bareng terus ya, Mang, sampai tua.', gain: 3, then: [['u', 2, 'Hahaha! Mamang mah sudah tua, Nak! Tapi iya… kita mancing bareng terus.']] }] },
        ['n', 0, 'Cahaya matahari memantul di permukaan waduk. Di antara riak air, seolah terlihat kampung lama yang ikut tersenyum.'],
        ['u', 1, 'Sudah, ayo! Coba joran itu. Siapa tahu Betutu Emas mau kenalan sama kamu.'],
      ],
      reward: () => { (G.hperk = G.hperk || {}).warisan = true; return '🎁 Dapat <b>Joran Warisan Mang Ujang</b>: waktu sentak +0,2 detik & ikan Legenda lebih sering (+20%).<br>Kamu dan Mang Ujang kini <b>sahabat sejati</b> ⭐'; } },
  ],
};
// penanda TOKOH (bisa diajak ngobrol & punya ❤) vs NPC latar (tanpa tanda), gaya Story of Seasons / Stardew:
// dekat → papan nama + hati; jauh → ❗ ada adegan/cerita baru, 💬 belum diajak ngobrol hari ini, ♥ kecil = tokoh
function friendMark(id, x, headY, near = 120, title) {
  if (menuOpen || !FRIENDS[id] && id !== 'euis' && id !== 'slamet') return;
  const me = inResto() ? R : P, nm = title || (FRIENDS[id] ? FRIENDS[id].name : id), h = fHearts(id), d = dist(me.x, me.y, x, headY + 80);
  if (d < near) { const t = `${nm}  ${fIcS(id)}${h}`; ctx.save(); ctx.font = '700 12px system-ui, sans-serif'; const w = ctx.measureText(t).width + 16; ctx.restore();
    roundRect(x - w / 2, headY - 26, w, 19, 9, 'rgba(60,25,40,.82)'); ctx.strokeStyle = FEM_F.has(id) ? '#ff9fb8' : '#f5c542'; ctx.lineWidth = 1.5; ctx.strokeRect(x - w / 2 + 3, headY - 23, w - 6, 13);
    label(t, x, headY - 12, 12, '#ffe3ec'); return; }
  const by = headY - 14; // penanda diam (tidak memantul), tidak bikin pusing
  if (sceneReadySoon(id)) label('❗', x, by, 15, '#ffd23a');
  else if (fData(id) && fData(id).lastTalk !== G.day) { ctx.save(); ctx.globalAlpha = 0.85; label('💬', x, by, 12, '#fff'); ctx.restore(); }
  else label(fIcS(id), x, headY - 8, 11, FEM_F.has(id) ? 'rgba(255,150,180,.85)' : 'rgba(245,197,66,.9)');
}
function sceneNext(id) { const L = SCENES[id]; if (!L) return null; G.scenes = G.scenes || {}; return L.find(s => !G.scenes[s.id]) || null; }
function sceneReady(id) { const s = sceneNext(id); return s && fHearts(id) >= s.h && s.when() ? s : null; }
function sceneReadySoon(id) { const s = sceneNext(id); return !!(s && fHearts(id) >= s.h); }
function sceneShow(who, face, text, btns) {
  const S = SPK[who]; menuOpen = true; hint(null); ujang.dlg = true; $('dlg').classList.remove('hidden');
  dlgFace(S.face, face, S.ic, S.fs);
  $('dlg-name').innerHTML = who === 'n' ? '<span class="dlg-heart">🎬 Adegan keakraban</span>' : `${S.name}`;
  $('dlg-text').innerHTML = who === 'n' ? `<i>${text}</i>` : text;
  const bt = $('dlg-btns'); bt.innerHTML = ''; for (const b of btns) bt.append(b);
}
function scenePlay(id, s) {
  document.body.classList.add('scene-mode'); sfx('sparkle');
  toast(`🎬 ${fIc(id)} <b>${s.title}</b>`, 2600);
  const D = fData(id); if (D.lastTalk !== G.day) { D.lastTalk = G.day; D.f = (D.f || 0) + 1; } // tetap dihitung ngobrol hari ini
  const seq = s.lines.slice(); let i = 0, gain = 0;
  const step = () => {
    if (i >= seq.length) return sceneEnd(id, s, gain);
    const L = seq[i++];
    if (L.later) { ujDialogClose(); toast('🕒 Ceritanya bisa dilanjutkan lain waktu.', 3000); save(); return; }
    if (Array.isArray(L)) {
      const n = el('button', { class: 'btn green' }, i >= seq.length ? 'Selesai ▶ (E)' : 'Lanjut ▶ (E)'); n.onclick = step;
      sceneShow(L[0], L[1], L[2], [n]); ujang.next = step; sfx('pop'); return;
    }
    const opts = L.dyn ? L.dyn() : L.opts;
    const bs = opts.map(o => { const b = el('button', { class: 'btn green' }, o.t); b.onclick = () => {
      gain += o.gain || 0; if (o.act) o.act();
      if (o.later) seq.splice(i, seq.length - i, ...(o.then || []), { later: true }); else seq.splice(i, 0, ...(o.then || []));
      step(); }; return b; });
    sceneShow('b', 0, `<b>${L.ask}</b>`, bs); ujang.next = () => {}; // saat memilih, E tidak menutup adegan
  };
  step();
}
function sceneEnd(id, s, gain) {
  G.scenes = G.scenes || {}; G.scenes[s.id] = G.day;
  const before = fHearts(id); const D = fData(id); D.f = (D.f || 0) + gain;
  const rw = s.reward ? s.reward() : '';
  sfx('catch'); jingle('level');
  menuOpen = true; ujang.dlg = true; ujang.next = null; $('dlg').classList.remove('hidden');
  dlgFace(FRIENDS[id].face, 1, FRIENDS[id].ic, FRIENDS[id].fs);
  $('dlg-name').innerHTML = `${FRIENDS[id].name} <span class="dlg-heart">${heartStr(fHearts(id), id)}</span>`;
  $('dlg-text').innerHTML = `🎬 Adegan <b>"${s.title}"</b> selesai.${gain ? ` ${fIc(id)} +${gain}` : ''}<div class="dlg-perk">${rw}</div>`;
  const bt = $('dlg-btns'); bt.innerHTML = '';
  const c = el('button', { class: 'btn green' }, 'Tutup (E)'); c.onclick = ujDialogClose; bt.append(c);
  if (fHearts(id) > before && id === 'ujang') setTimeout(() => toast(ujPerkText(fHearts(id)), 5000), 600);
  updateHUD(); save();
}

// ---- TAHAP 2 KEAKRABAN: Ceu Euis, adegan Dadang/Euis/Dimas/Sari, teman kemah di api unggun
FRIENDS.euis = { name: 'Ceu Euis', ic: '🧕', face: 'assets/warung_hd/euis.webp', fs: 2, role: 'Kasir Warung Sambelan Sunda', where: 'Meja kasir warung (di luar jam buka)', day: 4 };
GIFT_PREF.euis = (it) => it.k === 'dish' ? (['pepes', 'tahutempe', 'sayurlodeh', 'sayurasem'].includes(it.key) ? 3 : 2) : isRare(it.key) ? 1 : -1;
GIFT_SAY.euis = { 3: 'Aduh, kesukaan Ceu Euis! Kok kamu tahu sih, Nak? Hihi.', 2: 'Wah, makasih ya, Nak. Nanti dimakan bareng Kang Dadang.', 1: 'Ikannya cantik sekali… makasih, Nak.', '-1': 'Eh… ikan mentah? Ceu Euis geli pegangnya, Nak, hihi. Kasih Kang Dadang saja ya.' };
Object.assign(SPK, {
  d: { name: 'Mang Dadang', face: 'assets/warung_hd/dadang_potret.webp?v=2' }, e: { name: 'Ceu Euis', face: 'assets/warung_hd/euis.webp', fs: 2 },
  m: { name: 'Kang Dimas', face: 'assets/npc/dimas_potret.webp' }, s: { name: 'Neng Sari', face: 'assets/npc/sari_potret.webp' },
});
const dishTotal = () => Object.keys(G.dishes).reduce((a, d) => a + (G.dishes[d] > 0 ? G.dishes[d] : 0), 0);
function takeDishes(n) { while (n-- > 0) { const d = Object.keys(G.dishes).filter(x => G.dishes[x] > 0).sort((a, b) => G.dishes[b] - G.dishes[a])[0]; if (!d) break; G.dishes[d]--; } }
const warungFree = () => scene === 'warung' && VENUE === 'warung' && !resto.active;
const perk = (k, v = true) => { (G.hperk = G.hperk || {})[k] = v; };
Object.assign(SCENES, {
  dadang: [
    { id: 'dd2', h: 2, title: 'Resep Baru Mang Dadang', hint: 'Mang Dadang kelihatan sibuk mencoba sesuatu di dapur.', when: warungFree,
      lines: [
        ['n', 0, 'Dapur warung wangi bawang goreng. Mang Dadang mondar-mandir sambil memegang wajan, wajahnya tegang.'],
        ['d', 2, 'Nak Bambi! Pas sekali. Mamang lagi coba resep baru: pepes jamur. Tapi Mamang nggak pede…'],
        ['b', 1, 'Pepes jamur? Kedengarannya enak, Mang.'],
        ['d', 0, 'Ceu Euis bilang terlalu asin, tapi Ceu Euis kan sukanya manis. Coba kamu cicipi, yang jujur ya!'],
        { ask: 'Bambi mencicipi…', opts: [
          { t: 'Enak, Mang! Kemanginya terasa banget.', gain: 2, then: [['d', 2, 'Tuh kan! Mamang bilang juga apa! Nanti Mamang bilang ke Ceu Euis, ada saksinya!']] },
          { t: 'Hmm… memang agak asin, Mang.', gain: 1, then: [['d', 0, 'Waduh… ya sudah, garamnya Mamang kurangi. Makasih sudah jujur, Nak. Koki yang baik harus mau dikritik.']] }] },
        ['n', 0, 'Dari balik meja kasir terdengar Ceu Euis tertawa kecil.'],
        ['e', 1, 'Pokoknya kalau rasanya sudah pas, menu itu masuk papan ya, Kang!'],
      ],
      reward: () => { G.ilham = (G.ilham || 0) + 2; return '💡 <b>+2 Ilham Koki</b> dari percobaan resep bareng Mang Dadang.'; } },
    { id: 'dd6', h: 6, title: 'Pesanan Hajatan', hint: 'Ada pesanan besar untuk warung. Siapkan 5 porsi masakan di stok.', when: warungFree,
      lines: [
        ['d', 2, 'Nak! Ada kabar besar! Pak RW mau hajatan nikahan anaknya, pesan makanan ke warung kita!'],
        ['e', 2, 'Tapi Kang Dadang sendirian nggak akan keburu. Butuh lima porsi masakan siap hari ini juga.'],
        ['b', 1, 'Saya bantu, Mang! Pakai masakan yang sudah saya masak.'],
        { ask: 'Bambi memeriksa stok masakan…', dyn: () => dishTotal() >= 5
          ? [{ t: `🍲 Serahkan 5 masakan (stok ${dishTotal()})`, gain: 3, act: () => takeDishes(5),
              then: [['d', 2, 'Lengkap! Alhamdulillah… Nak Bambi memang bisa diandalkan!'], ['e', 1, 'Ini bayaran dari Pak RW, semuanya buat kamu. Hatur nuhun pisan!']] }]
          : [{ t: `Saya masak dulu, Mang (stok ${dishTotal()}/5)`, later: true, then: [['d', 0, 'Siap, Nak. Mamang tunggu ya! Jangan lama-lama.']] }] },
      ],
      reward: () => { G.money += 150000; G.rep = (G.rep || 0) + 10; checkStars(); return '💰 Bayaran hajatan <b>Rp 150.000</b> · ⭐ Reputasi warung +10'; } },
    { id: 'dd10', h: 10, title: 'Mitra Sejati', hint: 'Mang Dadang dan Ceu Euis ingin membicarakan sesuatu yang penting.', when: warungFree,
      lines: [
        ['n', 0, 'Mang Dadang dan Ceu Euis menunggu Bambi di dekat papan menu. Wajah mereka serius.'],
        ['d', 0, 'Nak Bambi, duduk dulu. Mamang dan Ceu Euis sudah bicara semalaman.'],
        ['e', 1, 'Sejak kamu datang, warung ramai, bintangnya naik, pelanggan senang. Kami mau kamu jadi mitra warung ini. Bukan pembantu, tapi pemilik bersama.'],
        ['b', 2, 'Pemilik… bersama? Mang, Ceu, saya nggak tahu harus bilang apa.'],
        ['d', 2, 'Bilang saja "siap"! Hahaha!'],
        { ask: 'Bambi menjawab…', opts: [
          { t: 'Siap, Mang! Siap, Ceu!', gain: 3, then: [['d', 2, 'Hahaha! Nah, begitu! Mulai hari ini nama kamu ada di papan warung!']] },
          { t: 'Saya nggak akan mengecewakan kalian.', gain: 3, then: [['e', 1, 'Kami tahu, Nak. Kami percaya sama kamu.']] }] },
        ['n', 0, 'Ceu Euis menempelkan kertas bertuliskan "Warung Sambelan Sunda — Dadang, Euis & Bambi" di samping papan menu.'],
      ],
      reward: () => { perk('mitraW'); return '🤝 <b>Pemilik bersama warung</b>: harga semua masakan +5%.'; } },
  ],
  euis: [
    { id: 'eu4', h: 4, title: 'Awal Mula Warung', hint: 'Ceu Euis suka memandangi foto lama di dinding warung.', when: warungFree,
      lines: [
        ['n', 0, 'Warung sedang sepi. Ceu Euis mengelap meja kasir sambil memandangi foto lama yang tertempel di dinding.'],
        ['e', 0, 'Itu foto waktu warung ini baru buka, Nak. Dulu cuma gerobak kecil di pinggir jalan.'],
        ['b', 2, 'Gerobak? Saya kira dari dulu sudah sebesar ini, Ceu.'],
        ['e', 1, 'Hihi, bukan. Kang Dadang yang masak, Ceu Euis yang jualan. Hari pertama cuma laku tiga bungkus. Tiga!'],
        ['e', 0, 'Tapi Kang Dadang nggak pernah nyerah. Katanya, "Sambal yang enak pasti dicari orang." Dan benar saja.'],
        { ask: 'Bambi menanggapi…', opts: [
          { t: 'Ceu Euis dan Mang Dadang hebat banget.', gain: 2, then: [['e', 1, 'Aduh, jadi malu. Tapi sekarang ada kamu juga, Nak. Warung ini jadi lebih ramai.']] },
          { t: 'Berarti saya juga bisa mulai dari kecil ya, Ceu.', gain: 2, then: [['e', 1, 'Tentu bisa! Semua yang besar itu mulainya kecil. Ceu Euis yakin sama kamu.']] }] },
      ],
      reward: () => { G.rep = (G.rep || 0) + 15; checkStars(); return '⭐ Reputasi warung <b>+15</b>: Ceu Euis bercerita ke pelanggan tentang kamu.'; } },
    { id: 'eu8', h: 8, title: 'Bandrek di Sore Hujan', hint: 'Saat hujan dan warung sepi, Ceu Euis suka menyeduh bandrek.', when: () => warungFree() && isRaining(),
      lines: [
        ['n', 0, 'Hujan turun sejak sore. Tidak ada pelanggan. Ceu Euis menyeduh tiga gelas bandrek dan mengajak Bambi duduk.'],
        ['e', 1, 'Minum dulu, Nak, biar hangat. Kang, sini, istirahat dulu!'],
        ['d', 1, 'Wah, bandrek buatan Ceu Euis memang paling juara.'],
        ['e', 0, 'Nak Bambi… cutimu kan tinggal sebentar lagi. Nanti balik ke Jakarta?'],
        ['b', 2, 'Saya… belum tahu, Ceu. Di sini saya merasa hidup lagi. Tapi di sana ada pekerjaan tetap.'],
        ['d', 0, 'Apa pun pilihanmu, Nak, warung ini selalu jadi rumahmu juga. Ingat itu.'],
        { ask: 'Bambi menggenggam gelas bandrek…', opts: [
          { t: 'Makasih, Ceu, Mang. Saya pikirkan baik-baik.', gain: 2, then: [['e', 1, 'Iya, nggak usah buru-buru. Sekarang habiskan dulu bandreknya.']] },
          { t: 'Kayaknya saya mau di sini saja.', gain: 3, then: [['e', 1, 'Ya Allah, Kang, dengar itu? Hihi, Ceu Euis senang sekali!']] }] },
        ['n', 0, 'Suara hujan di atap genteng terdengar menenangkan. Tiga gelas bandrek mengepul di atas meja.'],
      ],
      reward: () => { perk('bandrek'); return '☕ <b>Bandrek Ceu Euis</b>: tip pelanggan di warung +20%.'; } },
  ],
  dimas: [
    { id: 'dm2', h: 2, title: 'Lensa Kang Dimas', hint: 'Kang Dimas suka bercerita soal foto sebelum malam.', when: () => G.minute < 19 * 60,
      lines: [
        ['n', 0, 'Kang Dimas berjongkok di tepi Situ, membidik kamera ke arah danau yang mulai keemasan.'],
        ['m', 0, 'Sst… tunggu, Bambi. Bangau itu sebentar lagi terbang.'],
        ['n', 0, 'Seekor bangau putih mengepakkan sayap. Klik!'],
        ['m', 2, 'Dapat! Lihat, pas banget sama pantulan gunungnya.'],
        ['b', 1, 'Keren, Kang! Saya juga suka foto, tapi hasilnya biasa saja.'],
        ['m', 1, 'Rahasianya bukan di kamera. Rahasianya sabar, sama kayak mancing. Duduk diam, tunggu momennya datang sendiri.'],
        { ask: 'Bambi mengangguk…', opts: [
          { t: 'Jadi foto itu kayak mancing ya, Kang.', gain: 2, then: [['m', 2, 'Persis! Makanya aku betah di sini. Dua-duanya bikin pikiran tenang.']] },
          { t: 'Ajarin saya dong, Kang!', gain: 2, then: [['m', 1, 'Boleh! Nanti pas duduk di api unggun, tekan C. Coba foto langit sore.']] }] },
      ],
      reward: () => { perk('lensa'); return '📷 <b>Ilmu fotografer</b>: meter santai terisi 25% lebih cepat.'; } },
    { id: 'dm6', h: 6, title: 'Badai di Situ', hint: 'Kalau hujan deras di akhir pekan, tenda Kang Dimas sepertinya kurang kuat…', when: () => isRaining(),
      lines: [
        ['n', 0, 'Angin kencang dan hujan deras menghantam Area Camping. Tenda Kang Dimas miring, pasaknya tercabut.'],
        ['m', 2, 'Waduh, waduh! Bambi, tolong pegangi ujung yang itu!'],
        ['b', 2, 'Kang, pindah ke tendaku dulu! Ini nggak akan kuat!'],
        ['n', 0, 'Mereka berdesakan di tenda Bambi, basah kuyup, sambil memegang lentera yang bergoyang.'],
        ['m', 1, 'Hahaha… sepuluh tahun aku kemah, baru kali ini tendaku diterbangkan angin.'],
        { ask: 'Bambi tertawa…', opts: [
          { t: 'Yang penting selamat, Kang. Mau kopi?', gain: 2, then: [['m', 2, 'Mau banget! Kopi di tengah badai… ini bakal jadi cerita favoritku.']] },
          { t: 'Besok kita pasang lagi bareng, lebih kuat.', gain: 2, then: [['m', 1, 'Setuju. Pakai simpul ajaran Neng Sari, ya.']] }] },
        ['n', 0, 'Di luar, badai mereda pelan-pelan. Di dalam tenda, dua orang tertawa sampai larut malam.'],
      ],
      reward: () => { gainXp(80, 'adegan Kang Dimas'); photoReq = true; return '📷 Foto kenangan tersimpan di <b>Album</b> · +80 XP'; } },
    { id: 'dm10', h: 10, title: 'Regu Saguling', hint: 'Malam di api unggun bersama Kang Dimas & Neng Sari terasa istimewa.', when: () => campFireLit() && G.minute >= 18 * 60,
      lines: [
        ['n', 0, 'Malam Minggu. Api unggun menyala besar. Kang Dimas, Neng Sari, dan Bambi duduk melingkar.'],
        ['m', 1, 'Bambi, tahu nggak? Dulu aku kemah ke sini sendirian terus. Sekarang rasanya kayak punya keluarga kemah.'],
        ['s', 2, 'Aku juga! Kak Bambi, Kang Dimas, kita bikin regu sendiri yuk! Namanya… Regu Saguling!'],
        ['b', 2, 'Regu Saguling? Hahaha, oke! Ketuanya siapa?'],
        ['s', 1, 'Kak Bambi dong! Kan yang paling jago mancing.'],
        { ask: 'Bambi berdiri di depan api…', opts: [
          { t: 'Siap! Regu Saguling, kemah tiap akhir pekan!', gain: 3, then: [['m', 2, 'Setuju! Aku bawa kamera, Sari bawa bendera, kamu bawa ikan!']] },
          { t: 'Foto bareng dulu buat kenang-kenangan!', gain: 3, then: [['m', 1, 'Ide bagus! Semua senyum… satu, dua, tiga!']] }] },
        ['n', 0, 'Kembang api kecil meletup di atas danau. Di bawah bintang, Regu Saguling resmi berdiri.'],
      ],
      reward: () => { perk('regu'); photoReq = true; return '🏕️ <b>Regu Saguling</b> resmi berdiri! Kalau mengajak Kang Dimas atau Neng Sari berkemah, keduanya datang bersama. 📷 Foto tersimpan di Album.'; } },
  ],
  sari: [
    { id: 'sr4', h: 4, title: 'Lomba Pasang Tenda', hint: 'Neng Sari sepertinya ingin menantang Bambi sore hari.', when: () => G.minute < 18 * 60,
      lines: [
        ['s', 2, 'Kak Bambi! Ayo lomba pasang tenda! Yang kalah traktir jagung bakar!'],
        ['b', 2, 'Lho, kamu kan anak pramuka, jelas menang!'],
        ['s', 1, 'Hehe, aku kasih kelonggaran deh: aku pakai satu tangan!'],
        ['n', 0, 'Pasak dipukul, tali ditarik, flysheet berkibar ditiup angin. Neng Sari menang tipis… karena tenda Bambi roboh di detik terakhir.'],
        { ask: 'Bambi memandangi tendanya yang roboh…', opts: [
          { t: 'Curang! Talinya kamu kendurkan ya?', gain: 1, then: [['s', 2, 'Hahaha! Mana ada! Itu simpulnya Kakak yang salah. Sini aku ajarin simpul pancang.']] },
          { t: 'Oke, kamu menang. Jagungnya aku traktir.', gain: 2, then: [['s', 1, 'Asyik! Tapi nanti kita bakar bareng ya, Kak. Lebih enak dimakan berdua di api unggun.']] }] },
      ],
      reward: () => { G.ilham = (G.ilham || 0) + 2; gainXp(50, 'lomba tenda'); return '🏅 Lencana Lomba Tenda · 💡 <b>+2 Ilham Koki</b> · +50 XP'; } },
    { id: 'sr8', h: 8, title: 'Lautan Awan', hint: 'Malam di api unggun, Neng Sari ingin mengajak Bambi ke suatu tempat.', when: () => G.minute >= 18 * 60,
      lines: [
        ['s', 1, 'Kak, besok subuh mau ikut aku naik ke bukit belakang? Katanya kalau cerah ada lautan awan.'],
        ['b', 1, 'Subuh? Jam berapa?'],
        ['s', 2, 'Jam empat! Jangan kesiangan ya!'],
        ['n', 0, 'Pukul empat pagi. Senter menyorot jalan setapak yang basah embun. Napas Bambi terengah-engah.'],
        ['n', 0, 'Lalu matahari muncul. Di bawah mereka, awan putih bergulung seperti lautan; hanya puncak-puncak gunung yang menyembul.'],
        ['s', 0, 'Aku sering ke sini kalau lagi sedih. Lihat awan begini, masalah jadi terasa kecil.'],
        { ask: 'Bambi menoleh ke Neng Sari…', opts: [
          { t: 'Kamu lagi sedih, Sari?', gain: 3, then: [['s', 0, 'Sedikit… sekolah, ujian, macam-macam. Tapi sekarang sudah enggak. Makasih sudah nemenin, Kak.']] },
          { t: 'Indah banget… makasih udah ngajak aku.', gain: 2, then: [['s', 1, 'Sama-sama! Kakak orang pertama yang aku ajak ke sini, lho.']] }] },
      ],
      reward: () => { perk('fajar'); return '🌄 <b>Semangat Subuh</b> (permanen): sebelum jam 08:00, ikan mendekat 50% lebih cepat. 📍 Bukit itu adalah <b>Puncak Bukit</b> di atas Bumi Perkemahan Hutan Pinus: datang lagi subuh-subuh!'; } },
  ],
});

// Ceu Euis di meja kasir (di luar jam buka)
function euisTalk() {
  const sc = sceneReady('euis'); if (sc) return scenePlay('euis', sc);
  if (talkAskMaybe('euis')) return;
  const first = fTalk('euis');
  const L = ['Selamat datang, Nak! Sudah makan belum? Jangan sampai lupa makan, ya.', 'Kang Dadang lagi semangat-semangatnya hari ini, hihi.', 'Kalau warung ramai, Ceu Euis jadi semangat ngitung uang!',
    isRaining() ? 'Hujan begini enaknya minum bandrek, ya.' : 'Cuacanya bagus, pasti banyak pelanggan nanti.', `Hari ini ${starTxt(G.stars || 1)}… pertahankan ya, Nak!`];
  friendSay('euis', (first ? 'Eh, Nak Bambi! ' : '') + L[Math.floor(Math.random() * L.length)], Math.random() < 0.5 ? 0 : 1, true);
}

// ---- TEMAN KEMAH: ajak Kang Dimas / Neng Sari ke api unggun (lewat HP, ❤️4+). Datang 17:00, pulang 21:30.
const CAMP_FRIENDS = ['dimas', 'sari'];
const inviteOk = id => CAMP_FRIENDS.includes(id) && fHearts(id) >= 4 && G.minute < (G.car && G.car.type === 'mpv' ? 19 : 17) * 60 && !(G.invite && G.invite.day === G.day);
const inviteNow = id => !!(G && G.invite && G.invite.day === G.day && (G.invite.id === id || (hperk('regu') && CAMP_FRIENDS.includes(id))));
function inviteWhere(id, seat, halte, S) {
  if (!inviteNow(id) || invSite() !== 'camp') return null; const m = G.minute, t0 = 17 * 60, t1 = 21 * 60 + 30, st = [seat.x, seat.y], path = [halte, S(1400, 470), S(950, 700), st];
  if (m < t0) return null;
  if (m < t1) { const a = walkAt(path, t0, 55); if (a) return a; return { x: seat.x, y: seat.y, mode: 'pose', pose: id === 'dimas' ? [0, 1, 2, 3][Math.floor(m / 20) % 4] : [0, 1, 2, 1][Math.floor(m / 15) % 4], dir: 'l', fire: true }; }
  return walkAt(path.slice().reverse(), t1, 55);
}
function inviteFriend(id, site = 'camp') {
  G.invite = { id, day: G.day, site }; sfx('bell'); save();
  const both = hperk('regu'); toast(site === 'hutan' ? `🌲 ${both ? 'Regu Saguling' : FRIENDS[id].name} akan datang ke <b>Bumi Perkemahan Hutan Pinus</b> jam 17:00, mendirikan tenda & menginap. Subuh bisa naik ke Puncak bareng!` : `🔥 ${both ? 'Regu Saguling' : FRIENDS[id].name} akan datang ke <b>api unggun Area Camping</b> jam 17:00. Duduk di api unggun untuk ngobrol!`, 5500);
}
const CAMP_TALK = {
  dimas: ['Lihat bintangnya, jelas banget malam ini.', 'Tadi sore aku dapat foto bangau terbang, nanti aku kirim ya.', 'Suara api unggun itu… paling enak buat melamun.', 'Kopi tubruk di alam rasanya dua kali lebih enak.', 'Dulu aku kerja di kota juga, lho. Capek. Makanya sekarang tiap minggu ke sini.', 'Kalau kabut turun besok pagi, bangunin aku ya!'],
  sari: ['Kak, tahu rasi Waluku? Itu, yang kayak bajak sawah!', 'Jagungnya jangan dibalik terus, Kak, nanti nggak matang-matang!', 'Besok aku mau latihan tali-temali lagi.', 'Api unggun itu harus kecil tapi awet, kata kakak pembinaku.', 'Hihi, Kak Bambi kalau kena asap matanya merem terus.', 'Nanti kalau aku lulus, aku mau jadi pemandu wisata alam!'],
};
const campTalk = { id: null, text: '', until: 0, next: 3 };
function campFriendTick(dt) {
  if ((scene !== 'camp' && scene !== 'hutan') || !camp.sit || !campFireLit()) return;
  const here = CAMP_FRIENDS.filter(id => { const w = npcWhere(id); return w && w.fire && w.mode === 'pose'; });
  if (!here.length) return;
  if (document.body.classList.contains('scene-mode')) return;
  if (scene === 'hutan' && G.minute >= 18 * 60 && !menuOpen && G.hutanFirstDay !== G.day && here.some(id => hutanFirstNight(id))) { G.hutanFirstDay = G.day; campTalk.next = 25; return; }
  campTalk.next -= dt; if (campTalk.next > 0) return;
  campTalk.next = 12 + Math.random() * 8;
  const id = here[Math.floor(Math.random() * here.length)], L = (scene === 'hutan' ? HUTAN_TALK : CAMP_TALK)[id], text = L[Math.floor(Math.random() * L.length)];
  campTalk.id = id; campTalk.text = text; campTalk.until = now + 6; sfx('pop');
  santaiAdd(4, `${NPCS[id].name}: "${text}"`);
  const D = npcData(id); if (D.fireDay !== G.day) { D.fireDay = G.day; fAdd(id, 1); toast(`🔥 Ngobrol di api unggun bareng <b>${NPCS[id].name}</b> · ❤️ +1`, 3000); }
}

// ---- TAHAP 5: pesanan ikan, turnamen Sabtu, mancing malam, adegan Kang Asep & Abah Odo, pasar tutup malam (27 Des 2026)
FRIENDS.odo.face = 'assets/npc/odo_potret.webp';
Object.assign(SPK, { o: { name: 'Abah Odo', face: 'assets/npc/odo_potret.webp' }, a: { name: 'Kang Asep', face: 'assets/npc/keliling_potret.webp' } });
const pasarOpen = () => G.minute >= 5 * 60 && G.minute < 18 * 60; // lapak pasar 05:00–18:00; rumah makan tetap buka
const pasarClosedMsg = nm => toast(`🌙 ${nm} sudah tutup. Buka lagi jam 05:00. Malam hari yang buka cuma rumah makan (warung & saung).`, 3800);
const isNight = () => G.minute >= 19 * 60 || G.minute < 4 * 60 + 30;
// ---- pesanan ikan harian (HP › Pesanan)
const ORDER_WHO = () => ['ujang', 'dadang', 'euis', 'asep', 'dimas', 'sari', ...(isUnlocked('pantai') ? ['odo'] : [])];
function ordersToday() {
  if (G.orders && G.orders.day === G.day) return G.orders;
  const locs = ['saguling', 'situ', ...(isUnlocked('pantai') ? ['pantai'] : [])];
  const pool = [...new Set(locs.flatMap(locFish))].filter(t => FISH[t] && FISH[t].rar !== 'Legenda' && FISH[t].rar !== 'Invasif' && !FISH[t].rain && (!FISH[t].season || FISH[t].season.includes(musim())));
  const who = ORDER_WHO(), list = [], n = 3 + (hperk('asepPesan') ? 1 : 0);
  for (let i = 0; i < n && pool.length; i++) {
    const type = pool.splice(Math.floor(hash01(G.day * 13.1 + i * 7.7) * pool.length), 1)[0], F = FISH[type];
    const kg = Math.round((F.kg[0] + (F.kg[1] - F.kg[0]) * (0.15 + hash01(G.day * 3.3 + i) * 0.35)) * 10) / 10;
    const w = i === 3 ? 'asep' : who[Math.floor(hash01(G.day * 5.9 + i * 2.1) * who.length)];
    list.push({ who: w, type, kg, reward: Math.round((F.price * (1 + kg / F.kg[1]) * 1.5 + 5000) / 1000) * 1000, done: false });
  }
  return (G.orders = { day: G.day, list });
}
const orderFishIdx = o => G.cooler.map((f, i) => i).filter(i => G.cooler[i].type === o.type && G.cooler[i].kg >= o.kg).sort((a, b) => G.cooler[a].kg - G.cooler[b].kg)[0];
function orderDeliver(o) {
  const i = orderFishIdx(o); if (i === undefined) return;
  removeFish([i]); o.done = true; G.money += o.reward; missionProgress('earn', null, o.reward); fAdd(o.who, 2); gainXp(15, 'pesanan ikan'); sfx('coin');
  toast(`📦 Pesanan ${FISH[o.type].name} terkirim ke ${FRIENDS[o.who].name}! +${rp(o.reward)} · ❤️ +2`, 3800); save();
}
// ---- turnamen mancing Sabtu di Saguling
const TOUR_RIVALS = [{ n: 'Mang Ujang', ic: '🎣', k: 1.15 }, { n: 'Pak Darto', ic: '👨‍🌾', k: 1 }, { n: 'Kang Engkos', ic: '🧢', k: 0.9 }, { n: 'Bi Iyah', ic: '👒', k: 0.85 }];
const tourOpen = () => dow(G.day) === 6 && G.minute >= 7 * 60 && G.minute < 10 * 60 && !(G.tour && G.tour.day === G.day);
const tourLive = () => G.tour && G.tour.day === G.day && G.tour.active;
function menuTour() {
  openMenu('🏆 Turnamen Mancing Sabtu — Waduk Saguling', body => {
    body.append(el('div', { html: `Setiap Sabtu 07:00–10:00 di Waduk Saguling. Lomba <b>1 jam</b>: <b>ikan terberat</b> menang (jenis apa saja).<br>Lawan: ${TOUR_RIVALS.map(r => r.ic + ' ' + r.n).join(', ')}.` }));
    body.append(el('div', { class: 'sub', html: '🥇 Rp 150.000 + Piala + ⭐ Mang Ujang · 🥈 Rp 75.000 · 🥉 Rp 30.000 · semua peserta dapat XP. Biaya daftar Rp 10.000.' }));
    body.append(el('div', { class: 'big-actions' }, button('🎣 Daftar & mulai!', 'orange', () => { G.money -= 10000; closeMenu(); tourStart(); }, G.money < 10000), button('Nanti saja', '', closeMenu)));
  });
}
function tourStart() {
  const seed = G.day * 1.37, pool = locFish('saguling').filter(t => ['Sedang', 'Langka'].includes(FISH[t].rar)).concat(locFish('saguling').filter(t => FISH[t].rar === 'Umum').slice(0, 2));
  const rivals = TOUR_RIVALS.map((r, i) => { const t = pool[Math.floor(hash01(seed + i * 3.1) * pool.length)], F = FISH[t];
    return { ...r, type: t, kg: Math.round(Math.min(F.kg[1], F.kg[0] + (F.kg[1] - F.kg[0]) * (0.45 + 0.55 * hash01(seed * 2 + i)) * r.k) * 100) / 100 }; });
  G.tour = { day: G.day, active: true, end: G.minute + 60, best: null, rivals };
  jingle('level'); toast('📣 <b>Turnamen dimulai!</b> 1 jam — tangkap ikan terberat!', 3500); save();
}
function tourCatch(f, loc) { if (!tourLive() || loc !== 'saguling') return; const T = G.tour; if (!T.best || f.kg > T.best.kg) { T.best = { type: f.type, kg: f.kg }; toast(`🏆 Ikan terberatmu sekarang: <b>${FISH[f.type].name} ${f.kg.toFixed(2)} kg</b>`, 2500); } }
function tourEnd() {
  const T = G.tour; T.active = false;
  const rows = [...T.rivals.map(r => ({ n: r.n, ic: r.ic, kg: r.kg, type: r.type })), { n: 'Bambi', ic: '🧢', kg: T.best ? T.best.kg : 0, type: T.best && T.best.type, me: true }].sort((a, b) => b.kg - a.kg);
  const rank = rows.findIndex(r => r.me) + 1; T.rank = rank;
  const prize = [0, 150000, 75000, 30000][rank] || 0; G.money += prize; gainXp([0, 120, 70, 45][rank] || 20, 'turnamen');
  if (rank === 1) { G.trophies = G.trophies || []; G.trophies.push({ day: G.day, type: T.best.type, kg: T.best.kg }); fAdd('ujang', 3); }
  jingle(rank === 1 ? 'legenda' : 'level');
  openMenu('🏆 Hasil Turnamen Sabtu', body => {
    const tb = el('table', { class: 'bus-table' }); tb.append(el('tr', {}, el('th', {}, '#'), el('th', {}, 'Pemancing'), el('th', {}, 'Ikan terberat')));
    rows.forEach((r, i) => tb.append(el('tr', { class: r.me ? 'next' : '' }, el('td', {}, ['🥇', '🥈', '🥉'][i] || i + 1), el('td', {}, `${r.ic} ${r.n}`), el('td', {}, r.kg ? `${FISH[r.type].name} ${r.kg.toFixed(2)} kg` : '—'))));
    body.append(tb);
    body.append(el('div', { class: 'dlg-perk', html: rank === 1 ? `🏆 <b>JUARA 1!</b> +${rp(prize)} · Piala dipajang di jurnal · Mang Ujang: "Hebat, Nak! Murid Mamang!" ⭐ +3` : prize ? `Juara ${rank}! +${rp(prize)}. Sabtu depan coba lagi!` : 'Belum juara kali ini… Mang Ujang menepuk bahu Bambi: "Yang penting ikut, Nak. Sabtu depan!"' }));
  });
  save();
}
function tourTick() { if (tourLive() && G.minute >= G.tour.end) tourEnd(); }
function tourDraw() {
  if (!tourLive()) return; const left = Math.max(0, G.tour.end - G.minute), B = G.tour.best;
  const txt = `🏆 Turnamen · sisa ${Math.floor(left)} mnt · terberat: ${B ? FISH[B.type].name + ' ' + B.kg.toFixed(2) + ' kg' : '—'}`;
  ctx.save(); ctx.font = 'bold 15px sans-serif'; const w = ctx.measureText(txt).width + 24; ctx.fillStyle = 'rgba(60,30,0,.75)'; ctx.fillRect(W / 2 - w / 2, 64, w, 28); ctx.fillStyle = '#ffe28a'; ctx.textAlign = 'center'; ctx.fillText(txt, W / 2, 84); ctx.restore();
}
// ---- mancing malam: lele & sidat keluar, kunang-kunang
const NIGHT_FISH = { lele: 12, sidat: 3 };
function nightFishW(k, loc) { if (!isNight() || !(loc === 'saguling' || loc === 'situ' || loc === 'leuwi') || !NIGHT_FISH[k]) return 0; return NIGHT_FISH[k] * (hasGear('lentera') ? 1.5 : 1); }
function fireflyDraw(cam) {
  if (!isNight()) return; ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 26; i++) { const x = (hash01(i * 4.1) * W + Math.sin(now * 0.3 + i) * 40 + W) % W, y = WATER_Y - 30 - hash01(i * 2.7) * 160 + Math.sin(now * 0.9 + i * 1.7) * 14 - cam;
    const a = 0.35 + 0.65 * Math.max(0, Math.sin(now * 2.2 + i * 2.3)); ctx.fillStyle = `rgba(200,255,120,${a * 0.25})`; ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill(); ctx.fillStyle = `rgba(230,255,160,${a})`; ctx.fillRect(x - 1, y - 1, 2.5, 2.5); }
  ctx.restore();
}
// ---- adegan Kang Asep & Abah Odo
SCENES.asep = [
  { id: 'as2', h: 2, title: 'Rute Gerobak', hint: 'Kang Asep terlihat menghitung uang receh di gerobaknya.', when: () => true,
    lines: [
      ['a', 0, 'Mas Bambi, tahu nggak? Dulu Kang Asep jualan ikan di kota, dorong gerobak dari subuh sampai magrib.'],
      ['b', 0, 'Wah, jauh dong, Kang. Kenapa pindah ke sini?'],
      ['a', 1, 'Di kota ikannya dari truk, sudah nggak segar. Di sini ikan langsung dari pemancing. Pembeli di kampung bilang rasanya beda!'],
      { ask: 'Kang Asep menyodorkan buku catatan rute gerobaknya.', opts: [
        { t: 'Aku bantu cari ikan yang paling dicari, Kang.', gain: 2, then: [['a', 1, 'Nah! Itu baru mitra! Nanti Kang Asep kasih tahu ikan apa yang lagi laku.']] },
        { t: 'Rutenya panjang banget, Kang nggak capek?', gain: 1, then: [['a', 0, 'Capek, Mas. Tapi kalau gerobak kosong pas pulang, rasanya ringan sekali.']] }] },
    ],
    reward: () => { perk('asepRute'); return '🛒 Kang Asep membeli ikan Bambi <b>+10%</b> lebih mahal.'; } },
  { id: 'as5', h: 5, title: 'Pelanggan Rahasia', hint: 'Kang Asep sepertinya punya kabar gembira.', when: () => true,
    lines: [
      ['a', 2, 'Mas! Ada restoran di Bandung nanya ke Kang Asep, cari ikan langka yang segar. Bayarnya nggak main-main!'],
      ['b', 2, 'Serius, Kang? Ikan langka kayak apa?'],
      ['a', 1, 'Yang jarang muncul itu. Kalau Mas dapat, jual ke Kang Asep saja. Kang Asep jamin harganya paling bagus.'],
      ['n', 0, 'Mereka bersalaman. Gerobak tua itu kini punya pelanggan dari kota.'],
    ],
    reward: () => { perk('asepPremium'); return '💎 Ikan <b>Langka & Legenda</b> dibeli Kang Asep <b>×1,3</b>.'; } },
  { id: 'as8', h: 8, title: 'Gerobak Baru', hint: 'Gerobak Kang Asep hari ini terlihat berbeda…', when: () => true,
    lines: [
      ['n', 0, 'Gerobak Kang Asep dicat ulang, biru cerah. Di sampingnya tertulis: "IKAN SEGAR SAGULING — mitra Bambi".'],
      ['b', 1, 'Kang! Kok namaku ditulis di gerobak?'],
      ['a', 1, 'Hehe, biar pembeli tahu ikannya dari siapa. Berkat Mas, dagangan Kang Asep laku terus. Ini, ambil bagianmu.'],
      ['b', 2, 'Aku cuti dari kantor buat healing… nggak nyangka malah jadi punya mitra.'],
    ],
    reward: () => { perk('asepPesan'); G.money += 100000; return '💰 +Rp 100.000 · 📦 Kang Asep menambah <b>1 pesanan ikan</b> setiap hari.'; } },
];
SCENES.odo = [
  { id: 'od2', h: 2, title: 'Laut Ciletuh', hint: 'Abah Odo memandangi laut sambil mengipas bara.', when: () => scene === 'kafe' && !resto.active,
    lines: [
      ['o', 0, 'Nak Bambi, sebelum jadi koki, Abah ini nelayan. Empat puluh tahun melaut di Ciletuh.'],
      ['b', 0, 'Empat puluh tahun, Bah? Pasti banyak ceritanya.'],
      ['o', 1, 'Hahaha! Pernah perahu Abah diikuti lumba-lumba sampai ke muara. Pernah juga dapat kerapu sebesar anak kambing!'],
      { ask: 'Abah Odo menunggu reaksi Bambi.', opts: [
        { t: 'Ajari aku mancing di laut, Bah!', gain: 2, then: [['o', 1, 'Boleh! Kuncinya umpan udang. Ikan laut suka sekali. Ini, Abah kasih sedikit.']] },
        { t: 'Kerapu sebesar kambing? Abah bercanda…', gain: 1, then: [['o', 2, 'Hahaha! Ya… mungkin sebesar anak kucing. Tapi tetap besar, Nak!']] }] },
    ],
    reward: () => { G.bait = G.bait || { cur: 'cacing', inv: {} }; G.bait.inv.udang = (G.bait.inv.udang || 0) + 10; return '🦐 <b>+10 Umpan Udang</b> dari Abah Odo.'; } },
  { id: 'od5', h: 5, title: 'Spot Laut Dalam', hint: 'Abah Odo sepertinya mau menunjukkan sesuatu.', when: () => scene === 'kafe' && !resto.active,
    lines: [
      ['o', 0, 'Nak, Abah sudah tua, lutut sudah tidak kuat ke tengah laut. Tapi Abah masih ingat tempat-tempat rahasia.'],
      ['o', 1, 'Lihat karang di balik tanjung itu? Di bawahnya dalam sekali. Kerapu dan kakap suka bersembunyi di sana.'],
      ['b', 1, 'Kenapa Abah kasih tahu aku?'],
      ['o', 0, 'Karena ilmu nelayan itu harus diwariskan. Daripada hilang ditelan ombak.'],
    ],
    reward: () => { perk('lautDalam'); return '🌊 Spot laut dalam: ikan laut <b>Langka</b> lebih sering muncul di Pantai Ciletuh (×1,3).'; } },
  { id: 'od8', h: 8, title: 'Resep Warisan', hint: 'Abah Odo memanggil Bambi ke panggangan.', when: () => scene === 'kafe' && !resto.active,
    lines: [
      ['o', 1, 'Nak, cicipi ini. Bumbu bakar resep almarhumah istri Abah. Belum pernah Abah kasih ke siapa pun.'],
      ['b', 2, 'Enak banget, Bah… manis, pedas, ada wangi daun jeruknya.'],
      ['o', 0, 'Mulai besok, semua menu Saung pakai bumbu ini. Saung ini sekarang juga punyamu, Nak. Kita tumbuh bareng.'],
      ['n', 0, 'Ombak Ciletuh berdebur pelan. Di panggangan, asap wangi naik ke langit sore.'],
    ],
    reward: () => { perk('odoW'); gainXp(80, 'resep warisan'); return '🍢 Semua menu <b>Saung Seafood</b> dijual <b>+5%</b> · +80 XP'; } },
];
// ---- PEDAGANG IKAN KELILING (Kang Asep): dorong gerobak ke Area Camping, beli ikan Bambi di tempat
toLoad.np_walk_keliling = 'assets/npc/walk_keliling.webp'; toLoad.np_keliling_idle = 'assets/npc/keliling_idle.webp'; toLoad.np_keliling_jualan = 'assets/npc/keliling_jualan.webp';
const asep = { sellT: 0 };
const ASEP = { station: [960, 628], inP: [[1640, 470], [1420, 470], [1330, 600], [960, 628]] };
function asepWhere() {
  if (!G) return null; const m = G.minute, P2 = ASEP.inP.map(([x, y]) => [x * SS, y * SS]), L = ujLen(P2), dur = L / (45 / 1.2);
  const t0 = 7 * 60 + 30, t1 = 15 * 60 + 30;
  if (m < t0 || m >= t1 + dur) return null;
  if (m < t0 + dur) { const a = ujAlong(P2, (m - t0) * 45 / 1.2); return { x: a.x, y: a.y, mode: 'walk', dir: a.dir }; }
  if (m >= t1) { const back = P2.slice().reverse(), a = ujAlong(back, (m - t1) * 45 / 1.2); return { x: a.x, y: a.y, mode: 'walk', dir: a.dir }; }
  return { x: P2[P2.length - 1][0], y: P2[P2.length - 1][1], mode: 'jual' };
}
function drawAsep(items) {
  const w = asepWhere(); if (!w) return; const cf = charFilter(), k = campScale(w.y) * 0.85;
  items.push({ y: w.y, d: () => {
    shadow(w.x, w.y, 34 * k); ctx.save(); if (cf) ctx.filter = cf;
    if (w.mode === 'walk' && IMG.np_walk_keliling) { const row = { d: 0, l: 1, r: 2, u: 3 }[w.dir], f = Math.floor(now * 6) % 4; ctx.drawImage(IMG.np_walk_keliling, (row * 4 + f) * 130, 0, 130, 174, w.x - 65 * k, w.y - 172 * k, 130 * k, 174 * k); }
    else if (asep.sellT > 0 && IMG.np_keliling_jualan) { ctx.drawImage(IMG.np_keliling_jualan, 200, 0, 200, 200, w.x - 100 * k, w.y - 198 * k, 200 * k, 200 * k); }
    else if (IMG.np_keliling_idle) { const im = IMG.np_keliling_idle, kk = k * 0.43, bob = Math.sin(now * 2) * 0.6; ctx.drawImage(im, w.x - im.width * kk * 0.45, w.y - im.height * kk + bob, im.width * kk, im.height * kk); }
    ctx.restore();
    if (dist(P.x, P.y, w.x, w.y) < 130 || !(w.mode === 'jual' && Math.floor(now * 1.5) % 6 === 0)) friendMark('asep', w.x, w.y - 172 * k + 8, 130, 'Kang Asep · Ikan Keliling');
    else if (w.mode === 'jual' && Math.floor(now * 1.5) % 6 === 0) label('🔔 Ikaaan! Ikan segar!', w.x, w.y - 172 * k - 4, 11, '#ffe9b8');
  } });
}
function asepNear() { const w = asepWhere(); return w && scene === 'camp' && dist(P.x, P.y, w.x, w.y) < 80 ? w : null; }
function asepTalk() {
  const w = asepNear(); if (!w) return;
  if (w.mode !== 'jual') { toast('🛒 Kang Asep: "Sebentar, Mas, gerobaknya belum dipasang!"'); return; }
  { const sc = sceneReady('asep'); if (sc) return scenePlay('asep', sc); }
  if (talkAskMaybe('asep')) return;
  const L = ['Silakan, Mas! Ikan apa saja dibeli, harga pasar. Tidak usah jauh-jauh ke pasar!', 'Selamat datang! Ada hasil pancingan? Kang Asep beli semuanya.', 'Ikan segar dari Situ laku banget di kota, Mas!'];
  menuOpen = true; hint(null); ujang.dlg = true; $('dlg').classList.remove('hidden');
  $('dlg-face').style.backgroundImage = 'url(assets/npc/keliling_potret.webp)'; $('dlg-face').style.backgroundPosition = `${50 * Math.floor(Math.random() * 2)}% 0`;
  fTalk('asep'); $('dlg-face').classList.remove('emo'); $('dlg-face').textContent = '';
  $('dlg-name').innerHTML = `Kang Asep <span class="dlg-heart">${heartStr(fHearts('asep'), 'asep')}</span>`;
  $('dlg-text').innerHTML = L[Math.floor(Math.random() * L.length)] + (G.cooler.length ? `<div class="dlg-req">🧊 Ikan di cooler: <b>${G.cooler.length}</b> ekor</div>` : '<div class="dlg-req">Cooler masih kosong — mancing dulu di danau (lewat gerbang ⬆), nanti jual ke Kang Asep.</div>');
  const bt = $('dlg-btns'); bt.innerHTML = '';
  const b = el('button', { class: 'btn green' }, '🐟 Jual ikan'); b.disabled = !G.cooler.length;
  b.onclick = () => { ujDialogClose(); asep.sellT = 2.5; sfx('bell'); menuSegar('🛒 Kang Asep — Pedagang Ikan Keliling', (hperk('asepRute') || hperk('asepPremium')) ? f => (hperk('asepRute') ? 1.1 : 1) * (hperk('asepPremium') && ['Langka', 'Legenda'].includes(FISH[f.type].rar) ? 1.3 : 1) : null); };
  const c = el('button', { class: 'btn' }, 'Nanti saja 👋 (E)'); c.onclick = ujDialogClose; bt.append(b); giftBtn(bt, 'asep'); bt.append(c);
}
// ---- bus di jalan Area Camping (lewat sesekali, berhenti di halte)
// bus camping: dua lajur mengikuti jalan berkelok di peta (lajur kiri, gaya Indonesia)
const CBUS_UP = [[1745, 640], [1700, 560], [1675, 520], [1652, 470], [1625, 418], [1598, 378], [1560, 342], [1510, 305], [1468, 262], [1462, 222], [1484, 180], [1536, 154], [1600, 143], [1690, 132], [1780, 126]]; // naik, lewat halte
const CBUS_DOWN = [[1780, 196], [1690, 190], [1600, 194], [1550, 210], [1530, 234], [1534, 256], [1558, 274], [1604, 300], [1645, 332], [1676, 368], [1705, 420], [1745, 510], [1770, 600]]; // turun, lajur seberang
const CBUS_STOP = (() => { let d = 0; for (let i = 0; i < 4; i++) d += Math.hypot(CBUS_UP[i + 1][0] - CBUS_UP[i][0], CBUS_UP[i + 1][1] - CBUS_UP[i][1]); return d; })(); // titik [1625,418] = samping halte
const cbus = { d: -1, state: 'wait', t: rand(6, 14), up: true, trip: 0, brake: 0, puff: [], view: 'rear', flip: false };
const cbPath = () => cbus.up ? CBUS_UP : CBUS_DOWN;
function cbusArrive() { cbus.up = true; cbus.state = 'stop'; cbus.d = CBUS_STOP; cbus.t = 3.5; cbus.brake = 0.6; cbus.view = 'rear'; cbus.flip = true; } // dipakai saat Bambi turun dari bus
function cbusUpdate(dt) {
  cbus.brake = Math.max(0, cbus.brake - dt);
  for (const p of cbus.puff) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; } cbus.puff = cbus.puff.filter(p => p.t < 1.4);
  if (cbus.state === 'wait') { cbus.t -= dt; if (cbus.t <= 0) { cbus.up = cbus.trip++ % 2 === 0; cbus.state = 'in'; cbus.d = 0; cbus.v = 220; } return; }
  const L = ujLen(cbPath());
  if (cbus.state === 'in') {
    if (cbus.up) { const left = CBUS_STOP - cbus.d; cbus.v = 55 + clamp(left / 150, 0, 1) * 165; } // melambat menjelang halte
    else cbus.v = Math.min(220, cbus.v + 120 * dt);
    cbus.d += cbus.v * dt;
    if (cbus.up && cbus.d >= CBUS_STOP) { cbus.d = CBUS_STOP; cbus.state = 'stop'; cbus.t = 4; cbus.brake = 0.6; }
    if (!cbus.up && cbus.d > L) { cbus.state = 'wait'; cbus.t = rand(25, 45); }
  } else if (cbus.state === 'stop') { cbus.t -= dt; if (cbus.t <= 0) { cbus.state = 'out'; cbus.v = 20; } }
  else { cbus.v = Math.min(240, cbus.v + 150 * dt); cbus.d += cbus.v * dt;
    if (Math.random() < dt * 8 && cbus.v < 180) { const a = ujAlong(CBUS_UP, cbus.d - 40); cbus.puff.push({ x: a.x * SS, y: a.y * SS - 4, vx: rand(-8, 8), vy: -14, t: 0 }); }
    if (cbus.d > L) { cbus.state = 'wait'; cbus.t = rand(25, 45); } }
}
const CBUS_CW = 461, CBUS_CH = 261; // sel sprite bus_anim: 3 kolom × 4 baris (depan, samping, belakang, depan-malam); bus_anim_m = versi cermin (tulisan tetap terbaca)
function drawCampBus(items) {
  const im = IMG.bus_anim, imM = IMG.bus_anim_m; if (!im || !imM) return;
  for (const p of cbus.puff) { const k = p.t / 1.4; ctx.fillStyle = `rgba(210,210,215,${0.35 * (1 - k)})`; ctx.beginPath(); ctx.arc(p.x, p.y, 3 + k * 9, 0, Math.PI * 2); ctx.fill(); }
  if (cbus.state === 'wait') return;
  const path = cbPath(), a = ujAlong(path, cbus.d), p0 = ujAlong(path, cbus.d - 22), p1 = ujAlong(path, cbus.d + 22);
  let hx = p1.x - p0.x, hy = p1.y - p0.y; const hl = Math.hypot(hx, hy) || 1; hx /= hl; hy /= hl;
  // pilih sudut pandang sesuai arah jalan (pakai ambang ganda biar tidak kedip-kedip)
  const ay = Math.abs(hy);
  if (cbus.view === 'side' ? ay > 0.55 : ay < 0.4) cbus.view = ay < 0.4 ? 'side' : hy > 0 ? 'front' : 'rear';
  else if (cbus.view !== 'side') cbus.view = hy > 0 ? 'front' : 'rear';
  if (Math.abs(hx) > 0.12) cbus.flip = cbus.view === 'front' ? hx > 0 : hx < 0; // sprite asli: depan menghadap kiri-bawah, samping & belakang menghadap kanan
  const view = cbus.view, row = view === 'front' ? 0 : view === 'side' ? 1 : 2, sheet = cbus.flip ? imM : im;
  const x = a.x * SS, base = a.y * SS + 10;
  const moving = cbus.state !== 'stop', fr = view === 'side' ? 0 : moving ? Math.floor(cbus.d / 14) % 3 : 0;
  const k = 0.34 * campObjScale(base) / campObjScale(470 * SS);
  const dip = cbus.brake > 0 ? Math.sin((0.6 - cbus.brake) / 0.6 * Math.PI) * 2.5 : 0;
  const bob = moving ? (view === 'side' ? Math.abs(Math.sin(cbus.d * 0.25)) * -0.8 : 0) : Math.sin(now * 28) * 0.35;
  items.push({ y: base, d: () => {
    const w = CBUS_CW * k, h = CBUS_CH * k, t = tod(), cf = charFilter(), dy = base - h + dip + bob;
    ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(x + 4, base - 4, w * (view === 'side' ? 0.46 : 0.38), h * 0.1, 0, 0, Math.PI * 2); ctx.fill();
    if (cf) ctx.filter = cf;
    ctx.drawImage(sheet, fr * CBUS_CW, row * CBUS_CH, CBUS_CW, CBUS_CH, x - w / 2, dy, w, h);
    ctx.filter = 'none';
    if (view === 'front' && t.malam > 0.05) { ctx.globalAlpha = Math.min(1, t.malam * 1.2); ctx.drawImage(sheet, fr * CBUS_CW, 3 * CBUS_CH, CBUS_CW, CBUS_CH, x - w / 2, dy, w, h); ctx.globalAlpha = 1; }
    const fx = x + hx * w * 0.36, fy = base - h * 0.22, bx = x - hx * w * 0.3, by = base - h * 0.34;
    if (t.malam > 0.2) { ctx.globalCompositeOperation = 'lighter';
      if (view !== 'rear') { const gx = fx + hx * 30, gy = fy + hy * 26 + 6, g = ctx.createRadialGradient(fx, fy, 1, gx, gy, 52); g.addColorStop(0, `rgba(255,230,160,${0.5 * t.malam})`); g.addColorStop(1, 'rgba(255,230,160,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(gx, gy, 34, 26, Math.atan2(hy, hx), 0, Math.PI * 2); ctx.fill(); }
      if (view !== 'front') { const g = ctx.createRadialGradient(bx, by, 0, bx, by, 16); g.addColorStop(0, `rgba(255,60,40,${0.7 * t.malam})`); g.addColorStop(1, 'rgba(255,60,40,0)'); ctx.fillStyle = g; ctx.fillRect(bx - 16, by - 16, 32, 32); }
      ctx.globalCompositeOperation = 'source-over'; }
    if (view === 'rear' && cbus.brake > 0) { ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(bx, by, 0, bx, by, 14); g.addColorStop(0, `rgba(255,40,30,${cbus.brake})`); g.addColorStop(1, 'rgba(255,40,30,0)'); ctx.fillStyle = g; ctx.fillRect(bx - 14, by - 14, 28, 28); ctx.globalCompositeOperation = 'source-over'; }
  } });
}
// ---- scene AREA CAMPING
function campSceneUpdate(dt) {
  ambientUpdate(dt, 'camp'); windUpdate(dt, 'leaf'); cbusUpdate(dt);
  if (campTick(dt) || menuOpen) { if (!menuOpen) advanceTime(dt * chillSpeed()); return; }
  walkUpdate(dt, 170, campStand, y => campScale(y));
  advanceTime(dt * 1.2);
  if (P.y / SS < 236 && Math.abs(P.x / SS - 852) < 60) { goto('situ', () => { P.x = 1580 * SS; P.y = 853 * SS; P.dir = 'left'; }); return; } // lewat gerbang → danau Situ (pojok kanan bawah)
  if (asep.sellT > 0) asep.sellT -= dt;
  if (asepNear()) { hint('<kbd>E</kbd> 🛒 <b>Kang Asep</b> — jual ikan di sini'); if (hit('e')) asepTalk(); return; }
  if (pasCheck('camp')) return;
  { const n = npcNear(); if (n) { hint(sceneReady(n.id) ? `<kbd>E</kbd> ✨ ${NPCS[n.id].name} ingin bercerita…` : `<kbd>E</kbd> Ngobrol sama <b>${NPCS[n.id].name}</b>`); if (hit('e')) npcTalk(n.id); return; } }
  if (P.y / SS > 1580 && Math.abs(P.x / SS - 950) < 70) { hint('<kbd>E</kbd> 🥾 Jalan setapak → <b>Bumi Perkemahan Hutan Pinus</b> (25 menit)'); if (hit('e')) goto('hutan', () => { advanceTime(25); P.x = 650 * SS; P.y = 880 * SS; P.dir = 'up'; toast('🌲 Sampai di <b>Bumi Perkemahan Hutan Pinus</b>. Udaranya sejuk sekali!', 3500); }); return; }
  if (campInteract()) return;
  if (P.y / SS < 300 && Math.abs(P.x / SS - 852) < 70) hint('⬆ Lewat gerbang → <b>danau Situ Datar Buana</b>'); else hint(null);
}
function campSceneDraw() {
  { const hh = CAMP_HH * SS, tg = clamp(P.y - H * 0.55, 0, hh - H); campCamY = Math.abs(tg - campCamY) > 400 ? tg : campCamY + (tg - campCamY) * 0.12; } // kamera halus naik-turun
  ctx.save(); ctx.translate(0, -Math.round(campCamY * RES) / RES);
  { const hs = IMG.camp_siang.height, a = campCamY / SS, b = Math.min(hs, a + H / SS + 2); drawTOD('camp_siang', 'camp_sore', 'camp_malam', 0, a, 1672, b - a, 0, campCamY, W, (b - a) * SS); }
  drawWater('camp'); drawEgrets(); drawSparrows();
  if (tod().malam < 0.5 && !isRaining()) drawBirds();
  label('⬆ DANAU SITU', CP('gate').x, CP('gate').y - 8 + Math.sin(now * 3) * 2, 12, '#ffe9b8');
  signPost(950 * SS + 85, 1590 * SS, 'hutan');
  if (tod().malam > 0.4) for (const [lx, ly] of CAMP_LAMPS) lampGlow(lx * SS, ly * SS);
  actMark(CP('halte').x, CP('halte').y - 80, CP('halte').y);
  { const items = []; drawPlants(items, 'camp'); drawCampBus(items); drawCamp(items); drawNpcs(items); drawAsep(items); pasDraw('camp', items, charFilter()); drawTamu(items); drawExtraCampers(items);
    if (camp.wakeT > 0 && !P.moving) { camp.wakeT -= 1 / 60; items.push({ y: P.y, d: () => drawBambiCamp(11, P.x, P.y) }); } // bangun pagi menggeliat
    else if (!camp.sit && !camp.pitch) { camp.wakeT = 0; items.push({ y: P.y, d: () => drawPlayer(campScale(P.y)) }); }
    if (CAT.sc) items.push({ y: CAT.y, d: drawCat });
    campMarks(items); items.sort((a, b) => a.y - b.y).forEach(i => i.d()); }
  drawCampGlow(); ctx.restore();
  drawCookBar(); drawWind(); drawRain(); // UI layar: tidak ikut kamera
}
// ---- scene PANTAI PALANGPANG
function menuSaungPantai() {
  openMenu('🐟 Saung Seafood Ciletuh', body => {
    body.append(el('div', { html: 'Saung nelayan di tepi Pantai Palangpang. Ikan laut dibeli dengan harga bagus, ada juga perlengkapan camping.' }));
    body.append(el('div', { class: 'big-actions' }, button('🍽️ Masuk ke dalam saung (masak & jualan)', 'orange', () => { closeMenu(); goto('kafe', () => { R.x = WR.door.x; R.y = WR.door.y - 12; R.dir = 'u'; R.carry = []; }); })));
    body.append(el('div', { class: 'sub', html: `Saung Seafood buka ${SHIFTS.kafe.map(sh => `${sh.ic} ${sh.name} <b>${clock(sh.from)}–${clock(sh.to)}</b>${shiftDone('kafe', sh) ? ' ✅' : ''}`).join(' · ')}.` }));
    body.append(el('div', { class: 'big-actions' }, button('🐟 Jual ikan', 'green', () => { closeMenu(); menuSegar('🐟 Saung Seafood Ciletuh — Jual Ikan'); }),
      button('⛺ Tenda & bahan masak', 'orange', () => { closeMenu(); menuCampShop(); })));
  });
}
const pierPt = () => ({ x: CAMP_SITES.pantai.pier[0] * SS, y: CAMP_SITES.pantai.pier[1] * SS });
const surfS = { t: 2 };
function pantaiUpdate(dt) {
  ambientUpdate(dt, 'pantai'); windUpdate(dt, 'leaf');
  { const c = Math.floor(now / (SURF_T / 2)); if (surfS.c !== c) { surfS.c = c; sfx('wave', 0.75); } } // bunyi ombak tiap gelombang menyapu pantai
  if (campTick(dt) || menuOpen) { if (!menuOpen) advanceTime(dt * chillSpeed()); return; }
  walkUpdate(dt, 170, pantaiStand, y => campScale(y));
  advanceTime(dt * 1.2);
  if (pasCheck('pantai')) return;
  const pp = pierPt();
  if (dist(P.x, P.y, pp.x, pp.y) < 46) {
    if (G.minute >= 18 * 60) hint('Sudah gelap, nelayan tidak melaut. Camping dulu, besok pagi mancing lagi!');
    else { hint('<kbd>E</kbd> Naik perahu jukung → <b>mancing di laut Ciletuh</b>'); if (hit('e')) { fishing.loc = 'pantai'; goto('perahu'); } }
    return;
  }
  if (PANTAI_EXT() && P.x / SS > 2470 && P.y / SS > 320 && P.y / SS < 650) { hint('<kbd>E</kbd> / terus ke kanan → <b>Susur Pantai Ciletuh</b> · karang, kolam pasang, curug & temuan'); if (hit('e') || P.x / SS > 2486 && down('d', 'arrowright')) goto('susur', () => { advanceTime(5); P.x = 90 * SS; P.y = 630 * SS; P.dir = 'right'; ssCam = 0; }); return; }
  if (kampungInteract()) return;
  if (campInteract()) return;
  hint(null);
}
// air terjun Curug Cimarinjung: guratan air jatuh + kabut di kaki air terjun (koordinat gambar sumber)
function drawFalls(x0, x1, y0, y1, toX, toY, scl) {
  const t = tod(), a = 1 - t.malam * 0.55, w = x1 - x0, h = y1 - y0;
  ctx.save(); ctx.beginPath(); ctx.rect(toX(x0), toY(y0), w * scl, h * scl); ctx.clip(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 22; i++) {
    const x = x0 + 2 + ((i * 7.3) % (w - 4)), sp = 70 + (i % 5) * 18, y = y0 + ((now * sp + i * 41) % (h + 30)) - 20, len = 10 + (i % 4) * 6;
    ctx.fillStyle = `rgba(235,250,255,${(0.22 + (i % 3) * 0.08) * a})`; ctx.fillRect(toX(x), toY(y), Math.max(1, 1.6 * scl), len * scl);
  }
  ctx.restore();
  ctx.save(); // kabut / percikan di bawah
  for (let i = 0; i < 9; i++) {
    const k = (now * 0.35 + i / 9) % 1, mx = x0 + w / 2 + Math.sin(i * 2.1 + now * 0.6) * w * 0.9, my = y1 - k * h * 0.28, r = (8 + k * 18 + (i % 3) * 4) * scl;
    ctx.fillStyle = `rgba(255,255,255,${0.16 * (1 - k) * a})`; ctx.beginPath(); ctx.arc(toX(mx), toY(my), r, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ombak di garis pantai: buih datang → menyapu pasir → surut (2 gelombang bergantian), plus buih bergulung di laut dangkal
const SHORE = [[175, 452], [300, 450], [450, 447], [640, 446], [760, 446], [900, 441], [1050, 443], [1172, 440]];
const shoreY = x => { for (let i = 0; i < SHORE.length - 1; i++) { const [x0, y0] = SHORE[i], [x1, y1] = SHORE[i + 1]; if (x <= x1) return y0 + (y1 - y0) * clamp((x - x0) / (x1 - x0), 0, 1); } return SHORE[SHORE.length - 1][1]; };
const SURF_T = 4.6;                                                   // satu siklus ombak (detik)
function drawSurf() {
  const t = tod(), dim = 1 - t.malam * 0.45, X0 = 178, X1 = 1170;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // buih bergulung di laut dangkal (baris-baris putih yang muncul lalu pecah)
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) {
    const ph = (now / 3.2 + i * 0.37 + r * 0.29) % 1, bx = X0 + 60 + ((i * 113 + r * 57) % (X1 - X0 - 120)), by = 372 + r * 22 + ph * 16, a = Math.sin(ph * Math.PI) * 0.55 * dim, len = 26 + (i % 3) * 12;
    if (bx > 690 && bx < 880 && by < 450) continue;                  // jangan menimpa dermaga
    ctx.strokeStyle = `rgba(255,255,255,${a})`; ctx.lineWidth = 2.2 * SS; ctx.beginPath();
    for (let x = -len / 2; x <= len / 2; x += 4) { const y = by + Math.sin((bx + x) * 0.12 + now * 2) * 1.5; x === -len / 2 ? ctx.moveTo((bx + x) * SS, y * SS) : ctx.lineTo((bx + x) * SS, y * SS); } ctx.stroke();
  }
  // sapuan ombak ke pasir (dipotong di kaki dermaga)
  for (const [x0, x1] of [[178, 724], [844, 1170]]) for (let k = 0; k < 2; k++) {
    const p = (now / SURF_T + k * 0.5) % 1, up = p < 0.55;
    const adv = up ? Math.sin(p / 0.55 * Math.PI / 2) : 1 - (p - 0.55) / 0.45;           // 0 = jauh di laut, 1 = menyapu pasir
    const off = -30 + adv * 38, a = (up ? 0.35 + adv * 0.5 : adv * 0.75) * dim;
    if (a < 0.02) continue;
    // lapisan air tipis yang membasahi pasir
    ctx.beginPath(); for (let x = x0; x <= x1; x += 14) { const y = shoreY(x) + off + Math.sin(x * 0.045 + now * 1.6 + k) * 3; x === x0 ? ctx.moveTo(x * SS, y * SS) : ctx.lineTo(x * SS, y * SS); }
    for (let x = x1; x >= x0; x -= 28) ctx.lineTo(x * SS, (shoreY(x) - 34) * SS);
    ctx.closePath(); ctx.fillStyle = `rgba(150,225,235,${0.22 * a})`; ctx.fill();
    // garis buih di ujung sapuan
    ctx.strokeStyle = `rgba(255,255,255,${up ? a : a * 0.7})`; ctx.lineWidth = (up ? 3.2 : 2) * SS; ctx.beginPath();
    for (let x = x0; x <= x1; x += 10) { const y = shoreY(x) + off + Math.sin(x * 0.045 + now * 1.6 + k) * 3 + Math.sin(x * 0.21 + now * 3) * 1; x === x0 ? ctx.moveTo(x * SS, y * SS) : ctx.lineTo(x * SS, y * SS); }
    ctx.stroke();
  }
  ctx.restore();
}
function pantaiDraw() {
  { const tg = clamp(P.x - W / 2, 0, pantaiW() - W); pantaiCam = Math.abs(tg - pantaiCam) > 400 ? tg : pantaiCam + (tg - pantaiCam) * 0.12; } // kamera halus
  ctx.save(); ctx.translate(-Math.round(pantaiCam * RES) / RES, 0);
  drawPantaiBG();
  drawSway(['pantai_siang', 'pantai_sore', 'pantai_malam'], SS, SWAY_PANTAI);
  drawFalls(368, 426, 58, 182, x => x * SS, y => y * SS, SS);
  drawWater('pantai'); drawSurf();
  if (tod().malam < 0.5 && !isRaining()) drawBirds();
  { const pp = pierPt(); actMark(pp.x, pp.y - 46, pp.y); actMark(CP('halte').x, CP('halte').y - 86, CP('halte').y); actMark(CP('stall').x, CP('stall').y - 70, CP('stall').y); }
  if (PANTAI_EXT()) signPost(2448 * SS, 352 * SS, 'susur', 88);
  { const items = []; drawPlants(items, 'pantai'); drawCamp(items); pasDraw('pantai', items, charFilter());
    if (camp.wakeT > 0 && !P.moving) { camp.wakeT -= 1 / 60; items.push({ y: P.y, d: () => drawBambiCamp(11, P.x, P.y) }); }
    else if (!camp.sit && !camp.pitch) { camp.wakeT = 0; items.push({ y: P.y, d: () => drawPlayer(campScale(P.y)) }); }
    if (CAT.sc) items.push({ y: CAT.y, d: drawCat });
    if (PANTAI_EXT()) for (const w of WARGA) items.push({ y: wargaPos(w).y, d: () => drawWarga(w) });
    drawExtraCampers(items);
    campMarks(items); items.sort((a, b) => a.y - b.y).forEach(i => i.d()); }
  drawKampungMarks();
  drawCampGlow();
  ctx.restore();
  drawCookBar(); drawWind(); drawRain(); // UI layar: tidak ikut kamera
}
// =====================================================================
//  LEMBUR SAGULING — area cari bahan ala Harvest Moon: peta lebar 3 halaman bersambung
//  (tepi hutan · kebun bambu · sawah), masuk dari ujung kiri Dermaga Saguling. Bahan masuk tas kemah (campState().items).
// =====================================================================
for (const t of ['siang', 'sore', 'malam']) toLoad['lembur_' + t] = `assets/bg/lembur_${t}.webp?l2`;
Object.assign(BG_SETS, { lembur: /^lembur_/ });
Object.assign(LOCNAME, { lembur: 'Lokasi 2 · Lembur Saguling (cari bahan)' });
PLACE_NAME.lembur = 'Lembur Saguling';
toLoad.petani = 'assets/npc/petani.webp'; toLoad.tandur = 'assets/npc/tandur.webp'; toLoad.kerbau = 'assets/npc/kerbau.webp'; toLoad.kupu = 'assets/npc/kupu.webp';
// suasana desa: ibu-ibu tandur di petak sawah, kerbau di pematang, kupu-kupu di tepi jalan (koordinat gambar)
const LB_TANDUR = [[2560, 474, 0], [2790, 480, 2.1], [3260, 548, 4.3]], LB_KERBAU = { x: 3440, y: 582 }, LB_KUPU = [[300, 560], [700, 575], [1050, 560], [1500, 570], [1900, 575], [2250, 565], [2700, 575], [3150, 570]];
function lbLife(items) {
  const t = tod(), day = t.malam < 0.5 && !isRaining(), cf = charFilter();
  if (day && G.minute >= 6 * 60 && G.minute < 17 * 60 && IMG.tandur) for (const [ix, iy, ph] of LB_TANDUR) { const x = ix * SS, y = iy * SS, h = 70, w = h * 160 / 184, f = [0, 1, 0, 1, 2, 3][Math.floor((now + ph) * 1.4) % 6];
    items.push({ y: y - 200, d: () => { ctx.save(); if (cf) ctx.filter = cf; ctx.beginPath(); ctx.rect(x - w, y - h - 10, w * 2, h * 0.88 + 10); ctx.clip(); ctx.drawImage(IMG.tandur, f * 160, 0, 160, 184, x - w / 2, y - h, w, h); ctx.restore();
      ctx.strokeStyle = 'rgba(230,250,255,.55)'; ctx.lineWidth = 1.2; const r = 10 + ((now * 6 + ph * 5) % 8); ctx.beginPath(); ctx.ellipse(x, y - h * 0.12, r, r * 0.3, 0, 0, 7); ctx.stroke(); } }); }
  if (day && IMG.kerbau) { const x = LB_KERBAU.x * SS, y = LB_KERBAU.y * SS, h = 62, w = h * 240 / 160, f = [0, 0, 1, 0, 2, 2, 2, 3][Math.floor(now * 0.9) % 8];
    items.push({ y, d: () => { shadow(x, y - 2, w * 0.32); ctx.save(); if (cf) ctx.filter = cf; ctx.translate(x, y); ctx.scale(-1, 1); ctx.drawImage(IMG.kerbau, f * 240, 0, 240, 160, -w / 2, -h, w, h); ctx.restore(); } }); }
  if (day && IMG.kupu) for (let i = 0; i < LB_KUPU.length; i++) { const [ix, iy] = LB_KUPU[i], a = now * (0.5 + i * 0.07) + i, x = (ix + Math.sin(a) * 60 + Math.sin(a * 2.3) * 20) * SS, y = (iy - 40 + Math.sin(a * 1.7) * 26) * SS, f = Math.floor(now * 12 + i) % 4, z = 16;
    items.push({ y: y + 60, d: () => { ctx.save(); if (cf) ctx.filter = cf; ctx.drawImage(IMG.kupu, f * 64, 0, 64, 64, x - z / 2, y - z / 2, z, z); ctx.restore(); } }); }
}
const LB_W = 3529; let lbCam = 0;
const lbWW = () => LB_W * SS, lbScale = y => campScale(y) * 0.95;
const lbStand = (x, y) => { const ix = x / SS, iy = y / SS; return ix > 14 && ix < LB_W - 14 && iy > 598 && iy < 735; };
const LB_PAGE = [[0, '🌲 Tepi Hutan', 'Pohon tua, batang lapuk berjamur, cabai liar… kadang ada sarang lebah.'], [1150, '🎍 Kebun Bambu', 'Rumpun bambu berderit tertiup angin. Rebung muncul di sela-selanya.'], [2300, '🌾 Sawah', 'Pematang hijau, air jernih, keong dan genjer di tepi petak.']];
// tanaman bergoyang tertiup angin (potongan gambar yang sama, digeser per baris): [x0, y0, x1, y1, pangkal, kuat]
const SWAY_LEMBUR = [[0, 0, 1000, 300, 'bottom', 0.5], [3230, 50, 3440, 335, 'bottom', 1.3], [3440, 40, 3529, 300, 'bottom', 1], [0, 765, 3529, 941, 'bottom', 1.1], [0, 440, 2330, 590, 'bottom', 0.7]]; // bambu, pisang, kelapa & padi sekarang sprite sendiri (PLANTS, LB_PADI)
const lbPage = ix => ix >= 2300 ? 2 : ix >= 1150 ? 1 : 0;
const LBAHAN = { // id: [nama, emoji, ikon (assets/camp), halaman]
  jamur: ['Jamur Liar', '🍄', 'jamur', 0], pakis: ['Pucuk Pakis', '🌿', 'pakis', 0], cabai: ['Cabai Rawit Liar', '🌶️', 'lb_cabai', 0], madu: ['Madu Hutan', '🍯', 'lb_madu', 0],
  rebung: ['Rebung', '🎍', 'lb_rebung', 1], jahe: ['Jahe Liar', '🫚', 'lb_jahe', 1], daun: ['Daun Pisang', '🍃', 'lb_daun', 1], salam: ['Daun Salam', '🍂', 'lb_salam', 1],
  kangkung: ['Kangkung', '🥬', 'lb_kangkung', 2], genjer: ['Genjer', '🌼', 'lb_genjer', 2], keong: ['Keong Sawah', '🐌', 'lb_keong', 2], bawang: ['Daun Bawang', '🧅', 'lb_bawang', 2],
};
for (const k of ['lb_jahe', 'lb_daun', 'lb_rebung', 'lb_kangkung', 'lb_genjer', 'lb_keong', 'lb_bawang', 'lb_cabai', 'lb_salam', 'lb_madu', 'sayur_rebung', 'tumis_kangkung', 'tumis_genjer', 'keong_bakar', 'pisang_goreng', 'bala_bala', 'teh_manis', 'madu_toples'])
  toLoad['cp_' + k] = `assets/camp/${k}.webp`;
// titik bahan (koordinat gambar) di tepi jalan setapak: atas y≈585, bawah y≈752
const LB_PTS = [[120, 586, 0], [340, 590, 0], [560, 584, 0], [760, 590, 0], [980, 586, 0], [250, 752, 0], [650, 756, 0], [900, 750, 0],
  [1230, 588, 1], [1420, 584, 1], [1600, 590, 1], [1820, 586, 1], [2050, 590, 1], [1320, 754, 1], [1700, 750, 1], [2150, 756, 1],
  [2400, 588, 2], [2620, 584, 2], [2850, 590, 2], [3100, 586, 2], [3360, 590, 2], [2500, 752, 2], [2780, 756, 2], [3050, 750, 2], [3300, 754, 2]];
const LB_KIND = [['jamur', 'jamur', 'pakis', 'pakis', 'cabai', 'cabai'], ['rebung', 'rebung', 'rebung', 'jahe', 'daun', 'salam'], ['kangkung', 'kangkung', 'genjer', 'genjer', 'keong', 'bawang']];
function lbToday() { if (!G.lembur || G.lembur.day !== G.day) G.lembur = { day: G.day, done: [], farmer: (G.lembur && G.lembur.farmer) || 0, gift: false, seen: (G.lembur && G.lembur.seen) || 0 }; return G.lembur; }
function lbSpots() {
  const T = lbToday(), wet = musim() === 'ngijih';
  const out = LB_PTS.map(([x, y, pg], i) => { let k = LB_KIND[pg][Math.floor(hash01(G.day * 4.1 + i * 2.9) * 6)];
    if (wet && pg === 0 && k === 'cabai') k = 'jamur'; if (!wet && pg === 1 && k === 'rebung' && hash01(G.day + i) < 0.4) k = 'jahe'; // hujan: jamur & rebung · kemarau: cabai & jahe
    return { i, x, y, k, on: hash01(G.day * 8.3 + i * 5.7) < (wet ? 0.4 : 0.32) }; }); // ±8–10 titik per hari
  if (hash01(G.day * 1.9) < (wet ? 0.12 : 0.25)) out.push({ i: 99, x: 262, y: 590, k: 'madu', on: true }); // madu hutan langka, di bawah sarang lebah
  return out.filter(s => s.on && !T.done.includes(s.i));
}
const lbHave = () => { const C = campState(); return Object.keys(LBAHAN).filter(k => C.items[k] > 0).map(k => `${LBAHAN[k][1]}${C.items[k]}`).join(' '); };
// Abah Karta, petani di pematang sawah (bukan tokoh keakraban, NPC lokal yang ramah)
const LB_FARMER = { x: 2985, y: 596 };
const KARTA_TIPS = ['Rebung paling banyak keluar musim hujan, Jang. Cari di sela rumpun bambu.', 'Genjer sama kangkung mah tumbuh sendiri di pinggir petak. Ambil secukupnya, ya.',
  'Keong sawah enak dibakar pakai cabai. Tapi bersihkan dulu, rendam semalam.', 'Kalau kemarau, cabai rawit liar di tepi hutan pada merah semua. Pedasnya nampol!',
  'Sarang lebah di pohon tua itu… madunya manis pisan. Ambil sedikit saja, sisakan buat lebahnya.', 'Bahan dari alam itu gratis, tapi jangan serakah. Besok tumbuh lagi.',
  'Daun salam sama daun bawang bikin masakan kemah jadi wangi.', 'Abah mah dari kecil di sawah ini. Dulu Mang Ujang juga suka main lumpur di sini, hehe.'];
function lbFarmerTalk() {
  const T = lbToday(); T.farmer = (T.farmer || 0) + 1; const tip = KARTA_TIPS[(G.day + T.farmer) % KARTA_TIPS.length];
  let extra = ''; if (!T.gift) { T.gift = true; const k = ['kangkung', 'genjer', 'bawang'][G.day % 3], C = campState(); C.items[k] = (C.items[k] || 0) + 2; extra = `<div class="dlg-req">🎁 Abah Karta memberi ${LBAHAN[k][1]} 2 ${LBAHAN[k][0]}</div>`; sfx('pop'); }
  openMenu('🌾 Abah Karta (petani)', body => { body.append(el('div', { class: 'row' }, el('div', { style: 'width:64px;height:96px;flex:none;background:url(assets/npc/petani.webp) -' + ((T.farmer % 2 ? 2 : 3) * 64) + 'px 0/256px 105px no-repeat' }),
    el('div', { class: 'grow', html: `<i>"${tip}"</i>${extra}` }))); body.append(el('div', { class: 'big-actions' }, button('Hatur nuhun, Abah!', 'green', closeMenu))); });
}
function lemburUpdate(dt) {
  ambientUpdate(dt, 'lembur'); windUpdate(dt, 'leaf');
  if (menuOpen) return;
  walkUpdate(dt, 170, lbStand, lbScale);
  advanceTime(dt * 1.2);
  const ix = P.x / SS, T = lbToday(), pg = lbPage(ix);
  if (T.page !== pg) { T.page = pg; const L = LB_PAGE[pg]; toast(`<b>${L[1]}</b> — ${L[2]}`, 3200); if (!(T.seen & (1 << pg))) { T.seen |= 1 << pg; gainXp(10, 'menjelajah ' + L[1]); } }
  if (ix > LB_W - 40) { hint('<kbd>E</kbd> / terus ke kanan → kembali ke <b>Dermaga Saguling</b>'); if (hit('e') || ix > LB_W - 22) goto('dermaga', () => { advanceTime(5); P.x = 70; P.y = 655; P.dir = 'right'; }); return; }
  if (dist(P.x, P.y, LB_FARMER.x * SS, LB_FARMER.y * SS) < 60 && tod().malam < 0.7) { hint('<kbd>E</kbd> 🌾 Ngobrol dengan Abah Karta'); if (hit('e')) lbFarmerTalk(); return; }
  const s = lbSpots().map(s => ({ ...s, d: dist(P.x, P.y, s.x * SS, s.y * SS) })).sort((a, b) => a.d - b.d)[0];
  if (s && s.d < 52) { const B = LBAHAN[s.k]; hint(`<kbd>E</kbd> Ambil ${B[1]} ${B[0]}`);
    if (hit('e')) { const C = campState(), n = s.k === 'keong' ? 1 + (hash01(G.day + s.i * 3) < 0.5 ? 1 : 0) : s.k === 'madu' ? 1 : hash01(G.day + s.i * 7) < 0.15 ? 2 : 1; C.items[s.k] = (C.items[s.k] || 0) + n; T.done.push(s.i); G.lbN = (G.lbN || 0) + n;
      sfx('pop'); santaiAdd(2, '🍃 Mencari bahan pelan-pelan di alam…'); if (typeof energyAdd === 'function') energyAdd(-2);
      { const src = B[2] ? `assets/camp/${B[2]}.webp` : null; pickGot(src, n, B[1]); toast(`${icoH(src, B[1])} +${n} <b>${B[0]}</b>${s.k === 'madu' ? ' · langka!' : ''}<div class="sub">tas: ${lbHave()}</div>`, 2600); } }
    return; }
  hint(null);
}
// padi & rumput liar = sprite bergoyang (OpenAI, 4 frame), ditanam di petak sawah & pinggir jalan setapak
toLoad.sw_padi = 'assets/extra/sw_padi.webp'; toLoad.sw_rumput = 'assets/extra/sw_rumput.webp';
const LB_PADI = (() => { const pip = (pts, x, y) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
  const sawah = [[[2330, 405], [2700, 398], [3050, 408], [3250, 440], [3270, 480], [3210, 496], [2900, 490], [2400, 482], [2330, 452]], [[3005, 498], [3529, 498], [3529, 556], [3010, 552]], [[2390, 312], [2950, 312], [2950, 366], [2390, 366]],
    [[1990, 410], [2320, 410], [2320, 480], [1990, 480]], [[1745, 300], [2000, 300], [2000, 360], [1745, 360]], [[2700, 832], [3380, 832], [3400, 941], [2680, 941]]];
  const out = []; for (const pts of sawah) { const ys = pts.map(p => p[1]), xs = pts.map(p => p[0]);
    for (let y = Math.min(...ys) + 10; y < Math.max(...ys) - 2; y += y < 420 ? 17 : 22) for (let x = Math.min(...xs) + 12; x < Math.max(...xs); x += y < 420 ? 30 : 38) { const xx = x + ((y / 17) % 2) * 15; if (pip(pts, xx, y)) out.push([xx, y]); } }
  return out; })();
const LB_GRASS = Array.from({ length: 70 }, (_, i) => [i * 50 + 18 + Math.floor(hash01(i * 7.3) * 26), i % 2 ? 594 + Math.floor(hash01(i * 3.1) * 6) : 748 + Math.floor(hash01(i * 5.7) * 10)]);
// tanaman & pohon = sprite bergoyang sendiri (OpenAI, 4 frame): [jenis, x gambar, y dasar gambar, tinggi gambar]
const SW_DIM = { kelapa: [200, 300], pisang: [180, 240], bambu: [180, 260], semak: [160, 120], pandan: [170, 190] };
for (const k in SW_DIM) toLoad['sw_' + k] = `assets/extra/sw_${k}.webp?p3`;
const PLANTS = {
  lembur: [['bambu', 1230, 522, 540], ['pisang', 1640, 500, 450], ['kelapa', 2300, 372, 370], ['kelapa', 2440, 366, 335], ['pisang', 2245, 532, 285], ['pisang', 3062, 320, 245],
    ['semak', 300, 938, 110], ['semak', 1000, 940, 105], ['semak', 1900, 932, 100]],
  susur: [['pandan', 520, 938, 190], ['semak', 950, 932, 110], ['semak', 1650, 936, 110], ['pandan', 2150, 938, 180], ['semak', 2760, 934, 110], ['pandan', 3250, 942, 190]],
  pantai: [['semak', 1560, 940, 100], ['semak', 2000, 940, 100], ['pandan', 1580, 728, 170]], // pantai: pandan laut, bukan pisang
  camp: [['semak', 1226, 592, 90], ['semak', 420, 738, 90], ['pisang', 655, 472, 200], ['semak', 557, 1356, 95], ['semak', 1254, 1376, 95]],
};
function drawPlants(items, sc, v0 = -1e9, v1 = 1e9) { const L = PLANTS[sc]; if (!L) return;
  for (const [k, ix, iy, hh] of L) { const im = IMG['sw_' + k]; if (!im || ix < v0 || ix > v1) continue; const [cw, ch] = SW_DIM[k], h = hh * SS, w = h * cw / ch, x = ix * SS, y = iy * SS;
    items.push({ y, d: () => { const cf = charFilter(); ctx.save(); if (cf) ctx.filter = cf; ctx.drawImage(im, swFrame(ix) * cw, 0, cw, ch, x - w / 2, y - h, w, h); ctx.restore(); } }); } }
function swFrame(x) { return [0, 1, 2, 3, 2, 1][Math.floor(now * 4.5 - x * 0.006 + 600) % 6]; }
function lbDrawPadi(v0, v1) { const im = IMG.sw_padi; if (!im) return; const cf = charFilter(); ctx.save(); if (cf) ctx.filter = cf;
  for (const [x, y] of LB_PADI) { if (x < v0 || x > v1) continue; const h = (y < 420 ? 20 : y < 600 ? 27 : 40) , w = h * 0.75, f = swFrame(x);
    ctx.drawImage(im, f * 96, 0, 96, 128, x * SS - w / 2, y * SS - h, w, h); } ctx.restore(); }
function lemburDraw() {
  { const tg = clamp(P.x - W / 2, 0, lbWW() - W); lbCam = Math.abs(tg - lbCam) > 400 ? tg : lbCam + (tg - lbCam) * 0.12; }
  ctx.save(); ctx.translate(-Math.round(lbCam * RES) / RES, 0);
  { const k2 = IMG.lembur_siang ? IMG.lembur_siang.height / 941 : 1, a = lbCam / SS;
    drawTOD('lembur_siang', 'lembur_sore', 'lembur_malam', a * k2, 0, W / SS * k2, 941 * k2, lbCam, 0, W, H);
    const v0 = a - 40, v1 = a + W / SS + 40, rg = []; for (const r of SWAY_LEMBUR) { const x0 = Math.max(r[0], v0), x1 = Math.min(r[2], v1); if (x1 > x0) rg.push([x0, r[1], x1, r[3], r[4], r[5]]); }
    drawSway(['lembur_siang', 'lembur_sore', 'lembur_malam'], SS, rg); }
  drawWater('lembur', lbCam);
  lbDrawPadi(lbCam / SS - 40, (lbCam + W) / SS + 40);
  if (tod().malam < 0.5 && !isRaining()) drawBirds();
  const items = [];
  drawPlants(items, 'lembur', lbCam / SS - 300, (lbCam + W) / SS + 300);
  if (IMG.sw_rumput) for (const [gx, gy] of LB_GRASS) { const x = gx * SS, y = gy * SS; if (x < lbCam - 40 || x > lbCam + W + 40) continue;
    items.push({ y, d: () => { const h = 30 * campObjScale(y), w = h * 0.75, cf = charFilter(); ctx.save(); if (cf) ctx.filter = cf; ctx.drawImage(IMG.sw_rumput, swFrame(gx) * 96, 0, 96, 128, x - w / 2, y - h, w, h); ctx.restore(); } }); }
  for (const s of lbSpots()) { const x = s.x * SS, y = s.y * SS; items.push({ y, d: () => { const B = LBAHAN[s.k], im = B[2] && IMG['cp_' + B[2]]; const z = 38 * campObjScale(y), tw = Math.sin(now * 3 + s.i) * 0.5 + 0.5;
    ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(x, y, z * 0.4, z * 0.12, 0, 0, 7); ctx.fill();
    if (im) ctx.drawImage(im, x - z / 2, y - z * 0.9 + Math.sin(now * 2 + s.i) * 1, z, z); else label(B[1], x, y - z * 0.35, z * 0.8);
    drawKilau(x + z * 0.32, y - z * 0.85, s.i * 1.7); } }); }
  if (tod().malam < 0.7 && IMG.petani) { const x = LB_FARMER.x * SS, y = LB_FARMER.y * SS, tall = 92, kk = tall / 184, near = dist(P.x, P.y, x, y) < 110, cf = charFilter();
    const fr = near ? (now % 3 < 1.2 ? 2 : 3) : (now % 4 < 0.15 ? 1 : 0);
    items.push({ y, d: () => { shadow(x, y, tall * 0.17); ctx.save(); if (cf) ctx.filter = cf; ctx.drawImage(IMG.petani, fr * 112, 0, 112, 184, x - 56 * kk, y - 184 * kk, 112 * kk, 184 * kk); ctx.restore();
      if (near) label('Abah Karta', x, y - tall - 6, 11, '#ffe9b8'); else if (now % 10 < 3) speech(x, y - tall - 14, ['Wilujeng sumping!', 'Sawahna nuju héjo…', 'Cari rebung, Jang?'][Math.floor(now / 10) % 3]); } }); }
  lbLife(items);
  items.push({ y: P.y, d: () => drawPlayer(lbScale(P.y)) });
  if (tod().malam < 0.7) actMark(LB_FARMER.x * SS, (LB_FARMER.y - 150) * SS, LB_FARMER.y * SS, items); items.sort((a, b) => a.y - b.y).forEach(i => i.d());
  signPost(lbWW() - 66, 590 * SS, 'dermaga');
  ctx.restore();
  if (tod().malam > 0.5 && typeof fireflyDraw === 'function') fireflyDraw(lbCam);
  drawWind(); drawRain();
}
// masakan dari bahan Lembur (dimasak di api unggun / kuali kemah)
Object.assign(COOK, {
  rebung:   { name: 'Sayur Rebung', dur: 8, img: ['tungku_kuali', 'tungku_kuali', 'sayur_rebung', 'kastrol_gosong'], pose: [3, 3], eat: 4, use: [['rebung', 2]], kuali: 1 },
  kangkung: { name: 'Tumis Kangkung', dur: 6, img: ['tungku_kuali', 'tungku_kuali', 'tumis_kangkung', 'kastrol_gosong'], pose: [3, 3], eat: 4, use: [['kangkung', 2], ['bawang', 1]], kuali: 1 },
  genjer:   { name: 'Tumis Genjer', dur: 6, img: ['tungku_kuali', 'tungku_kuali', 'tumis_genjer', 'kastrol_gosong'], pose: [3, 3], eat: 4, use: [['genjer', 2], ['cabai', 1]], kuali: 1 },
  keong:    { name: 'Keong Bakar Pedas', dur: 7, img: ['lb_keong', 'lb_keong', 'keong_bakar', 'ikan_tusuk_gosong'], pose: [1, 2], eat: 4, use: [['keong', 3], ['cabai', 1]] },
});
const LB_COOK_FX = { rebung: [16, '🎍 Sayur rebung gurih, rasa kampung.'], kangkung: [12, '🥬 Tumis kangkung renyah, harum daun bawang.'], genjer: [14, '🌼 Tumis genjer pedas, khas sawah Sunda.'], keong: [14, '🐌 Keong bakar pedas, dicungkil pakai lidi.'] };
Object.assign(MEAL_SAY, { rebung: ['Rebungnya empuk, kuahnya gurih…', 'Rasa masakan Budhe waktu liburan dulu.'], kangkung: ['Kangkungnya masih renyah!', 'Sederhana, tapi enak banget di alam.'],
  genjer: ['Pedasnya pas, rek!', 'Genjer petik sendiri dari pinggir sawah.'], keong: ['Cungkil… sruput… mantap!', 'Abah Karta benar, keong bakar itu juara.'] });
// =====================================================================
//  ENERGI BAMBI (0–100) + CAMILAN — ala Story of Seasons: kerja menguras tenaga, makan & tidur memulihkan.
//  Energi rendah (<25): jalan lebih pelan. Habis (0): tidak kuat melempar kail. Tidur → 100.
// =====================================================================
SPR.ngemil = { w: 160, h: 257, n: 4, ax: 80, k: 2.7128 }; toLoad.b_ngemil = 'assets/bambi_hd/ngemil.webp';
const SNACK = { // id: [nama, harga, ikon (assets/camp), energi]
  kelapa: ['Kelapa Muda', 0, 'ss_kelapa', 22], pisang: ['Pisang Goreng', 3000, 'pisang_goreng', 25], balabala: ['Bala-bala', 2000, 'bala_bala', 18], teh: ['Teh Manis Hangat', 2000, 'teh_manis', 12], madu: ['Madu Hutan', 0, 'madu_toples', 35],
};
const energy = () => (G.energy === undefined ? (G.energy = 100) : G.energy);
const energyK = () => energy() <= 0 ? 0.7 : energy() < 25 ? 0.85 : 1;
const snackHave = k => k === 'madu' || k === 'kelapa' ? (campState().items[k] || 0) : ((G.snack || {})[k] || 0);
function energyAdd(n, quiet) {
  const b = energy(); G.energy = clamp(b + n, 0, 100);
  if (n < 0 && b >= 25 && G.energy < 25) toast('😮‍💨 Bambi mulai capek… makan camilan (<kbd>G</kbd>) atau istirahat (<kbd>N</kbd>).', 3800);
  if (n < 0 && b > 0 && G.energy <= 0) toast('😵 Tenaga Bambi habis! Ngemil dulu (<kbd>G</kbd>) atau tidur.', 4000);
  if (n > 0 && !quiet) popEnergy(n);
  energyHUD();
}
function energyHUD() { const e = $('hud-en'); if (!e) return; const v = Math.round(energy()); e.innerHTML = `⚡<b class="enbar"><i style="width:${v}%;background:${v < 25 ? '#e74c3c' : v < 50 ? '#f5b041' : '#58d68d'}"></i></b>`; e.title = `Energi ${v}/100 — tekan G untuk ngemil`; }
let enPops = [];
function popEnergy(n) { enPops.push({ t: 0, n }); }
function snackShop(body) {
  body.append(el('h3', {}, '🍌 Camilan (memulihkan ⚡ energi)'));
  const S = (G.snack = G.snack || {});
  for (const k of ['pisang', 'balabala', 'teh']) { const [nm, pr, im, en] = SNACK[k];
    body.append(el('div', { class: 'row' }, el('img', { src: `assets/camp/${im}.webp` }), el('div', { class: 'grow', html: `<b>${nm}</b> — ${rp(pr)} · ⚡+${en}<div class="sub">Punya: <b>${S[k] || 0}</b></div>` }),
      button('+1', '', () => { G.money -= pr; S[k] = (S[k] || 0) + 1; updateHUD(); }, G.money < pr), button(`+3 (${rp(pr * 3)})`, 'green', () => { G.money -= pr * 3; S[k] = (S[k] || 0) + 3; updateHUD(); }, G.money < pr * 3))); }
  if (PASANGAN.some(id => fHearts(id) >= 8) && !lovePartner()) { const L = LOVE(); body.append(el('h3', {}, '💐 Bunga'), el('div', { class: 'row' }, el('img', { src: 'assets/cinta/melati.webp' }), el('div', { class: 'grow', html: `<b>Seikat Melati</b> — ${rp(MELATI_PR)}<div class="sub">Untuk menyatakan perasaan ke orang yang istimewa. Punya: <b>${L.melati || 0}</b></div>` }),
    button('Beli', 'green', () => { G.money -= MELATI_PR; L.melati = (L.melati || 0) + 1; updateHUD(); sfx('coin'); toast('💐 Seikat melati harum dibungkus daun pisang.', 2600); closeMenu(); }, G.money < MELATI_PR || (L.melati || 0) >= 1))); }
}
function menuSnack() {
  openMenu('🍌 Ngemil', body => {
    body.append(el('div', { class: 'sub', html: `⚡ Energi Bambi: <b>${Math.round(energy())}/100</b>. Mancing, jalan jauh, cari bahan, dan jaga warung menguras tenaga. Tidur di tenda/rumah memulihkan penuh.` }));
    const ks = Object.keys(SNACK).filter(k => snackHave(k) > 0);
    if (!ks.length) body.append(el('div', { class: 'sub', html: '🎒 Tidak ada camilan di tas. Beli di <b>pos jaga / warung kemah</b> atau <b>Toko Bumbu</b> di pasar. Madu hutan bisa dicari di Lembur Saguling.' }));
    for (const k of ks) { const [nm, , im, en] = SNACK[k];
      body.append(el('div', { class: 'row' }, el('img', { src: `assets/camp/${im}.webp` }), el('div', { class: 'grow', html: `<b>${nm}</b> ×${snackHave(k)}<div class="sub">⚡ +${en}</div>` }),
        button('😋 Makan', 'orange', () => { closeMenu(); snackEat(k); }, energy() >= 100))); }
  });
}
let EAT = null;
function snackEat(k) {
  if (k === 'madu' || k === 'kelapa') campState().items[k]--; else G.snack[k]--;
  EAT = { k, t: 0 }; sfx('pop');
}
function eatUpdate(dt) {
  EAT.t += dt; if (Math.floor(EAT.t * 2.5) !== Math.floor((EAT.t - dt) * 2.5) && EAT.t > 0.3 && EAT.t < 2) sfx('pop', 0.4);
  if (EAT.t >= 2.4) { const [nm, , , en] = SNACK[EAT.k]; EAT = null; energyAdd(en); santaiAdd(3, '😋 Ngemil sebentar.'); toast(`😋 ${nm} — nyam! <b>⚡ +${en}</b>`, 2400); save(); }
}
function drawEat() { if (!EAT) return false; const sc = drawEat.sc || 1; drawChar('ngemil', [0, 1, 2, 1, 2, 3][Math.min(5, Math.floor(EAT.t * 2.5))], P.x, P.y, sc); return true; }
function drawEnergyPops() {
  for (const p of enPops) { p.t += 1 / 60; const a = 1 - p.t / 1.4; if (a <= 0) continue; label(`⚡ +${p.n}`, W / 2, H * 0.42 - p.t * 40, 22, `rgba(120,240,150,${a})`); }
  enPops = enPops.filter(p => p.t < 1.4);
}
// =====================================================================
//  SUSUR PANTAI CILETUH — area jelajah 3 halaman (pantai perahu · karang & kolam pasang · tebing & curug geopark),
//  masuk dari ujung kanan kampung nelayan. Ombak, curug, camar, kepiting, nelayan Mang Oyo, barang temuan & koleksi.
// =====================================================================
for (const t of ['siang', 'sore', 'malam']) toLoad['susur_' + t] = `assets/bg/susur_${t}.webp`;
Object.assign(BG_SETS, { susur: /^susur_/ });
Object.assign(LOCNAME, { susur: 'Lokasi 5 · Susur Pantai Ciletuh' });
PLACE_NAME.susur = 'Susur Pantai Ciletuh';
toLoad.oyo = 'assets/npc/oyo.webp'; toLoad.kepiting_jalan = 'assets/npc/kepiting.webp'; toLoad.camar = 'assets/npc/camar.webp';
for (const k of ['bintang', 'kelapa', 'rumput', 'cangkang', 'siput', 'pandan', 'mutiara', 'botol']) toLoad['cp_ss_' + k] = `assets/camp/ss_${k}.webp`;
const SS_W = 3529; let ssCam = 0;
const ssWW = () => SS_W * SS, ssScale = y => campScale(y) * 0.95;
const ssStand = (x, y) => { const ix = x / SS, iy = y / SS; return ix > 14 && ix < SS_W - 14 && iy > 560 && iy < 705 && !(ix > 2955 && ix < 3290 && iy < 575); };
const SS_PAGE = [[0, '🛶 Pantai Perahu', 'Perahu jukung berjajar, jaring dijemur, ombak berbuih.'], [1450, '🪸 Karang & Kolam Pasang', 'Kolam kecil di sela karang. Saat surut, banyak yang bisa ditemukan!'], [2550, '🏞️ Tebing Geopark', 'Tebing Ciletuh, curug jatuh ke laut, mercusuar tua di atasnya.']];
const ssPage = ix => ix >= 2550 ? 2 : ix >= 1450 ? 1 : 0;
const SSB = { // id: [nama, emoji, ikon, jenis] jenis: m = bahan masak/camilan (tas kemah), k = koleksi (bisa dijual ke Mang Oyo)
  kelapa: ['Kelapa Muda', '🥥', 'ss_kelapa', 'm'], pandan: ['Daun Pandan', '🌿', 'ss_pandan', 'm'], rumput: ['Rumput Laut', '🌱', 'ss_rumput', 'm'], siput: ['Siput Laut', '🐚', 'ss_siput', 'm'],
  bintang: ['Bintang Laut', '⭐', 'ss_bintang', 'k'], cangkang: ['Cangkang Triton', '🐚', 'ss_cangkang', 'k'], mutiara: ['Mutiara', '⚪', 'ss_mutiara', 'k'], botol: ['Botol Pesan', '🍾', 'ss_botol', 'k'],
};
const SS_PRICE = { bintang: 8000, cangkang: 15000, mutiara: 60000 };
const SS_PTS = [[150, 552, 0], [420, 548, 0], [700, 552, 0], [980, 550, 0], [1250, 552, 0], [300, 716, 0], [800, 712, 0], [1200, 718, 0],
  [1540, 550, 1], [1720, 548, 1], [1900, 552, 1], [2080, 548, 1], [2280, 552, 1], [2450, 550, 1], [1650, 716, 1], [2050, 712, 1], [2400, 716, 1],
  [2620, 548, 2], [2820, 552, 2], [3000, 585, 2], [3350, 560, 2], [2700, 716, 2], [3100, 712, 2], [3420, 716, 2]];
const SS_KIND = [['kelapa', 'kelapa', 'pandan', 'siput', 'bintang', 'rumput'], ['rumput', 'rumput', 'siput', 'siput', 'bintang', 'cangkang'], ['pandan', 'pandan', 'kelapa', 'rumput', 'cangkang', 'siput']];
function ssToday() { if (!G.susur || G.susur.day !== G.day) G.susur = { day: G.day, done: [], gift: false, seen: (G.susur && G.susur.seen) || 0, n: (G.susur && G.susur.n) || 0 }; return G.susur; }
const ssKol = () => (G.koleksi = G.koleksi || {});
function ssSpots() {
  const T = ssToday(), surut = !pasang();
  const out = SS_PTS.map(([x, y, pg], i) => ({ i, x, y, pg, k: SS_KIND[pg][Math.floor(hash01(G.day * 3.7 + i * 2.3) * 6)], on: hash01(G.day * 9.1 + i * 4.9) < (pg === 1 ? (surut ? 0.55 : 0.15) : 0.3) }));
  if (hash01(G.day * 2.71) < 0.18) out.push({ i: 90, x: 600 + Math.floor(hash01(G.day * 5.3) * 2400), y: 552, pg: 0, k: 'botol', on: true }); // botol pesan terdampar
  if (surut && hash01(G.day * 6.13) < 0.06) out.push({ i: 91, x: 1960, y: 548, pg: 1, k: 'mutiara', on: true }); // mutiara sangat langka, hanya saat surut
  return out.filter(s => s.on && !T.done.includes(s.i));
}
const SS_BOTOL = [['📜 "Kalau air surut sore hari, kolam karang penuh harta. — Pak Engkos, 1998"', 0], ['📜 "Untuk siapa pun yang menemukan ini: hidup itu seperti ombak, datang dan pergi. Nikmati saja."', 0],
  ['📜 Peta kecil bergambar ikan di dekat curug… "Ikan besar suka bersembunyi di bawah air terjun."', 0], ['📜 Ada uang lama terselip di dalam botol!', 15000], ['📜 "Semoga kamu menemukan tempat untuk pulang." Ditulis tangan, tintanya luntur.', 0],
  ['📜 Surat anak SD: "Aku mau jadi nelayan kayak Bapak." Bambi tersenyum.', 0], ['📜 Kupon lama Saung Seafood… masih bisa dipakai? Abah Odo pasti tertawa.', 10000]];
function ssOpenBottle() { const K = ssKol(); K.botolBaca = (K.botolBaca || 0) + 1; const [txt, rp0] = SS_BOTOL[(K.botolBaca - 1) % SS_BOTOL.length];
  if (rp0) G.money += rp0; santaiAdd(6, '🍾 Membaca pesan dalam botol.');
  openMenu('🍾 Pesan dalam Botol', body => { body.append(el('div', { html: `<i>${txt}</i>${rp0 ? `<div class="dlg-req">💰 +${rp(rp0)}</div>` : ''}` })); body.append(el('div', { class: 'big-actions' }, button('Simpan di koleksi', 'green', closeMenu))); }); }
// nelayan lokal Mang Oyo (NPC latar ramah): tips + jual koleksi + hadiah ikan asin/siput
const SS_OYO = { x: 1080, y: 556 };
const OYO_TIPS = ['Kalau air surut, kolam karang di sebelah sana penuh siput sama bintang laut, Jang.', 'Rumput laut enak dibikin sup. Bilas dulu sampai bersih, ya.',
  'Kelapa muda paling seger diminum siang-siang. Langsung segar lagi badan!', 'Konon ada mutiara di kolam karang. Abah mah belum pernah nemu, hehe.',
  'Botol terdampar kadang ada pesannya. Baca, siapa tahu jodoh… eh, rezeki!', 'Camar terbang rendah tandanya ikan lagi banyak di pinggir.', 'Jangan ambil karang hidup, ya. Itu rumah ikan.'];
function ssOyoTalk() {
  const T = ssToday(), K = ssKol(), C = campState(); T.oyo = (T.oyo || 0) + 1; let extra = '';
  if (!T.gift) { T.gift = true; const k = ['siput', 'rumput', 'kelapa'][G.day % 3]; C.items[k] = (C.items[k] || 0) + 2; extra = `<div class="dlg-req">🎁 Mang Oyo memberi ${SSB[k][1]} 2 ${SSB[k][0]}</div>`; sfx('pop'); }
  openMenu('🎣 Mang Oyo (nelayan Ciletuh)', body => {
    body.append(el('div', { class: 'row' }, el('div', { style: 'width:64px;height:96px;flex:none;background:url(assets/npc/oyo.webp) -' + ((T.oyo % 2 ? 2 : 3) * 64) + 'px 0/256px 105px no-repeat' }), el('div', { class: 'grow', html: `<i>"${OYO_TIPS[(G.day + T.oyo) % OYO_TIPS.length]}"</i>${extra}` })));
    if (lovePartner() && !LOVE().kalung) body.append(el('h3', {}, '💍 Pesan perhiasan kerang'), el('div', { class: 'row' }, el('img', { src: 'assets/cinta/kalung.webp' }), el('div', { class: 'grow', html: `<b>Kalung Mutiara Ciletuh</b> — 1 mutiara + ${rp(KALUNG_PR)}<div class="sub">"Mutiara dari laut sendiri, dironce tangan. Buat yang mau melamar, Jang?" · mutiara: <b>${K.mutiara || 0}</b> (dapat dari menyelam)</div>` }),
      button('Pesan', 'green', () => { K.mutiara--; G.money -= KALUNG_PR; LOVE().kalung = G.day; updateHUD(); closeMenu(); sfx('sparkle'); toast('💍 <b>Kalung Mutiara Ciletuh</b> jadi! Disimpan baik-baik di kotak kayu kecil.', 4500); save(); }, !(K.mutiara > 0) || G.money < KALUNG_PR)));
    const sell = Object.keys(SS_PRICE).filter(k => K[k] > 0);
    if (sell.length) { body.append(el('h3', {}, '🐚 Jual temuan ke pengepul kerajinan')); for (const k of sell) body.append(el('div', { class: 'row' }, el('img', { src: `assets/camp/${SSB[k][2]}.webp` }), el('div', { class: 'grow', html: `<b>${SSB[k][0]}</b> ×${K[k]} · ${rp(SS_PRICE[k])}/buah` }),
      button('Jual 1', 'green', () => { K[k]--; G.money += SS_PRICE[k]; updateHUD(); toast(`💰 +${rp(SS_PRICE[k])}`, 1600); }))); }
    if (K.botol > 0) body.append(el('div', { class: 'row' }, el('img', { src: 'assets/camp/ss_botol.webp' }), el('div', { class: 'grow', html: `<b>Botol Pesan</b> ×${K.botol} belum dibaca` }), button('📜 Baca', 'orange', () => { K.botol--; closeMenu(); setTimeout(ssOpenBottle, 60); })));
    body.append(el('div', { class: 'big-actions' }, button('Hatur nuhun, Mang!', 'green', closeMenu)));
  });
}
// hewan & suasana
const SS_CRABS = [[500, 690], [1150, 575], [1820, 690], [2350, 580], [2900, 690], [3300, 580]].map(([x, y], i) => ({ x0: x, x, y, ph: i * 1.7, flee: 0 }));
const SS_GULLS = Array.from({ length: 5 }, (_, i) => ({ y: 60 + i * 28, sp: 40 + i * 9, off: i * 900, dir: i % 2 ? -1 : 1 }));
const SS_SPRAY = [[1470, 300], [1850, 250], [2060, 240], [2850, 450], [2560, 330]];
const SWAY_SUSUR = [[0, 0, 430, 470, 'bottom', 1.4], [1100, 0, 1470, 380, 'bottom', 1.4], [2200, 0, 2430, 370, 'bottom', 1.4], [2420, 100, 2570, 410, 'bottom', 1.1], [3370, 150, 3529, 470, 'bottom', 1.1], [0, 700, 3529, 941, 'bottom', 1.1]];
function susurUpdate(dt) {
  ambientUpdate(dt, 'susur'); windUpdate(dt, 'leaf');
  { const c = Math.floor(now / 3.2); if (ssToday().wc !== c) { ssToday().wc = c; sfx('wave', 0.6); const [sx, sy] = SS_SPRAY[c % SS_SPRAY.length]; amb.fx.push({ kind: 'splash', x: sx * SS, y: sy * SS, s: 0.9, t: 0, a: 0.85 }); } }
  for (const c of SS_CRABS) { const d = Math.abs(P.x - c.x * SS) < 90 && Math.abs(P.y - c.y * SS) < 60; if (d) c.flee = 1.2; c.flee = Math.max(0, c.flee - dt);
    c.x += (c.flee > 0 ? Math.sign(c.x * SS - P.x || 1) * 140 : Math.sin(now * 0.8 + c.ph) * 18) * dt; c.x = clamp(c.x, c.x0 - 260, c.x0 + 260); }
  if (menuOpen) return;
  walkUpdate(dt, 170, ssStand, ssScale);
  advanceTime(dt * 1.2);
  const ix = P.x / SS, T = ssToday(), pg = ssPage(ix);
  if (T.page !== pg) { T.page = pg; const L = SS_PAGE[pg]; toast(`<b>${L[1]}</b> — ${L[2]}${pg === 1 ? (pasang() ? ' <i>(air sedang pasang)</i>' : ' <b>(air surut!)</b>') + '<br>🤿 Cari papan <b>SNORKEL</b> di tepi air untuk menyelam.' : pg === 0 ? '<br>➡️ Terus ke kanan: karang & tempat <b>snorkeling</b>.' : ''}`, 4200); if (!(T.seen & (1 << pg))) { T.seen |= 1 << pg; gainXp(10, 'menjelajah ' + L[1]); } }
  if (ix < 40) { hint('<kbd>E</kbd> / terus ke kiri → kembali ke <b>kampung nelayan</b>'); if (hit('e') || ix < 22) goto('pantai', () => { advanceTime(5); P.x = 2440 * SS; P.y = 600 * SS; P.dir = 'left'; }); return; }
  if (pasCheck('susur')) return;
  if (dist(P.x, P.y, SS_OYO.x * SS, SS_OYO.y * SS) < 60 && tod().malam < 0.7) { hint('<kbd>E</kbd> 🎣 Ngobrol dengan Mang Oyo'); if (hit('e')) ssOyoTalk(); return; }
  if (dist(P.x, P.y, SL_ENTRY[0] * SS, SL_ENTRY[1] * SS) < 62) { hint('<kbd>E</kbd> 🤿 Snorkeling: menyelam di karang Ciletuh'); if (hit('e')) menuSelam(); return; }
  if (Math.abs(ix - 3290) < 70 && P.y / SS < 600) { hint('<kbd>E</kbd> 🪑 Duduk di bangku, menikmati curug & laut'); if (hit('e')) { advanceTime(20); energyAdd(8); santaiAdd(12, '🏞️ Duduk di bangku tebing, memandangi curug jatuh ke laut.'); toast('🏞️ Angin laut, suara curug, mercusuar tua… Bambi menarik napas panjang. <b>⚡+8</b>', 3600); } return; }
  const s = ssSpots().map(s => ({ ...s, d: dist(P.x, P.y, s.x * SS, s.y * SS) })).sort((a, b) => a.d - b.d)[0];
  if (s && s.d < 54) { const B = SSB[s.k]; hint(`<kbd>E</kbd> Ambil ${B[1]} ${B[0]}`);
    if (hit('e')) { const n = s.k === 'siput' ? 1 + (hash01(G.day + s.i * 5) < 0.5 ? 1 : 0) : s.k === 'rumput' && hash01(G.day + s.i) < 0.2 ? 2 : 1; if (B[3] === 'm') { const C = campState(); C.items[s.k] = (C.items[s.k] || 0) + n; } else { const K = ssKol(); K[s.k] = (K[s.k] || 0) + n; if (s.k === 'mutiara') statAdd('mutiara', n); }
      T.done.push(s.i); T.n = (T.n || 0) + n; sfx('pop'); santaiAdd(2, '🐚 Menyusuri pantai, memungut temuan.'); energyAdd(-2);
      pickGot(`assets/camp/${B[2]}.webp`, n); toast(`${icoH(`assets/camp/${B[2]}.webp`)} +${n} <b>${B[0]}</b>${s.k === 'mutiara' ? ' · <b>SANGAT LANGKA!</b> ✨' : s.k === 'botol' ? ' · bacakan di Mang Oyo / menu koleksi' : ''}`, 2800); }
    return; }
  hint(null);
}
function susurDraw() {
  { const tg = clamp(P.x - W / 2, 0, ssWW() - W); ssCam = Math.abs(tg - ssCam) > 400 ? tg : ssCam + (tg - ssCam) * 0.12; }
  ctx.save(); ctx.translate(-Math.round(ssCam * RES) / RES, 0);
  { const k2 = IMG.susur_siang ? IMG.susur_siang.height / 941 : 1, a = ssCam / SS;
    drawTOD('susur_siang', 'susur_sore', 'susur_malam', a * k2, 0, W / SS * k2, 941 * k2, ssCam, 0, W, H);
    const v0 = a - 40, v1 = a + W / SS + 40, rg = []; for (const r of SWAY_SUSUR) { const x0 = Math.max(r[0], v0), x1 = Math.min(r[2], v1); if (x1 > x0) rg.push([x0, r[1], x1, r[3], r[4], r[5]]); }
    drawSway(['susur_siang', 'susur_sore', 'susur_malam'], SS, rg); }
  drawWater('susur', ssCam);
  if (ssCam + W > 3100 * SS) drawFalls(3222, 3292, 150, 445, x => x * SS, y => y * SS, SS); // curug jatuh ke laut
  // buih ombak menyapu pantai (garis putih bergerak)
  if (IMG.fx_buih) { const t = tod(), a0 = 0.8 * (1 - t.malam * 0.5); for (let i = 0; i < 9; i++) { const x = i * 165 + 20, ph = (now * 0.3 + i * 0.37) % 1, y = 300 + Math.sin(ph * Math.PI) * 18, f = Math.min(3, Math.floor(ph * 4));
    if ((x + 180) * SS < ssCam || x * SS > ssCam + W) continue; ctx.save(); ctx.globalAlpha = a0 * Math.sin(ph * Math.PI); ctx.drawImage(IMG.fx_buih, 0, f * 40, 400, 40, x * SS, y * SS - 6, 150 * SS, 15 * SS); ctx.restore(); } }
  // camar
  if (tod().malam < 0.6 && IMG.camar) for (const g of SS_GULLS) { const span = SS_W + 400, xx = ((now * g.sp + g.off) % span) - 200, x = (g.dir > 0 ? xx : SS_W - xx) * SS, y = (g.y + Math.sin(now * 1.3 + g.off) * 10) * SS, f = Math.floor(now * 7 + g.off) % 4, w = 34, h = 22;
    if (x < ssCam - 40 || x > ssCam + W + 40) continue; ctx.save(); ctx.translate(x, y); if (g.dir < 0) ctx.scale(-1, 1); ctx.drawImage(IMG.camar, f * 112, 0, 112, 72, -w / 2, -h / 2, w, h); ctx.restore(); }
  const items = [], cf = charFilter(); drawPlants(items, 'susur', ssCam / SS - 300, (ssCam + W) / SS + 300);
  for (const s of ssSpots()) { const x = s.x * SS, y = s.y * SS; items.push({ y, d: () => { const im = IMG['cp_' + SSB[s.k][2]], z = 42 * campObjScale(y), tw = Math.sin(now * 3 + s.i) * 0.5 + 0.5;
    ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(x, y, z * 0.4, z * 0.12, 0, 0, 7); ctx.fill(); if (im) ctx.drawImage(im, x - z / 2, y - z * 0.9 + Math.sin(now * 2 + s.i), z, z);
    drawKilau(x + z * 0.32, y - z * 0.85, s.i * 1.7); } }); }
  if (IMG.kepiting_jalan && tod().malam < 0.85) for (const c of SS_CRABS) { const x = c.x * SS, y = c.y * SS, f = c.flee > 0 ? Math.floor(now * 14) % 3 : (Math.floor(now * 4 + c.ph) % 8 === 0 ? 3 : Math.floor(now * 5 + c.ph) % 3), w = 36, h = 27;
    items.push({ y, d: () => { ctx.save(); if (cf) ctx.filter = cf; ctx.drawImage(IMG.kepiting_jalan, f * 96, 0, 96, 72, x - w / 2, y - h, w, h); ctx.restore(); } }); }
  if (tod().malam < 0.7 && IMG.oyo) { const x = SS_OYO.x * SS, y = SS_OYO.y * SS, tall = 92, kk = tall / 184, near = dist(P.x, P.y, x, y) < 110, fr = near ? (now % 3 < 1.2 ? 2 : 3) : (now % 4 < 0.15 ? 1 : 0);
    items.push({ y, d: () => { shadow(x, y, tall * 0.17); ctx.save(); if (cf) ctx.filter = cf; ctx.drawImage(IMG.oyo, fr * 112, 0, 112, 184, x - 56 * kk, y - 184 * kk, 112 * kk, 184 * kk); ctx.restore();
      if (near) label('Mang Oyo', x, y - tall - 6, 11, '#ffe9b8'); else if (now % 11 < 3) speech(x, y - tall - 14, ['Ombakna nuju alus!', 'Milarian kerang, Jang?', 'Lauk nuju seueur…'][Math.floor(now / 11) % 3]); } }); }
  pasDraw('susur', items, cf);
  items.push({ y: P.y, d: () => drawPlayer(ssScale(P.y)) });
  items.push({ y: 562 * SS, d: () => signPost(66, 562 * SS, 'kampung') }, { y: 566 * SS, d: () => signPost((SL_ENTRY[0] - 46) * SS, 566 * SS, 'selam') }); // papan ikut urutan kedalaman (dulu menutupi Bambi)
  if (tod().malam < 0.7) actMark(SS_OYO.x * SS, (SS_OYO.y - 150) * SS, SS_OYO.y * SS, items); actMark((SL_ENTRY[0] - 46) * SS, (566 - 120) * SS, SL_ENTRY[1] * SS, items); actMark(3290 * SS, 500 * SS, 585 * SS, items); items.sort((a, b) => a.y - b.y).forEach(i => i.d());
  ctx.restore();
  drawWind(); drawRain();
}
Object.assign(COOK, {
  rumput: { name: 'Sup Rumput Laut', dur: 8, img: ['tungku_kuali', 'tungku_kuali', 'ss_rumput', 'kastrol_gosong'], pose: [3, 3], eat: 4, use: [['rumput', 2]], kuali: 1 },
  siput:  { name: 'Siput Laut Bakar', dur: 7, img: ['ss_siput', 'ss_siput', 'ss_siput', 'ikan_tusuk_gosong'], pose: [1, 2], eat: 4, use: [['siput', 3]] },
});
Object.assign(LB_COOK_FX, { rumput: [14, '🌱 Sup rumput laut hangat, rasa laut Ciletuh.'], siput: [12, '🐚 Siput laut bakar, dicungkil satu-satu.'] });
Object.assign(LBAHAN, { rumput: ['Rumput Laut', '🌱', 'ss_rumput', 0], siput: ['Siput Laut', '🐚', 'ss_siput', 0], kelapa: ['Kelapa Muda', '🥥', 'ss_kelapa', 0], pandan: ['Daun Pandan', '🌿', 'ss_pandan', 0] });
// =====================================================================
//  MENYELAM / SNORKELING CILETUH — layar samping bawah laut 3 bagian (dangkal · dinding karang & gua · bangkai perahu).
//  Masuk dari papan SNORKEL di Susur Pantai (halaman karang). Oksigen, temuan, hewan laut, tanaman bergoyang.
// =====================================================================
toLoad.selam_bg = 'assets/bg/selam.webp';
Object.assign(BG_SETS, { selam: /^selam_bg$/ });
PLACE_NAME.selam = 'Bawah Laut Ciletuh';
toLoad.selam_bambi = 'assets/npc/selam_bambi.webp?s3'; toLoad.penyu = 'assets/npc/penyu.webp'; toLoad.ubur = 'assets/npc/ubur.webp'; toLoad.ikan_belang = 'assets/npc/ikan_belang.webp';
for (const k of ['kelp', 'lamun', 'anemon']) toLoad['uwsw_' + k] = `assets/uw/sw_${k}.webp`;
for (const k of ['kerang', 'teripang', 'koin', 'peti', 'sampah', 'masker', 'fin', 'bulubabi']) toLoad['cp_sl_' + k] = `assets/camp/sl_${k}.webp`;
Object.assign(SSB, { kerang: ['Cangkang Kerang', '🐚', 'sl_kerang', 'k'], teripang: ['Teripang', '🥒', 'sl_teripang', 'k'], koin: ['Koin Kuno', '🪙', 'sl_koin', 'k'], sampah: ['Sampah Plastik', '🧴', 'sl_sampah', 'k'] });
Object.assign(SS_PRICE, { kerang: 4000, teripang: 12000, koin: 25000, sampah: 2000 });
const SL_W = 3529, SL_FARE = 20000, SL_OWN = 150000, SL_ENTRY = [1810, 568];
const SL = { bag: [], o2: 100, vx: 0, vy: 0, face: 1, gasp: 0, sting: 0, bub: 0, bubs: [], zone: -1, warn: 0, cam: 0, snow: [] };
const slWW = () => SL_W * SS;
const SL_ZONE = [[0, '🏝️ Perairan Dangkal', 'Pasir putih & karang kecil. Air jernih, cahaya matahari menembus.'], [1650, '🪸 Dinding Karang', 'Karang warna-warni, ada gua kecil… sepertinya ada yang bersembunyi.'], [2650, '⚓ Bangkai Perahu Tua', 'Perairan lebih dalam. Perahu nelayan tua tenggelam di sini.']];
const slZone = ix => ix >= 2650 ? 2 : ix >= 1650 ? 1 : 0;
function slState() { const o = G.selam = G.selam || { own: false, sewa: -1, n: 0, seen: 0, peti: -1 }; if (o.day !== G.day) { o.day = G.day; o.done = []; o.lob = false; } return o; }
const SL_PTS = [[300, 800, 0], [620, 838, 0], [900, 792, 0], [1180, 830, 0], [1450, 800, 0], [480, 760, 0], [1320, 760, 0],
  [1800, 640, 1], [1960, 470, 1], [2130, 300, 1], [2350, 420, 1], [2480, 620, 1], [2250, 735, 1], [2560, 790, 1],
  [2780, 770, 2], [2950, 650, 2], [3150, 705, 2], [3350, 790, 2], [3460, 690, 2]];
const SL_KIND = [['kerang', 'teripang', 'teripang', 'kerang', 'kerang'], ['kerang', 'kerang', 'teripang', 'kerang', 'teripang'], ['koin', 'kerang', 'koin', 'teripang', 'kerang']];
const SL_URCHIN = [[760, 858], [1700, 805], [2050, 700], [2610, 822], [3250, 852]];
const SL_PETI = [3080, 600], SL_CAVE = [2218, 548];
function slSpots() {
  const T = slState(), out = SL_PTS.map(([x, y, z], i) => ({ i, x, y, z, k: SL_KIND[z][Math.floor(hash01(G.day * 4.3 + i * 1.9) * 5)], on: hash01(G.day * 7.7 + i * 3.1) < 0.4 }));
  for (let j = 0; j < 3; j++) if (hash01(G.day * 1.3 + j * 8.1) < 0.7) out.push({ i: 50 + j, k: 'sampah', on: true, drift: j, x: 400 + hash01(G.day * 3.3 + j) * 2700, y: 260 + j * 130 });
  if (T.peti !== Math.floor(G.day / 7)) out.push({ i: 60, k: 'peti', on: true, x: SL_PETI[0], y: SL_PETI[1] });
  return out.filter(s => s.on && !T.done.includes(s.i)).map(s => s.drift === undefined ? s : { ...s, x: s.x + Math.sin(now * 0.25 + s.drift * 2) * 60, y: s.y + Math.sin(now * 0.6 + s.drift) * 14 });
}
// hewan laut
const SL_SCHOOL = [{ cx: 700, cy: 450, ax: 420, ay: 120, sp: 0.11, ph: 0, fx: 0, fy: 0 }, { cx: 2150, cy: 230, ax: 380, ay: 90, sp: 0.09, ph: 2, fx: 0, fy: 0 }, { cx: 3000, cy: 420, ax: 300, ay: 110, sp: 0.1, ph: 4, fx: 0, fy: 0 }];
const SL_FISHO = Array.from({ length: 7 }, (_, i) => [Math.cos(i * 2.4) * (30 + i * 9), Math.sin(i * 2.4) * (16 + i * 5), i * 0.7]);
const SL_BIG = [['kakatua', 560, 26, 95], ['baronang', 330, -22, 80], ['kerapu', 640, 14, 115], ['kuwe', 420, 34, 110], ['kakatua', 300, -30, 85]].map(([k, y, sp, w], i) => ({ k, y, sp, w, off: i * 1300 }));
const SL_JELLY = [[2500, 300], [2900, 200], [3300, 380], [1500, 250]].map(([x, y], i) => ({ x0: x, y0: y, ph: i * 1.9 }));
const SL_PLANT = [['kelp', 120, 845, 300], ['kelp', 1380, 840, 260], ['kelp', 1620, 850, 320], ['kelp', 2700, 850, 280], ['kelp', 3020, 845, 330], ['kelp', 3450, 850, 300],
  ['lamun', 260, 850, 90], ['lamun', 700, 870, 80], ['lamun', 1050, 860, 95], ['lamun', 1560, 870, 85], ['lamun', 2600, 880, 80], ['anemon', 1900, 700, 90], ['anemon', 2430, 570, 80], ['anemon', 3200, 760, 85]];
const SL_FRONT = [['kelp', 520, 960, 380], ['kelp', 2300, 975, 420], ['lamun', 1800, 960, 130], ['kelp', 3300, 965, 400]];
function menuSelam() {
  const T = slState(), m = G.minute, ok = m >= 7 * 60 && m < 16 * 60 + 30, paid = T.own || T.sewa === G.day;
  openMenu('🤿 Snorkeling Ciletuh', body => {
    body.append(el('div', { class: 'row' }, el('img', { src: 'assets/camp/sl_masker.webp', style: 'width:64px;height:64px' }), el('div', { class: 'grow', html: 'Berenang di antara karang Ciletuh: cari <b>kerang mutiara, teripang, koin kuno</b>, pungut sampah plastik, lihat penyu & ikan karang. Napas terbatas, naik ke permukaan untuk ambil napas.' })));
    body.append(el('div', { style: 'background:#eaf7ff;border:2px solid #7cc4ea;border-radius:8px;padding:6px 10px;margin:6px 0;line-height:1.55', html:
      '<b>📖 Cara main</b><br>🎒 Temuan masuk <b>tas selam</b>, baru aman setelah naik ke darat<br>🛟 Napas habis = pingsan, diselamatkan penjaga pantai: <b>isi tas hilang</b> & bangun sore/besok pagi<br>⬅️➡️⬆️⬇️ / WASD : berenang ke segala arah · <kbd>Shift</kbd> : cepat (oksigen boros)<br>🫧 <b>Oksigen</b> (kanan atas) berkurang di bawah air → berenang ke <b>atas</b> sampai permukaan untuk ambil napas<br>✨ Dekati benda berkilau, tekan <kbd>E</kbd> untuk mengambil<br>⚠️ Hindari <b>bulu babi</b> (bola ungu berduri) & <b>ubur-ubur</b><br>🏖️ Pulang: naik ke permukaan di <b>ujung kiri</b>, tekan <kbd>E</kbd> / <kbd>Q</kbd>' }));
    if (!ok) { body.append(el('div', { class: 'sub', html: '⏰ Snorkeling buka <b>07:00–16:30</b> (air jernih & aman).' })); return; }
    if (isRaining()) { body.append(el('div', { class: 'sub', html: '🌧️ Hujan, ombak keruh & berbahaya. Coba lagi kalau cerah.' })); return; }
    if ((G.energy ?? 100) < 12) { body.append(el('div', { class: 'sub', html: '⚡ Bambi terlalu capek untuk berenang. Ngemil atau istirahat dulu.' })); return; }
    const go = () => { closeMenu(); energyAdd(-5, true); sfx('splash'); goto('selam', () => { P.x = 150 * SS; P.y = 70 * SS; SL.help = 12; SL.bag = []; SL.vx = SL.vy = 0; SL.o2 = 100; SL.face = 1; SL.zone = -1; SL.gasp = 0;
      if (!(T.n > 0) && !T.tut) { T.tut = 1; setTimeout(() => toast('🤿 <b>Tahan napas!</b> Bar 🫧 oksigen berkurang di bawah air. Naik ke permukaan untuk ambil napas. Dekati temuan lalu tekan <kbd>E</kbd>. Hati-hati bulu babi & ubur-ubur.', 7000), 700); } }); };
    if (paid) body.append(el('div', { class: 'big-actions' }, button(T.own ? '🤿 Pakai alat sendiri, nyebur!' : '🤿 Nyebur lagi (sudah sewa hari ini)', 'green', go)));
    else body.append(el('div', { class: 'big-actions' }, button(`🤿 Sewa masker & fin (${rp(SL_FARE)}/hari)`, 'green', () => { G.money -= SL_FARE; T.sewa = G.day; updateHUD(); go(); }, G.money < SL_FARE)));
    if (!T.own) body.append(el('div', { class: 'row' }, el('img', { src: 'assets/camp/sl_fin.webp', style: 'width:48px;height:48px' }), el('div', { class: 'grow', html: `<b>Beli set selam sendiri</b> · ${rp(SL_OWN)}<div class="sub">Tidak perlu sewa lagi, berenang 20% lebih cepat & napas lebih panjang.</div>` }),
      button('Beli', 'orange', () => { G.money -= SL_OWN; T.own = true; updateHUD(); sfx('coin'); toast('🤿 Set selam sendiri! Masker & fin kuning siap dipakai.', 3000); closeMenu(); setTimeout(menuSelam, 80); }, G.money < SL_OWN)));
  });
}
function slBagSave() { const K = ssKol(); let cash = 0, nk = 0;
  for (const b of SL.bag) { if (b.k === 'cash') { cash += b.n; G.money += b.n; } else if (b.k === 'lobster') { if (G.cooler.length < coolerMax()) G.cooler.push(b.f); else toast('🧊 Cooler penuh, lobster dilepas lagi.', 2400); } else { K[b.k] = (K[b.k] || 0) + b.n; nk += b.n; if (b.k === 'mutiara' || b.k === 'sampah') statAdd(b.k, b.n); } if (b.k !== 'cash') statAdd('selam', b.n); }
  const n = SL.bag.length; SL.bag = []; if (n) updateHUD(); return n; }
function slExit(why) { const n = slBagSave(); if (why && n) why += ` · 🎒 isi tas selam (${n}) tersimpan`; sfx('splash'); goto('susur', () => { P.x = SL_ENTRY[0] * SS; P.y = (SL_ENTRY[1] + 20) * SS; P.dir = 'down'; if (why) toast(why, 3600); }); }
function slCollect(s) {
  const T = slState(), K = ssKol(); let msg = '', src = `assets/camp/${s.k === 'peti' ? 'sl_peti' : SSB[s.k][2]}.webp`;
  if (s.k === 'kerang') { if (hash01(G.day * 2.9 + s.i * 7.3) < 0.18) { SL.bag.push({ k: 'mutiara', n: 1 }); src = 'assets/camp/ss_mutiara.webp'; msg = '🐚 Kerang dibuka… ada <b>MUTIARA</b>! ✨'; sfx('sparkle'); } else { SL.bag.push({ k: 'kerang', n: 1 }); msg = '🐚 +1 <b>Cangkang Kerang</b> (mutiaranya belum ada)'; } }
  else if (s.k === 'peti') { T.peti = Math.floor(G.day / 7); const cash = 40000 + Math.floor(hash01(G.day * 5.1) * 7) * 10000; SL.bag.push({ k: 'cash', n: cash }, { k: 'koin', n: 2 }); msg = `🧰 <b>Peti tua di bangkai perahu!</b> Isinya ${rp(cash)} & 2 Koin Kuno`; sfx('legend'); gainXp(30, 'peti harta'); updateHUD(); }
  else { SL.bag.push({ k: s.k, n: 1 }); msg = s.k === 'sampah' ? '🧴 Sampah plastik dipungut. Laut jadi lebih bersih! (setor ke Mang Oyo)' : `${SSB[s.k][1]} +1 <b>${SSB[s.k][0]}</b>`; }
  T.done.push(s.i); T.n = (T.n || 0) + 1; if (s.k !== 'peti') { sfx('pop'); gainXp(4, 'temuan bawah laut'); } santaiAdd(2, '🤿 Menyelam di karang Ciletuh.');
  pickGot(src, 1); toast(`${icoH(src)} ${msg} <span style="opacity:.8">(masuk tas selam, aman setelah naik ke darat)</span>`, 3000);
}
SPK.j = { name: 'Kang Rahmat (penjaga pantai)', face: 'assets/npc/balawista_potret.webp' };
function slRescue() {
  const T = slState(), lost = SL.bag.filter(b => b.k !== 'cash').length, peti = SL.bag.some(b => b.k === 'cash'); SL.bag = []; SL.vx = SL.vy = 0; SL.o2 = 100;
  if (peti) T.done = T.done.filter(i => i !== 60); // peti tenggelam lagi, bisa dicari lagi lain kali
  T.rescueN = (T.rescueN || 0) + 1; const first = T.rescueN === 1, late = G.minute >= 14 * 60;
  sfx('lose'); hint(null);
  goto('susur', () => {
    if (late) { G.day++; G.minute = 6 * 60 + 30; G.servedToday = false; resto.S = null; rollDay(); G.energy = 55; } else { G.minute = 18 * 60 + 30; G.energy = Math.max(25, Math.min(G.energy ?? 50, 40)); }
    P.x = SL_ENTRY[0] * SS; P.y = (SL_ENTRY[1] + 24) * SS; P.dir = 'down'; updateHUD();
    setTimeout(() => {
      const ov = el('div', { class: 'meal-cg' }); ov.innerHTML = '<img src="assets/extra/selamat_pantai.webp" alt=""><div class="meal-title">🛟 Diselamatkan Penjaga Pantai</div>'; $('wrap').append(ov);
      const L = first ? [
        ['n', 0, 'Dada terasa sesak… pandangan Bambi menggelap. Gelembung terakhir naik ke permukaan.'],
        ['n', 0, 'PRIIIT! Suara peluit. Sebuah pelampung merah meluncur, lalu sepasang tangan kuat menarik Bambi ke atas.'],
        ['j', 2, 'Kang! Kang! Napas, napas… Alhamdulillah, sadar oge!'],
        ['b', 2, 'Uhuk… uhuk… Aku… tadi pingsan, ya, Kang?'],
        ['j', 0, 'Muhun. Kalau oksigen sudah tipis, naik atuh, jangan maksa. Laut mah sabar, nanti juga masih ada kerangnya.'],
        ['b', 1, 'Iya, Kang… tas selamku hilang semua. Tapi aku masih hidup, itu yang penting.'],
        ['j', 1, 'Nah, eta pinter. Sok, minum teh haneut heula. ' + (late ? 'Tidur di pos jaga saja malam ini, besok pagi baru jalan.' : 'Istirahat dulu sampai sore, nya.')],
      ] : [
        ['n', 0, ['PRIIIT! Lagi-lagi peluit Kang Rahmat yang menyelamatkan Bambi.', 'Pelampung merah, tangan kuat, pasir hangat… Bambi tersadar di bawah menara jaga lagi.', 'Bambi membuka mata. Wajah Kang Rahmat yang cemas sudah ada di atasnya.'][T.rescueN % 3]],
        ['j', [2, 0, 1][T.rescueN % 3], ['Aduh, Kang Bambi… da ari oksigen tipis teh naik! Sudah dua kali ini.', 'Laut Ciletuh mah indah, tapi jangan sampai lupa napas, Kang.', 'Hehe, untung Akang lagi jaga. Lain kali perhatikan bar napasnya, nya.'][T.rescueN % 3]],
        ['b', 1, ['Maaf, Kang… keasyikan lihat penyu.', 'Siap, Kang. Kapok… sampai besok.', 'Terima kasih, Kang. Tehnya enak.'][T.rescueN % 3]],
      ];
      narrate('🛟 Diselamatkan', L, () => { ov.remove(); document.body.classList.remove('scene-mode'); G.buff = G.buff || {}; G.buff.hangat = G.day; santaiAdd(4, '🍵 Teh hangat dari penjaga pantai.');
        toast(`🛟 Selamat! ${lost ? `<b>${lost} temuan</b> di tas selam hilang` : 'Tas selam memang masih kosong'} · ${late ? `bangun di pos jaga, <b>Hari ${G.day} pagi</b>` : 'siuman menjelang <b>malam</b>'} · ⚡ lemas`, 6500); save(); });
    }, 600);
  });
}
function selamUpdate(dt) {
  const T = slState(), sh = keys['shift'];
  for (const b of SL.bubs) { b.y -= (40 + b.r * 6) * dt; b.x += Math.sin(now * 3 + b.r) * 12 * dt; b.t += dt; } SL.bubs = SL.bubs.filter(b => b.y > 6 && b.t < 6);
  for (const g of SL_SCHOOL) { const cx = g.cx + Math.sin(now * g.sp * 6 + g.ph) * g.ax, cy = g.cy + Math.sin(now * g.sp * 9 + g.ph) * g.ay, d = dist(P.x, P.y, (cx + g.fx) * SS, (cy + g.fy) * SS);
    if (d < 120) { const a = Math.atan2((cy + g.fy) * SS - P.y, (cx + g.fx) * SS - P.x); g.fx += Math.cos(a) * 260 * dt; g.fy += Math.sin(a) * 200 * dt; } g.fx *= 1 - dt * 0.4; g.fy *= 1 - dt * 0.4; }
  if (menuOpen) return;
  advanceTime(dt * 1.2); SL.help = Math.max(0, (SL.help || 0) - dt);
  const ix = P.x / SS, iy = P.y / SS, surf = iy < 82;
  // berenang: inersia, sedikit mengapung kalau diam
  let dx = 0, dy = 0; if (!EAT && SL.gasp <= 0) { if (down('a', 'arrowleft')) dx -= 1; if (down('d', 'arrowright')) dx += 1; if (down('w', 'arrowup')) dy -= 1; if (down('s', 'arrowdown')) dy += 1; }
  const sp = 165 * (T.own ? 1.2 : 1) * (sh ? 1.45 : 1) * energyK(), l = Math.hypot(dx, dy) || 1;
  SL.vx += (dx / l * sp - SL.vx) * Math.min(1, dt * 2.6); SL.vy += ((dy / l) * sp - SL.vy) * Math.min(1, dt * 2.6);
  if (!dx && !dy) SL.vy -= 10 * dt; if (SL.gasp > 0) { SL.gasp -= dt; SL.vy = -260; SL.vx *= 0.9; }
  if (dx) SL.face = dx > 0 ? 1 : -1; P.moving = !!(dx || dy);
  P.x = clamp(P.x + SL.vx * dt, 40 * SS, (SL_W - 40) * SS); P.y = clamp(P.y + SL.vy * dt, 52 * SS, 850 * SS);
  // oksigen
  const z = slZone(ix);
  if (surf) { SL.o2 = Math.min(100, SL.o2 + 45 * dt); if (SL.gasp > 0 && P.y <= 60 * SS) SL.gasp = 0; }
  else { SL.o2 -= 100 / (T.own ? 46 : 38) * [1, 1.15, 1.3][z] * (sh ? 1.6 : 1) * dt;
    SL.bub -= dt; if (SL.bub <= 0) { SL.bub = 0.5 + Math.random() * 0.9; for (let i = 0; i < 2 + (sh ? 2 : 0); i++) SL.bubs.push({ x: P.x + SL.face * 52, y: P.y - 18, r: 2 + Math.random() * 3, t: 0 }); } }
  if (SL.o2 < 25 && !surf) { SL.warn -= dt; if (SL.warn <= 0) { SL.warn = 1.2; sfx('tak', 0.6); } }
  if (SL.o2 <= 0) { SL.o2 = 0; slRescue(); return; }
  if (z !== SL.zone) { SL.zone = z; const L = SL_ZONE[z]; toast(`<b>${L[1]}</b> — ${L[2]}`, 3200); if (!(T.seen & (1 << z))) { T.seen |= 1 << z; gainXp(12, 'menjelajah ' + L[1]); } }
  // bahaya: bulu babi & ubur-ubur
  SL.sting = Math.max(0, SL.sting - dt);
  if (SL.sting <= 0) {
    for (const [ux, uy] of SL_URCHIN) if (dist(P.x, P.y, ux * SS, uy * SS) < 34) { SL.sting = 2; SL.o2 -= 10; SL.vy = -200; energyAdd(-3); sfx('dut'); toast('🦔 <b>Aduh!</b> Kena duri bulu babi. Hati-hati di dasar.', 2600); break; }
    for (const j of SL_JELLY) { const jx = (j.x0 + Math.sin(now * 0.2 + j.ph) * 120) * SS, jy = (j.y0 + Math.sin(now * 0.5 + j.ph) * 60) * SS; if (dist(P.x, P.y, jx, jy + 20) < 38) { SL.sting = 2.5; SL.o2 -= 8; SL.vx = -SL.face * 220; energyAdd(-3); sfx('dut'); toast('🪼 <b>Kesengat ubur-ubur!</b> Perih… jaga jarak, ya.', 2600); break; } }
  }
  if (G.minute >= 17 * 60 + 15) { slExit('🌅 Sudah sore, air mulai gelap. Bambi naik ke darat.'); return; }
  if (surf && ix < 260) { hint('<kbd>E</kbd> / <kbd>Q</kbd> naik ke darat (Susur Pantai)'); if (hit('e') || hit('q')) slExit(`🤿 Selesai snorkeling. Temuan hari ini: <b>${T.n || 0}</b>.`); return; }
  if (hit('q')) { if (surf) slExit(`🤿 Selesai snorkeling. Temuan hari ini: <b>${T.n || 0}</b>.`); else toast('Naik ke permukaan dulu (atas layar), baru bisa ke darat.', 2200); }
  if (!T.lob && dist(P.x, P.y, SL_CAVE[0] * SS, SL_CAVE[1] * SS) < 60 && hash01(G.day * 8.17) < 0.4) { hint('<kbd>E</kbd> 🦞 Ada lobster di dalam gua! Tangkap pelan-pelan');
    if (hit('e')) { 
      const kg = +(0.4 + Math.random() * 0.9).toFixed(2); SL.bag.push({ k: 'lobster', n: 1, f: { type: 'lobster', kg } }); G.dex = G.dex || {}; const dx0 = G.dex.lobster = G.dex.lobster || { n: 0, max: 0 }; dx0.n++; dx0.max = Math.max(dx0.max, kg);
      T.lob = true; sfx('catch'); gainXp(FISH_XP.Langka, 'lobster gua'); pickGot('assets/fish/lobster.webp', 1); toast(`${icoH('assets/fish/lobster.webp')} <b>Lobster Pasir ${kg} kg</b> masuk tas selam!`, 3200); } return; }
  const s = slSpots().map(s => ({ ...s, d: dist(P.x, P.y, s.x * SS, s.y * SS) })).sort((a, b) => a.d - b.d)[0];
  if (s && s.d < 58) { hint(`<kbd>E</kbd> Ambil ${s.k === 'peti' ? '🧰 peti tua' : SSB[s.k][1] + ' ' + SSB[s.k][0]}`); if (hit('e')) slCollect(s); return; }
  hint(surf ? (SL.o2 < 100 ? '🫧 Ambil napas…' : null) : null);
}
function slPlant(p, front) {
  const [k, x, y, h] = p, im = IMG['uwsw_' + k]; if (!im) return; const fw = im.width / 4, fh = im.height, w = h * fw / fh, f = Math.floor(now * 2.6 + x * 0.013) % 4;
  ctx.save(); if (front) ctx.filter = 'brightness(0.55) saturate(0.8)'; ctx.drawImage(im, f * fw, 0, fw, fh, x * SS - w * SS / 2, y * SS - h * SS, w * SS, h * SS); ctx.restore();
}
function selamDraw() {
  { const tg = clamp(P.x - W / 2, 0, slWW() - W); SL.cam = Math.abs(tg - SL.cam) > 400 ? tg : SL.cam + (tg - SL.cam) * 0.12; }
  const cam = SL.cam, v0 = cam / SS - 400, v1 = (cam + W) / SS + 400, T = slState();
  ctx.save(); ctx.translate(-Math.round(cam * RES) / RES, 0);
  const im = IMG.selam_bg; if (im) { const k2 = im.height / 941; ctx.drawImage(im, cam / SS * k2, 0, W / SS * k2, 941 * k2, cam, 0, W, H); } else { ctx.fillStyle = '#1b7fb0'; ctx.fillRect(cam, 0, W, H); }
  // berkas cahaya matahari (efek) bergeser pelan
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 10; i++) { const x = (i * 360 + 80 + Math.sin(now * 0.13 + i * 1.7) * 70) * SS; if (x < cam - 300 || x > cam + W + 100) continue; const a = (0.07 + 0.04 * Math.sin(now * 0.7 + i)) * (1 - i / 14);
    const g = ctx.createLinearGradient(0, 0, 0, H * 0.85); g.addColorStop(0, `rgba(255,255,230,${a})`); g.addColorStop(1, 'rgba(255,255,230,0)'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 46, 0); ctx.lineTo(x + 190, H * 0.85); ctx.lineTo(x + 70, H * 0.85); ctx.fill(); }
  // kilau permukaan air bergerak
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 2; for (let x = Math.floor(cam / 46) * 46; x < cam + W; x += 46) { const y = 16 + Math.sin(now * 1.6 + x * 0.05) * 5, l = 12 + Math.sin(now * 2 + x) * 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + l, y + 1); ctx.stroke(); }
  ctx.restore();
  // partikel melayang (salju laut)
  ctx.fillStyle = 'rgba(230,250,255,0.45)'; for (let i = 0; i < 60; i++) { const x = ((i * 397 + now * (6 + i % 5)) % (SL_W * SS)), y = ((i * 211 + now * (4 + i % 3) * (i % 2 ? 1 : -1)) % (H - 60) + H - 60) % (H - 60) + 40; if (x < cam || x > cam + W) continue; ctx.fillRect(x, y, 2, 2); }
  for (const p of SL_PLANT) if (p[1] > v0 && p[1] < v1) slPlant(p);
  // bulu babi
  const urch = IMG.cp_sl_bulubabi; if (urch) for (const [ux, uy] of SL_URCHIN) { if (ux < v0 || ux > v1) continue; const z = 40 + Math.sin(now * 2 + ux) * 1.5; ctx.drawImage(urch, ux * SS - z / 2, uy * SS - z * 0.75, z, z); }
  // lobster mengintip dari gua
  if (!T.lob && hash01(G.day * 8.17) < 0.4 && IMG.f_lobster) { const x = SL_CAVE[0] * SS + Math.sin(now * 0.8) * 6, y = SL_CAVE[1] * SS + 8; ctx.save(); ctx.translate(x, y); ctx.scale(-1, 1); ctx.drawImage(IMG.f_lobster, -32, -22, 64, 46); ctx.restore(); }
  // temuan
  for (const s of slSpots()) { if (s.x < v0 || s.x > v1) continue; const im2 = IMG['cp_' + (s.k === 'peti' ? 'sl_peti' : SSB[s.k][2])], x = s.x * SS, y = s.y * SS, z = s.k === 'peti' ? 56 : 38;
    if (im2) { ctx.save(); if (s.drift !== undefined) { ctx.translate(x, y); ctx.rotate(Math.sin(now * 0.8 + s.i) * 0.4); ctx.drawImage(im2, -z / 2, -z / 2, z, z); } else ctx.drawImage(im2, x - z / 2, y - z * 0.85, z, z); ctx.restore(); }
    drawKilau(x + z * 0.3, y - z * 0.7, s.i * 1.3); }
  // penyu lewat pelan
  if (IMG.penyu) { const span = SL_W + 600, xx = (now * 38) % span - 300, dir = Math.floor(now * 38 / span) % 2 ? -1 : 1, x = (dir > 0 ? xx : SL_W - xx) * SS, y = (300 + Math.sin(now * 0.4) * 40) * SS, f = Math.floor(now * 3) % 4, fw = IMG.penyu.width / 4;
    if (x > cam - 150 && x < cam + W + 150) { ctx.save(); ctx.translate(x, y); if (dir < 0) ctx.scale(-1, 1); ctx.drawImage(IMG.penyu, f * fw, 0, fw, IMG.penyu.height, -75, -45, 150, 90); ctx.restore(); } }
  // ikan besar berenang
  for (const b of SL_BIG) { const img = IMG['f_' + b.k]; if (!img) continue; const span = SL_W + 500, xx = (now * Math.abs(b.sp) + b.off) % span - 250, dir = b.sp > 0 ? 1 : -1, x = (dir > 0 ? xx : SL_W - xx) * SS, y = (b.y + Math.sin(now * 0.9 + b.off) * 18) * SS;
    if (x < cam - 120 || x > cam + W + 120) continue; const w = b.w, h = w * img.height / img.width, wag = 1 + Math.sin(now * 7 + b.off) * 0.04; ctx.save(); ctx.translate(x, y); ctx.scale(dir * wag, 1); ctx.drawImage(img, -w / 2, -h / 2, w, h); ctx.restore(); }
  // kawanan ikan karang (menghindar kalau didekati)
  if (IMG.ikan_belang) { const fw = IMG.ikan_belang.width / 4, fh = IMG.ikan_belang.height; for (const g of SL_SCHOOL) { const cx = g.cx + Math.sin(now * g.sp * 6 + g.ph) * g.ax + g.fx, cy = g.cy + Math.sin(now * g.sp * 9 + g.ph) * g.ay + g.fy, dir = Math.cos(now * g.sp * 6 + g.ph) >= 0 ? 1 : -1;
    for (const [ox, oy, ph] of SL_FISHO) { const x = (cx + ox + Math.sin(now * 1.3 + ph) * 8) * SS, y = (cy + oy + Math.cos(now * 1.1 + ph) * 6) * SS; if (x < cam - 40 || x > cam + W + 40) continue; const f = Math.floor(now * 8 + ph * 3) % 4;
      ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1); ctx.drawImage(IMG.ikan_belang, f * fw, 0, fw, fh, -15, -10, 30, 20); ctx.restore(); } } }
  // ubur-ubur berdenyut
  if (IMG.ubur) { const fw = IMG.ubur.width / 4, fh = IMG.ubur.height; for (const j of SL_JELLY) { const x = (j.x0 + Math.sin(now * 0.2 + j.ph) * 120) * SS, y = (j.y0 + Math.sin(now * 0.5 + j.ph) * 60) * SS; if (x < cam - 60 || x > cam + W + 60) continue; const f = Math.floor(now * 3 + j.ph) % 4;
    ctx.save(); ctx.globalAlpha = 0.85; ctx.drawImage(IMG.ubur, f * fw, 0, fw, fh, x - 28, y - 20, 56, 80); ctx.restore(); } }
  // Bambi berenang
  { const b = IMG.selam_bambi, x = P.x, y = P.y, mv = Math.hypot(SL.vx, SL.vy) > 30, f = mv ? Math.floor(now * (keys['shift'] ? 10 : 7)) % 4 : Math.floor(now * 2) % 4, tilt = clamp(SL.vy / 400, -0.45, 0.45) * SL.face, bob = mv ? 0 : Math.sin(now * 2) * 3;
    if (b) { const fw = b.width / 4; ctx.save(); ctx.translate(x, y + bob); ctx.scale(SL.face, 1); ctx.rotate(tilt * SL.face); if (SL.sting > 1.5 && Math.floor(now * 12) % 2) ctx.globalAlpha = 0.5; ctx.drawImage(b, f * fw, 0, fw, b.height, -75, -38, 150, 75); ctx.restore(); } }
  // gelembung napas
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1.5; for (const b of SL.bubs) { ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.stroke(); }
  for (const p of SL_FRONT) if (p[1] > v0 && p[1] < v1) slPlant(p, true);
  ctx.restore();
  // sore: air sedikit hangat & redup
  const td = tod(); if (td.sore > 0) { ctx.fillStyle = `rgba(255,140,60,${0.1 * td.sore})`; ctx.fillRect(0, 0, W, H); }
  // HUD oksigen & kedalaman
  { const bw = 240, x = W - bw - 22, y = 64, o = clamp(SL.o2, 0, 100) / 100, low = SL.o2 < 25;
    ctx.fillStyle = 'rgba(10,30,50,0.6)'; ctx.fillRect(x - 6, y - 4, bw + 12, 30); ctx.fillStyle = low && Math.floor(now * 4) % 2 ? '#ff5a4a' : low ? '#ffb03a' : '#5fd7ff'; ctx.fillRect(x, y + 12, bw * o, 9);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; ctx.strokeRect(x, y + 12, bw, 9);
    const dep = Math.max(0, (P.y / SS - 70) / 780 * [4, 8, 12][slZone(P.x / SS)]);
    label(`🫧 Oksigen ${Math.round(SL.o2)}%  ·  ⬇ ${dep.toFixed(1)} m  ·  🎒 ${SL.bag.filter(b => b.k !== 'cash').length}`, x + bw / 2, y + 7, 12, '#fff'); }
  // petunjuk: oksigen menipis, arah pulang, panel kontrol di awal
  if (SL.o2 < 30 && P.y / SS >= 82) { ctx.fillStyle = 'rgba(160,20,20,0.7)'; ctx.fillRect(W / 2 - 180, 222, 360, 36); label('⬆️ Oksigen menipis! Naik ke permukaan', W / 2, 240, 16, '#fff'); }
  if (SL.cam < 300 * SS) { const x = Math.max(100, 150 * SS - SL.cam); ctx.fillStyle = 'rgba(20,60,40,0.75)'; ctx.fillRect(x - 92, 200, 184, 26); label('⬆️ 🏖️ Naik ke darat: permukaan sini', x, 213, 12, '#fff'); }
  if (SL.help > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, SL.help); ctx.fillStyle = 'rgba(10,30,50,0.72)'; ctx.fillRect(18, H - 150, 360, 112);
    ['⬅️➡️⬆️⬇️ / WASD  berenang   ·   Shift  cepat', '✨ Benda berkilau → tekan E untuk ambil', '🫧 Oksigen habis? Naik ke permukaan (atas)', '⚠️ Hindari bulu babi & ubur-ubur', '🏖️ Pulang: permukaan ujung kiri → E / Q'].forEach((t, i) => label(t, 30, H - 132 + i * 20, 13, '#fff', 'left')); ctx.restore(); }
}
// ---------------------------------------------------------------- TELAGA SARANGAN (Magetan) — peta lebar 2 gambar, kamera ikut Bambi
const SAR_W1 = 1672, SAR_W = 3088; // lebar gambar kiri & gambar gabungan (koordinat gambar, tinggi 941)
const SAR_HALTE = [300, 792], SAR_PIER = [2125, 596], SAR_SATE = [960, 716], SAR_TOKO = [630, 706], SAR_KUDA = [1335, 780], SAR_SEWA = [2730, 780];
const SAR_ZONES = [
  [[250, 650], [425, 650], [425, 700], [520, 700], [520, 710], [1185, 710], [1185, 664], [1400, 670], [1672, 702], [1900, 732], [2290, 736], [2500, 736], [2565, 770], [2890, 770],
   [2898, 714], [3000, 712], [3022, 640], [3040, 580], [3088, 580], [3088, 792], [2700, 802], [2250, 820], [1672, 834], [1340, 816], [1100, 830], [1095, 802], [790, 802],
   [790, 762], [400, 762], [400, 814], [60, 818], [60, 794], [250, 794]],                                         // jalan tepi telaga
  [[300, 652], [305, 585], [330, 520], [370, 470], [440, 450], [470, 520], [445, 600], [430, 652]],               // jalan naik ke rumah-rumah (kiri atas)
  [[2065, 578], [2240, 575], [2330, 615], [2480, 700], [2480, 738], [2370, 738], [2160, 616], [2065, 602]],         // dermaga kayu
];
const SAR_BLOCKS = [[425, 640, 512, 696], [735, 668, 824, 742], [1100, 712, 1198, 790], [1210, 655, 1468, 772], [1475, 700, 1508, 758], [1558, 733, 1662, 804], [1622, 690, 1640, 720],
  [1824, 704, 1844, 740], [2272, 730, 2382, 804], [2498, 688, 2612, 750], [2895, 690, 2918, 776], [2950, 640, 3040, 702], [490, 560, 515, 652], [466, 560, 482, 616]];
let sarCam = 0;
const sarWW = () => SAR_W * SS;
const sarScale = y => campScale(y) * 0.92;
function sarStand(x, y) {
  if (x < 8 || x > sarWW() - 10) return false;
  const ix = x / SS, iy = y / SS;
  if (!SAR_ZONES.some(z => inPoly(ix, iy, z))) return false;
  return !SAR_BLOCKS.some(([a, b, c, d]) => ix > a && ix < c && iy > b && iy < d);
}
const sarNear = (pt, r) => dist(P.x, P.y, pt[0] * SS, pt[1] * SS) < r * SS;
// speedboat keliling telaga: wahana sungguhan (perahu melaju di air, kamera mengikuti, buih di belakang)
let SPEED = null;
toLoad.speedboat = 'assets/extra/speedboat.webp';
const SPEED_PATH = { cx: 2100, cy: 470, rx: 650, ry: 70, dur: 16 };
function speedStart() { SPEED = { t: 0, fx: 0, said: -1 }; sarCam = clamp(speedPos(0).x - W / 2, 0, sarWW() - W); sfx('splash'); toast('🚤 Mas Gino: "Pegangan, Mas! Kita keliling telaga!"', 3000); }
function speedPos(t) { const u = t / SPEED_PATH.dur * Math.PI * 2, a = Math.PI / 2 - u, { cx, cy, rx, ry } = SPEED_PATH;
  const x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a), dx = Math.sin(a); return { x: x * SS, y: y * SS, right: dx > 0, k: 0.62 + 0.38 * (y - (cy - ry)) / (2 * ry) }; }
const SPEED_SAY = [[2, '🌊 Wuusss! Airnya muncrat kena muka!'], [5.5, '🏝️ Itu pulau kecil di tengah Telaga Sarangan.'], [9, '⛰️ Gunung Lawu kelihatan jelas dari tengah telaga!'], [12.5, '🐟 Mas Gino: "Di bawah sini banyak ikan, lho, Mas."']];
function speedUpdate(dt) {
  SPEED.t += dt; const p = speedPos(SPEED.t);
  SPEED.fx -= dt; if (SPEED.fx <= 0) { SPEED.fx = 0.05; amb.fx.push({ kind: 'ripple', x: p.x + (p.right ? -70 : 70) * p.k, y: p.y + 4, s: p.k * rand(0.8, 1.2), t: 0, a: 0.9 }); amb.fx.push({ kind: 'splash', x: p.x + (p.right ? -80 : 80) * p.k, y: p.y, s: p.k * 0.5, t: 0, a: 0.7 }); }
  for (const [tt, txt] of SPEED_SAY) if (SPEED.t >= tt && SPEED.said < tt) { SPEED.said = tt; toast(txt, 2600); }
  hint('🚤 Keliling Telaga Sarangan · <kbd>E</kbd> selesai');
  if (SPEED.t >= SPEED_PATH.dur || (SPEED.t > 1 && hit('e', 'q'))) speedEnd();
}
function speedEnd() { SPEED = null; hint(null); goto('sarangan', () => { advanceTime(15); P.x = SAR_SEWA[0] * SS; P.y = (SAR_SEWA[1] + 10) * SS; P.dir = 'down'; gainXp(15, 'speedboat Sarangan');
  santaiAdd(18, '🚤 Angin telaga segar sekali!'); toast('🚤 Seru! Speedboat kembali ke dermaga. Santai +18', 3500); }); }
function drawSpeedboat() { const im = IMG.speedboat; if (!SPEED || !im) return; const p = speedPos(SPEED.t), w = 150 * p.k, h = w * im.height / im.width, bob = Math.sin(now * 9) * 1.5;
  ctx.save(); ctx.fillStyle = 'rgba(10,40,60,.25)'; ctx.beginPath(); ctx.ellipse(p.x, p.y + 2, w * 0.45, 6 * p.k, 0, 0, 7); ctx.fill();
  ctx.translate(p.x, p.y + bob); if (!p.right) ctx.scale(-1, 1); ctx.rotate(-0.03 + Math.sin(now * 5) * 0.02); ctx.drawImage(im, -w / 2, -h * 0.85, w, h); ctx.restore(); }
// pertokoan Telaga Sarangan hidup: penjual di tiap lapak, kuda tunggang bergerak, wisatawan lalu-lalang
for (const k of ['kuda_coklat', 'kuda_krem']) toLoad[k] = `assets/npc/${k}.webp`;
for (const k of ['sarmi', 'toko', 'kusir', 'gino']) toLoad['sar_' + k] = `assets/npc/sar_${k}.webp${k === 'gino' ? '?g2' : ''}`;
const SAR_NPC = [
  { img: 'sar_toko', x: 560, y: 712, name: 'Mas Yanto', say: ['Monggo, oleh-oleh khas Magetan!', 'Ada wingko sama keripik, Mas.', 'Sandal kulit Magetan, awet!'] },
  { img: 'sar_sarmi', x: 1062, y: 712, name: 'Bu Sarmi', say: ['Sate kelinci anget, Le!', 'Monggo, mampir makan dulu.', 'Bumbu kacangnya resep simbah.'], fan: true },
  { img: 'sar_kusir', x: 1478, y: 786, name: 'Pak Darmo', say: ['Naik kuda keliling telaga, Mas?', 'Si Coklat lagi semangat hari ini.', 'Kudanya jinak, aman.'] },
  { img: 'sar_gino', x: 2790, y: 786, name: 'Mas Gino', say: ['Speedboat, speedboat! Keliling telaga!', 'Perahu dayung juga ada, Mas.', 'Anginnya pas buat ngebut!'] } ];
const SAR_HORSE = [{ img: 'kuda_coklat', x: 1290, y: 760, flip: false, ph: 0 }, { img: 'kuda_krem', x: 1395, y: 768, flip: true, ph: 5.3 }];
function sarHorseFrame(h) { const t = (now + h.ph) % 14; if (t > 9 && t < 12.5) return 2; if (t > 4 && t < 4.6) return 3; return (now + h.ph * 2) % 3 < 0.5 ? 1 : 0; }
function sarLife(items) {
  const cf = charFilter();
  for (const h of SAR_HORSE) { const im = IMG[h.img]; if (!im || RIDE && h.img === 'kuda_coklat') continue; const cw = im.width / 4, ht = 135 * SS, wd = ht * cw / im.height, x = h.x * SS, y = h.y * SS, f = sarHorseFrame(h);
    items.push({ y, d: () => { shadow(x, y - 2, wd * 0.3); ctx.save(); if (cf) ctx.filter = cf; ctx.translate(x, y); if (h.flip) ctx.scale(-1, 1); ctx.drawImage(im, f * cw, 0, cw, im.height, -wd / 2, -ht, wd, ht); ctx.restore(); } }); }
  if (tod().malam > 0.7) return; // malam: penjual sudah pulang
  for (const n of SAR_NPC) { const im = IMG[n.img]; if (!im) continue; const x = n.x * SS, y = n.y * SS, tall = 92, kk = tall / 184, near = dist(P.x, P.y, x, y) < 110;
    const t = (now + n.x) % 12, fr = near ? (now % 3 < 1.2 ? 2 : 0) : n.fan && t < 6 ? 3 : t > 9 && t < 11 ? 3 : (now % 4 < 0.15 ? 1 : 0);
    items.push({ y, d: () => { shadow(x, y, tall * 0.17); ctx.save(); if (cf) ctx.filter = cf; ctx.drawImage(im, fr * 112, 0, 112, 184, x - 56 * kk, y - 184 * kk, 112 * kk, 184 * kk); ctx.restore();
      if (near) { label(n.name, x, y - tall - 6, 11, '#ffe9b8'); if (now % 9 < 3.5) speech(x, y - tall - 18, n.say[Math.floor(now / 9) % n.say.length]); } } }); }
}
function saranganUpdate(dt) {
  ambientUpdate(dt, 'sarangan'); windUpdate(dt, 'leaf'); if (!isNight()) pedUpdate(dt, 'sarangan');
  if (RIDE) { rideUpdate(dt); return; }
  if (SPEED) { speedUpdate(dt); return; }
  if (menuOpen) return;
  walkUpdate(dt, 170, sarStand, sarScale);
  advanceTime(dt * 1.2);
  if (sarNear(SAR_PIER, 70)) { hint('<kbd>E</kbd> Naik perahu → <b>mancing di Telaga Sarangan</b>'); if (hit('e')) { fishing.loc = 'sarangan'; goto('perahu'); } return; }
  if (sarNear(SAR_HALTE, 75)) { const nx = busNext('sarangan'); hint(`<kbd>E</kbd> Halte — bus antarkota pulang ke pasar${nx ? ' · berikutnya ' + clock(nx.t) : ' · bus hari ini sudah habis (ada travel)'}`); if (hit('e')) menuBus('sarangan'); return; }
  if (sarNear(SAR_SATE, 90)) { hint('<kbd>E</kbd> 🍢 Warung Sate Kelinci Bu Sarmi — makan & jual ikan'); if (hit('e')) menuSateSar(); return; }
  if (sarNear(SAR_TOKO, 70)) { if (!pasarOpen()) { hint('🌙 Toko Oleh-oleh Sarangan — <b>tutup</b> (buka 05:00–18:00)'); return; } hint('<kbd>E</kbd> 🎁 Toko Oleh-oleh Sarangan'); if (hit('e')) menuTokoSar(); return; }
  if (sarNear(SAR_KUDA, 90)) { hint('<kbd>E</kbd> 🐴 Naik kuda keliling telaga'); if (hit('e')) menuKudaSar(); return; }
  if (sarNear(SAR_SEWA, 85)) { hint('<kbd>E</kbd> 🚤 Pondok Sewa Perahu'); if (hit('e')) menuSewaSar(); return; }
  hint(null);
}
// kebun sayur & tanaman Sarangan bergoyang tertiup angin (per baris sayur, pangkal di bawah) — koordinat gambar kiri
const SWAY_SAR = (() => { const r = [], band = (x0, x1, y0, y1, amp) => { for (let y = y0; y < y1; y += 22) r.push([x0, y, x1, Math.min(y1, y + 22), 'bottom', amp]); };
  band(405, 640, 740, 806, 2.2); band(640, 812, 750, 790, 2.2); band(505, 812, 790, 858, 2.2);
  r.push([315, 700, 425, 862, 'bottom', 0.9], [700, 852, 960, 941, 'bottom', 1.1], [0, 760, 300, 900, 'bottom', 0.8]); return r; })();
function sarDrawBG() { // gambar hanya bagian yang terlihat dari tiap gambar
  for (const [k, off, wd] of [['sarangan', 0, SAR_W1], ['sarangan2', SAR_W1 - 4, SAR_W - SAR_W1 + 4]]) { // gambar kanan mulai 4 px lebih awal (tumpang-tindih) → tanpa garis sambungan
    const o = off * SS, w = wd * SS, a = Math.max(sarCam, o), b = Math.min(sarCam + W, o + w); if (b <= a) continue;
    const k2 = IMG[k + '_siang'].height / 941;
    drawTOD(k + '_siang', k + '_sore', k + '_malam', (a - o) / SS * k2, 0, (b - a) / SS * k2, 941 * k2, a, 0, b - a, H);
  }
}
const SAR_GLINT = Array.from({ length: 46 }, (_, i) => { const r = n => ((Math.sin(i * 127.1 + n * 311.7) * 43758.5453) % 1 + 1) % 1;
  const x = 320 + r(1) * 2250, top = x < 1700 ? 250 + (x < 600 ? (600 - x) * 0.35 : 0) : 330; return [x, top + r(2) * (x < 1700 ? 330 : 230), r(3) * 6.28, 8 + r(4) * 18]; });
function saranganDraw() {
  { const tg = clamp((SPEED ? speedPos(SPEED.t).x : P.x) - W / 2, 0, sarWW() - W); sarCam = Math.abs(tg - sarCam) > 400 && !SPEED ? tg : sarCam + (tg - sarCam) * (SPEED ? 0.06 : 0.12); } // kamera halus
  ctx.save(); ctx.translate(-Math.round(sarCam * RES) / RES, 0);
  sarDrawBG(); if (sarCam < 1000 * SS) drawSway(['sarangan_siang', 'sarangan_sore', 'sarangan_malam'], SS, SWAY_SAR); drawWater('sarangan', sarCam); drawSpeedboat();
  { const t = tod(), a0 = (1 - t.malam * 0.75) * (isRaining() ? 0.4 : 1); // kilau air telaga
    for (const [x, y, ph, len] of SAR_GLINT) { const a = Math.max(0, Math.sin(now * 1.3 + ph)) * 0.45 * a0; if (a < 0.03) continue;
      ctx.fillStyle = `rgba(235,250,255,${a})`; ctx.fillRect((x + Math.sin(now * 0.5 + ph) * 6) * SS, y * SS, len * SS, 1.6); } }
  if (IMG.fx_asap) { ctx.save(); ctx.globalAlpha = 0.55; ctx.drawImage(IMG.fx_asap, (Math.floor(now * 4) % 4) * 128, 0, 128, 128, (1005 - 34) * SS, (618 - 150) * SS, 90 * SS, 150 * SS); ctx.restore(); } // asap panggangan sate (sprite)
  if (tod().malam < 0.5 && !isRaining()) drawBirds();
  { for (const [pt, dy] of [[SAR_PIER, 70], [SAR_HALTE, 150], [SAR_SATE, 135], [SAR_TOKO, 125], [SAR_KUDA, 125], [SAR_SEWA, 150]]) { if (pt === SAR_TOKO && !pasarOpen()) continue; actMark(pt[0] * SS, (pt[1] - dy) * SS, pt[1] * SS); } }
  { const items = []; sarLife(items); for (const p of peds.sarangan) { const y = p.a[1] + (p.b[1] - p.a[1]) * p.u; items.push({ y, d: () => { const keep = peds.sarangan; peds.sarangan = [p]; drawPedestrians('sarangan'); peds.sarangan = keep; } }); }
    if (RIDE) items.push({ y: RIDE_Y * SS, d: drawRide }); else if (!SPEED) items.push({ y: P.y, d: () => drawPlayer(sarScale(P.y)) }); items.sort((a, b) => a.y - b.y).forEach(i => i.d()); }
  ctx.restore();
  drawWind(); drawRain();
}
function menuSateSar() {
  openMenu('🍢 Warung Sate Kelinci Bu Sarmi', body => {
    body.append(el('div', { html: 'Warung sate kelinci khas Sarangan di tepi telaga. Asapnya wangi, cocok di udara dingin kaki Gunung Lawu. Bu Sarmi juga membeli ikan segar untuk dibakar.' }));
    const ate = G.sateDay === G.day, pr = 25000;
    body.append(el('div', { class: 'big-actions' },
      button(ate ? '😋 Sudah makan sate hari ini' : `🍢 Makan sate kelinci + lontong (${rp(pr)})`, 'orange', () => { G.money -= pr; G.sateDay = G.day; advanceTime(20); energyAdd(30); closeMenu(); gainXp(15, 'kuliner Sarangan'); toast('🍢 Sate kelinci hangat di udara dingin Sarangan… nikmat! Badan segar lagi.', 4000); }, ate || G.money < pr),
      button('🐟 Jual ikan', 'green', () => { closeMenu(); menuSegar('🍢 Warung Sate Kelinci — Jual Ikan'); })));
  });
}
function menuTokoSar() {
  openMenu('🎁 Toko Oleh-oleh Sarangan', body => {
    body.append(el('div', { html: 'Kerajinan, keripik, jeruk, dan stroberi dari lereng Lawu. Oleh-oleh bisa dibagikan ke pelanggan warung di rumah.' }));
    const got = G.olehDay === G.day, pr = 30000;
    body.append(el('div', { class: 'big-actions' }, button(got ? '✅ Sudah beli oleh-oleh hari ini' : `🎁 Beli oleh-oleh untuk warung (${rp(pr)}) · reputasi +2`, 'orange', () => {
      G.money -= pr; G.olehDay = G.day; G.rep += 2; checkStars(); closeMenu(); toast('🎁 Oleh-oleh Sarangan dibungkus rapi. Pelanggan warung pasti senang! <b>Reputasi +2</b>', 4000); }, got || G.money < pr)));
  });
}
// ---- naik kuda sungguhan: Bambi menunggang si Coklat menyusuri tepi telaga (pergi lalu kembali), kamera mengikuti
let RIDE = null; toLoad.bambi_kuda = 'assets/npc/bambi_kuda.webp?s3';
const RIDE_X0 = 1335, RIDE_X1 = 2560, RIDE_Y = 812, RIDE_SP = 135; // koordinat dunia (gambar)
const RIDE_SAY = [[1.5, '🐴 Pak Darmo: "Pegangan talinya, Mas. Si Coklat jinak kok."'], [6, '🌲 Angin sejuk, bau pinus… Gunung Lawu berselimut awan.'], [11, '🛶 Perahu-perahu wisata berjajar di tepi telaga.'], [16, '🐴 Si Coklat berbalik pulang, langkahnya santai.'], [22, '😌 Hati Bambi terasa ringan.']];
function rideStart() { RIDE = { t: 0, x: RIDE_X0, dir: 1, said: -1, puff: [] }; menuOpen = true; sfx('stepgrass'); }
function rideUpdate(dt) { const R0 = RIDE; R0.t += dt;
  R0.x += R0.dir * RIDE_SP * dt * (R0.t < 1 ? R0.t : 1); if (R0.dir > 0 && R0.x >= RIDE_X1) { R0.dir = -1; R0.turnT = 0.6; } if (R0.dir < 0 && R0.x <= RIDE_X0 + 60) return rideEnd();
  if (Math.floor(R0.t * 2.4) !== Math.floor((R0.t - dt) * 2.4)) sfx(Math.floor(R0.t * 2.4) % 2 ? 'stepwood' : 'stepgrass', 0.5);
  for (const [tt, txt] of RIDE_SAY) if (R0.t >= tt && R0.said < tt) { R0.said = tt; toast(txt, 3000); }
  sarCam += (clamp(R0.x * SS - W / 2, 0, sarWW() - W) - sarCam) * Math.min(1, dt * 3);
  if (hit('e') || hit('escape') || hit('q')) rideEnd(); hint('🐴 Menunggang kuda… <kbd>E</kbd> turun'); }
function rideEnd() { RIDE = null; menuOpen = false; hint(null); advanceTime(30); P.x = (SAR_KUDA[0] + 60) * SS; P.y = SAR_KUDA[1] * SS; P.dir = 'left'; gainXp(20, 'keliling Telaga Sarangan'); santaiAdd && santaiAdd(18, '🐴 Naik kuda keliling Telaga Sarangan.'); toast('🐴 Terima kasih, Pak Darmo! Kelilingnya seru.', 3000); }
function drawRide() { const im = IMG.bambi_kuda; if (!RIDE || !im) return; const cw = im.width / 4, f = Math.floor(RIDE.t * 5) % 4, h = 132, w = h * cw / im.height, x = RIDE.x * SS, y = RIDE_Y * SS, cf = charFilter();
  shadow(x, y - 2, w * 0.32); ctx.save(); if (cf) ctx.filter = cf; ctx.translate(x, y); if (RIDE.dir < 0) ctx.scale(-1, 1); ctx.drawImage(im, f * cw, 0, cw, im.height, -w / 2, -h, w, h); ctx.restore(); }
function menuKudaSar() {
  openMenu('🐴 Kuda Tunggang Telaga', body => {
    const pr = 30000, done = G.kudaDay === G.day;
    body.append(el('div', { html: 'Pak Darmo menawarkan naik kuda mengelilingi Telaga Sarangan, ±30 menit. Pemandangan Gunung Lawu dari sisi seberang katanya paling bagus.' }));
    body.append(el('div', { class: 'big-actions' }, button(done ? '✅ Sudah keliling hari ini' : `🐴 Keliling telaga (${rp(pr)})`, 'orange', () => {
      G.money -= pr; G.kudaDay = G.day; closeMenu(); rideStart(); }, done || G.money < pr)));
  });
}
function menuSewaSar() {
  openMenu('🚤 Pondok Sewa Perahu', body => {
    const pr = 40000, done = G.speedDay === G.day;
    body.append(el('div', { html: 'Mas Gino menyewakan perahu dayung untuk mancing (gratis untuk peserta festival) dan speedboat keliling telaga.' }));
    body.append(el('div', { class: 'big-actions' },
      button('🎣 Naik perahu dayung → mancing', 'green', () => { closeMenu(); fishing.loc = 'sarangan'; goto('perahu'); }),
      button(done ? '✅ Sudah naik speedboat hari ini' : `🚤 Speedboat keliling telaga (${rp(pr)})`, 'orange', () => {
        G.money -= pr; G.speedDay = G.day; closeMenu(); speedStart(); }, done || G.money < pr)));
  });
}
// ---------------------------------------------------------------- MENUS
function groupCooler() {
  const g = {}; G.cooler.forEach((f, i) => { (g[f.type] = g[f.type] || []).push(i); }); return g;
}
const fishPriceBase = f => fishPrice(f);
function fishPrice(f) { return Math.round(FISH[f.type].price * (0.7 + f.kg / FISH[f.type].kg[1] * 0.6) * lvFishPrice() / 500) * 500; }
function dishPrice(type, f) { return Math.round(((f ? DISH_BASE[type] + fishPrice(f) * (DISH[type].mult - 1) : DISH_BASE[type]) * rMult(type)) / 500) * 500; }
function removeFish(idxs) { const s = new Set(idxs); G.cooler = G.cooler.filter((_, i) => !s.has(i)); }

function menuSegar(title = '🐟 Lapak Ikan Segar', mult = null) {
  const fishPrice = f => mult ? Math.round(fishPriceBase(f) * mult(f) / 500) * 500 : fishPriceBase(f);
  openMenu(title, body => {
    body.append(el('div', { class: 'sub', html: 'Jual ikan mentah. Harga tergantung berat. <b>Red Devil</b> dibeli pemerintah (ikan invasif).' }));
    baitShop(body); body.append(el('h3', {}, '🐟 Jual Ikan'));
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
    if (mult) body.append(el('div', { class: 'sub', html: `🛒 Harga khusus Kang Asep${hperk('asepRute') ? ' · +10%' : ''}${hperk('asepPremium') ? ' · ikan langka ×1,3' : ''}` }));
  });
}
function menuToko() {
  openMenu('🌶️ Toko Bumbu & Resep', body => {
    body.append(el('div', { class: 'sub', html: 'Bahan masakan khas Indonesia & resep warung. Tiap porsi butuh ikan (kecuali sayur) + bahan sesuai resep.' }));
    snackShop(body);
    let cat = null;
    for (const b in BAHAN) {
      const B = BAHAN[b];
      if (B.cat !== cat) { cat = B.cat; body.append(el('h3', {}, (cat === 'Sayur & Buah' ? '🥬 ' : cat === 'Lainnya' ? '🥥 ' : '🌶️ ') + cat)); }
      body.append(el('div', { class: 'row' }, el('img', { src: bahanImg(b) }),
        el('div', { class: 'grow', html: `<b>${B.name}</b> — ${rp(B.price)}<div class="sub">Punya: <b>${G.bahan[b] || 0}</b> · dipakai di: ${Object.keys(RESEP).filter(d => RESEP[d].bahan.includes(b)).map(d => DISH[d].name).join(', ')}</div>` }),
        button('+1', '', () => { G.money -= B.price; G.bahan[b] = (G.bahan[b] || 0) + 1; }, G.money < B.price),
        button(`+5 (${rp(B.price * 5)})`, 'green', () => { G.money -= B.price * 5; G.bahan[b] = (G.bahan[b] || 0) + 5; toast(`🧺 +5 ${B.name}`); }, G.money < B.price * 5)));
    }
    body.append(el('h3', {}, `📜 Riset Resep · punya 💡 ${G.ilham || 0} Ilham Koki`));
    body.append(el('div', { class: 'sub', html: 'Resep baru dibuka lewat <b>riset</b>: ikannya harus pernah ditangkap + 💡 Ilham + uang. Ilham didapat dari ikan jenis baru, misi selesai, & warung naik bintang. Upgrade level resep di <b>HP › Resep</b>.' }));
    for (const d in RESEP) {
      const r = RESEP[d], own = G.recipes[d];
      const bahanTxt = Object.entries(needOf(d)).map(([b, n]) => `${n > 1 ? n + '× ' : ''}${BAHAN[b].name}`).join(' + ');
      body.append(el('div', { class: 'row' }, el('img', { src: DISH_ICON[d].src }),
        el('div', { class: 'grow', html: `<b>${DISH[d].name}</b> ${own ? `<span style="color:#d4ac0d">${rStars(d)}</span>` : '🔒'}<div class="sub">${DISH[d].fish.length ? 'Ikan: ' + DISH[d].fish.map(t => (G.dex[t] ? FISH[t].name.replace('Ikan ', '') : `<span style="opacity:.45" title="belum pernah ditangkap">${FISH[t].name.replace('Ikan ', '')}?</span>`)).join('/') + ' + ' : 'Tanpa ikan · '}${bahanTxt}</div>${own ? '' : `<div class="sub">Riset: 💡${risetIlham(d)} + ${rp(r.price)}${risetReq(d) ? ` · <b style="color:#c0392b">${risetReq(d)}</b>` : ''}</div>`}` }),
        own ? (() => { const cost = Object.entries(needOf(d)).reduce((a, [b, k]) => a + Math.max(0, k * 5 - (G.bahan[b] || 0)) * BAHAN[b].price, 0);
          return cost ? button(`🛒 Bahan 5 porsi (${rp(cost)})`, 'green', () => { G.money -= cost; for (const [b, k] of Object.entries(needOf(d))) G.bahan[b] = Math.max(G.bahan[b] || 0, k * 5); toast(`🧺 Bahan ${DISH[d].name} untuk 5 porsi siap`); }, G.money < cost) : el('b', {}, '✅ Bahan cukup 5 porsi'); })()
        : button(`🧪 Riset (💡${risetIlham(d)} + ${rp(r.price)})`, 'orange', () => risetResep(d), !!risetReq(d))));
    }
  });
}
const BUS_FARE = 5000;
function menuHalte() { menuBus('pasar'); }
// ---- JADWAL BUS: tiap halte punya jadwal keberangkatan sendiri (dalam kota 20 menit, ke pantai 40 menit)
const BUS_TRIP = 20; // perjalanan bus dalam kota dipersingkat (menit permainan)
const BUS_RUTE = {
  pasar: { title: '🚌 Halte Pasar — Jadwal Bus', ke: 'situ', tujuan: 'Situ Datar Buana', desc: 'turun di Area Camping (tenda, api unggun, pedagang ikan) · danau & kebun teh lewat gerbang',
    jam: ['06:00', '07:30', '09:00', '10:30', '12:00', '13:30', '15:00', '16:30'], libur: ['18:00'] },
  situ: { title: '🚌 Halte Situ Datar Buana — Jadwal Bus', ke: 'pasar', tujuan: 'Pasar & Warung (Lokasi 3)', desc: 'turun di depan halte pasar, dekat warung',
    jam: ['07:00', '08:30', '10:00', '11:30', '13:00', '14:30', '16:00', '17:30', '19:00', '20:30', '22:00'], libur: ['21:15'] },
  pasar_pantai: { title: '🚌 Halte Pasar — Bus ke Pantai', ke: 'pantai', dest: 'pantai', tujuan: 'Pantai Palangpang, Geopark Ciletuh (Lokasi 5)', desc: 'mancing di laut, camping di padang rumput tepi pantai, Curug Cimarinjung', trip: 40, fare: 15000,
    jam: ['06:30', '08:00', '09:30', '11:00', '12:30', '14:00', '15:30', '17:00'], libur: ['18:30'] },
  pantai: { title: '🚌 Halte Pantai Palangpang — Jadwal Bus', ke: 'pasar_pantai', dest: 'hub', tujuan: 'Pasar & Warung (Lokasi 3)', desc: 'perjalanan jauh lewat jalan tebing Ciletuh', trip: 40, fare: 15000,
    jam: ['08:00', '09:30', '11:00', '12:30', '14:00', '15:30', '17:00', '18:30', '20:00'], libur: ['21:30'] },
};
BUS_RUTE.pasar_sarangan = { title: '🚌 Halte Pasar — Bus Antarkota ke Sarangan', ke: 'sarangan', dest: 'sarangan', tujuan: 'Telaga Sarangan, Magetan (Lokasi 6)', desc: 'bus antarkota ke kaki Gunung Lawu, turun di halte tepi telaga', trip: 120, fare: 45000,
  jam: ['05:00', '07:00', '09:00', '11:00', '13:00'], libur: ['15:00'] };
BUS_RUTE.sarangan = { title: '🚌 Halte Telaga Sarangan — Bus Pulang', ke: 'pasar_sarangan', dest: 'hub', tujuan: 'Pasar & Warung (Lokasi 3)', desc: 'bus antarkota, turun di depan halte pasar', trip: 120, fare: 45000,
  jam: ['08:00', '11:00', '14:00', '16:00', '18:00'], libur: ['20:00'] };
const TRAVEL_SAR = 90000; // travel/shuttle pulang kapan saja (lebih mahal)
const BUS_KE = { situ: '🏕️ Situ Datar Buana', pantai: '🏖️ Pantai Ciletuh', sarangan: '🏔️ Telaga Sarangan', hub: '🏪 Pasar', pasar: '🏪 Pasar', pasar_pantai: '🏪 Pasar', pasar_sarangan: '🏪 Pasar' }; // nama tujuan di tombol bus (supaya tidak salah naik)
const ROUTES_FROM = { pasar: ['pasar', 'pasar_pantai', 'pasar_sarangan'], situ: ['situ'], pantai: ['pantai'], sarangan: ['sarangan'] };
const rTrip = r => BUS_RUTE[r].trip || BUS_TRIP, rFare = r => BUS_RUTE[r].fare || BUS_FARE;
const hm = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
const isLibur = () => dow(G.day) >= 6; // Sabtu & Minggu ada bus tambahan
function busJadwal(from) { const r = BUS_RUTE[from]; return [...r.jam, ...(isLibur() ? r.libur : [])].map(t => ({ t: hm(t), extra: !r.jam.includes(t) })).sort((a, b) => a.t - b.t); }
function busNext(from) { return busJadwal(from).find(b => b.t >= G.minute) || null; }
// ==== HUTAN BAKAU BEDUL — TAMAN NASIONAL ALAS PURWO, BANYUWANGI (27 Des 2026) ====
// Peta darat 'bedul' (dermaga + pondok ranger + bumi perkemahan, 1672x941) dan layar samping 'kayak' (susur lorong bakau).
// Kayak: mancing udang (udang hanya mencolek umpan), bubu (dicek besok pagi), buaya muara (bisa menyambar isi keranjang kayak).
for (const t of ['siang', 'sore', 'malam']) { toLoad['bedul_' + t] = `assets/bg/bedul_${t}.webp?k2`; toLoad['bedul2_' + t] = `assets/bg/bedul2_${t}.webp?k2`; } // bedul2 = sambungan kanan (zona kavling besar)
for (const z of ['dangkal', 'tengah', 'lubuk']) toLoad["lorong_" + z] = `assets/bg/lorong_${z}.webp?a4`;
Object.assign(toLoad, { ky_kayak: 'assets/bakau/kayak.webp', ky_buaya: 'assets/bakau/buaya.webp', ky_kura: 'assets/bakau/kura.webp', np_slamet_pose: 'assets/npc/slamet_pose.webp',
  cp_bubu: 'assets/camp/bubu.webp', cp_kentongan: 'assets/camp/kentongan.webp', cp_udang_bakar: 'assets/camp/udang_bakar.webp', cp_kepiting_saus: 'assets/camp/kepiting_saus.webp',
  cp_sup_kepiting: 'assets/camp/sup_kepiting.webp', cp_udang_mentah: 'assets/fish/udang_galah.webp', cp_kepiting_mentah: 'assets/fish/kepiting.webp' });
Object.assign(BG_SETS, { bedul: /^bedul2?_/, kayak: /^lorong_/ });
Object.assign(LOCNAME, { bedul: 'Lokasi 7 · Dermaga Bedul, TN Alas Purwo', kayak: 'Lokasi 7 · Susur Hutan Bakau Alas Purwo' });
Object.assign(PLACE_NAME, { bedul: 'Dermaga Bedul', kayak: 'Hutan Bakau' });
Object.assign(FISH_LW, { udang_galah: 100, udang_windu: 80, kepiting: 92, kakap_putih: 118, belanak: 100, glodok: 74 });
Object.assign(FISH.udang_galah, { pat: 'sentak', dif: 2 }); Object.assign(FISH.udang_windu, { pat: 'tenang', dif: 1 }); Object.assign(FISH.kepiting, { pat: 'ngotot', dif: 2 });
Object.assign(FISH.kakap_putih, { pat: 'ngotot', dif: 4 }); Object.assign(FISH.belanak, { pat: 'licin', dif: 2 }); Object.assign(FISH.glodok, { pat: 'tenang', dif: 1 });
Object.assign(FISH.udang_raksasa, { pat: 'sentak', dif: 5 }); Object.assign(FISH.kepiting_raja, { pat: 'ngotot', dif: 5 });
// syarat buka: Lv 18 + misi dari Kang Dimas
LOCKS.push({ id: 'bedul', ic: '🐊', name: 'Hutan Bakau Bedul, Alas Purwo', lv: 18, route: 'pasar_bedul', giver: '✉️ Pesan dari Kang Dimas',
  story: '"Bambi! Temanku Pak Slamet, ranger di Alas Purwo, butuh bantuan memantau udang & kepiting di hutan bakau. Tapi hati-hati, di sana ada buaya muara. Buktikan dulu kamu pemancing yang sabar: tangkap 15 ikan."', goal: 'catch', n: 15, goalTxt: 'Tangkap 15 ikan (di mana saja)' });
BUS_RUTE.pasar_bedul = { title: '🚌 Halte Pasar — Bus Antarkota ke Banyuwangi', ke: 'bedul', dest: 'bedul', tujuan: 'Dermaga Bedul, TN Alas Purwo (Lokasi 7)', desc: 'bus malam-pagi antarkota ke ujung timur Jawa, turun di gerbang hutan bakau Bedul', trip: 150, fare: 55000,
  jam: ['05:00', '08:00', '11:00'], libur: ['13:00'] };
BUS_RUTE.bedul = { title: '🚌 Halte Bedul — Bus Pulang', ke: 'pasar_bedul', dest: 'hub', tujuan: 'Pasar & Warung (Lokasi 3)', desc: 'bus antarkota, turun di depan halte pasar', trip: 150, fare: 55000,
  jam: ['09:00', '12:00', '15:00', '17:00'], libur: ['19:00'] };
BUS_KE.bedul = '🐊 Alas Purwo'; BUS_KE.pasar_bedul = '🏪 Pasar'; ROUTES_FROM.pasar.push('pasar_bedul'); ROUTES_FROM.bedul = ['bedul'];
const bakau = () => (G.bakau = G.bakau || { bubu: 0, traps: [], kent: false, kuraN: 0, kuraDay: -1, tukikN: 0, tukikDay: -1, crocSafe: 0, crocLost: 0, ancoDay: -1, ancoN: 0 });
const pasang = () => { const h = (G.minute / 60 + G.day * 0.8) % 12.4; return h > 3 && h < 8.2; }; // air pasang (±5 jam tiap 12,4 jam)

// ---- PETA DERMAGA BEDUL (koordinat gambar)
CAMP_SITES.bedul = { fire: [1717, 511], fireBase: [1717, 485], seatB: [1640, 462], seatN: [1798, 462], seatN2: [1717, 590], stall: [1478, 348], halte: [-9999, -9999],
  spots: [{ id: 'A', x: 1200, y: 404, big: { cx: 1200, cy: 412, rx: 195, ry: 68 } }, { id: 'B', x: 1728, y: 314, big: { cx: 1728, cy: 322, rx: 175, ry: 50 } },
    { id: 'C', x: 2222, y: 412, big: { cx: 2222, cy: 420, rx: 190, ry: 62 } }, { id: 'D', x: 1300, y: 632, big: { cx: 1300, cy: 640, rx: 215, ry: 80 } },
    { id: 'E', x: 2132, y: 634, big: { cx: 2132, cy: 642, rx: 205, ry: 66 } }] }; // 5 kavling besar mengelilingi api unggun di tengah
const BEDUL_WW = 2523; let bedulCam = 0; // lebar peta gabungan (gambar kiri 1672 + sambungan 851)
const BEDUL_ZONE = [[150, 372], [240, 352], [470, 412], [585, 338], [690, 336], [705, 392], [760, 432], [830, 382], [905, 332], [980, 304], [1240, 322], [1420, 322], [1530, 262], [1920, 262], [2000, 322],
  [2420, 340], [2450, 420], [2440, 520], [2400, 722], [1900, 735], [1530, 740], [1240, 745], [1200, 800], [1192, 941], [990, 941], [1022, 820], [1060, 722], [900, 692], [858, 642], [790, 652], [462, 518], [150, 432]];
const BEDUL_OBST = [[1717, 497, 80, 38], [1640, 442, 42, 14], [1798, 444, 42, 14], [1587, 512, 16, 34], [1843, 512, 16, 34], [1717, 572, 50, 14]];
const bedulStand = (x, y) => { const ix = x / SS, iy = y / SS; return inPoly(ix, iy, BEDUL_ZONE) && !BEDUL_OBST.some(([cx, cy, rx, ry]) => Math.hypot((ix - cx) / rx, (iy - cy) / ry) < 1); };
const BEDUL_WOOD = [[960, 520], [1460, 470], [1560, 600], [1900, 520], [2000, 380], [2350, 540], [1500, 330], [1050, 560]];
const BEDUL_PT = { kayak: [215, 398], slamet: [792, 468], anco: [560, 478], halte: [1090, 905], kura: [775, 742] };
const slametHere = () => G.minute >= 5 * 60 && G.minute < 21 * 60;
const kayakOpen = () => G.minute >= 5 * 60 && G.minute < 19 * 60;
const tukikOk = () => G.day % 2 === 0 && G.minute >= 16 * 60 && G.minute < 18 * 60 && bakau().tukikDay !== G.day;
const ancoOk = () => G.minute >= 19 * 60 && G.minute < 23 * 60;

// ---- PEKEMAH LAIN DI BEDUL: kavling A/C/D/E dipakai pekemah (acak per hari), kavling B (atas, dekat api) khusus Bambi
const CAMP_MINE = { bedul: 'B', camp: 'B', hutan: 'B', pantai: 'B' }; // kavling khusus Bambi per lokasi
const BK_GEAR = [['kursi', 'lentera'], ['kursi', 'pemanggang', 'lentera'], ['matras', 'lentera', 'kuali'], ['kursi', 'hammock'], ['kompor', 'kursi', 'lentera']];
const BK_SAY = ['Monggo, Mas! Kemah di sini juga?', 'Tadi pagi ada lutung di pohon bakau, lho!', 'Hati-hati ke sungai sore-sore, katanya buaya suka muncul.', 'Kopinya masih panas, mampir sini, Mas!',
  'Besok mau ikut lepas tukik sama Pak Slamet.', 'Sepi ya di sini, cuma suara burung. Enak buat healing.', 'Dari Banyuwangi naik Gandroeng Asri juga, Mas?', 'Nanti malam bintangnya pasti bagus.'];
const BK_FIRE_SAY = ['Api unggunnya hangat, Mas.', 'Ayo duduk, cerita-cerita.', 'Enak ya, kemah rame-rame begini.', 'Ikan bakarnya wangi banget!'];
const BK_FIRE_OFF = [[-145, -35], [145, -35], [-99, 93], [99, 93]]; // posisi berdiri di sekitar api unggun (relatif ke titik api)
function extraCampers(site, taken, p = 0.65, min = 2) { // pekemah acak per hari di kavling yang masih kosong (bukan kavling Bambi)
  const out = [], S0 = { bedul: 7.3, camp: 5.1, hutan: 3.7, pantai: 2.3 }[site] || 3.1;
  const ALL = CAMP_SITES[site].spots.map(q => q.id).filter(q => q !== CAMP_MINE[site]);
  let pads = ALL.filter((q, i) => hash01(G.day * S0 + i * 1.9) < p);
  { const free = ALL.filter(q => !taken.has(q)), have = pads.filter(q => !taken.has(q)).length; // minimal beberapa kavling terisi supaya tidak sepi
    if (have < Math.min(min, free.length)) pads = [...new Set([...pads.filter(q => !taken.has(q)), ...free.sort((a, b) => hash01(G.day * S0 + a.charCodeAt(0)) - hash01(G.day * S0 + b.charCodeAt(0)))])].slice(0, Math.min(min, free.length)); }
  pads.forEach((pad, i) => { if (taken.has(pad)) return; taken.add(pad); const sp = CAMP_SITES[site].spots.find(q => q.id === pad), k = campObjScale(sp.y * SS), n = G.day * 13 + i * 5 + S0;
    out.push({ who: 'bkemah', pad, prog: 1, show: true, i, tent: TAMU_TENTS[Math.floor(hash01(n * 1.7) * TAMU_TENTS.length)], look: regionLook(site, hash01(G.day * 3.3 + S0 + i * 2.7), hash01(G.day * 6.1 + S0 + i * 4.3)),
      gear: BK_GEAR[Math.floor(hash01(n * 2.3) * BK_GEAR.length)], say: Math.floor(hash01(n * 4.1) * BK_SAY.length), tx: sp.x * SS, ty: sp.y * SS, side: [sp.x * SS + 62 * k, sp.y * SS + 6], sp }); });
  return out;
}
function bedulOwners() {
  const C = campState();
  return extraCampers('bedul', new Set([C.tent && C.tent.site === 'bedul' && C.tent.spot, camp.pitch && camp.pitch.spot, CAMP_MINE.bedul].filter(Boolean)));
}
function bkWhere(o) { // posisi pekemah: siang di depan tenda, senja di api unggun, malam tidur
  const m = G.minute, b = o.sp.big, S = (x, y) => [x * SS, y * SS];
  if (m >= 21 * 60 + 30 || m < 6 * 60 + 45) return null;
  const home = S(b.cx + (o.i % 2 ? -0.42 : 0.42) * b.rx, b.cy + 0.45 * b.ry), fo = BK_FIRE_OFF[o.i % 4], fp = [CAMP_PT.fire[0] + fo[0], CAMP_PT.fire[1] + fo[1]], fire = S(fp[0], fp[1]);
  if (m >= 17 * 60 + 30 && m < 17 * 60 + 45) { const a = walkAt([home, fire], 17 * 60 + 30, 60); if (a) return a; }
  if (m >= 17 * 60 + 30) return { x: fire[0], y: fire[1], mode: 'stand', dir: fo[0] < 0 ? 'r' : 'l', fire: true };
  const dirs = ['d', 'l', 'd', 'r'], step = Math.floor((m + o.i * 7) / 25) % 4;
  return { x: home[0], y: home[1], mode: 'stand', dir: dirs[step] };
}
function drawExtraCampers(items) {
  const im = g => IMG[(g === 'kursi' || g === 'lentera' || g === 'kompor' || g === 'matras' ? 'tn_' : 'cp_') + ({ kuali: 'tungku_kuali' }[g] || g)];
  const BIGP = { hammock: [0.8, -0.18], pemanggang: [-0.62, 0.38], kuali: [-0.62, 0.38], lentera: [0.33, -0.1], kursi: [0.62, 0.42], matras: [0.62, 0.5], kompor: [-0.62, 0.42] };
  const site = campSite();
  for (const o of campOwners().filter(o => o.who === 'bkemah')) {
    const b = o.sp.big, k = campObjScale(o.ty);
    for (const g of o.gear) { const p = GEAR_POS[g], I = im(g), f = BIGP[g]; if (!p || !I || !f) continue;
      const w = p[2] * k, h = w * I.height / I.width, x = (b.cx + f[0] * b.rx) * SS, y = (b.cy + f[1] * b.ry) * SS;
      items.push({ y, d: () => { const cf = charFilter(); ctx.save(); if (cf) ctx.filter = cf; ctx.drawImage(I, x - w / 2, y - h, w, h); ctx.restore(); } }); }
    const wv = bkWhere(o); if (!wv) continue; const ws = WALKSHEET[o.look]; if (!ws || !IMG[ws[0]]) continue;
    const tall = 110 * campScale(wv.y), kk = tall / 184, row = { d: 0, l: 1, r: 2, u: 3 }[wv.dir], fr = wv.mode === 'walk' ? Math.floor(now * 7) % 4 : 0, near = dist(P.x, P.y, wv.x, wv.y) < 80;
    items.push({ y: wv.y, d: () => { shadow(wv.x, wv.y, tall * 0.16); const cf = charFilter(); ctx.save(); if (cf) ctx.filter = cf;
      ctx.drawImage(IMG[ws[0]], (row * 4 + fr) * 112, 0, 112, 184, wv.x - 56 * kk, wv.y - 184 * kk, 112 * kk, 184 * kk); ctx.restore();
      if (near && !menuOpen) speech(wv.x, wv.y - tall - 6, wv.fire ? BK_FIRE_SAY[(o.say + o.i) % BK_FIRE_SAY.length] : BK_SAY[o.say]); } });
  }
  const MINE = CAMP_MINE[site]; if (!MINE) return; const mine = CAMP_PT.spots.find(q => q.id === MINE), C = campState();
  if (!(C.tent && (C.tent.site || 'camp') === site && C.tent.spot === MINE) && !(camp.pitch && camp.pitch.spot === MINE))
    items.push({ y: mine.y * SS - 30, d: () => label('⛺ Kavling Bambi', mine.x * SS, mine.y * SS - 62 + Math.sin(now * 3) * 2, 11, '#ffe9b8') });
}

function bedulUpdate(dt) {
  bakau(); if (!G.bedulSeen) { G.bedulSeen = G.day; }
  ambientUpdate(dt, 'bedul'); windUpdate(dt, 'leaf');
  if (campTick(dt) || menuOpen) { if (!menuOpen) advanceTime(dt * chillSpeed()); return; }
  walkUpdate(dt, 170, bedulStand, y => campScale(y));
  advanceTime(dt * 1.2);
  if (pasCheck('bedul')) return;
  const px = P.x / SS, py = P.y / SS, near = (pt, r) => Math.hypot(px - pt[0], py - pt[1]) < r;
  if (py > 875) { hint('<kbd>E</kbd> 🚌 Jalan ke halte → <b>bus pulang ke Pasar</b>'); if (hit('e')) menuBus('bedul'); return; }
  if (slametHere() && near(BEDUL_PT.slamet, 62)) { hint(`<kbd>E</kbd> Ngobrol sama <b>Pak Slamet</b>${tukikOk() ? ' · 🐢 ada pelepasan tukik sore ini!' : ''}`); if (hit('e')) slametTalk(); return; }
  if (near(BEDUL_PT.kayak, 70)) { hint(kayakOpen() ? '<kbd>E</kbd> 🛶 Naik kayak → <b>susur hutan bakau</b>' : '🛶 Kayak tidak disewakan malam hari (buaya sedang aktif) · buka 05:00'); if (hit('e') && kayakOpen()) menuKayak(); return; }
  if (ancoOk() && near(BEDUL_PT.anco, 60)) { hint('<kbd>E</kbd> 🏮 Pasang anco (jaring angkat) di bawah lentera'); if (hit('e')) ancoGo(); return; }
  if (dist(P.x, P.y, CP('stall').x, CP('stall').y) < 60) { { const K = KIOSK[scene]; hint(K ? `<kbd>E</kbd> 🛒 ${K.name} (${K.role}) — tenda, perlengkapan & bahan masak` : '<kbd>E</kbd> 🪧 Papan Ranger — tenda, bahan & perlengkapan'); } if (hit('e')) menuCampShop(); return; }
  if (near(BEDUL_PT.kura, 120) && kuraBask()) hint('🐢 Seekor kura-kura ambon berjemur di batu tepi sungai…');
  if (campInteract()) return;
  if (!near(BEDUL_PT.kura, 120)) hint(null);
}
const kuraBask = () => G.minute >= 8 * 60 && G.minute < 16 * 60 && !isRaining();
function drawSlamet(items) {
  if (!slametHere()) return; const im = IMG.np_slamet_pose; if (!im) return; const [ix, iy] = BEDUL_PT.slamet, x = ix * SS, y = iy * SS, fw = im.width / 4;
  const nearB = dist(P.x, P.y, x, y) < 90, fr = nearB ? 2 : (now % 11 > 9.5 ? 3 : Math.floor(now * 1.2) % 2), h = 100 * campScale(y), w = h * fw / im.height;
  items.push({ y, d: () => { shadow(x, y, w * 0.28); const cf = charFilter(); ctx.save(); if (cf) ctx.filter = cf; ctx.drawImage(im, fr * fw, 0, fw, im.height, x - w / 2, y - h, w, h); ctx.restore();
    friendMark('slamet', x, y - h, 90, 'Pak Ranger Slamet');
    if (nearB && !menuOpen && now % 8 < 3) speech(x, y - h - 30, tukikOk() ? 'Ada tukik mau dilepas!' : G.minute >= 17 * 60 ? 'Hati-hati, senja buaya aktif.' : 'Sugeng rawuh, Mas!'); } });
}
function drawKura(x, y, w, f = 1) { const im = IMG.ky_kura; if (!im) return; const h = w * im.height / im.width; ctx.save(); ctx.translate(x, y); if (f < 0) ctx.scale(-1, 1); ctx.drawImage(im, -w / 2, -h * 0.78, w, h); ctx.restore(); }
function bedulDraw() {
  { const ww = BEDUL_WW * SS, tg = clamp(P.x - W / 2, 0, ww - W); bedulCam = Math.abs(tg - bedulCam) > 400 ? tg : bedulCam + (tg - bedulCam) * 0.12; } // kamera halus mengikuti Bambi
  ctx.save(); ctx.translate(-Math.round(bedulCam * RES) / RES, 0);
  for (const [k, off, wd] of [['bedul', 0, 1672], ['bedul2', 1672, BEDUL_WW - 1672]]) { if (!IMG[k + '_siang']) continue;
    const a = Math.max(bedulCam, off * SS), b = Math.min(bedulCam + W, (off + wd) * SS); if (b <= a) continue;
    drawTOD(k + '_siang', k + '_sore', k + '_malam', a / SS - off, 0, (b - a) / SS, 941, a, 0, b - a, H); }
  drawWater('bedul', bedulCam);
  if (tod().malam < 0.5 && !isRaining()) drawBirds();
  const bob = Math.sin(now * 3) * 2;
  label('🛶 KAYAK', BEDUL_PT.kayak[0] * SS, (BEDUL_PT.kayak[1] - 60) * SS + bob, 12, '#ffe9b8');
  label('⬇ HALTE BUS', BEDUL_PT.halte[0] * SS, 912 * SS + bob, 12, '#ffe9b8');
  if (ancoOk()) { label('🏮 ANCO', BEDUL_PT.anco[0] * SS, (BEDUL_PT.anco[1] - 62) * SS + bob, 12, '#ffe9b8'); lampGlow(BEDUL_PT.anco[0] * SS, (BEDUL_PT.anco[1] - 30) * SS); }
  if (kuraBask()) drawKura(BEDUL_PT.kura[0] * SS, BEDUL_PT.kura[1] * SS + Math.sin(now * 0.7) * 0.5, 34, -1);
  { const items = []; drawCamp(items); drawSlamet(items); drawExtraCampers(items); pasDraw('bedul', items, charFilter());
    if (camp.wakeT > 0 && !P.moving) { camp.wakeT -= 1 / 60; items.push({ y: P.y, d: () => drawBambiCamp(11, P.x, P.y) }); }
    else if (!camp.sit && !camp.pitch) { camp.wakeT = 0; items.push({ y: P.y, d: () => drawPlayer(campScale(P.y)) }); }
    campMarks(items); items.sort((a, b) => a.y - b.y).forEach(i => i.d()); }
  if (tod().malam > 0.5) fireflyCamp();
  drawCampGlow(); ctx.restore();
  drawCookBar(); drawWind(); drawRain(); // UI layar: tidak ikut kamera
}
function lampGlow(x, y) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 2, x, y, 60); g.addColorStop(0, 'rgba(255,200,110,.5)'); g.addColorStop(1, 'rgba(255,160,60,0)'); ctx.fillStyle = g; ctx.fillRect(x - 60, y - 60, 120, 120); ctx.restore(); }

// ---- PAK RANGER SLAMET
FRIENDS.slamet = { name: 'Pak Slamet', ic: '🧑‍🌾', face: 'assets/npc/slamet_potret.webp', role: 'Ranger TN Alas Purwo', where: 'Dermaga Bedul, Alas Purwo (05:00–21:00)', day: 2 };
SPK.s = { name: 'Pak Slamet', face: 'assets/npc/slamet_potret.webp' };
GIFT_PREF.slamet = (it) => it.k === 'fish' ? (it.key === 'red_devil' ? -1 : ['kakap_putih', 'kepiting', 'udang_galah', 'kepiting_raja', 'udang_raksasa'].includes(it.key) ? 3 : FISH[it.key].bakau ? 2 : 1) : (['pepes', 'bakar', 'pindang'].includes(it.key) ? 3 : 2);
GIFT_SAY.slamet = { 3: 'Wah, iki apik tenan, Mas! Matur nuwun sanget!', 2: 'Lumayan, Mas. Nanti dimasak sama istri di rumah.', 1: 'Matur nuwun, Mas.', '-1': 'Waduh, Red Devil… ikan pendatang itu merusak sungai, Mas.' };
SCENES.slamet = [
  { id: 'sl2', h: 2, title: 'Penjaga Bakau', hint: 'Pak Slamet sedang memandangi sungai dari dermaga.', when: () => scene === 'bedul' && G.minute < 17 * 60,
    lines: [
      ['s', 0, 'Mas Bambi, tahu kenapa hutan bakau ini penting? Akarnya menahan ombak, jadi kampung di belakang sana aman dari abrasi.'],
      ['s', 0, 'Udang dan kepiting bertelur di sela akar. Kalau bakaunya habis, nelayan juga ikut habis.'],
      ['b', 1, 'Jadi Bapak menjaga rumah mereka, ya.'],
      { ask: 'Pak Slamet tersenyum menunggu jawaban Bambi.', opts: [
        { t: 'Aku mau bantu jaga juga, Pak!', gain: 2, then: [['s', 1, 'Hahaha! Nah, begitu. Ini, Bapak kasih satu bubu. Pasang di akar bakau, besok pagi dicek.']] },
        { t: 'Berat juga ya jadi ranger…', gain: 1, then: [['s', 0, 'Berat, tapi senang. Bapak sudah dua puluh tahun di sini. Ini, bawa satu bubu buat belajar.']] }] },
    ],
    reward: () => { bakau().bubu++; return '🪤 <b>+1 Bubu</b> dari Pak Slamet.'; } },
  { id: 'sl5', h: 5, title: 'Tanda-tanda Buaya', hint: 'Pak Slamet memegang teropong, sepertinya mau mengajari sesuatu.', when: () => scene === 'bedul',
    lines: [
      ['s', 2, 'Mas, buaya muara itu tidak jahat. Dia cuma lapar, dan bau ikan di keranjang kayakmu itu undangan makan malam.'],
      ['s', 0, 'Perhatikan tanda-tandanya: burung tiba-tiba terbang semua, gelembung kecil naik, lalu sepasang mata muncul pelan-pelan.'],
      ['s', 1, 'Kalau sudah lihat tanda itu, diam. Jangan mendayung ke arahnya, jangan mancing. Biarkan dia lewat.'],
      ['b', 2, 'Siap, Pak. Diam, jangan panik.'],
    ],
    reward: () => { perk('crocSense'); return '👀 <b>Mata Ranger</b>: tanda bahaya buaya muncul lebih awal (+1,2 detik untuk bereaksi).'; } },
  { id: 'sl8', h: 8, title: 'Patroli Malam', hint: 'Pak Slamet menyalakan senter besar di dermaga.', when: () => scene === 'bedul' && G.minute >= 19 * 60,
    lines: [
      ['s', 0, 'Mas Bambi, ikut patroli malam? Naik perahu ranger, pelan-pelan saja.'],
      ['n', 0, 'Perahu meluncur tanpa suara. Senter menyapu akar bakau… lalu berhenti pada dua titik merah menyala di kejauhan.'],
      ['s', 1, 'Itu dia. Buaya betina tua, Bapak panggil dia Mbah Rawa. Sudah ada di sini sebelum Bapak jadi ranger.'],
      ['b', 1, 'Dari jauh begini… dia malah kelihatan anggun.'],
      ['s', 1, 'Nah. Sekarang Mas Bambi sudah jadi bagian dari hutan ini. Bubumu boleh tambah, pakai yang punya Bapak.'],
    ],
    reward: () => { perk('bubu5'); bakau().bubu = Math.max(bakau().bubu, 5); santaiAdd(30, '🔦 Patroli malam di hutan bakau.'); return '🪤 Bubu jadi <b>5</b> & boleh pasang 5 sekaligus · 🐊 kenal Mbah Rawa.'; } },
];
const bubuMax = () => hperk('bubu5') ? 5 : 3;
const SLAMET_TALK = ['Sugeng rawuh di Alas Purwo, Mas! Hutan di sini masih perawan, banyak satwa.', 'Kalau air pasang, buaya lebih sering masuk lorong. Hati-hati.', 'Lubuk Bakau itu paling dalam. Udang galah besar-besar di sana, tapi ya… itu juga rumah buaya.',
  'Pagi-pagi enak cek bubu. Sebelum jam tujuh, isinya biasanya lebih banyak.', 'Kura-kura ambon suka berjemur di akar kalau matahari sudah tinggi.', 'Kemah di sini malam hari ramai suara kodok. Bapak malah tidak bisa tidur kalau sepi.',
  'Di Pantai Ngagelan sana, penyu naik bertelur. Kami tetaskan, lalu tukiknya dilepas ke laut.'];
function slametTalk() {
  const sc = sceneReady('slamet'); if (sc) return scenePlay('slamet', sc);
  if (talkAskMaybe('slamet')) return;
  const first = fTalk('slamet');
  const t = (first ? 'Eh, Mas Bambi! ' : '') + SLAMET_TALK[(G.day + (first ? 0 : 3)) % SLAMET_TALK.length] + `<div class="dlg-req">🌊 Air <b>${pasang() ? 'PASANG' : 'surut'}</b>${tukikOk() ? ' · 🐢 sore ini ada pelepasan tukik!' : ''}</div>`;
  friendChat('slamet', t, G.minute >= 17 * 60 ? 2 : first ? 1 : 0, [...(tukikOk() ? [['🐢 Ikut lepas tukik', 'green', tukikScene]] : []), ['🛖 Perlengkapan ranger', '', menuSlamet]]);
}
function menuSlamet() {
  const B = bakau(), free = bubuMax() - B.bubu;
  openMenu('🛖 Pondok Ranger — Pak Slamet', body => {
    body.append(el('div', { class: 'sub', html: `🌊 Air sekarang: <b>${pasang() ? 'PASANG' : 'surut'}</b> · 🐊 buaya paling aktif senja (17:00–19:00) & di Lubuk Bakau` }));
    if (tukikOk()) body.append(el('div', { class: 'row' }, el('div', { class: 'grow', html: '🐢 <b>Pelepasan tukik di Pantai Ngagelan</b><div class="sub">Ikut melepas bayi penyu ke laut (±1 jam). Hanya sore hari, 2 hari sekali.</div>' }), button('🐢 Ikut', 'green', () => { closeMenu(); setTimeout(tukikScene, 80); })));
    else body.append(el('div', { class: 'sub' }, `🐢 Pelepasan tukik: sore (16:00–18:00) setiap 2 hari sekali${G.day % 2 === 0 && B.tukikDay === G.day ? ' · hari ini sudah ikut 💚' : G.day % 2 ? ' · besok ada' : ''}.`));
    body.append(el('h3', {}, '🛖 Perlengkapan ranger'));
    body.append(el('div', { class: 'row' }, el('img', { src: 'assets/camp/bubu.webp', style: 'width:48px;height:48px' }), el('div', { class: 'grow', html: `<b>Bubu bambu</b> — Rp 25.000<div class="sub">Pasang di akar bakau saat naik kayak, cek besok pagi. Punya ${B.bubu}/${bubuMax()}.</div>` }),
      button('Beli', 'orange', () => { G.money -= 25000; B.bubu++; sfx('coin'); closeMenu(); menuSlamet(); }, free <= 0 || G.money < 25000)));
    body.append(el('div', { class: 'row' }, el('img', { src: 'assets/camp/kentongan.webp', style: 'width:48px;height:48px' }), el('div', { class: 'grow', html: `<b>Kentongan bambu</b> — Rp 40.000<div class="sub">Buaya lebih jarang mendekat. Saat ada tanda bahaya, tekan <kbd>K</kbd> untuk mengusirnya.</div>` }),
      button(B.kent ? 'Sudah punya' : 'Beli', 'orange', () => { G.money -= 40000; B.kent = true; sfx('coin'); closeMenu(); menuSlamet(); }, B.kent || G.money < 40000)));
  });
}
function tukikScene() {
  const B = bakau(); B.tukikDay = G.day; advanceTime(60);
  const ov = el('div', { class: 'meal-cg' }); ov.innerHTML = '<img src="assets/bakau/tukik.webp" alt=""><div class="meal-title">🐢 Pelepasan Tukik · Pantai Ngagelan</div>'; $('wrap').append(ov); sfx('sparkle');
  narrate('🐢 Pelepasan tukik', [
    ['n', 0, 'Pak Slamet mengajak Bambi ke Pantai Ngagelan. Matahari mulai turun, pasirnya hangat dan berwarna jingga.'],
    ['s', 1, 'Pegang pelan-pelan, Mas. Taruh di pasir, biar dia jalan sendiri ke laut. Dia harus ingat pantai ini.'],
    ['n', 0, 'Tukik-tukik kecil merangkak tertatih, meninggalkan jejak mungil di pasir basah… lalu ombak pertama menyambut mereka.'],
    ['s', 0, 'Dari seribu tukik, mungkin cuma satu yang kembali ke sini puluhan tahun lagi untuk bertelur.'],
    ['b', 1, 'Semoga yang tadi itu jadi yang satu itu, ya, Pak.'],
  ], () => { ov.remove(); document.body.classList.remove('scene-mode'); B.tukikN++; fAdd('slamet', 2); santaiAdd(30, '🐢 Melepas tukik ke laut di Pantai Ngagelan.'); gainXp(30, 'melepas tukik');
    toast(`🐢 Tukik ke-${B.tukikN} kembali ke laut · ⭐ Pak Slamet +`, 3500); save(); });
}
function ancoGo() {
  const B = bakau(); if (B.ancoDay !== G.day) { B.ancoDay = G.day; B.ancoN = 0; }
  if (B.ancoN >= 3) { toast('🏮 Udang sudah jarang datang malam ini. Besok lagi ya.', 2600); return; }
  if (G.cooler.length >= coolerMax()) { toast('🧊 Cooler penuh!', 2400); return; }
  B.ancoN++; advanceTime(30); sfx('cast');
  const n = 1 + Math.floor(Math.random() * 3), got = [];
  for (let i = 0; i < n && G.cooler.length < coolerMax(); i++) { const t = Math.random() < 0.8 ? 'udang_windu' : Math.random() < 0.6 ? 'udang_galah' : 'belanak'; kyGain(t, null, 'cooler'); got.push(FISH[t].name); }
  santaiAdd(5, '🏮 Menunggu udang datang ke cahaya lentera…');
  toast(`🏮 Anco diangkat (30 menit)… dapat <b>${got.join(', ')}</b> → cooler`, 3500);
}

// ---- KAYAK: susur lorong bakau (layar samping)
const KY = { x: 200, v: 0, f: 1, stroke: 0, basket: [], st: 'paddle', fish: null, croc: null, crocCd: 20, card: null, cam: 0, shake: 0 };
const KY_TW = Math.round(2000 * 720 / 667), KY_TILES = ['dangkal', 'dangkal', 'tengah', 'tengah', 'lubuk', 'lubuk'], KY_L = KY_TW * 6;
const KY_ZN = { dangkal: '🌿 Lorong Dangkal', tengah: '🌳 Lorong Tengah', lubuk: '🐊 Lubuk Bakau' };
const KY_WATER = 417, KY_Y = 612, KY_CAP = 10, KY_FARE0 = 15000;
const KY_FAREF = () => (G.car && G.car.type === 'jimny' ? 0 : KY_FARE0);
const KY_FISH = { dangkal: { glodok: 28, belanak: 28, udang_windu: 26, udang_galah: 10, kepiting: 4 },
  tengah: { udang_galah: 34, udang_windu: 20, kakap_putih: 14, belanak: 16, kepiting: 8, glodok: 3 },
  lubuk: { udang_galah: 34, kakap_putih: 26, kepiting: 12, belanak: 6, udang_raksasa: 1.6 } };
const BUBU_LOOT = { dangkal: { udang_windu: 50, glodok: 30, kepiting: 20 }, tengah: { udang_galah: 35, udang_windu: 30, kepiting: 35 }, lubuk: { kepiting: 55, udang_galah: 40, kepiting_raja: 4 } };
const BUBU_SPOTS = [1500, 3400, 5300, 7400, 9500, 11700], KURA_SPOTS = [2700, 6900, 10500];
const kyZone = (x = KY.x) => KY_TILES[clamp(Math.floor(x / KY_TW), 0, 5)];
const wpick = T => { let s = 0; for (const k in T) s += T[k]; let r = Math.random() * s; for (const k in T) { r -= T[k]; if (r <= 0) return k; } return Object.keys(T)[0]; };
function menuKayak() {
  const B = bakau();
  openMenu('🛶 Kayak Sewaan — Dermaga Bedul', body => {
    body.append(el('div', { class: 'sub', html: `Sewa <b>${rp(KY_FAREF())}</b> sekali jalan, sampai jam 19:00. Keranjang kayak muat <b>${KY_CAP}</b> tangkapan.<br>🌊 Air <b>${pasang() ? 'PASANG' : 'surut'}</b> · 🪤 Bubu ${B.traps.length} terpasang / punya ${B.bubu} · ${B.kent ? '🥁 kentongan siap' : '🥁 belum punya kentongan'}` }));
    body.append(el('div', { class: 'sub', html: '<b>Cara main:</b> <kbd>A</kbd>/<kbd>D</kbd> mendayung · berhenti lalu <kbd>E</kbd> mancing udang · <kbd>E</kbd> di akar bertanda untuk bubu · <kbd>Q</kbd> pulang ke dermaga.' }));
    body.append(el('div', { class: 'sub', html: '🐊 <b>Awas buaya!</b> Kalau burung beterbangan & ada mata mengintip: <b>diam</b> (jangan dayung/mancing) atau <b>dayung menjauh</b>. Kalau disambar, kayak terbalik dan isi keranjang hilang (Pak Slamet akan menolongmu). Tangkapan aman setelah dibawa ke dermaga.' }));
    body.append(el('div', { class: 'big-actions' }, button(`🛶 Naik kayak (${rp(KY_FAREF())})`, 'green', () => { G.money -= KY_FAREF(); closeMenu(); kayakStart(); }, G.money < KY_FAREF())));
  });
}
function kayakStart() { Object.assign(KY, { x: 220, v: 0, f: 1, stroke: 0, basket: [], st: 'paddle', fish: null, croc: null, crocCd: 18, card: null, cam: 0, shake: 0, leaving: false, capsized: false, lostN: 0 }); goto('kayak'); }
function kayakReturn(auto) {
  const far = KY.x > 500, mins = far ? Math.round(KY.x / KY_L * 40) + 5 : 0, B = KY.basket; let kept = 0, lost = 0;
  for (const f of B) { if (G.cooler.length < coolerMax()) { G.cooler.push(f); kept++; } else lost++; }
  KY.basket = []; KY.st = 'paddle'; KY.croc = null;
  goto('bedul', () => { if (mins) advanceTime(mins); P.x = (BEDUL_PT.kayak[0] + 40) * SS; P.y = (BEDUL_PT.kayak[1] + 10) * SS; P.dir = 'right';
    toast(`🛶 Berlabuh di Dermaga Bedul${mins ? ` (mendayung pulang ${mins} menit)` : ''}.${kept ? ` 🧊 ${kept} tangkapan masuk cooler.` : ''}${lost ? ` ⚠️ Cooler penuh, ${lost} dilepas.` : ''}`, 4000); save(); });
}
function kyGain(type, kg, dest = 'basket') {
  const F = FISH[type]; if (kg == null) kg = +(F.kg[0] + Math.random() * (F.kg[1] - F.kg[0])).toFixed(2);
  const isNew = !G.dex[type], prevMax = G.dex[type] ? G.dex[type].max : 0, d = G.dex[type] = G.dex[type] || { n: 0, max: 0 }; d.n++; d.max = Math.max(d.max, kg);
  const f = { type, kg: +kg.toFixed(2) }; (dest === 'cooler' ? G.cooler : KY.basket).push(f);
  missionProgress('catch', type, 1); missionProgress('any', null, 1); missionProgress('big', null, 1, kg); missionProgress('loc', 'bakau', 1);
  if (F.rar === 'Langka' || F.rar === 'Legenda') missionProgress('rare', null, 1);
  gainXp((FISH_XP[F.rar] || 6) + (isNew ? 50 : 0), isNew ? 'jenis baru!' : F.name); questProgress('catch'); if (kg >= 2) questProgress('big');
  if (isNew) gainIlham(1, `tangkapan baru: ${F.name}`);
  const rec = recordCheck(f, prevMax, 'bakau');
  return { f, isNew, rec, medal: medalOf(type, kg) };
}
function drawKayakHull(x, y, fl, front) { // kayak merah tampak samping (sprite pixel), front = digambar di depan Bambi (menutupi kaki)
  const im = IMG.kayak_samping; ctx.save(); ctx.translate(x, y + Math.sin(now * 1.6) * 1.2);
  if (!front) { ctx.fillStyle = 'rgba(0,30,40,.25)'; ctx.beginPath(); ctx.ellipse(0, 22, 130, 8, 0, 0, 7); ctx.fill(); ctx.restore(); return; }
  if (fl) ctx.scale(-1, 1); ctx.rotate(Math.sin(now * 1.1) * 0.012);
  if (im) ctx.drawImage(im, -im.width * 0.86 / 2, -26, im.width * 0.86, im.height * 0.86 * 1.15);
  ctx.restore();
}
function kyCast() { // mancing di kayak memakai mini-game mancing yang sama dengan perahu (tarik-ulur, ikan lari, tegangan senar)
  if (KY.basket.length >= KY_CAP) { toast('🧺 Keranjang kayak penuh! Pulang dulu ke dermaga (<kbd>Q</kbd>).', 2800); return; }
  if (KY.croc) { toast('🐊 Ada tanda bahaya! Diam dulu atau menjauh…', 2400); return; }
  KY.v = 0; KY.st = 'paddle'; KY.fish = null; hint(null); fishing.loc = 'bakau'; fishing.bkZone = kyZone(); fishing.croc = null; fishing.crocCd = 25; goto('perahu'); return;
  KY.st = 'fish'; KY.fish = { ph: 'wait', t: 0, next: rand(1.5, 3.5), nib: 0, need: 1 + Math.floor(Math.random() * 3), type: wpick(KY_FISH[kyZone()]), shake: 0 }; sfx('cast');
}
function kyFishUpdate(dt) {
  const F = KY.fish; F.t += dt; F.shake = Math.max(0, F.shake - dt);
  if (down('a', 'arrowleft', 'd', 'arrowright') || hit('q')) { KY.st = 'paddle'; KY.fish = null; hint(null); return; }
  const strong = FISH[F.type].str >= 1.4, pull = hit('e', ' ');
  if (F.ph === 'wait') {
    hint(F.shake > 0 ? '🦐 Pelampung bergetar… <b>tunggu</b>, jangan disentak dulu!' : '🎣 Tunggu pelampung <b>tenggelam</b>, lalu sentak <kbd>E</kbd> · gerak = berhenti mancing');
    if (pull) { if (F.shake > 0) { toast('💨 Terlalu cepat! Udangnya kabur.', 2200); sfx('lose'); F.type = wpick(KY_FISH[kyZone()]); F.nib = 0; F.next = F.t + rand(2, 4); F.shake = 0; } return; }
    if (F.t >= F.next) { if (F.nib < F.need) { F.nib++; F.shake = 0.5; F.next = F.t + rand(0.7, 1.7); sfx('click'); } else { F.ph = 'bite'; F.t0 = F.t; F.win = (strong ? 0.95 : 0.8) + (campBuff('melek') ? 0.25 : 0); sfx('strike'); } }
  } else if (F.ph === 'bite') {
    hint('❗ <b>Pelampung tenggelam! Sentak <kbd>E</kbd> sekarang!</b>');
    if (pull) { if (strong) { F.ph = 'reel'; F.prog = 0.3; F.ten = 0.25; F.burst = 0; F.bt = rand(1.2, 2.4); sfx('reel'); } else return kyCatch(F.type); }
    else if (F.t - F.t0 > F.win) { toast('😅 Telat… umpannya habis dimakan.', 2200); KY.st = 'paddle'; KY.fish = null; hint(null); }
  } else if (F.ph === 'reel') {
    const hold = down('e', ' '), S = FISH[F.type].str;
    F.bt -= dt; if (F.bt <= 0) { if (F.burst > 0) { F.burst = 0; F.bt = rand(1.2, 2.6); } else { F.burst = rand(0.7, 1.2); F.bt = F.burst; sfx('strike'); } }
    if (hold) { F.prog += dt * (0.32 - S * 0.06); F.ten += dt * (F.burst > 0 ? 0.95 : 0.28); } else { F.ten -= dt * 0.55; F.prog -= dt * (F.burst > 0 ? 0.12 : 0.03); }
    F.ten = clamp(F.ten, 0, 1.2); hint(F.burst > 0 ? '⚠️ <b>Ikan meronta! LEPAS</b> tombol dulu!' : 'Tahan <kbd>E</kbd>/<kbd>Spasi</kbd> untuk menarik · lepas saat meronta');
    if (F.ten >= 1) { toast('💥 Senar putus!', 2400); sfx('lose'); KY.st = 'paddle'; KY.fish = null; return; }
    if (F.prog <= 0) { toast('🐟 Lepas…', 2000); sfx('lose'); KY.st = 'paddle'; KY.fish = null; return; }
    if (F.prog >= 1) return kyCatch(F.type);
  }
}
function kyCatch(type) {
  const r = kyGain(type); KY.st = 'paddle'; KY.fish = null; hint(null);
  KY.card = { ...r, t: 0 }; if (FISH[type].rar === 'Legenda') jingle('legend'); else { sfx('catch'); if (r.isNew) setTimeout(() => sfx('sparkle'), 380); } save();
}
function bubuAt(i) { return bakau().traps.find(t => t.s === i); }
const bubuReady = t => G.day > t.day && G.minute >= 5 * 60 || G.day > t.day + 1;
function bubuLift(i) {
  const B = bakau(), t = bubuAt(i), z = kyZone(BUBU_SPOTS[i]); B.traps = B.traps.filter(o => o !== t);
  const early = G.minute < 7 * 60 && G.day === t.day + 1, n = Math.random() < 0.15 ? 0 : 1 + (early ? 1 : 0) + (Math.random() < 0.35 ? 1 : 0), got = [];
  for (let k = 0; k < n; k++) { if (KY.basket.length >= KY_CAP) { got.push('(keranjang penuh)'); break; } const ty = wpick(BUBU_LOOT[z]); const r = kyGain(ty); got.push(FISH[ty].name + (r.isNew ? ' 🆕' : '')); if (FISH[ty].rar === 'Legenda') jingle('legend'); }
  sfx(n ? 'catch' : 'lose'); santaiAdd(4, '🪤 Mengangkat bubu dari sela akar bakau…');
  toast(n ? `🪤 Bubu diangkat${early ? ' (pagi-pagi, isinya lebih banyak!)' : ''}: <b>${got.join(', ')}</b>` : '🪤 Bubu kosong… cuma ada daun bakau. Pasang lagi ya.', 4000); save();
}
function kyCrocChance() {
  const m = G.minute, z = kyZone(); let p = 1 / 75; if (m >= 17 * 60) p *= 2.2; p *= z === 'lubuk' ? 2 : z === 'tengah' ? 1 : 0.35;
  if (pasang()) p *= 1.4; if (bakau().kent) p *= 0.6; if (!KY.basket.length) p *= 0.5; return p;
}
function crocUpdate(dt) {
  const C = KY.croc;
  if (!C) { KY.crocCd -= dt; if (KY.crocCd <= 0 && Math.random() < kyCrocChance() * dt) crocStart(); return; }
  C.t += dt; const side = Math.sign(C.x - KY.x) || 1;
  if (C.ph === 'warn') {
    if (KY.v * side > 30) C.toward += Math.abs(KY.v) * dt;
    if (hit('k') && bakau().kent) { C.ph = 'flee'; C.t = 0; sfx('bell'); toast('🥁 Tok-tok-tok! Buaya kaget dan menyelam menjauh.', 2800); return; }
    if (Math.abs(C.x - KY.x) > 900) { C.ph = 'gone'; bakau().crocSafe++; toast('😮‍💨 Bambi mendayung menjauh… aman.', 2600); gainXp(8, 'menghindari buaya'); return crocEnd(); }
    if (C.t >= C.dur) { if (KY.st === 'fish' || C.toward > 140 || Math.abs(C.x - KY.x) < 240) { C.ph = 'snatch'; C.t = 0; C.x = KY.x + side * 170; } else { C.ph = 'pass'; C.t = 0; C.vx = -side * 140; } }
  } else if (C.ph === 'pass') { C.x += C.vx * dt; if (C.t > 4) { bakau().crocSafe++; toast('🐊 Buaya berenang lewat dan menghilang ke dalam akar. Fiuh… diam ternyata kunci.', 3200); santaiAdd(4, '🐊 Melihat buaya muara dari dekat, tapi tetap tenang.'); gainXp(12, 'tenang menghadapi buaya'); crocEnd(); } }
  else if (C.ph === 'snatch') {
    if (!C.hit && C.t > 0.45) { C.hit = true; KY.shake = 0.9; sfx('splash'); KY.lostN = KY.basket.length; KY.basket = []; KY.st = 'paddle'; KY.fish = null; KY.capsized = true; bakau().crocLost++; hint(null);
      toast('🐊 <b>BYUR!</b> Buaya menghantam kayak… <b>kayak terbalik!</b>', 3000); }
    if (C.t > 2.2) { KY.croc = null; rescueScene(); }
  } else if (C.ph === 'flee') { if (C.t > 1.2) { bakau().crocSafe++; crocEnd(); } }
}
function crocStart() {
  let side = Math.random() < 0.72 ? 1 : -1, x = KY.x + side * (side > 0 ? rand(330, 480) : rand(300, 380)); if (x < 120 || x > KY_L - 200) { side = -side; x = KY.x + side * rand(300, 400); }
  KY.croc = { ph: 'warn', t: 0, dur: 3.6 + (hperk('crocSense') ? 1.2 : 0), x, toward: 0, hit: false }; sfx('strike');
}
// kayak terbalik → Pak Slamet datang dengan perahu ranger (tanpa luka, tanpa rumah sakit)
toLoad.ky_selamat = 'assets/bakau/selamat.webp';
function rescueScene() {
  const B = bakau(), first = !B.rescueN, lost = KY.lostN || 0; B.rescueN = (B.rescueN || 0) + 1;
  Object.assign(KY, { basket: [], st: 'paddle', fish: null, croc: null, capsized: false, leaving: true, crocCd: 40 });
  const fee = fHearts('slamet') >= 6 ? 0 : Math.min(20000, Math.max(0, G.money));
  goto('bedul', () => { advanceTime(60); G.money -= fee; P.x = (BEDUL_PT.kayak[0] + 70) * SS; P.y = (BEDUL_PT.kayak[1] + 25) * SS; P.dir = 'down';
    setTimeout(() => {
      const ov = el('div', { class: 'meal-cg' }); ov.innerHTML = '<img src="assets/bakau/selamat.webp" alt=""><div class="meal-title">🛟 Diselamatkan Pak Slamet</div>'; $('wrap').append(ov);
      const L = first ? [
        ['n', 0, 'BYUR! Kayak terbalik. Air sungai yang dingin dan keruh langsung menelan Bambi.'],
        ['n', 0, 'Di tengah kepanikan terdengar suara mesin perahu mendekat… lalu sebuah tangan kuat menarik kerah rompi Bambi.'],
        ['s', 2, 'Pegangan, Mas! Naik, naik! Jangan lihat ke bawah!'],
        ['n', 0, 'Beberapa menit kemudian Bambi sudah duduk di dermaga, berselimut sarung, memegang segelas teh panas.'],
        ['b', 2, 'Pak… tadi itu… beneran buaya, ya?'],
        ['s', 1, 'Hahaha! Mbah Rawa itu cuma mau ikanmu, Mas, bukan kamu. Tapi lain kali, kalau burung-burung terbang semua, diam. Jangan mancing.'],
        ['b', 1, 'Siap, Pak. Kapok… tapi besok aku mau coba lagi.'],
        ['s', 1, 'Nah, itu baru semangat. Ayo, habiskan tehnya dulu.'],
      ] : [
        ['n', 0, ['Lagi-lagi BYUR! Untung perahu ranger sedang patroli di dekat situ.', 'Kayak terbalik lagi… dan lagi-lagi suara mesin perahu Pak Slamet yang datang paling dulu.', 'Air sungai, lumpur, daun bakau di rambut… dan Pak Slamet yang geleng-geleng kepala.'][B.rescueN % 3]],
        ['s', [1, 2, 0][B.rescueN % 3], ['Mas Bambi ini lho… Mbah Rawa sampai hafal sama kayakmu!', 'Sudah Bapak bilang, kalau burung terbang, DIAM. Ayo, teh panas dulu.', 'Untung Bapak lagi lewat. Besok bawa kentongan, ya.'][B.rescueN % 3]],
        ['b', 1, ['Hehe… maaf, Pak. Udangnya lagi banyak tadi.', 'Iya, Pak… terima kasih sekali lagi.', 'Siap, Pak. Teh Bapak memang paling enak.'][B.rescueN % 3]],
      ];
      narrate('🛟 Diselamatkan', L, () => { ov.remove(); document.body.classList.remove('scene-mode');
        G.buff = G.buff || {}; G.buff.hangat = G.day; if (first) fAdd('slamet', 2); santaiAdd(5, '🍵 Teh panas setelah tercebur di sungai bakau.');
        let gift = ''; if (!B.kent && fHearts('slamet') >= 4) { B.kent = true; gift = ' · 🥁 Pak Slamet memberi <b>kentongan</b> gratis!'; }
        toast(`🛟 Selamat! ${lost ? `<b>${lost} tangkapan</b> di keranjang hilang` : 'Keranjang memang masih kosong'} · waktu −1 jam${fee ? ` · ganti dayung patah ${rp(fee)}` : ' · Pak Slamet menggratiskan dayung yang patah'}${gift}`, 6000); save(); });
    }, 600);
  });
}
function crocEnd() { KY.croc = null; KY.crocCd = rand(28, 55); }
function kayakUpdate(dt) {
  KY.shake = Math.max(0, KY.shake - dt); ambientUpdate(dt, 'kayak');
  if (menuOpen) return;
  advanceTime(dt * 1.2);
  if (G.minute >= 19 * 60 && !KY.leaving) { KY.leaving = true; toast('📣 Pak Slamet dari kejauhan: <i>"Mas Bambi! Sudah magrib, buaya mulai aktif. Pulang dulu!"</i>', 4000); kayakReturn(true); return; }
  if (KY.card) { KY.card.t += dt; hint('<kbd>E</kbd> lanjut'); if (KY.card.t > 0.5 && hit('e', ' ', 'enter')) { KY.card = null; hint(null); } return; }
  crocUpdate(dt);
  if (KY.capsized) { KY.v *= Math.pow(0.2, dt); return; }
  if (KY.st === 'fish') { kyFishUpdate(dt); KY.v *= Math.pow(0.3, dt); return; }
  const L = down('a', 'arrowleft'), R = down('d', 'arrowright'), sp = KY.croc && KY.croc.ph === 'warn' ? 1.15 : 1;
  if (L) { KY.v -= 300 * dt * sp; KY.f = -1; } if (R) { KY.v += 300 * dt * sp; KY.f = 1; } if (L || R) { const s0 = Math.floor(KY.stroke); KY.stroke += dt * 2.6; if (Math.floor(KY.stroke) !== s0) sfx('stepwood'); }
  KY.v *= Math.pow(0.5, dt); KY.v = clamp(KY.v, -240 * sp, 240 * sp); KY.x += KY.v * dt;
  if (KY.x < 120) { KY.x = 120; KY.v = 0; } if (KY.x > KY_L - 260) { KY.x = KY_L - 260; KY.v = 0; }
  if (hit('q')) return kayakReturn(false);
  if (KY.x < 420) { hint('<kbd>E</kbd>/<kbd>Q</kbd> 🛶 Berlabuh di Dermaga Bedul'); if (hit('e')) kayakReturn(false); return; }
  const B = bakau(), bi = BUBU_SPOTS.findIndex(x => Math.abs(x - KY.x) < 130);
  if (bi >= 0) { const t = bubuAt(bi), free = B.bubu - B.traps.length;
    if (t) { if (bubuReady(t)) { hint('<kbd>E</kbd> 🪤 Angkat bubu'); if (hit('e')) bubuLift(bi); } else hint('🪤 Bubu terpasang di sini. Cek lagi <b>besok pagi</b> (sebelum 07:00 lebih banyak).'); return; }
    if (free > 0 && B.traps.length < bubuMax()) { hint(`<kbd>E</kbd> 🪤 Pasang bubu di akar bakau (sisa ${free}) · atau berhenti & tekan <kbd>F</kbd> mancing`); if (hit('e')) { B.traps.push({ s: bi, day: G.day }); sfx('splash'); toast('🪤 Bubu dipasang di sela akar. Besok pagi dicek ya!', 2600); save(); } if (hit('f') && Math.abs(KY.v) < 30) kyCast(); return; }
  }
  const ki = KURA_SPOTS.findIndex(x => Math.abs(x - KY.x) < 170);
  if (ki >= 0 && kuraBask() && B.kuraDay !== G.day) { hint('<kbd>E</kbd> 🐢 Amati kura-kura ambon yang berjemur'); if (hit('e')) { B.kuraDay = G.day; B.kuraN++; santaiAdd(12, '🐢 Kura-kura ambon berjemur dengan tenang di akar bakau.'); gainXp(10, 'mengamati kura-kura'); toast(`🐢 Kura-kura ambon (<i>Cuora amboinensis</i>) menjulurkan leher, lalu kembali memejamkan mata. Tercatat ${B.kuraN}× di jurnal. Tekan <kbd>C</kbd> untuk memotret!`, 4500); } return; }
  if (Math.abs(KY.v) < 30) { hint(`<kbd>E</kbd> 🎣 Mancing di ${KY_ZN[kyZone()]} · <kbd>A</kbd>/<kbd>D</kbd> dayung · <kbd>Q</kbd> pulang`); if (hit('e', 'f')) kyCast(); }
  else hint(null);
}
function kayakDraw() {
  const cam = KY.cam = clamp(KY.x - 470, 0, KY_L - W), sh = KY.shake > 0 ? (Math.random() - 0.5) * 12 * KY.shake : 0;
  ctx.save(); ctx.translate(sh, 0); ctx.imageSmoothingEnabled = true;
  const t0 = Math.floor(cam / KY_TW);
  for (let i = t0; i <= t0 + 1; i++) { if (i < 0 || i > 5) continue; const im = IMG['lorong_' + KY_TILES[i]]; if (!im) continue; const x = i * KY_TW - cam;
    ctx.save(); if (i % 2) { ctx.translate(x + KY_TW, 0); ctx.scale(-1, 1); ctx.drawImage(im, 0, 0, KY_TW, H); } else ctx.drawImage(im, x, 0, KY_TW, H); ctx.restore(); }
  for (const b of [2, 4]) { const bx = b * KY_TW - cam, im = IMG['lorong_' + KY_TILES[b]]; if (!im || bx < -10 || bx > W + 260) continue; const s = im.width / KY_TW; // peralihan halus antar lorong
    for (let d = 0; d < 260; d += 6) { ctx.globalAlpha = 1 - d / 260; ctx.drawImage(im, d * s, 0, 6 * s, im.height, bx - d - 6, 0, 6.5, H); } ctx.globalAlpha = 1; }
  drawWater('kayak');
  { const T = tod(); if (T.sore > 0) { ctx.fillStyle = `rgba(255,120,40,${T.sore * 0.2})`; ctx.fillRect(0, 0, W, H); } if (T.malam > 0) { ctx.fillStyle = `rgba(10,20,50,${T.malam * 0.55})`; ctx.fillRect(0, 0, W, H); } }
  if (isRaining()) { ctx.fillStyle = 'rgba(40,60,70,.25)'; ctx.fillRect(0, 0, W, H); }
  // kura-kura berjemur di akar
  if (kuraBask()) for (const kx of KURA_SPOTS) { const x = kx - cam; if (x > -100 && x < W + 100) drawKura(x, KY_WATER + 4, 78, 1); }
  // tiang penanda akar untuk bubu
  for (let i = 0; i < BUBU_SPOTS.length; i++) { const x = BUBU_SPOTS[i] - cam; if (x < -80 || x > W + 80) continue; const t = bubuAt(i), y = KY_WATER + 34;
    ctx.fillStyle = '#c9a86a'; ctx.fillRect(x - 3, y - 70, 6, 78); ctx.fillStyle = t ? '#e74c3c' : '#f1c40f'; ctx.beginPath(); ctx.moveTo(x + 3, y - 70); ctx.lineTo(x + 30 + Math.sin(now * 3 + i) * 3, y - 62); ctx.lineTo(x + 3, y - 54); ctx.fill();
    if (t && IMG.cp_bubu) { ctx.globalAlpha = 0.85; ctx.drawImage(IMG.cp_bubu, x - 26, y - 22, 46, 46); ctx.globalAlpha = 1; ctx.fillStyle = 'rgba(160,220,200,.35)'; ctx.fillRect(x - 32, y + 8, 60, 3); if (bubuReady(t)) label('✨', x, y - 80 + Math.sin(now * 4) * 3, 18); } }
  // buaya
  const C = KY.croc, cim = IMG.ky_buaya;
  if (C && cim) { const fw = cim.width / 3, cx = C.x - cam, side = Math.sign(C.x - KY.x) || 1;
    if (C.ph === 'warn') { const k = C.t / C.dur; // burung terbang + gelembung + mata
      if (C.t < 1.4) for (let i = 0; i < 6; i++) { const bx = cx + (i - 3) * 50 + C.t * 40 * (i % 2 ? 1 : -1), by = KY_WATER - 60 - C.t * 160 - i * 12; ctx.strokeStyle = 'rgba(30,30,30,.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx - 8, by); ctx.lineTo(bx, by + 4 + Math.sin(now * 20 + i) * 3); ctx.lineTo(bx + 8, by); ctx.stroke(); }
      for (let i = 0; i < 4; i++) { const u = (now * 1.3 + i * 0.25) % 1; ctx.strokeStyle = `rgba(220,240,230,${1 - u})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx + (i - 1.5) * 16, KY_Y + 10 - u * 8, 2 + u * 5, 0, 7); ctx.stroke(); }
      if (k > 0.3) { ctx.globalAlpha = Math.min(1, (k - 0.3) * 3); const h = 72, w = h * fw / cim.height; ctx.save(); ctx.translate(cx, KY_Y + 18); if (side < 0) ctx.scale(-1, 1); ctx.drawImage(cim, 0, 0, fw, cim.height, -w / 2, -h, w, h); ctx.restore(); ctx.globalAlpha = 1; }
    } else if (C.ph === 'pass' || C.ph === 'flee') { const h = 88, w = h * fw / cim.height, a = C.ph === 'flee' ? Math.max(0, 1 - C.t) : Math.min(1, 4 - C.t); ctx.globalAlpha = a;
      ctx.save(); ctx.translate(cx, KY_Y + 30 + (C.ph === 'flee' ? C.t * 30 : 0)); if (C.vx > 0 || (C.ph === 'flee' && side > 0)) ctx.scale(-1, 1); ctx.drawImage(cim, fw, 0, fw, cim.height, -w / 2, -h, w, h); ctx.restore(); ctx.globalAlpha = 1;
    } else if (C.ph === 'snatch') { const h = 150, w = h * fw / cim.height, up = Math.sin(Math.min(1, C.t / 0.9) * Math.PI) * 40;
      ctx.save(); ctx.translate(cx, KY_Y + 36 - up); if (side < 0) ctx.scale(-1, 1); ctx.drawImage(cim, fw * 2, 0, fw, cim.height, -w / 2, -h, w, h); ctx.restore();
      if (C.t > 0.4 && C.t < 1.2) { ctx.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI, r = 30 + (C.t - 0.4) * 120; ctx.beginPath(); ctx.arc(cx - side * 60 + Math.cos(a) * r, KY_Y + 20 - Math.sin(a) * r * 0.6, 4, 0, 7); ctx.fill(); } } }
  }
  // kayak + Bambi
  const im = IMG.ky_kayak, kx = KY.x - cam, bob = Math.sin(now * 2.2) * 2.5;
  ctx.fillStyle = 'rgba(200,240,220,.25)'; for (let i = 0; i < 3; i++) { const u = (now * 0.8 + i / 3) % 1; ctx.beginPath(); ctx.ellipse(kx - KY.f * (40 + u * 140) * Math.min(1, Math.abs(KY.v) / 80 + 0.25), KY_Y + 6, 30 + u * 50, 4 + u * 3, 0, 0, 7); ctx.fill(); }
  if (KY.capsized) { const y = KY_Y + 14 + bob; ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.ellipse(kx, y, 95, 20, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#8e2a20'; ctx.fillRect(kx - 95, y - 2, 190, 5);
    ctx.strokeStyle = 'rgba(230,250,240,.8)'; ctx.lineWidth = 2; for (let i = 0; i < 3; i++) { const u = (now * 1.5 + i / 3) % 1; ctx.beginPath(); ctx.ellipse(kx, y + 4, 100 + u * 90, 8 + u * 8, 0, 0, 7); ctx.stroke(); }
    for (let i = 0; i < 6; i++) { const u = (now * 2 + i / 6) % 1; ctx.fillStyle = `rgba(230,250,240,${1 - u})`; ctx.beginPath(); ctx.arc(kx - 60 + i * 24, y - u * 30, 3 + u * 3, 0, 7); ctx.fill(); } }
  else if (im) { const fw = im.width / 4, moving = Math.abs(KY.v) > 25 && KY.st !== 'fish', fr = KY.st === 'fish' ? 3 : moving ? 1 + Math.floor(KY.stroke) % 2 : 0, h = 172, w = h * fw / im.height;
    const cf = charFilter(); ctx.save(); if (cf) ctx.filter = cf; ctx.translate(kx, KY_Y + 22 + bob); if (KY.f < 0) ctx.scale(-1, 1); ctx.drawImage(im, fr * fw, 0, fw, im.height, -w / 2, -h, w, h); ctx.restore();
    if (KY.croc && KY.croc.ph === 'warn' && KY.croc.t / KY.croc.dur > 0.3) label('❗', kx, KY_Y - 150 + bob, 30, '#ff5a3c');
    if (KY.st === 'fish' && KY.fish) { const F = KY.fish, tipX = kx + KY.f * 96, tipY = KY_Y - 118 + bob, fx = kx + KY.f * 230, under = F.ph !== 'wait';
      const fy = KY_Y + 22 + (under ? 10 : Math.sin(now * 2) * 1.5) + (F.shake > 0 ? Math.sin(now * 60) * 3 : 0);
      ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(tipX, tipY); ctx.quadraticCurveTo((tipX + fx) / 2, tipY + 40, fx, fy); ctx.stroke();
      if (!under) { ctx.fillStyle = '#e74c3c'; ctx.beginPath(); ctx.arc(fx, fy - 4, 5, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(fx, fy - 4, 5, 0, Math.PI); ctx.fill(); }
      ctx.strokeStyle = `rgba(230,250,240,${F.shake > 0 || under ? 0.8 : 0.35})`; ctx.beginPath(); ctx.ellipse(fx, fy + 2, 10 + (now * 20 % 10), 3, 0, 0, 7); ctx.stroke();
      if (F.ph === 'bite') label('❗', fx, fy - 30, 26, '#ffd23c');
      if (F.ph === 'reel') { const bx = W / 2 - 160, by = 150; roundRect(bx - 10, by - 28, 340, 84, 10, 'rgba(20,30,25,.8)', '#d8b26a'); label(`${F.burst > 0 ? '⚠️ meronta!' : '🎣 tarik!'}`, W / 2, by - 8, 14, F.burst > 0 ? '#ff7a5a' : '#ffe9b8');
        ctx.fillStyle = '#333'; ctx.fillRect(bx, by, 320, 12); ctx.fillStyle = '#4ad07a'; ctx.fillRect(bx, by, 320 * clamp(F.prog, 0, 1), 12);
        ctx.fillStyle = '#333'; ctx.fillRect(bx, by + 24, 320, 12); ctx.fillStyle = F.ten > 0.75 ? '#e74c3c' : '#f1c40f'; ctx.fillRect(bx, by + 24, 320 * clamp(F.ten, 0, 1), 12);
        label('jarak', bx - 2, by + 11, 10, '#cfe', 'right'); label('tegang', bx - 2, by + 35, 10, '#cfe', 'right'); } } }
  ctx.restore();
  // info panel
  { const z = kyZone(), B = bakau(), left = Math.floor(19 * 60 - G.minute), py0 = H - 190; roundRect(14, py0, 300, 78, 10, 'rgba(15,30,25,.72)', 'rgba(216,178,106,.7)');
    label(`${KY_ZN[z]}`, 26, py0 + 24, 15, '#ffe9b8', 'left'); label(`🧺 Keranjang ${KY.basket.length}/${KY_CAP} · 🌊 ${pasang() ? 'pasang' : 'surut'}${B.kent ? ' · 🥁 K' : ''}`, 26, py0 + 45, 12, '#e6f5ec', 'left');
    label(`⏳ kayak kembali sebelum 19:00 (${Math.max(0, Math.floor(left / 60))} j ${Math.max(0, left % 60)} m)`, 26, py0 + 64, 11, left < 90 ? '#ffb38a' : '#cfe', 'left');
    // peta mini sungai
    const mx = W - 330, my = 74; roundRect(mx - 10, my - 12, 320, 40, 8, 'rgba(15,30,25,.72)', 'rgba(216,178,106,.7)');
    ctx.fillStyle = '#2f6b55'; ctx.fillRect(mx, my + 6, 300, 6); [['#6fbf8f', 0], ['#3f8f6a', 1 / 3], ['#1f5a45', 2 / 3]].forEach(([c, u]) => { ctx.fillStyle = c; ctx.fillRect(mx + u * 300, my + 6, 100, 6); });
    BUBU_SPOTS.forEach((x, i) => { ctx.fillStyle = bubuAt(i) ? (bubuReady(bubuAt(i)) ? '#ffd23c' : '#e74c3c') : 'rgba(255,255,255,.35)'; ctx.fillRect(mx + x / KY_L * 300 - 1.5, my + 1, 3, 16); });
    if (KY.croc) { ctx.fillStyle = '#ff5a3c'; ctx.beginPath(); ctx.arc(mx + KY.croc.x / KY_L * 300, my + 9, 4, 0, 7); ctx.fill(); }
    label('🛶', mx + KY.x / KY_L * 300, my + 16, 14); label('dermaga', mx - 2, my + 30, 9, '#cfe', 'left'); label('lubuk', mx + 300, my + 30, 9, '#cfe', 'right'); }
  if (KY.croc && KY.croc.ph === 'warn') { const a = 0.6 + Math.sin(now * 8) * 0.25; roundRect(W / 2 - 300, 300, 600, 58, 12, `rgba(120,20,10,${a})`, '#ffb38a');
    label('⚠️ Ada yang mengintip di air…', W / 2, 322, 17, '#fff'); label(`DIAM (jangan dayung/mancing) atau DAYUNG MENJAUH${bakau().kent ? ' · K = pukul kentongan' : ''}`, W / 2, 344, 13, '#ffe9d0'); }
  if (KY.card) { const c = KY.card, F = FISH[c.f.type], fim = IMG['f_' + c.f.type], a = Math.min(1, c.t * 4);
    ctx.globalAlpha = a; ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(0, 0, W, H); roundRect(W / 2 - 230, 150, 460, 330, 16, 'rgba(25,40,32,.95)', '#d8b26a');
    label(c.isNew ? '🆕 Tangkapan baru!' : F.rar === 'Legenda' ? '✨ LEGENDA!' : 'Dapat!', W / 2, 186, 20, '#ffe9b8');
    if (fim) { const w = Math.min(280, fim.width / fhd(fim) * 1.9), h = w * fim.height / fim.width; ctx.drawImage(fim, W / 2 - w / 2, 300 - h / 2, w, h); }
    label(`${F.name} · ${c.f.kg} kg`, W / 2, 410, 18, '#fff'); label(`${F.rar} · ${rp(fishPrice(c.f))}${c.medal ? ' · ' + ['', '🥉', '🥈', '🥇'][c.medal] : ''}${c.rec ? ' · 🏆 rekor!' : ''}`, W / 2, 436, 13, '#cfe');
    label(`masuk keranjang kayak (${KY.basket.length}/${KY_CAP}) · bawa ke dermaga supaya aman dari buaya`, W / 2, 462, 11, '#ffd7a8'); ctx.globalAlpha = 1; }
}
// ---- masakan kemah dari hasil bakau
Object.assign(COOK, {
  udang: { name: 'Udang Galah Bakar', dur: 7, img: ['udang_mentah', 'udang_mentah', 'udang_bakar', 'ikan_tusuk_gosong'], pose: [1, 2], eat: 4 },
  kepiting: { name: 'Kepiting Saus Kemah', dur: 9, img: ['kepiting_mentah', 'kepiting_mentah', 'kepiting_saus', 'kastrol_gosong'], pose: [3, 3], eat: 4 },
  supkep: { name: 'Sup Kepiting', dur: 8, img: ['tungku_kuali', 'tungku_kuali', 'sup_kepiting', 'kastrol_gosong'], pose: [3, 3], eat: 4 },
});
Object.assign(PREP, {
  udang: [['tap', 'Belah punggung udang', 3, '🦐'], ['stop', 'Olesi kecap & mentega']],
  kepiting: [['tap', 'Sikat cangkang kepiting', 3, '🦀'], ['order', 'Masak saus', ['🧄 Bawang', '🌶️ Cabai', '🍅 Tomat', '🦀 Kepiting']]],
  supkep: [['order', 'Urutan masuk kuali', ['💧 Air', '🌿 Serai', '🦀 Kepiting', '🌶️ Cabai']]],
});
Object.assign(MEAL_CG, { udang: 'udang', kepiting: 'kepiting' });
Object.assign(MEAL_SAY, {
  udang: ['Dagingnya manis, kepalanya gurih. Udang galah tangkapan sendiri dari lorong bakau!', 'Tadi sempat deg-degan sama buaya. Sekarang semua terbayar.'],
  kepiting: ['Sausnya pedas manis, dagingnya padat. Sampai harus pakai tangan!', 'Kodok bernyanyi, lentera berayun. Makan malam terbaik minggu ini.'],
  supkep: ['Kuahnya segar, serainya wangi, kepitingnya manis.', 'Hangatnya menjalar pelan-pelan, sama seperti suasana malam di sini.'],
});
const coolerIdx = types => { let best; G.cooler.forEach((f, i) => { if (types.includes(f.type) && (best === undefined || f.kg < G.cooler[best].kg)) best = i; }); return best; };

// PO bus per jurusan (nama plesetan + ciri daerah tujuan)
const BUS_PO = {
  baraya:    { n: 'BARAYA', img: 'assets/extra/bus.webp', tag: 'minibus antar-jemput, "baraya" = saudara', say: ['Situ, Situ! Hayu, Kang, masih kosong!', 'Pasar, Pasar! Mangga, Kang, naik!'], dalan: '#7fae5a' },
  doaema:    { n: 'Doa Ema', img: 'assets/bus/doaema.webp', tag: 'bus kebanggaan Sukabumi, bergambar curug & ombak Ciletuh', say: ['Ciletuh, Palangpang! Hayu, Kang, berangkat!', 'Bismillah… Doa Ema mah selalu nyampe, Kang!'], dalan: '#6aa257' },
  sugeng:    { n: 'Sugeng Rawuh', img: 'assets/bus/sugeng.webp', tag: 'bus antarkota Jawa Timur, bermotif parang & Gunung Lawu', say: ['Sarangan, Sarangan! Monggo, Mas, mlebet!', 'Lungguh sing anteng nggih, Mas. Dalane munggah!'], dalan: '#8a9b5c' },
  gandroeng: { n: 'Gandroeng Asri', img: 'assets/bus/gandroeng.webp', tag: 'bus malam Banyuwangi, berhias penari Gandrung', say: ['Banyuwangi, Alas Purwo! Ayo, Mas, sik longgar!', 'Sesuk esuk wis tekan Blambangan, Mas. Turu sik ae!'], dalan: '#5c8a4e' },
};
function poOf(rk) { const d = BUS_RUTE[rk].dest, k = BUS_RUTE[rk].ke; const x = [rk, d, k].join(' '); return BUS_PO[/pantai/.test(x) ? 'doaema' : /sarangan/.test(x) ? 'sugeng' : /bedul/.test(x) ? 'gandroeng' : /kawi/.test(x) ? 'sugeng' : 'baraya']; }
// ---- bus datang dulu ke halte (semua tempat): bus masuk, berhenti, Bambi naik, bus berangkat, lalu animasi perjalanan
let BOARD = null;
const BOARD_ROAD = { sarangan: { gy: 706, dir: 1 }, pantai: { gy: 630, dir: -1, door: 560 }, bedul: { gy: 760, dir: 1 } }; // jalan tempat bus berhenti (layar) & arah datang
const boardHide = () => BOARD && BOARD.gone; // Bambi sudah di dalam bus
function busBoard(from, dep) {
  { const L = lockOf(from); if (L && !isUnlocked(L.id)) { toast(`🔒 ${L.name} belum terbuka`); return; } }
  closeMenu(); menuOpen = true;
  BOARD = { from, dep, t: 0, ph: 'in', sc: scene, gone: false, wait: 0 };
  if (scene === 'hub') { const pk = Object.keys(BUS_PO).find(k => BUS_PO[k] === poOf(from)) || 'baraya'; if (bus.state !== 'stop' || bus.po !== pk) { bus.state = 'in'; bus.y = 40; } bus.po = pk; } // bus yang datang = bus yang dinaiki
  else if (scene === 'camp') { if (!(cbus.state === 'stop' && cbus.up)) { cbus.up = true; cbus.state = 'in'; cbus.d = Math.max(0, CBUS_STOP - 520); cbus.v = 200; } }
  else { const po = poOf(from), R = BOARD_ROAD[scene] || { gy: P.y + 40, dir: 1 }, im = new Image(); BOARD.dir = R.dir; BOARD.gy = R.gy; BOARD.door = R.door;
    im.src = R.dir < 0 && /assets\/bus\//.test(po.img) ? po.img.replace('.webp', '_kiri.webp') : po.img; BOARD.im = im; BOARD.h = 150; BOARD.x = R.dir > 0 ? -700 : W + 40; BOARD.v = 520; }
  BOARD.skip = e => { if (BOARD && e.target && e.target.id === 'game' || e.key === 'e' || e.key === 'E' || e.key === ' ') boardGo(); };
  addEventListener('keydown', BOARD.skip); $('game') && $('game').addEventListener('click', BOARD.skip);
  toast('🚌 Bus datang… (klik / E untuk lewati)', 2200);
}
function boardGo() { if (!BOARD) return; const B = BOARD; removeEventListener('keydown', B.skip); $('game') && $('game').removeEventListener('click', B.skip); BOARD = null; menuOpen = false; busRide(B.from, B.dep); }
function boardUpdate(dt) { const B = BOARD; if (!B) return; B.t += dt; if (scene !== B.sc || B.t > 25) return boardGo();
  if (B.sc === 'hub') { if (B.ph === 'in' && bus.state === 'stop') { B.ph = 'stop'; bus.t = 2; sfx('bell'); }
    if (B.ph === 'stop') { B.wait += dt; if (B.wait > 0.7 && !B.gone) { B.gone = true; sfx('stepwood'); } if (bus.state === 'out') B.ph = 'out'; }
    if (B.ph === 'out' && (bus.y > 760 || bus.state === 'wait')) boardGo(); return; }
  if (B.sc === 'camp') { if (B.ph === 'in' && cbus.state === 'stop') { B.ph = 'stop'; cbus.t = 2; sfx('bell'); }
    if (B.ph === 'stop') { B.wait += dt; if (B.wait > 0.7 && !B.gone) B.gone = true; if (cbus.state === 'out') { B.ph = 'out'; B.wait = 0; } }
    if (B.ph === 'out') { B.wait += dt; if (B.wait > 1.6 || cbus.state === 'wait') boardGo(); } return; }
  const w = B.im.complete && B.im.width ? B.h * B.im.width / B.im.height : 380, dk = B.dir > 0 ? 0.82 : 0.18, stopX = clamp((B.door || P.x) - w * dk, 16, W - w - 16), door = stopX + w * dk;
  if (B.ph === 'in') { const left = (stopX - B.x) * B.dir; B.v = 70 + clamp(left / 260, 0, 1) * 450; B.x += B.v * dt * B.dir; if ((stopX - B.x) * B.dir <= 0) { B.x = stopX; B.ph = 'stop'; B.wait = 0; B.dip = 0.6; sfx('bell'); } }
  else if (B.ph === 'stop') { B.wait += dt; B.dip = Math.max(0, (B.dip || 0) - dt);
    if (!B.gone) { const dx = door - P.x, dy = (B.gy - 10) - P.y, d = Math.hypot(dx, dy); P.moving = d > 4; if (P.moving) { const st = Math.min(d, 190 * dt); P.x += dx / d * st; P.y += dy / d * st; P.t += dt * 8; P.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down'); }
      if (B.wait > 0.5 && d < 5) { B.gone = true; B.goneT = B.wait; sfx('stepwood'); } }
    if (B.gone && B.wait - B.goneT > 1.1) { B.ph = 'out'; B.v = 30; } }
  else { B.v = Math.min(560, B.v + 380 * dt); B.x += B.v * dt * B.dir; if (Math.random() < dt * 10) (B.puff = B.puff || []).push({ x: B.dir > 0 ? B.x + 6 : B.x + w - 6, y: B.gy - 18, t: 0 }); if (B.x > W + 40 || B.x < -w - 40) boardGo(); }
  for (const p of B.puff || []) { p.t += dt; p.x -= 20 * dt; p.y -= 12 * dt; } }
function boardDraw() { const B = BOARD; if (!B || B.sc === 'hub' || B.sc === 'camp' || !B.im.complete || !B.im.width) return;
  const h = B.h, w = h * B.im.width / B.im.height, moving = B.ph !== 'stop', dip = B.dip > 0 ? Math.sin((0.6 - B.dip) / 0.6 * Math.PI) * 3 : 0, bob = moving ? Math.abs(Math.sin(B.t * 18)) * -1.2 : Math.sin(now * 28) * 0.4;
  for (const p of B.puff || []) { const k = Math.min(1, p.t / 1.2); if (IMG.fx_asap) { ctx.save(); ctx.globalAlpha = 0.5 * (1 - k); ctx.drawImage(IMG.fx_asap, 0, 0, 128, 128, p.x - 14 - k * 10, p.y - 14 - k * 10, 28 + k * 20, 28 + k * 20); ctx.restore(); } }
  ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(B.x + w / 2, B.gy, w * 0.5, 9, 0, 0, Math.PI * 2); ctx.fill();
  const cf = charFilter(); if (cf) ctx.filter = cf; ctx.drawImage(B.im, B.x, B.gy - h + 4 + dip + bob, w, h); ctx.restore(); }
function busRide(from, dep, car) {
  if (!car) { const L = lockOf(from); if (L && !isUnlocked(L.id)) { toast(`🔒 ${L.name} belum terbuka`); return; } }
  const po = car ? car.po : poOf(from), r = car ? { tujuan: car.tujuan } : BUS_RUTE[from]; closeMenu();
  if (!document.getElementById('po-css')) document.head.append(el('style', { id: 'po-css' }, '@keyframes poRoad{from{background-position:0 0}to{background-position:-240px 0}}@keyframes poBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}@keyframes poHill{from{background-position:0 0}to{background-position:-600px 0}}'));
  // animasi perjalanan: pemandangan pixel art khas daerah tujuan bergulir, bus berjalan di jalan (siang/sore/malam)
  const land = car ? car.land : po.n === 'Sugeng Rawuh' ? 'jatim' : po.n === 'Gandroeng Asri' ? 'bwi' : 'sunda', td = tod();
  const ov = el('div', { style: 'position:absolute;inset:0;z-index:60;overflow:hidden;cursor:pointer;background:#000' });
  const cv = el('canvas', { width: 1280, height: 720, style: 'position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated' }); ov.append(cv);
  ov.insertAdjacentHTML('beforeend', `<div style="position:absolute;top:6%;left:0;right:0;text-align:center;color:#fff;text-shadow:0 2px 0 #000,0 0 6px #000;font-size:26px;font-weight:700">${car ? '🚗 ' + po.n : '🚌 PO ' + po.n}</div>
    <div style="position:absolute;top:13%;left:0;right:0;text-align:center;color:#fff;text-shadow:0 2px 0 #000,0 0 6px #000;font-size:16px">${clock(G.minute)} · menuju <b>${r.tujuan}</b> · ${car ? car.min : rTrip(from)} menit</div>
    <div style="position:absolute;top:19%;left:50%;transform:translateX(-50%);background:#fff8e7;border:3px solid #8a5a2b;border-radius:6px;padding:8px 14px;font-size:15px;max-width:70%;color:#3b2a1a;box-shadow:0 3px 0 #5a3412">${car ? '💭 Bambi:' : '🧢 Kernet:'} <i>"${po.say[G.day % po.say.length]}"</i></div>
    <div style="position:absolute;bottom:3%;left:0;right:0;text-align:center;color:#fff;opacity:.8;font-size:13px;text-shadow:0 1px 0 #000">klik untuk lewati</div>`);
  const bg = new Image(), bi = new Image(); bg.src = `assets/bus/jalan_${land}.webp`; bi.src = po.img;
  const c = cv.getContext('2d'); c.imageSmoothingEnabled = false; let t0 = performance.now(), raf = 0;
  const filt = td.malam > 0.4 ? 'brightness(.42) saturate(.7) contrast(1.1)' : td.sore > 0.4 ? 'sepia(.35) saturate(1.25) brightness(.92) hue-rotate(-10deg)' : 'none';
  // medan jalan per jurusan: tanjakan/turunan (kemiringan layar) & tikungan (bus bergeser kiri-kanan, kecepatan melambat)
  const MEDAN = { sunda: { up: 0, hill: 0.045, hf: 0.55, curve: 46, cf: 0.9 }, jatim: { up: -0.035, hill: 0.03, hf: 0.4, curve: 60, cf: 1.25 }, bwi: { up: 0, hill: 0.012, hf: 0.3, curve: 22, cf: 0.5 } }[land];
  const slope = t => MEDAN.up + Math.sin(t * MEDAN.hf) * MEDAN.hill + Math.sin(t * MEDAN.hf * 2.3 + 1) * MEDAN.hill * 0.4;
  const curve = t => Math.sin(t * MEDAN.cf) * MEDAN.curve + Math.sin(t * MEDAN.cf * 2.7) * MEDAN.curve * 0.3;
  let dist = 0, lastT = 0;
  const draw = () => { const el2 = (performance.now() - t0) / 1000; c.clearRect(0, 0, 1280, 720);
    const sl = slope(el2), cv2 = curve(el2), turn = Math.abs(Math.cos(el2 * MEDAN.cf)), spd = 260 * (1 - Math.max(0, -sl) * 6) * (0.75 + 0.25 * (1 - turn * (MEDAN.curve / 60)));
    dist += spd * (el2 - lastT); lastT = el2;
    c.save(); c.translate(640, 400); c.rotate(sl); c.scale(1.12, 1.12); c.translate(-640, -400); // tanjakan: seluruh pemandangan miring
    if (bg.complete && bg.width) { const k = 1280 / bg.width, h = bg.height * k, y0 = 720 - h, off = dist % (1280 * 2); c.filter = filt;
      for (let i = -1; i < 3; i++) { const x = i * 1280 - off, mir = ((i % 2) + 2) % 2 === 1; c.save(); if (mir) { c.translate(x + 1280, y0); c.scale(-1, 1); c.drawImage(bg, 0, 0, 1280, h); } else c.drawImage(bg, x, y0, 1280, h); c.restore(); }
      c.filter = 'none'; if (td.malam > 0.4) { c.fillStyle = 'rgba(20,30,80,.28)'; c.fillRect(0, 0, 1280, 720); } }
    if (bi.complete && bi.width) { const nf = car ? 2 : 1, bh = car ? 130 : po.n === 'BARAYA' ? 190 : 205, bw = bh * bi.width / nf / bi.height, gy = car ? 672 : 690, bx = 640 - bw / 2 + cv2, by = gy - bh + Math.abs(Math.sin(el2 * 14)) * -2.5;
      c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(bx + bw / 2, gy, bw * 0.48, 10, 0, 0, Math.PI * 2); c.fill();
      c.filter = td.malam > 0.4 ? 'brightness(.6)' : td.sore > 0.4 ? 'sepia(.2) brightness(.95)' : 'none'; if (nf > 1) c.drawImage(bi, (Math.floor(el2 * 8) % 2) * bi.width / 2, 0, bi.width / 2, bi.height, bx, by, bw, bh); else c.drawImage(bi, bx, by, bw, bh); c.filter = 'none';
      if (IMG.fx_asap) { c.globalAlpha = 0.45; c.drawImage(IMG.fx_asap, (Math.floor(el2 * 6) % 4) * 128, 0, 128, 128, bx - 46, 690 - 62, 46, 46); c.globalAlpha = 1; }
      if (td.malam > 0.4) { c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(bx + bw, 690 - bh * 0.3, 2, bx + bw + 90, 690 - bh * 0.25, 160); g.addColorStop(0, 'rgba(255,230,160,.6)'); g.addColorStop(1, 'rgba(255,230,160,0)'); c.fillStyle = g; c.fillRect(bx + bw - 20, 690 - bh, 300, bh); c.globalCompositeOperation = 'source-over'; } }
    c.restore(); raf = requestAnimationFrame(draw); };
  raf = requestAnimationFrame(draw);
  $('wrap').append(ov); menuOpen = true; sfx('bell');
  let done = false; const go = () => { if (done) return; done = true; cancelAnimationFrame(raf); ov.remove(); menuOpen = false; if (car) car.go(); else busRideGo(from, dep); };
  ov.onclick = go; setTimeout(go, car ? 3200 : po.n === 'BARAYA' ? 2600 : 3800);
}
function busRideGo(from, dep) {
  energyAdd(-6);
  { const L = lockOf(from); if (L && !isUnlocked(L.id)) { toast(`🔒 ${L.name} belum terbuka`); return; } }
  if (G.bonFare === from) { G.utang = (G.utang || 0) + rFare(from); G.bonFare = null; toast(`🧾 Ongkos ${rp(rFare(from))} dicatat kernet. Dibayar otomatis begitu ada uang.`, 4000); } else G.money -= rFare(from);
  closeMenu();
  const wait = Math.max(0, dep - G.minute);
  if (BUS_RUTE[from].dest === 'pantai') goto('pantai', () => { advanceTime(wait + rTrip(from)); P.x = 1240 * SS; P.y = 765 * SS; P.dir = 'up'; toast(`🏖️ Sampai di <b>Pantai Palangpang, Geopark Ciletuh</b> jam ${clock(G.minute)}! Dermaga ▲ untuk melaut · camping di padang rumput kiri.`, 5000); });
  else if (BUS_RUTE[from].dest === 'sarangan') goto('sarangan', () => { advanceTime(wait + rTrip(from)); P.x = SAR_HALTE[0] * SS + 40; P.y = SAR_HALTE[1] * SS; P.dir = 'right'; sarCam = 0; const first = !G.sarOk; G.sarOk = true;
    toast(first ? `🏔️ Sampai di <b>Telaga Sarangan</b> jam ${clock(G.minute)}! Udaranya dingin, Gunung Lawu berdiri gagah. Panitia festival: <i>"Selamat datang, Bambi! Konon <b>Tombro Kencana</b> peninggalan Kyai & Nyai Pasir masih hidup di telaga ini."</i> Dermaga perahu ada di sebelah kanan →` : `🏔️ Sampai di <b>Telaga Sarangan</b> jam ${clock(G.minute)}. Dermaga perahu di sebelah kanan →`, first ? 9000 : 3500); });
  else if (BUS_RUTE[from].dest === 'bedul') goto('bedul', () => { advanceTime(wait + rTrip(from)); P.x = 1080 * SS; P.y = 790 * SS; P.dir = 'up'; const first = !G.bedulOk; G.bedulOk = true;
    toast(first ? `🐊 Sampai di <b>Dermaga Bedul, Taman Nasional Alas Purwo</b> jam ${clock(G.minute)}! Hutan bakau terhampar, kodok bersahutan. Pak Ranger Slamet menunggu di dekat pondok. Kayak ada di ujung dermaga ⬅` : `🐊 Sampai di <b>Dermaga Bedul</b> jam ${clock(G.minute)}.${tukikOk() ? ' 🐢 Sore ini ada pelepasan tukik!' : ''}`, first ? 7000 : 3500); });
  else if (BUS_RUTE[from].dest === 'kawi') goto('kawi', () => { advanceTime(wait + rTrip(from)); P.x = 280 * SS; P.y = 700 * SS; P.dir = 'right'; kwCam = 0; const first = !G.kawiOk; G.kawiOk = true;
    toast(first ? `🏠 Sampai di <b>Jalan Kawi, Malang</b> jam ${clock(G.minute)}! Udara Malang sejuk, kabel listrik semrawut, aroma pecel dari ujung jalan… kampung halaman. <b>Ibu</b> menunggu di depan Pecel Mbok Kawi →` : `🏠 Sampai di <b>Jalan Kawi, Malang</b> jam ${clock(G.minute)}.`, first ? 7000 : 3200); });
  else if (BUS_RUTE[from].dest === 'hub') goto('hub', () => { advanceTime(wait + rTrip(from)); P.x = 1392 * HS; P.y = 470 * HS; P.dir = 'left'; toast(`🏪 Sampai di <b>Pasar</b> jam ${clock(G.minute)}.`, 3000); });
  else if (from === 'pasar') goto('camp', () => { advanceTime(wait + BUS_TRIP); cbusArrive(); P.x = CP('halte').x - 30; P.y = CP('halte').y; P.dir = 'left'; toast(`🏕️ Sampai di <b>Situ Datar Buana</b> jam ${clock(G.minute)}! Area camping di sini · danau lewat gerbang ⬆`, 4000); });
  else goto('hub', () => { advanceTime(wait + BUS_TRIP); P.x = 1392 * HS; P.y = 470 * HS; P.dir = 'left'; toast(`🏪 Sampai di <b>Pasar</b> jam ${clock(G.minute)}.`, 3000); }); // turun di depan halte (bukan di dalam bangunannya)
}
// =====================================================================
//  JALAN KAWI, MALANG — kampung halaman Bambi (Tahap A, 27 Des 2026). Peta lebar 3529x941 meniru foto Jl. Kawi Atas:
//  ruko warna-warni, kabel semrawut, pohon trembesi/angsana, Pecel Mbok Kawi, ruko grafiti "DIJUAL" calon rumah makan Bambi.
//  Beli ruko (Pak Harto) → bangun bertahap (Mas Tejo + tukang) → peresmian bersama Ibu.
// =====================================================================
for (const t of ['siang', 'sore', 'malam']) { toLoad['kawi_' + t] = `assets/bg/kawi_${t}.webp`; for (let n = 1; n <= 4; n++) toLoad[`kwr${n}_${t}`] = `assets/kawi/ruko${n}_${t}.webp`; }
Object.assign(toLoad, { kw_harto: 'assets/npc/kawi_harto.webp', kw_tejo: 'assets/npc/kawi_tejo.webp', kw_ibu: 'assets/npc/kawi_ibu.webp', kw_tukang: 'assets/npc/kawi_tukang.webp',
  kv_angkot: 'assets/kawi/v_angkot.webp', kv_becak: 'assets/kawi/v_becak.webp', kv_motor: 'assets/kawi/v_motor.webp', kv_bakso: 'assets/kawi/v_bakso.webp' });
const KW_CARS = ['cross', 'suvbox', 'mpv', 'miniev', 'ev', 'jimny']; for (const c of KW_CARS) toLoad['kv_' + c] = `assets/kawi/v_${c}.webp`; // mobil pribadi umum di Indonesia (tanpa logo)
Object.assign(BG_SETS, { kawi: /^kawi_/ });
Object.assign(LOCNAME, { kawi: 'Lokasi 8 · Jalan Kawi, Malang', penyetan: 'Malang · Penyetan Arek Bambi' });
PLACE_NAME.kawi = 'Jalan Kawi, Malang';
LOOK_REGION.kawi = 'sarangan'; // warga Jawa Timur
Object.assign(SPK, { ibu: { name: 'Ibu', face: 'assets/npc/kawi_ibu_potret.webp' }, hr: { name: 'Pak Harto (makelar)', face: 'assets/npc/kawi_harto_potret.webp' }, tj: { name: 'Mas Tejo (mandor)', face: 'assets/npc/kawi_tejo_potret.webp' } });
// syarat: Lv 15 + mitra akrab (Mang Dadang & Abah Odo ❤4) + pernah ke Sarangan → pesan Ibu → layani 30 pelanggan puas
LOCKS.push({ id: 'kawi', ic: '🏠', name: 'Jalan Kawi, Malang (kampung halaman)', lv: 15, route: 'pasar_kawi', giver: '✉️ Pesan dari Ibu',
  req: () => !!G.sarOk && fHearts('dadang') >= 4 && fHearts('odo') >= 4, reqTxt: 'Mang Dadang & Abah Odo ★4 · pernah ke Sarangan',
  story: '"Le, ada ruko kosong di Jalan Kawi dijual, pas sebelah Pecel Mbok Kawi langganan kita. Kamu kan sekarang sudah jago masak ikan… Ibu pengin kamu punya rumah makan sendiri. Kumpulkan dulu pengalaman jualan ya, Le."', goal: 'serve', n: 30, goalTxt: 'Layani 30 pelanggan puas (bekal buka rumah makan sendiri)' });
BUS_RUTE.pasar_kawi = { title: '🚌 Halte Pasar — Bus Antarkota ke Malang', ke: 'kawi', dest: 'kawi', tujuan: 'Jalan Kawi, Malang (Lokasi 8)', desc: 'bus antarkota ke kampung halaman Bambi, turun di halte Jalan Kawi', trip: 140, fare: 50000,
  jam: ['05:30', '08:00', '10:30', '13:00'], libur: ['15:30'] };
BUS_RUTE.kawi = { title: '🚌 Halte Jalan Kawi — Bus ke Saguling', ke: 'pasar_kawi', dest: 'hub', tujuan: 'Pasar & Warung (Lokasi 3)', desc: 'bus antarkota, turun di depan halte pasar', trip: 140, fare: 50000,
  jam: ['07:00', '10:00', '13:00', '16:00'], libur: ['18:30'] };
BUS_KE.kawi = '🏠 Malang'; BUS_KE.pasar_kawi = '🏪 Pasar'; ROUTES_FROM.pasar.push('pasar_kawi'); ROUTES_FROM.kawi = ['kawi'];
BOARD_ROAD.kawi = { gy: 768 * SS, dir: 1 }; // lajur atas = lajur kiri arah ke kanan (lalu lintas kiri), tidak menginjak marka tengah (y 783)

const KW_W = 3529, KW_K = 941 / 1024; let kwCam = 0;
const kwWW = () => KW_W * SS, kwScale = y => campObjScale(y) * 0.66;
const kwStand = (x, y) => { const ix = x / SS, iy = y / SS; return ix > 16 && ix < KW_W - 16 && iy > 668 && iy < 775; };
const KW_RUKO = { x: 2305 * KW_K, y: 150 * KW_K, w: 380 * KW_K, h: 600 * KW_K, cx: 2495 * KW_K, fy: 705 };
const KW_SHOP = { kopi: [865, 684], pecel: [1605, 684], bakso: [2870, 690] };
const KW_NPC = { harto: [2120, 692], tejo: [2500, 694], ibu: [1745, 690] };
const KW_STEP = [ // tahap bangunan: [nama, biaya, lama (hari), keterangan]
  ['Beli ruko', 1500000, 0, 'Tanah & ruko lama, surat-surat lengkap. Lewat Pak Harto.'],
  ['Fondasi & rangka', 800000, 2, 'Ruko lama dibongkar, fondasi baru, tiang beton, perancah bambu.'],
  ['Dinding & atap', 600000, 2, 'Dinding bata dua lantai, rangka atap, genteng tanah liat.'],
  ['Dapur & perabot', 500000, 1, 'Dapur, meja kursi, papan nama "Rumah Makan Bambi".'],
];
function kawiState() { return (G.kawi = G.kawi || { st: 0, t: 0, met: false, hartoMet: false, day: -1 }); }
const kwBusy = () => { const K = kawiState(); return K.st >= 2 && K.st <= 4 && G.day < K.t + KW_STEP[K.st - 1][2]; };
const kwDone = () => { const K = kawiState(); return K.st >= 2 && K.st <= 4 && !kwBusy(); };
const kwLeft = () => { const K = kawiState(); return Math.max(0, K.t + KW_STEP[K.st - 1][2] - G.day); };
const kwWork = () => kwBusy() && G.minute >= 8 * 60 && G.minute < 16 * 60 + 30 && !isRaining();
function kwTalk(lines, onEnd) { narrate('🏠 Jalan Kawi', lines, onEnd); }
function kwPay(n) { if (G.money < n) { toast(`💸 Uangnya kurang ${rp(n - G.money)}. Nabung dulu dari mancing & jualan, ya.`, 3600); return false; } G.money -= n; updateHUD(); sfx('coin'); return true; }

// ---- tokoh
function kwIbuTalk() {
  const K = kawiState();
  { const L = LOVE(); if (K.met && L.id && !L.restu && fHearts(L.id) >= 10) return kwTalk([['b', 0, `Bu… aku mau cerita. Aku serius sama ${FRIENDS[L.id].name}. Aku ingin melamarnya.`], ['ibu', 2, 'Masya Allah, Le! Akhirnya!'],
    ['ibu', 0, `${FRIENDS[L.id].name}… ${FRIENDS[L.id].from === 'Malang' ? 'anak Kawi juga, Ibu kenal keluarganya. Anaknya rajin.' : 'Ibu sering lihat di foto-fotomu. Senyumnya tulus.'}`], ['ibu', 1, 'Ibu restui, Le. Jadi suami yang sabar ya. Rumah belum punya ndak apa-apa, yang penting saling jaga. Nanti pelan-pelan nabung.']],
    once(() => { L.restu = G.day; toast('🙏 <b>Ibu merestui!</b> Tinggal siapkan kalung, lalu lamar saat ngobrol.', 4500); save(); })); }
  if (!K.met) { K.met = true; return kwTalk([
    ['ibu', 1, 'Le! Bambi! Ya Allah, anak Ibu akhirnya pulang juga.'],
    ['b', 1, 'Ibu! Aku kangen banget. Masakan Ibu, suasana Malang, semuanya.'],
    ['ibu', 0, 'Kamu kelihatan lebih segar, Le. Dulu tiap telepon suaramu capek terus. Sekarang mukamu cerah.'],
    ['b', 0, 'Mancing di Saguling, kemah, bantu-bantu warung… ternyata itu yang aku butuhkan, Bu.'],
    ['ibu', 0, 'Nah, itu ruko kosong yang Ibu ceritakan. Yang pintunya penuh coretan, sebelah Pecel Mbok Kawi.'],
    ['ibu', 1, 'Pak Harto yang jual, orangnya sering berdiri di depan situ. Coba ngobrol, Le. Siapa tahu jodoh… jodoh rumah makan, maksud Ibu, hehe.'],
  ], () => toast('🏠 Temui <b>Pak Harto</b> di depan ruko grafiti (sebelah kanan Pecel Mbok Kawi).', 4200));
  }
  if (K.st >= 4 && kwDone()) return kwOpening();
  const L = K.st === 0 ? 'Sudah ketemu Pak Harto, Le? Ruko itu bagus lho, depannya ramai orang beli pecel.' : K.st === 1 ? 'Ibu ikut seneng, Le! Sekarang tinggal cari tukang. Mas Tejo itu mandor yang jujur, anaknya teman Ibu.'
    : K.st === 5 ? ['Ibu bangga sama kamu, Le. Jangan lupa istirahat, ya. Rumah makan itu maraton, bukan lari cepat.', 'Tadi Mbok Kawi tanya, kapan rumah makanmu mulai buka? Ibu bilang sabar, anak Ibu lagi siapkan menu.'][G.day % 2]
    : ['Tiap pagi Ibu lewat, lihat tukangnya kerja. Ibu bawakan teh anget buat mereka.', 'Jangan lupa makan, Le. Bangun rumah makan juga butuh tenaga.', 'Pecel Mbok Kawi sebelah itu sudah buka dari zaman Ibu masih gadis, lho.'][G.day % 3];
  kwTalk([['ibu', 0, L]]);
}
function kwHartoTalk() {
  const K = kawiState();
  const offer = () => openMenu('🏚️ Ruko Kosong, Jl. Kawi Atas', body => {
    body.append(el('div', { class: 'row' }, el('img', { src: 'assets/npc/kawi_harto_potret.webp', style: 'width:72px;height:72px;object-fit:cover;object-position:0 0' }), el('div', { class: 'grow', html: `<b>Ruko 2 lantai, sebelah Pecel Mbok Kawi.</b><div class="sub">Bangunan lama perlu dibongkar & dibangun ulang. Surat lengkap, lokasi ramai pembeli.</div><div class="dlg-req">💰 ${rp(KW_STEP[0][1])} · uangmu ${rp(G.money)}</div>` })));
    body.append(el('div', { class: 'big-actions' }, button('🤝 Beli ruko ini', 'green', () => { if (!kwPay(KW_STEP[0][1])) return; closeMenu(); K.st = 1; K.t = G.day; gainXp(80, 'membeli ruko');
      kwTalk([['hr', 1, 'Deal! Ini kuncinya, Mas Bambi. Mulai hari ini ruko ini resmi milik sampeyan.'], ['b', 1, 'Terima kasih, Pak Harto! Rasanya kayak mimpi…'], ['hr', 0, 'Bangunan lamanya sudah keropos, Mas. Bongkar saja, bangun baru. Mandornya Mas Tejo, itu yang pakai helm kuning. Orangnya jujur.']],
        () => toast('🔑 <b>Ruko Jalan Kawi milik Bambi!</b> Ngobrol dengan <b>Mas Tejo</b> untuk mulai membangun.', 4500)); }, G.money < KW_STEP[0][1]),
      button('Nanti dulu', 'orange', closeMenu)));
  });
  if (!K.hartoMet) { K.hartoMet = true; return kwTalk([
    ['hr', 2, 'Lho, ini to Mas Bambi, putranya Bu Sri? Ibu sampeyan sudah cerita, katanya sampeyan jago masak ikan!'],
    ['b', 0, 'Hehe, masih belajar, Pak. Ruko ini yang dijual, ya?'],
    ['hr', 0, 'Betul, Mas. Pemilik lamanya pindah ke Surabaya. Lokasinya emas lho: sebelah Pecel Mbok Kawi, pembelinya antre dari pagi.'],
    ['hr', 1, 'Harganya satu setengah juta saja, Mas. Buat anaknya Bu Sri, sudah saya kasih harga teman.'],
  ], offer); }
  kwTalk([['hr', 0, ['Kapan pun siap, ruko ini menunggu, Mas. Jangan sampai keduluan orang lain, lho.', 'Wah, panas ya hari ini. Enaknya makan pecel sebelah, Mas.'][G.day % 2]]], offer);
}
function kwTejoTalk() {
  const K = kawiState(), next = K.st === 1 ? 1 : kwDone() && K.st < 4 ? K.st : 0;
  if (K.st >= 4 && kwDone()) return kwTalk([['tj', 2, 'Beres semua, Mas! Dapur sudah jadi, kursi meja sudah masuk. Tinggal diresmikan. Ajak Ibu sampeyan, kita syukuran!']], () => toast('🎉 Ngobrol dengan <b>Ibu</b> (atau periksa ruko) untuk <b>peresmian</b>.', 4200));
  if (kwBusy()) return kwTalk([['tj', 0, `${['Lagi dikerjakan, Mas. Tukang-tukang saya cekatan.', 'Semennya bagus, Mas, nggak bakal retak. Saya jamin!', 'Sabar, Mas. Bangun yang kokoh itu butuh waktu.'][G.day % 3]} Kira-kira <b>${kwLeft()} hari</b> lagi tahap <b>${KW_STEP[K.st - 1][0]}</b> selesai.`]]);
  if (!next) return kwTalk([['tj', 0, 'Rumah makannya mantap, Mas! Kalau mau tambah lantai atau rooftop, panggil saya lagi ya.']]);
  const S = KW_STEP[next];
  kwTalk([['tj', next === 1 ? 2 : 0, next === 1 ? 'Mas Bambi! Saya Tejo, mandor. Bu Sri sudah titip pesan. Ruko lama ini kita bongkar, kita bangun yang baru dan kokoh.' : `Tahap <b>${KW_STEP[next - 1][0]}</b> sudah beres, Mas! Lanjut tahap berikutnya?`]], () => openMenu(`🔨 Tahap ${next + 1}: ${S[0]}`, body => {
    body.append(el('div', { html: `<div class="sub">${S[3]}</div><div class="dlg-req">💰 ${rp(S[1])} · ⏱️ ${S[2]} hari kerja · uangmu ${rp(G.money)}</div><div class="sub">Tukang bekerja jam 08.00–16.30 (libur kalau hujan deras). Pembangunan tetap jalan walau Bambi mancing di tempat lain.</div>` }));
    body.append(el('div', { class: 'big-actions' }, button(`🔨 Mulai (${rp(S[1])})`, 'green', () => { if (!kwPay(S[1])) return; closeMenu(); K.st = next + 1; K.t = G.day; gainXp(40, 'membangun'); sfx('bell');
      toast(`🔨 Tahap <b>${S[0]}</b> dimulai! Selesai dalam <b>${S[2]} hari</b>. Mas Tejo: <i>"Siap, Mas! Besok pagi tukang langsung kerja."</i>`, 4500); }, G.money < S[1]), button('Nanti dulu', 'orange', closeMenu)));
  }));
}
function kwOpening() {
  const K = kawiState(); if (K.st !== 4 || !kwDone()) return;
  kwTalk([
    ['n', 0, 'Sore itu Jalan Kawi lebih ramai dari biasanya. Janur melengkung di depan ruko baru, pita merah putih terbentang.'],
    ['ibu', 1, 'Le… Ibu nggak nyangka. Dulu kamu kecil, tiap liburan pulang dari rumah Budhe bawa ikan wader satu kantong plastik.'],
    ['b', 1, 'Dan sekarang aku bikin rumah makan sendiri, Bu. Di kampung kita.'],
  ], () => {
    const ov = el('div', { class: 'meal-cg' }); ov.innerHTML = '<img src="assets/kawi/peresmian.webp" alt=""><div class="meal-title">🎉 Syukuran Rumah Makan Bambi</div>'; $('wrap').append(ov); sfx('catch');
    kwTalk([
      ['u', 1, 'Mamang sengaja naik bus semalaman, Nak! Masa murid Mamang buka rumah makan, Mamang nggak datang!'],
      ['hr', 1, 'Saya jual ruko itu ke orang yang tepat. Selamat, Mas Bambi!'],
      ['tj', 1, 'Bangunannya saya jamin kokoh sampai cucu sampeyan, Mas!'],
      ['ibu', 2, 'Bismillah… semoga rumah makan ini jadi berkah, buat kamu, buat tetangga, buat semua yang makan di sini.'],
      ['b', 1, 'Aamiin. Terima kasih semuanya. Dari healing, jadi mata pencaharian… dan sekarang, tumbuh bareng kalian.'],
      ['n', 0, 'Gunting memotong pita. Tepuk tangan pecah di sepanjang Jalan Kawi.'],
    ], () => { ov.remove(); K.st = 5; K.openDay = G.day; gainXp(150, 'peresmian rumah makan'); G.money += 100000; updateHUD(); jingle('level');
      toast('🎉 <b>Rumah Makan Bambi diresmikan!</b> Amplop syukuran dari tetangga <b>+Rp 100.000</b>.<br>🍽️ Rumah makan mulai buka di pembaruan berikutnya (pilih tema masakan & rekrut pegawai).', 7000); });
  });
}
function menuKawi() {
  const K = kawiState();
  openMenu('🏠 Calon Rumah Makan Bambi', body => {
    body.append(el('div', { class: 'sub', html: 'Ruko di Jalan Kawi Atas, sebelah Pecel Mbok Kawi. Dibangun bertahap; tukang tetap bekerja walau Bambi sedang di tempat lain.' }));
    KW_STEP.forEach((S, i) => { const st = K.st > i + 1 || (K.st === i + 1 && (i === 0 || kwDone())) ? '✅' : K.st === i + 1 ? '🔨' : '⬜';
      body.append(el('div', { class: 'row', html: `<div class="grow">${st} <b>${i + 1}. ${S[0]}</b> · ${rp(S[1])}${S[2] ? ` · ${S[2]} hari` : ''}${K.st === i + 1 && kwBusy() ? ` <i>(sisa ${kwLeft()} hari)</i>` : ''}<div class="sub">${S[3]}</div></div>` })); });
    body.append(el('div', { class: 'row', html: `<div class="grow">${K.st >= 5 ? '✅' : '⬜'} <b>5. Peresmian</b> · syukuran bersama Ibu & teman-teman</div>` }));
    const btns = [];
    if (K.st === 0) btns.push(button('🗣️ Tanya Pak Harto', 'green', () => { closeMenu(); setTimeout(kwHartoTalk, 50); }));
    else if (K.st === 4 && kwDone()) btns.push(button('🎉 Resmikan sekarang', 'green', () => { closeMenu(); setTimeout(kwOpening, 50); }));
    else if (K.st < 5) btns.push(button('🗣️ Panggil Mas Tejo', 'green', () => { closeMenu(); setTimeout(kwTejoTalk, 50); }));
    else { kwRmHead(body); btns.push(button('🌶️ Masuk Penyetan Arek Bambi', 'green', () => { closeMenu(); kwRmEnter(); })); }
    btns.push(button('Tutup', 'orange', closeMenu)); body.append(el('div', { class: 'big-actions' }, ...btns));
  });
}
function kwEat(k) {
  const M = { kopi: ['☕ Kopi Pojok', 'Kopi tubruk & pisang goreng', 10000, 14, 'Kopi Malang pekat, pisang gorengnya hangat. Mata langsung melek.'],
    pecel: ['🥗 Pecel Mbok Kawi', 'Pecel komplit, rempeyek, empal', 18000, 32, 'Sambal kacangnya legit, rempeyeknya renyah. Rasa yang sama sejak Bambi kecil.'],
    bakso: ['🍲 Bakso Gendhut', 'Bakso Malang komplit', 15000, 28, 'Kuah bening wangi, pentol halus, siomay & tahu goreng. Malang banget!'] }[k];
  const T = kawiState(); if (T.day !== G.day) { T.day = G.day; T.ate = []; }
  openMenu(M[0], body => {
    body.append(el('div', { html: `<b>${M[1]}</b><div class="sub">${M[4].split('.')[0]}.</div><div class="dlg-req">💰 ${rp(M[2])} · ⚡ +${M[3]}</div>` }));
    body.append(el('div', { class: 'big-actions' }, button('🍽️ Makan di sini', 'green', () => { if (T.ate.includes(k)) { toast('😋 Sudah kenyang dari sini tadi. Besok lagi, ya!', 2400); return; } if (!kwPay(M[2])) return; T.ate.push(k); closeMenu(); advanceTime(25); energyAdd(M[3]); santaiAdd(8, M[0] + ': jajan khas Malang.'); toast(`${M[0]}: <i>${M[4]}</i> <b>⚡+${M[3]}</b>`, 4200); }, G.money < M[2] || T.ate.includes(k)),
      button('Lain kali', 'orange', closeMenu)));
  });
}
// ---- suasana: kendaraan, pejalan kaki, pohon bergoyang, lampu malam
const KV = { angkot: [150, 250], becak: [168, 62], motor: [122, 330], bakso: [140, 42], cross: [122, 290], suvbox: [136, 270], mpv: [130, 265], miniev: [116, 220], ev: [120, 300], jimny: [134, 240] }; // tinggi (px gambar), kecepatan
const KW = { cars: [], carT: 1, peds: [] };
function kwLifeUpdate(dt, S = KW, o = { where: 'kawi', lanes: [768, 885, 922], pedY: 674 }) {
  S.carT -= dt;
  if (S.carT <= 0) { const r = Math.random(), k = r < 0.2 ? 'angkot' : r < 0.48 ? 'motor' : r < 0.86 ? KW_CARS[Math.floor(Math.random() * KW_CARS.length)] : r < 0.95 ? 'becak' : 'bakso', dir = k === 'bakso' ? -1 : Math.random() < 0.5 ? 1 : -1;
    const lane = k === 'bakso' ? o.lanes[2] : dir > 0 ? o.lanes[0] : o.lanes[1]; if (S.cars.length < 8 && !S.cars.some(o => o.dir === dir && Math.abs(o.x - (dir > 0 ? -460 : KW_W + 40)) < 520)) S.cars.push({ k, dir, y: lane + (Math.random() * 10 - 5), x: dir > 0 ? -460 : KW_W + 40, v: KV[k][1] * (0.85 + Math.random() * 0.3), ph: Math.random() * 9 });
    if (k === 'becak' && Math.abs(P.x / SS - KW_W / 2) < 2000) sfx('bell', 0.35); S.carT = (tod().malam > 0.6 ? rand(3, 7) : rand(1.4, 4)) * (o.quiet ? 1.7 : 1); }
  for (const c of S.cars) { let v = c.v; for (const o of S.cars) { if (o === c || o.dir !== c.dir || Math.abs(o.y - c.y) > 25) continue; const gap = (o.x - c.x) * c.dir; if (gap > 0 && gap < 430) v = Math.min(v, gap < 360 ? o.v * 0.9 : o.v); } c.x += c.dir * v * dt; } // antre di belakang yang lebih pelan (tidak menembus)
  S.cars = S.cars.filter(c => c.x > -520 && c.x < KW_W + 520);
  const uniq = () => { for (let n = 0; n < 12; n++) { const l = regionLook(o.where, Math.random(), Math.random()); if (!S.peds.some(q => q.look === l)) return l; } return [52, 55, 18, 19, 24][S.peds.length % 5]; }; // tidak ada pejalan kembar
  if (!S.peds.length) for (let i = 0; i < 5; i++) S.peds.push({ look: uniq(), x: (i + Math.random() * 0.6) * KW_W / 5, y: o.pedY + (i % 3) * 9, dir: i % 2 ? -1 : 1, v: 34 + Math.random() * 26, ph: Math.random() * 9 });
  for (const p of S.peds) { p.x += p.dir * p.v * dt; if (p.x < -60 || p.x > KW_W + 60) { p.dir *= -1; p.look = -1; p.look = uniq(); } }
}
function kwVehicle(c, items, cf, cam = kwCam) {
  const I = IMG['kv_' + c.k]; if (!I) return; const fw = I.width / 2, h = KV[c.k][0] * SS, w = h * fw / I.height, x = c.x * SS, y = c.y * SS;
  if (x + w < cam - 40 || x - w > cam + W + 40) return; const fr = Math.floor(Math.abs(c.x) / (c.k === 'bakso' ? 14 : 22)) % 2, bob = c.k === 'angkot' ? Math.abs(Math.sin(now * 9 + (+c.ph || 0))) * 1.2 : 0;
  items.push({ y, d: () => { ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(x + (c.dir > 0 ? w / 2 : -w / 2), y, w * 0.46, 6, 0, 0, 7); ctx.fill();
    if (cf) ctx.filter = cf; ctx.translate(x, y - bob); if (c.dir < 0) ctx.scale(-1, 1); ctx.drawImage(I, fr * fw, 0, fw, I.height, 0, -h, w, h); ctx.restore();
    if (tod().malam > 0.45 && c.k !== 'bakso') { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.5 * tod().malam; const hx = x + (c.dir > 0 ? w * 0.97 : -w * 0.97), hy = y - h * (c.k === 'angkot' ? 0.32 : 0.45);
      const gx = hx + c.dir * 26, g = ctx.createRadialGradient(gx, hy + 4, 1, gx, hy + 4, 52); g.addColorStop(0, 'rgba(255,240,190,1)'); g.addColorStop(1, 'rgba(255,220,150,0)'); ctx.fillStyle = g; ctx.fillRect(gx - 52, hy - 48, 104, 104); ctx.restore(); } } });
}
function kwNpc(key, ix, iy, tall, fr, flip, cf, items, name, near) {
  const I = IMG[key]; if (!I) return; if (scene !== 'rumah') tall *= 0.88; const fw = I.width / 4, x = ix * SS, y = iy * SS, k = tall * SS / I.height; // ×0.88: sebanding tinggi Bambi
  items.push({ y, d: () => { shadow(x, y, tall * SS * 0.16); ctx.save(); if (cf) ctx.filter = cf; ctx.translate(x, y); if (flip) ctx.scale(-1, 1); ctx.drawImage(I, fr * fw, 0, fw, I.height, -fw * k / 2, -I.height * k, fw * k, I.height * k); ctx.restore();
    if (name && near) label(name, x, y - tall * SS - 8, 11, '#ffe9b8'); } });
}
const SWAY_KAWI = [[478, 0, 1378, 300, 'bottom', 2.2], [1426, 0, 2077, 298, 'bottom', 2.2], [2472, 0, 2797, 390, 'bottom', 1.5], [0, 232, 285, 512, 'bottom', 1.6]];
const KW_GLOW = [[763, 478, 974, 625], [1466, 478, 1746, 625], [2729, 482, 3023, 634]];

function kawiUpdate(dt) {
  const K = kawiState(); ambientUpdate(dt, 'kawi'); windUpdate(dt, 'leaf'); kwLifeUpdate(dt);
  if (angUpdate(dt)) return;
  if (menuOpen) return;
  walkUpdate(dt, 170, kwStand, kwScale);
  advanceTime(dt * 1.2);
  const ix = P.x / SS, day = G.minute >= 7 * 60 && G.minute < 18 * 60, near = (p, r = 58) => dist(P.x, P.y, p[0] * SS, p[1] * SS) < r;
  if (ix < 250) { hint('<kbd>E</kbd> 🚌 Halte Jalan Kawi → <b>bus ke Saguling</b>'); if (hit('e')) menuBus('kawi'); return; }
  if (ix > 3380) { hint('<kbd>E</kbd> 🚐 Angkot ke <b>Jalan Sigura-gura</b>'); if (hit('e')) menuAngkot('kawi'); return; }
  if (Math.abs(ix - KW_SHOWROOM.cx) < 110 && P.y / SS < 740) { const by = G.minute >= 8 * 60 && G.minute < 17 * 60; hint(by ? '<kbd>E</kbd> 🚗 <b>KAWI MOTOR</b> · ngobrol dengan Mas Bayu' : '🚗 KAWI MOTOR sudah tutup (buka 08:00–17:00)'); if (by && hit('e')) bayuTalk(); return; }
  if (pasCheck('kawi')) return;
  if (day && near(KW_NPC.ibu, 62)) { hint(`<kbd>E</kbd> 💬 Ngobrol dengan <b>Ibu</b>${K.st === 4 && kwDone() ? ' · 🎉 peresmian!' : ''}`); if (hit('e')) kwIbuTalk(); return; }
  if (K.st === 0 && day && near(KW_NPC.harto, 62)) { hint('<kbd>E</kbd> 💬 Ngobrol dengan <b>Pak Harto</b> (makelar)'); if (hit('e')) kwHartoTalk(); return; }
  if (K.st >= 1 && K.st < 5 && G.minute >= 7 * 60 && G.minute < 17 * 60 && near(KW_NPC.tejo, 62)) { hint('<kbd>E</kbd> 💬 Ngobrol dengan <b>Mas Tejo</b> (mandor)'); if (hit('e')) kwTejoTalk(); return; }
  if (Math.abs(ix - KW_RUKO.cx) < 120 && P.y / SS < 735) { hint(`<kbd>E</kbd> 🏠 ${K.st === 0 ? 'Lihat ruko kosong (DIJUAL)' : K.st >= 5 ? 'Rumah Makan Bambi' : 'Periksa pembangunan rumah makan'}`); if (hit('e')) menuKawi(); return; }
  for (const k in KW_SHOP) if (near(KW_SHOP[k], 70) && (k !== 'kopi' || G.minute >= 7 * 60) && G.minute < 22 * 60) { hint(`<kbd>E</kbd> 🍽️ Jajan di <b>${{ kopi: 'Kopi Pojok', pecel: 'Pecel Mbok Kawi', bakso: 'Bakso Gendhut' }[k]}</b>`); if (hit('e')) kwEat(k); return; }
  hint(null);
}
function kawiDraw() {
  const K = kawiState(), t = tod();
  { const tg = clamp(P.x - W / 2, 0, kwWW() - W); kwCam = Math.abs(tg - kwCam) > 400 ? tg : kwCam + (tg - kwCam) * 0.12; }
  ctx.save(); ctx.translate(-Math.round(kwCam * RES) / RES, 0);
  { const a = kwCam / SS; drawTOD('kawi_siang', 'kawi_sore', 'kawi_malam', a, 0, W / SS, 941, kwCam, 0, W, H);
    const v0 = a - 40, v1 = a + W / SS + 40, rg = []; for (const r of SWAY_KAWI) { const x0 = Math.max(r[0], v0), x1 = Math.min(r[2], v1); if (x1 > x0) rg.push([x0, r[1], x1, r[3], r[4], r[5]]); }
    drawSway(['kawi_siang', 'kawi_sore', 'kawi_malam'], SS, rg); }
  // bangunan Bambi per tahap (sprite sejajar latar, versi siang/sore/malam)
  { const n = K.st === 0 ? 0 : K.st === 1 ? 1 : K.st === 2 ? 2 : K.st === 3 ? 3 : K.st === 4 && kwBusy() ? 3 : 4;
    if (n && IMG[`kwr${n}_siang`]) { const R = KW_RUKO; ctx.drawImage(IMG[`kwr${n}_siang`], R.x * SS, R.y * SS, R.w * SS, R.h * SS);
      if (t.sore > 0 && t.malam < 1 && IMG[`kwr${n}_sore`]) { ctx.globalAlpha = t.sore; ctx.drawImage(IMG[`kwr${n}_sore`], R.x * SS, R.y * SS, R.w * SS, R.h * SS); }
      if (t.malam > 0 && IMG[`kwr${n}_malam`]) { ctx.globalAlpha = t.malam; ctx.drawImage(IMG[`kwr${n}_malam`], R.x * SS, R.y * SS, R.w * SS, R.h * SS); } ctx.globalAlpha = 1; } }
  // lampu toko & lampu jalan di malam hari
  if (t.malam > 0.2) { ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const [x0, y0, x1, y1] of [...KW_GLOW, [3150, 420, 3330, 600], ...(K.st >= 5 || (K.st === 4 && kwDone()) ? [[2160, 300, 2420, 640]] : [])]) { const cx = (x0 + x1) / 2 * SS, cy = (y0 + y1) / 2 * SS, r = (x1 - x0) * 0.62 * SS;
      if (cx + r < kwCam || cx - r > kwCam + W) continue; ctx.globalAlpha = 0.32 * t.malam * (0.94 + Math.sin(now * 3 + x0) * 0.06); const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, r); g.addColorStop(0, 'rgba(255,190,110,1)'); g.addColorStop(1, 'rgba(255,170,90,0)'); ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2); }
    for (const [lx, ly] of [[2797, 26], [1110, 200]]) { const x = lx * SS, y = ly * SS; if (x < kwCam - 200 || x > kwCam + W + 200) continue; ctx.globalAlpha = 0.55 * t.malam; let g = ctx.createRadialGradient(x, y, 2, x, y, 46); g.addColorStop(0, 'rgba(255,245,210,1)'); g.addColorStop(1, 'rgba(255,230,170,0)'); ctx.fillStyle = g; ctx.fillRect(x - 46, y - 46, 92, 92);
      ctx.globalAlpha = 0.16 * t.malam; g = ctx.createRadialGradient(x, 690 * SS, 4, x, 690 * SS, 170); g.addColorStop(0, 'rgba(255,230,170,1)'); g.addColorStop(1, 'rgba(255,230,170,0)'); ctx.fillStyle = g; ctx.fillRect(x - 170, 520 * SS, 340, 340); }
    ctx.restore(); }
  // uap kuah bakso
  if (IMG.kwsr_siang) { const R = KW_SHOWROOM; ctx.drawImage(IMG.kwsr_siang, R.x * SS, R.y * SS, R.w * SS, R.h * SS); if (t.sore > 0 && t.malam < 1 && IMG.kwsr_sore) { ctx.globalAlpha = t.sore; ctx.drawImage(IMG.kwsr_sore, R.x * SS, R.y * SS, R.w * SS, R.h * SS); } if (t.malam > 0 && IMG.kwsr_malam) { ctx.globalAlpha = t.malam; ctx.drawImage(IMG.kwsr_malam, R.x * SS, R.y * SS, R.w * SS, R.h * SS); } ctx.globalAlpha = 1; }
  signPost(3410 * SS, 700 * SS, 'sigura');
  if (IMG.fx_asap && G.minute < 22 * 60) { const x = 2905 * SS, y = 560 * SS, f = Math.floor(now * 6) % 4; ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(IMG.fx_asap, f * 128, 0, 128, 128, x - 16, y - 34 - Math.sin(now) * 2, 32, 32); ctx.restore(); }
  const items = [], cf = charFilter(), day = G.minute >= 7 * 60 && G.minute < 18 * 60;
  for (const c of KW.cars) kwVehicle(c, items, cf);
  angDraw(items, cf, kwCam); carParked('kawi', items, cf, kwCam); actDraw('kawi', items);
  if (G.minute >= 8 * 60 && G.minute < 17 * 60) { const nb = dist(P.x, P.y, KW_BAYU[0] * SS, KW_BAYU[1] * SS) < 110; kwNpc('kw_bayu', ...KW_BAYU, 124, nb ? (now % 3 < 1.4 ? 2 : 3) : ((now + 0.7) % 4 < 0.15 ? 1 : 0), false, cf, items, 'Mas Bayu', nb); }
  for (const p of KW.peds) { const ws = WALKSHEET[p.look]; if (!ws || !IMG[ws[0]]) continue; const x = p.x * SS, y = p.y * SS; if (x < kwCam - 60 || x > kwCam + W + 60) continue;
    const tall = 112 * kwScale(y) * 0.9, kk = tall / 184, row = p.dir > 0 ? 2 : 1, fr = Math.floor(now * 6 + p.ph) % 4;
    items.push({ y, d: () => { shadow(x, y, tall * 0.16); ctx.save(); if (cf) ctx.filter = cf; ctx.drawImage(IMG[ws[0]], (row * 4 + fr) * 112, 0, 112, 184, x - 56 * kk, y - 184 * kk, 112 * kk, 184 * kk); ctx.restore(); } }); }
  const nearP = p => dist(P.x, P.y, p[0] * SS, p[1] * SS) < 110, blink = o => (now + o) % 4 < 0.15 ? 1 : 0;
  if (day) kwNpc('kw_ibu', ...KW_NPC.ibu, 118, nearP(KW_NPC.ibu) ? (now % 3 < 1.4 ? 2 : 0) : blink(0), false, cf, items, 'Ibu', nearP(KW_NPC.ibu));
  if (K.st === 0 && day) kwNpc('kw_harto', ...KW_NPC.harto, 126, nearP(KW_NPC.harto) ? (now % 3 < 1.4 ? 2 : 0) : blink(1.3), false, cf, items, 'Pak Harto', nearP(KW_NPC.harto));
  if (K.st >= 1 && K.st < 5 && G.minute >= 7 * 60 && G.minute < 17 * 60) kwNpc('kw_tejo', ...KW_NPC.tejo, 126, nearP(KW_NPC.tejo) ? (now % 3 < 1.4 ? 2 : 3) : blink(2.1), false, cf, items, 'Mas Tejo', nearP(KW_NPC.tejo));
  if (kwWork()) { // dua tukang: memalu & mengangkut semen bergantian
    kwNpc('kw_tukang', 2170, 712, 120, Math.floor(now * 3.2) % 2, false, cf, items);
    const ph = (now * 0.12) % 1, walk = ph < 0.5, px = walk ? 2300 + Math.sin(ph * 2 * Math.PI) * 60 : 2380; kwNpc('kw_tukang', px, 718, 120, walk ? 2 : 3, walk && Math.cos(ph * 2 * Math.PI) < 0, cf, items);
    if (Math.floor(now * 3.2) % 2 === 1 && kwCam < 2300 * SS && kwCam + W > 2000 * SS && Math.floor(now * 3.2) !== KW.hamT) { KW.hamT = Math.floor(now * 3.2); if (dist(P.x, P.y, 2170 * SS, 712 * SS) < 500) sfx('stepwood', 0.5); } }
  pasDraw('kawi', items, cf);
  if (!angHide()) items.push({ y: P.y, d: () => drawPlayer(kwScale(P.y)) });
  items.sort((a, b) => a.y - b.y).forEach(i => i.d());
  if (K.st === 0 && !K.met && day) label('🏠 Ibu menunggu di depan Pecel Mbok Kawi', KW_NPC.ibu[0] * SS, (KW_NPC.ibu[1] - 150) * SS + Math.sin(now * 3) * 2, 11, '#ffe9b8');
  if (K.st >= 2 && K.st < 5) label(kwBusy() ? `🔨 ${KW_STEP[K.st - 1][0]} · sisa ${kwLeft()} hari` : K.st === 4 ? '🎉 Siap diresmikan!' : `✅ ${KW_STEP[K.st - 1][0]} selesai`, KW_RUKO.cx * SS, 135 * SS, 12, '#ffe9b8');
  ctx.restore();
  drawWind(); drawRain();
}

function busTable(from, small) {
  const nx = busNext(from), tb = el('table', { class: 'bus-tbl' + (small ? ' small' : '') });
  tb.append(el('tr', {}, el('th', {}, 'Berangkat'), el('th', {}, 'Tiba'), el('th', {}, 'Keterangan')));
  for (const b of busJadwal(from)) {
    const past = b.t < G.minute, isNext = nx && b.t === nx.t;
    const ket = past ? 'sudah lewat' : isNext ? (b.t - G.minute <= 0 ? '🟢 sedang ngetem' : `⏳ berikutnya · ${Math.ceil(b.t - G.minute)} mnt lagi`) : b.extra ? '🎉 tambahan akhir pekan' : '';
    tb.append(el('tr', { class: past ? 'past' : isNext ? 'next' : '' }, el('td', {}, clock(b.t)), el('td', {}, clock(b.t + rTrip(from))), el('td', {}, ket)));
  }
  return tb;
}
function lockCard(L) { // kartu syarat lokasi terkunci
  const q = (G.lq || {})[L.id], lvOk = (G.lv || 1) >= L.lv, stOk = !L.stars || (G.stars || 1) >= L.stars;
  const rows = [`${lvOk ? '✅' : '⬜'} Level Pemancing <b>${L.lv}</b> (sekarang Lv ${G.lv || 1})`];
  if (L.stars) rows.push(`${stOk ? '✅' : '⬜'} Warung <b>⭐${L.stars}</b> (sekarang ⭐${G.stars || 1})`);
  if (L.req) rows.push(`${L.req() ? '✅' : '⬜'} ${L.reqTxt}`);
  rows.push(q ? `${q.got >= L.n ? '✅' : '⬜'} Misi dari ${L.giver}: <b>${L.goalTxt}</b> (${q.got}/${L.n})` : `⬜ Misi pembuka (muncul setelah syarat di atas tercapai)`);
  return el('div', { class: 'lock-card', html: `<div class="lock-h">🔒 ${L.ic} ${L.name}</div>${rows.map(r => `<div>${r}</div>`).join('')}` });
}
function menuBus(from) {
  const routes = ROUTES_FROM[from] || [from];
  openMenu(BUS_RUTE[routes[0]].title, body => {
    { const d = driveBtn(); if (d) body.append(d); }
    if (routes.length === 1) { const po = poOf(routes[0]); body.append(el('img', { src: po.img, style: 'display:block;margin:2px auto 2px;height:76px;max-width:90%;object-fit:contain' }), el('div', { class: 'sub', style: 'text-align:center', html: `<b>PO ${po.n}</b> — ${po.tag}` })); }
    body.append(el('div', { class: 'sub', html: `Sekarang jam <b>${clock(G.minute)}</b>${isLibur() ? ' · 🎉 akhir pekan: ada bus tambahan' : ''}` }));
    for (const rk of routes) {
      const r = BUS_RUTE[rk], fare = rFare(rk);
      if (routes.length > 1) body.append(el('h3', {}, (r.dest === 'pantai' ? '🏖️ ' : r.dest === 'sarangan' ? '🏔️ ' : r.dest === 'bedul' ? '🐊 ' : '🏕️ ') + r.tujuan));
      const L = lockOf(rk);
      if (L && !isUnlocked(L.id)) { body.append(lockCard(L)); continue; }
      if (routes.length > 1) { const po = poOf(rk); body.append(el('div', { style: 'display:flex;align-items:center;gap:10px' }, el('img', { src: po.img, style: 'height:44px;max-width:130px;object-fit:contain' }), el('div', { class: 'sub', html: `<b>PO ${po.n}</b><br>${po.tag}` }))); }
      body.append(el('div', { html: `Tujuan: <b>${r.tujuan}</b> — ${r.desc}.<br><span class="sub">Ongkos ${rp(fare)} · perjalanan ${rTrip(rk)} menit</span>` }));
      body.append(busTable(rk));
      const nx = busNext(rk);
      if (nx) {
        const wait = nx.t - G.minute;
        body.append(el('div', { class: 'big-actions' }, button(wait <= 0 ? `🚌 Naik ke ${BUS_KE[r.dest || r.ke] || r.tujuan} sekarang (${rp(fare)})` : `🚌 Ke ${BUS_KE[r.dest || r.ke] || r.tujuan} · bus jam ${clock(nx.t)} (${rp(fare)})`, 'green', () => busBoard(rk, nx.t), G.money < fare)));
        if (wait > 60) body.append(el('div', { class: 'sub' }, `⌛ Masih ${Math.floor(wait / 60)} jam ${Math.ceil(wait % 60)} menit lagi — bisa mancing / jalan-jalan dulu.`));
      } else body.append(el('div', { class: 'sub', html: `🌙 Bus hari ini sudah habis. Bus pertama besok jam <b>${r.jam[0]}</b>.${from !== 'pasar' ? ' Bisa menginap di tenda dulu.' : ''}` }));
      if (G.money < fare && from !== 'pasar' && nx) { // jangan sampai terjebak di tempat jauh: kernet mau kasih utang ongkos pulang
        body.append(el('div', { class: 'sub', html: `⚠️ Uang kurang untuk ongkos pulang. ${(G.utang || 0) > 0 ? '' : 'Kernet: <i>"Ya udah, naik aja dulu. Bayarnya nanti kalau udah ada rezeki."</i>'}` }));
        if (!(G.utang > 0)) body.append(el('div', { class: 'big-actions' }, button(`🙏 Naik dulu, ongkos ${rp(fare)} dibayar nanti`, 'orange', () => { G.bonFare = rk; busBoard(rk, nx.t); })));
        else body.append(el('div', { class: 'sub' }, `Masih ada utang ongkos ${rp(G.utang)} yang belum dibayar. Jual ikan atau temuan dulu, ya.`)); }
      else if (G.money < fare) body.append(el('div', { class: 'sub' }, '⚠️ Uang kurang untuk ongkos bus — jual ikan dulu?'));
      if (from === 'pasar' && r.dest && G.money >= fare) { const back = BUS_RUTE[r.ke] ? rFare(r.ke) : fare; if (G.money - fare < back)
        body.append(el('div', { class: 'sub', html: `⚠️ Setelah bayar, uangmu tinggal <b>${rp(G.money - fare)}</b>, kurang untuk ongkos pulang ${rp(back)}. Bawa ikan untuk dijual di sana, ya.` })); }
      const det = el('details', { class: 'bus-back' }, el('summary', {}, `Jadwal arah sebaliknya`)); det.append(busTable(r.ke, true)); body.append(det);
    }
    if (from === 'pasar') body.append(el('div', { class: 'sub', html: 'Untuk ke dermaga Saguling, jalan kaki ke kiri dari depan warung.' }));
    if (from === 'sarangan') { body.append(el('h3', {}, '🚐 Travel antar-jemput'));
      body.append(el('div', { class: 'sub', html: `Pulang ke pasar kapan saja · ${rp(TRAVEL_SAR)} · 2 jam` }));
      body.append(el('div', { class: 'big-actions' }, button(`🚐 Naik travel (${rp(TRAVEL_SAR)})`, '', () => { G.money -= TRAVEL_SAR; closeMenu(); goto('hub', () => { advanceTime(120); P.x = 1392 * HS; P.y = 470 * HS; P.dir = 'left'; toast(`🚐 Sampai di <b>Pasar</b> jam ${clock(G.minute)}.`, 3000); }); }, G.money < TRAVEL_SAR))); }
  });
}
// Papan menu di dalam warung: rencana menu (ikan -> porsi), upgrade, buka/tutup
function menuPapan() {
  const kafe = VENUE === 'kafe';
  openMenu(VENUE === 'kawi' ? '🌶️ Panci Menu & Penyetan Arek Bambi' : kafe ? '🍲 Panci Menu & Saung Seafood' : '🍲 Panci Menu & Warung', body => {
    if (VENUE === 'kawi') kwRmHead(body);
    const stock = VD().reduce((a, d) => a + G.dishes[d], 0) + (G.cookQ || []).filter(o => dishVenue(o.dish) === VENUE).length;
    const now0 = shiftNow(VENUE), canOpen = now0 && !shiftDone(VENUE, now0);
    // jadwal shift hari ini
    const tb = el('table', { class: 'bus-table' });
    tb.append(el('tr', {}, el('th', {}, 'Shift'), el('th', {}, 'Jam'), el('th', {}, 'Status')));
    for (const sh of SHIFTS[VENUE]) {
      const done = shiftDone(VENUE, sh), live = now0 === sh, past = G.minute >= sh.to;
      tb.append(el('tr', { class: done || (past && !done) ? 'past' : live ? 'next' : '' },
        el('td', { html: `${sh.ic} ${sh.name}<div class="sub">${sh.who}</div>` }), el('td', {}, `${clock(sh.from)}–${clock(sh.to)}`),
        el('td', {}, done ? '✅ selesai' : live ? '🟢 buka sekarang' : past ? '— lewat' : '⏳ nanti')));
    }
    body.append(tb);
    body.append(el('div', { class: 'sub', html: `Tiap shift sekali sehari. Sekarang <b>${clock(G.minute)}</b> · porsi siap: <b>${stock}</b>${kafe ? ' · turis bayar +20% & tip lebih besar' : ''}.` }));
    if (canOpen) {
      body.append(el('div', { class: 'big-actions' }, button(`${now0.ic} Buka ${now0.name}`, 'orange', () => { closeMenu(); resto.start(); }, stock === 0)));
      if (stock === 0) body.append(el('div', { class: 'sub' }, kafe ? '⚠️ Belum ada porsi. Masak ikan laut jadi menu seafood di bawah.' : '⚠️ Belum ada porsi. Ubah ikan jadi porsi menu di bawah.'));
    } else {
      const nx = shiftNext(VENUE);
      body.append(el('div', { html: nx ? `Shift berikutnya: ${nx.ic} <b>${nx.name}</b> jam ${clock(nx.from)}. Siapkan menu dari hasil pancingan dulu.` : (kafe ? 'Semua shift Saung hari ini sudah lewat. Besok buka lagi! 🌊' : 'Warung sudah selesai hari ini. Istirahat, besok mancing lagi!') }));
      if (!kafe && VENUE !== 'kawi' && !nx) body.append(el('div', { class: 'big-actions' }, button('😴 Tidur → Hari berikutnya', 'green', () => { closeMenu(); sleep(); })));
    }
    if (VENUE !== 'kawi') { const k = VENUE === 'kafe' ? 'kafe' : 'warung', m = (G.mitra || {})[k];
      body.append(el('h3', {}, '🤝 Kemitraan'));
      const c = el('div', { class: 'ph-lv', html: mitraCard(k) }); body.append(c);
      if (m && m.order) body.append(el('div', { class: 'big-actions' }, button('📦 Kirim pesanan dari cooler', 'green', () => mitraDeliver(k), !m.order.items.some(it => it.got < it.n && G.cooler.some(f => f.type === it.type))))); }
    staffPanel(body);
    // ---- rencana menu
    body.append(el('h3', {}, '🍲 Isi Panci Menu (masak ikan hasil tangkapan)'));
    body.append(el('div', { class: 'sub', html: VENUE === 'kawi' ? 'Satu ikan = satu porsi. Porsi masuk antrean, lalu <b>Bambi memasaknya di kompor kiri</b> (3 porsi sekali masak). Ikan pancingan sendiri = harga lebih tinggi.' : 'Satu ikan = satu porsi. Porsi yang direncanakan <b>dimasak koki saat shift dibuka</b>. Pelanggan hanya memesan menu yang pancinya berisi.' }));
    const stocked = VD().filter(d => G.dishes[d] > 0 || G.cookQ.some(o => o.dish === d));
    body.append(el('div', { class: 'sub', html: `Panci terpakai: <b>${stocked.length}/5</b> menu · Ikan di cooler: <b>${G.cooler.length}</b> · <a href="#" id="lnk-tas">🎒 lihat tas (I)</a>` }));
    const totalCan = VD().reduce((a, d) => a + canMake(d), 0);
    body.append(el('div', { class: 'big-actions' }, button(`🍳 Masak Semua yang Bisa`, 'orange', cookAll, !totalCan)));
    setTimeout(() => { const l = document.getElementById('lnk-tas'); if (l) l.onclick = e => { e.preventDefault(); menuTas(); }; });
    const sorted = VD().sort((a, b) => (!!G.recipes[b] - !!G.recipes[a]) || (canMake(b) > 0) - (canMake(a) > 0));
    for (const d of sorted) {
      if (!G.recipes[d]) {
        body.append(el('div', { class: 'row' }, el('img', { src: DISH_ICON[d].src, style: 'filter:grayscale(1);opacity:.5' }),
          el('div', { class: 'grow', html: `<b>${DISH[d].name}</b> 🔒<div class="sub">Resep belum dimiliki — riset di <b>HP › Resep</b> atau <b>Toko Bumbu & Resep</b>.</div>` })));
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
        button(noFish || best !== undefined ? `+1 (${rp(noFish ? dishPrice(d) : dishPrice(d, G.cooler[best]))})` : '+1 porsi', 'orange', () => addPortion(d, best), !can),
        button('Semua', '', () => { for (let k = 0; k < 40; k++) { const i = noFish ? -1 : G.cooler.map((f, j) => j).find(j => DISH[d].fish.includes(G.cooler[j].type)); if (!noFish && i === undefined) break; if (!addPortion(d, i)) break; } }, !can)));
    }
    // ---- upgrade
    body.append(el('h3', {}, 'Upgrade'));
    for (const k in UPG) {
      const u = UPG[k], lv = G.upg[k], c = Math.round((u.cost[lv] || 0) * lvDisc() / 500) * 500;
      body.append(el('div', { class: 'row' }, el('img', { src: `assets/extra/up_${k}.webp`, style: 'width:48px;height:48px' }),
        el('div', { class: 'grow', html: `<b>${u.name}</b> Lv ${lv}/${u.max}${k === 'rod' ? ` · <b>${ROD_TIER[lv]}</b> ${'★'.repeat(lv + 1)}${lv < u.max ? ` → ${ROD_TIER[lv + 1]}` : ''}` : ''}<div class="sub">${u.desc}</div>` }),
        lv >= u.max ? el('b', {}, 'MAX') : button(`Beli ${rp(c)}${lvDisc() < 1 ? ' 🏷️' : ''}`, 'green', () => { G.money -= c; G.upg[k]++; toast(k === 'rod' ? `🎣 Sekarang pakai <b>${ROD_TIER[G.upg[k]]}</b> ${'★'.repeat(G.upg[k] + 1)}! Ikan sampai ${'★'.repeat(G.upg[k] + 1)} jadi lebih mudah ditarik.` : `⬆️ ${u.name} Lv ${G.upg[k]}`); }, G.money < c)));
    }
  });
}
function addPortion(d, i) {
  const noFish = !DISH[d].fish.length;
  if (!G.recipes[d] || !hasBahan(d)) return false;
  if (!noFish && (i === undefined || !G.cooler[i] || !DISH[d].fish.includes(G.cooler[i].type))) return false;
  const stocked = VD().filter(k => G.dishes[k] > 0 || G.cookQ.some(o => o.dish === k));
  if (!stocked.includes(d) && stocked.length >= 5) return false;
  for (const [b, n] of Object.entries(needOf(d))) G.bahan[b] -= n;
  let price = dishPrice(d);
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
  const order = VD().filter(d => G.recipes[d]).sort((a, b) => DISH_BASE[b] * DISH[b].mult - DISH_BASE[a] * DISH[a].mult);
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
    body.append(el('div', { class: 'sub', html: Object.keys(FLOC_NAME).map(l => { const L = locFish(l), c = L.filter(k => G.dex[k]).length, g = L.filter(k => medalOf(k) === 3).length; return `${(G.locDone || {})[l] === 2 ? '🏅' : (G.locDone || {})[l] ? '📚' : '📍'} ${FLOC_NAME[l]}: <b>${c}/${L.length}</b> jenis · 🥇 ${g}`; }).join('<br>') + '<br>Medali dari berat rekor: 🥉 tertangkap · 🥈 ≥50% ukuran maksimum · 🥇 ≥80%' }));
    const grid = el('div', { class: 'dex' });
    for (const t in FISH) {
      const d = G.dex[t];
      grid.append(el('div', { class: d ? '' : 'unk', html: `<img src="${toLoad['f_' + t]}"><b>${d ? FISH[t].name : '???'}</b><br><span class="tag t-${FISH[t].rar}">${FISH[t].rar}</span><br><span style="color:#d4ac0d">${difTxt(t)}</span>${d ? ` ${patOf(t).ic}<br>×${d.n} · ${MEDAL[medalOf(t)]} rekor ${d.max.toFixed(2)}kg${G.baitKnow && G.baitKnow[t] ? `<br>${BAITS[G.baitKnow[t]].ic} suka ${BAITS[G.baitKnow[t]].name}` : ''}` : ''}` }));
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
    body.append(el('div', { html: `Sekarang jam <b>${clock(G.minute)}</b>. Waktu berjalan cepat selama Bambi istirahat.${(G.cookQ || []).length ? `<br>🍳 <b>${G.cookQ.length}</b> porsi sudah direncanakan — dimasak saat shift dibuka.` : ''}` }));
    const opts = el('div', { class: 'big-actions' });
    for (const h of [1, 2, 3]) {
      const to = G.minute + h * 60;
      opts.append(button(`⏩ ${h} jam (→ ${clock(Math.min(to, 23 * 60 + 59))})`, '', () => startNap(to), to > 23 * 60 + 59));
    }
    { const v = scene === 'kafe' || scene === 'pantai' ? 'kafe' : 'warung', nx = SHIFTS[v].find(sh => !shiftDone(v, sh) && G.minute < sh.from);
      if (nx) opts.append(button(`${nx.ic} Sampai ${v === 'kafe' ? 'Saung' : 'warung'} buka ${nx.name} (${clock(nx.from)})`, 'orange', () => startNap(nx.from))); }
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
    G.minute = nap.to; const n = finishCooking(); energyAdd(Math.round((nap.to - nap.from) / 60 * 15), true); nap = null; save();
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
  G.day++; G.minute = 6 * 60; G.servedToday = false; resto.S = null; rollDay(); G.energy = 100;
  toast(`☀️ Hari ${G.day} dimulai. Ayo mancing!`, 3000); setTimeout(() => todayInfo().forEach((m, i) => setTimeout(() => toast(m, 5000), i * 700)), 600);
  goto('dermaga', () => { P.x = 300; P.y = 650; P.dir = 'right'; });
}

// =====================================================================
//  LOKASI 3 · DALAM WARUNG SAMBELAN SUNDA
//  Panci prasmanan = hasil tangkapan yang sudah dimasak (pilihan menu yang dijual).
//  Pelanggan pesan -> Bambi sendok dari panci -> antar ke meja -> bayar di kasir.
// =====================================================================
// ---- dua tempat makan memakai mesin yang sama: Warung Sambelan Sunda (pasar) & Saung Seafood Ciletuh (pantai)
const LAYOUTS = {
  warung: { bg: 'warung_bg', fg: 'warung_fg', exit: 'hub', name: 'Warung', menuTitle: 'Menu Sunda', depth: () => 1.12, chefH: 140, walkK: 1.22, // orang berdiri ×1.22 (27 Des 2026: dulu tungku & meja panci setinggi dada)
    wr: { floorTop: 388, door: { x: 640, y: 692 }, drink: { x: 860, y: 408 }, board: { x: 1112, y: 404 }, kasir: { x: 951, y: 315 } }, // meja kasir digambar ulang lebih rendah (AI, 27 Des 2026)
    potX0: 473, potY: 300, potStep: 68, tables: [[282, 463], [335, 596], [1002, 463], [945, 596]], chef: { x: 395, y: 402 }, pay: { x: 945, y: 406 }, stove: { x: 285, y: 395 }, // tungku digambar ulang lebih rendah (AI)
    fires: [[213, 364], [285, 364], [361, 364]], lamps: [[180, 62, 70], [304, 56, 60], [976, 56, 60], [1098, 62, 70], [412, 118, 40], [870, 118, 40]],
    stars: [640, 188], boardTxt: [1083, 180, 1046], boardArrow: [1083, 150], kasirRects: [[804, 316, 266, 70]], speechY: 222,
    walk: (x, y) => { if (y > 648) return x > 560 && x < 720 && y < 712; if (x < 152 || x > 1130) return false; return !(y > 612 && (x < 330 || x > 952)); } },
  // Saung Seafood (latar dgn meja & dingklik tergambar): pelanggan duduk di belakang meja, meja & dingklik digambar ulang di depan (ov_t*)
  kafe: { bg: 'kafe_bg', fg: null, exit: 'pantai', name: 'Saung Seafood', menuTitle: 'Menu Laut', noKasir: true, walkK: 1.15, // orang berdiri dulu terlalu kecil dibanding meja saung
    chefSprite: 'abah_odo', chefH: 138, chefLines: [['Ikan segar dari laut, langsung dibakar!', 'Sebentar lagi matang, Nak!', 'Wangi begini, turis pasti suka!'], ['Iya, Nak, ada pesanan?', 'Angin laut enak ya…', 'Abah senang masak buat turis!']], noBoardText: true, payAtSeat: true,
    depth: y => clamp(1.3 + (y - 495) * 0.0029, 1.2, 1.9), // perspektif: makin dekat kamera makin besar (sebanding meja & bangku)
    wr: { floorTop: 405, door: { x: 640, y: 700 }, drink: { x: 582, y: 418 }, board: { x: 690, y: 470 }, kasir: { x: 1105, y: 350 } },
    potX0: 588, potY: 340, potStep: 44.75, potReach: 88, potPick: x => x > 596 && x < 712 ? clamp(Math.round((x - 600) / 26), 0, 4) : -1,
    tables: [
      { cx: 430, hw: 105, top: 393, bottom: 445, sitY: 400, appY: 396, sortY: 498, ov: 'ov_t1', ovR: [318, 362, 257, 138], seats: [375, 485], floorY: 495, stools: [[390, 447], [462, 452], [541, 447, 'l']], tier: 2, aisle: 515 },
      { cx: 845, hw: 98, top: 393, bottom: 445, sitY: 400, appY: 396, sortY: 498, ov: 'ov_t2', ovR: [705, 362, 243, 138], seats: [790, 900], floorY: 495, stools: [[740, 442, 'r'], [815, 452], [886, 452]], tier: 2, aisle: 515 },
      { cx: 327, hw: 160, top: 483, bottom: 560, sitY: 490, appY: 478, sortY: 670, ov: 'ov_t3', ovR: [160, 446, 380, 226], seats: [245, 412], floorY: 640, stools: [[266, 578], [376, 578], [497, 550, 'l']], tier: 3, aisle: 692 },
      { cx: 955, hw: 162, top: 483, bottom: 560, sitY: 490, appY: 478, sortY: 670, ov: 'ov_t4', ovR: [738, 446, 384, 226], seats: [872, 1042], floorY: 640, stools: [[781, 550, 'r'], [906, 578], [1021, 578]], tier: 3, aisle: 692 },
      { cx: 1030, hw: 95, top: 440, bottom: 470, sitY: 380, appY: 470, sortY: 470, bar: true, seats: [], floorY: 470, stools: [[956, 376, 'r'], [983, 391, 'r'], [1013, 401, 'r'], [1058, 410, 'r'], [1106, 424, 'r']], tier: 4, aisle: 486 }],
    chef: { x: 292, y: 448 }, pay: { x: 640, y: 600 }, stove: { x: 397, y: 398 },
    fires: [[397, 378]], lamps: [[188, 205, 60], [330, 182, 60], [408, 192, 55], [878, 192, 55], [950, 182, 60], [1090, 205, 60]],
    stars: [640, 200], boardTxt: [900, 248, 862], boardArrow: [900, 215], kasirRects: [], speechY: 250,
    walk: (x, y) => { if (y < 405 || y > 712 || x < 150 || x > 1240) return false;
      for (const [a, b, c, d] of [[0, 380, 318, 430], [80, 380, 155, 565], [0, 505, 175, 720], [222, 440, 272, 478], [318, 440, 575, 500], [700, 440, 950, 500], [160, 530, 540, 668], [735, 530, 1122, 668], [920, 330, 1280, 440], [1125, 380, 1215, 565], [1100, 505, 1280, 720], [1205, 380, 1280, 505]]) // tapak di lantai saja (kaki meja+bangku), jadi bisa jalan di belakang & sekeliling meja: pagar kiri, tiang, tanaman, dingklik sendiri, meja 1-4, bar, kantong tiang kanan
        if (x > a && x < c && y > b && y < d) return false;
      return true; } },
};
let VENUE = 'warung', LY = LAYOUTS.warung;
let WR = LY.wr, POT_X0 = LY.potX0, POT_Y = LY.potY, POT_STEP = 68, TABLES = [], SEATS = [], PAY = LY.pay, CHEF = LY.chef, STOVE = LY.stove;
function setVenue(v) {
  VENUE = v; LY = LAYOUTS[v]; WR = LY.wr; POT_X0 = LY.potX0; POT_Y = LY.potY; POT_STEP = LY.potStep; PAY = LY.pay; CHEF = LY.chef; STOVE = LY.stove;
  TABLES = LY.tables.map(t => Array.isArray(t) ? { x: t[0], y: t[1] } : { ...t, x: t.cx, y: t.sitY + 33 }); SEATS = [];
  TABLES.forEach(t => { for (const sx of t.seats || [t.x - 45, t.x + 45]) SEATS.push({ t, x: sx, tier: 1 });
    for (const [sx, sy, side] of t.stools || []) SEATS.push({ t, x: sx, y: sy, back: true, side, tier: t.tier || 2 }); }); // bangku depan meja & bar: duduk membelakangi kamera
}
// Saung: kursi dibuka bertahap mengikuti bintang (⭐1: belakang meja + bangku meja belakang, ⭐2: + bangku meja depan, ⭐3: + bar)
const seatOpen = s => VENUE !== 'kafe' || s.tier <= Math.min(4, (G.stars || 1) + 1);
const seatPathIn = s => s.back ? [{ x: WR.door.x, y: s.t.aisle }, { x: s.x, y: s.t.aisle }, { x: s.x, y: s.y + 6 }] : [{ x: WR.door.x, y: SEAT_FY(s.t) }, { x: s.x, y: SEAT_FY(s.t) }];
const seatStand = s => s.back ? { x: s.x, y: s.y + 8 } : { x: s.x, y: SEAT_FY(s.t) };
setVenue('warung');
const dishVenue = d => DISH[d].venue || 'warung';
const VD = () => Object.keys(DISH).filter(d => dishVenue(d) === VENUE);   // menu yang berlaku di tempat ini
const DV = () => Object.keys(DRINKS).filter(k => (DRINKS[k].venue || 'warung') === VENUE);
// 5 panci prasmanan: diisi menu yang sedang dimasak/ada stok, sisanya resep yang dimiliki
function pots() {
  const has = d => G.dishes[d] > 0 || (G.cookQ || []).some(o => o.dish === d) || cook.flies.some(f => f.dish === d);
  const keys = VD().filter(d => G.recipes[d]);
  const order = keys.filter(has).concat(keys.filter(d => !has(d))).slice(0, 5);
  return order.map((d, i) => ({ dish: d, x: POT_X0 + i * POT_STEP, y: POT_Y }));
}
const SEAT_FY = t => t.appY !== undefined ? t.appY : t.y - 60;
const nearTable = t => t.hw ? Math.abs(R.x - t.cx) < t.hw + 70 && R.y > t.top - 50 && R.y < t.bottom + 60 : Math.abs(R.x - t.x) < TBL_W * 0.4 + 46 && R.y > t.y - TBL_H * 0.45 - 40 && R.y < t.y + TBL_H * 0.42 + 46; // Bambi cukup berdiri di sisi mana pun meja                               // pelanggan jalan di belakang meja lalu duduk di bantal belakang
const TBL_W = 186, TBL_H = TBL_W * 606 / 866;
const DRINKS = {
  esteh: { name: 'Es Teh Manis', price: 5000, img: 'd_esteh' }, teh: { name: 'Teh Hangat', price: 4000, img: 'd_teh' },
  esjeruk: { name: 'Es Jeruk', price: 6000, img: 'd_esjeruk' }, kopi: { name: 'Kopi Hitam', price: 5000, img: 'd_kopi' },
  bandrek: { name: 'Bandrek', price: 7000, img: 'd_bandrek' }, cendol: { name: 'Es Cendol', price: 8000, img: 'd_cendol' },
  kelapa: { name: 'Es Kelapa Muda', price: 12000, img: 'd_kelapa', venue: 'kafe' }, jeruknipis: { name: 'Es Jeruk Nipis', price: 8000, img: 'd_jeruknipis', venue: 'kafe' },
};
Object.assign(DRINKS, { estehjw: { name: 'Es Teh Jumbo', price: 5000, img: 'd_esteh', venue: 'kawi' }, esjerukjw: { name: 'Es Jeruk Peras', price: 7000, img: 'd_esjeruk', venue: 'kawi' }, wedang: { name: 'Wedang Jahe', price: 6000, img: 'd_wedang', venue: 'kawi' } });
toLoad.w_d_wedang = toLoad.wh_d_wedang = 'assets/kawi/menu_wedang.webp';
for (const k of ['d_kelapa', 'd_jeruknipis']) { toLoad['w_' + k] = `assets/kafe/${k}_kecil.webp`; toLoad['wh_' + k] = `assets/kafe/${k}.webp`; }
const SEAT_N = 16;
const R = { x: 640, y: 680, dir: 'u', moving: false, t: 0, carry: [] };
const wimg = n => IMG['w_' + n];
function drawWarungChar(n, fr, nf, x, y, h) { // sprite sheet HD horizontal; x: tengah, y: bawah, h: tinggi tampil
  const im = IMG['wc_' + n]; if (!im) return; const fw = im.width / nf, w = fw * h / im.height;
  ctx.drawImage(im, fr * fw, 0, fw, im.height, px(x - w / 2), px(y - h), w, h);
}
function wdraw(n, x, y, s = 1, flip = false, alpha = 1) { // x: tengah, y: bawah
  const im = wimg(n); if (!im) return; const hd = IMG['wh_' + n] || im;
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(px(x), px(y)); if (flip) ctx.scale(-1, 1);
  ctx.drawImage(hd, -im.width * s / 2, -im.height * s, im.width * s, im.height * s); ctx.restore();
}
// gambar sebagian sprite (baris sy..sy+sh), x tengah, y bawah
function wpart(n, sy, sh, x, y, s = 1, sw = null) {
  const im = wimg(n); if (!im) return; const w = sw || im.width, hd = IMG['wh_' + n], k = hd ? hd.width / im.width : 1;
  ctx.drawImage(hd || im, 0, sy * k, im.width * k, sh * k, x - w * s / 2, y - sh * s, w * s, sh * s);
}
function standW(x, y) {
  if (y < WR.floorTop + 2) return false;
  if (Math.abs(x - CHEF.x) < 26 && y < CHEF.y + 8) return false;  // area koki
  if (!LY.walk(x, y)) return false;                         // batas ruangan, lorong pintu, pot/tiang depan
  for (const t of TABLES) if (!t.hw && Math.abs(x - t.x) < TBL_W * 0.4 && y > t.y - TBL_H * 0.45 && y < t.y + TBL_H * 0.42) return false; // hanya meja+bantal; pinggiran karpet boleh diinjak
  return true;
}
const potNear = () => { if (R.y >= POT_Y + (LY.potReach || 132)) return null; if (LY.potPick) { const i = LY.potPick(R.x); return i >= 0 ? pots()[i] || null : null; }
  return (R.x > POT_X0 - 36 && R.x < POT_X0 + 4 * POT_STEP + 36) ? (pots()[Math.round((R.x - POT_X0) / POT_STEP)] || null) : null; };

// ---------------------------------------------------------------- PEGAWAI (gaya Dave the Diver): pelayan, peracik minuman, pemasok (koki hanya satu)
const STAFF_NAMES = ['Asep', 'Neng Lilis', 'Ujang Ade', 'Teh Imas', 'Kang Dedi', 'Euis Kartika', 'Cecep', 'Rina', 'Mang Odon', 'Iis', 'Dadan', 'Siti Nurhaliza', 'Agus', 'Wulan', 'Jajang', 'Nining'];
const STAFF_ROLES = { pelayan: { ic: '🧽', name: 'Pelayan', desc: 'antar pesanan & minuman, bersihkan meja' }, minuman: { ic: '🥤', name: 'Peracik Minuman', desc: 'racik minuman di meja minuman & antar ke pelanggan' }, pemasok: { ic: '🛒', name: 'Pemasok', desc: 'belanja bahan masak & beli ikan tiap hari' } };
const STAFF_SKILLS = { rajin: { name: 'Rajin', desc: 'bersihkan meja 2× lebih cepat' }, senyum: { name: 'Murah Senyum', desc: 'pelanggan +20% lebih sabar' }, sigap: { name: 'Sigap', desc: 'jalan jauh lebih cepat' }, hemat: { name: 'Hemat', desc: 'belanja 20% lebih murah' }, jago: { name: 'Jago Racik', desc: 'racik minuman 1,5× lebih cepat' } };
const STAFF_LV_MAX = 10;
// skill pamungkas (Lv 5) per peran & Pegawai Teladan (Lv 10) — gaya Dave the Diver
Object.assign(STAFF_SKILLS, { kilat: { name: 'Pelayan Kilat', desc: 'jalan +25% & bersihkan meja 2× lebih cepat' }, andalan: { name: 'Barista Andalan', desc: 'racik minuman super cepat & pelanggan +sabar' },
  jaringan: { name: 'Jaringan Nelayan', desc: 'belanja 15% lebih murah & ikan +2' }, teladan: { name: 'Pegawai Teladan', desc: 'semua pegawai di shift +10% lebih cepat & pelanggan lebih sabar' } });
const STAFF_BASE_SK = ['rajin', 'senyum', 'sigap', 'hemat', 'jago'], STAFF_ULT = { pelayan: 'kilat', minuman: 'andalan', pemasok: 'jaringan' };
const STAFF_MILE = { 3: '✨ skill kedua', 5: '🌟 skill pamungkas', 7: '📈 semua statistik +1', 10: '🏅 Pegawai Teladan' };
const hasSk = (s, k) => s.skill === k || (s.skills || []).includes(k);
const staffMood = s => (s.mood === undefined ? 70 : s.mood);
const moodK = s => 0.85 + staffMood(s) / 100 * 0.3;                     // semangat 0–100 → kerja ×0,85–1,15
const teamK = S => (S && S.staff && S.staff.some(w => hasSk(w.s, 'teladan')) ? 1.1 : 1);
const moodIc = m => m >= 75 ? '😄' : m >= 45 ? '🙂' : m >= 25 ? '😐' : '😩';
function staffFace(s, sz = 64) { // foto pegawai dari sprite pose (sel 170×210, kolom 3 = senyum bawa piring)
  const k = sz / 105, w = 170 * k, h = 210 * k, row = staffRow(s);
  return `<div style="width:${w}px;height:${h}px;flex:none;border-radius:10px;background:#f6e7c6 url(assets/pegawai/pose.webp) no-repeat;background-size:${680 * k}px ${840 * k}px;background-position:-${2 * w}px -${row * h}px;border:2px solid #b8894a;image-rendering:pixelated"></div>`; }
function staffTrain(s) { // latih: naik level, statistik naik, dan hadiah di level tertentu
  const tc = staffTrainCost(s); G.money -= tc.money; G.ilham -= tc.ilham; s.lv++;
  const k = s.role === 'minuman' ? 'masak' : s.role === 'pelayan' ? (Math.random() < 0.5 ? 'cepat' : 'ramah') : 'masak'; s.st[k] = Math.min(9, s.st[k] + 1);
  s.skills = s.skills || []; let extra = '';
  if (s.lv === 3) { const pool = STAFF_BASE_SK.filter(q => !hasSk(s, q)), q = pool[Math.floor(Math.random() * pool.length)]; if (q) { s.skills.push(q); extra = ` · ✨ skill baru <b>${STAFF_SKILLS[q].name}</b>`; } }
  if (s.lv === 5) { const q = STAFF_ULT[s.role]; if (!hasSk(s, q)) { s.skills.push(q); extra = ` · 🌟 skill pamungkas <b>${STAFF_SKILLS[q].name}</b>!`; } }
  if (s.lv === 7) { for (const q of ['cepat', 'ramah', 'masak']) s.st[q] = Math.min(9, s.st[q] + 1); extra = ' · 📈 semua statistik +1'; }
  if (s.lv === 10) { s.skills.push('teladan'); extra = ' · 🏅 jadi <b>Pegawai Teladan</b>!'; }
  s.mood = Math.min(100, staffMood(s) + 5);
  sfx(extra ? 'catch' : 'coin'); toast(`📚 <b>${s.name}</b> naik ke Lv ${s.lv}!${extra}`, extra ? 4200 : 2400);
}
const STAFF_FEM = new Set(['Neng Lilis', 'Teh Imas', 'Euis Kartika', 'Rina', 'Iis', 'Siti Nurhaliza', 'Wulan', 'Nining']);
const staffRow = s => (STAFF_FEM.has(s.name) ? 1 : 0); // baris sprite pelayan L/P (koki hanya satu: koki utama restoran)
const staffFix = () => { for (const s of G.staff || []) if (s.role === 'koki') s.role = 'minuman'; }; // simpanan lama: asisten koki → peracik minuman
const staffMax = () => devOn() ? 3 : (G.stars || 1) >= 5 ? 3 : (G.stars || 1) >= 3 ? 2 : ((G.stars || 1) >= 2 || (G.lv || 1) >= 6) ? ((G.lv || 1) >= 14 ? 2 : 1) : 0;
const staffWage = s => Math.round((12000 + s.lv * 5000 + (s.st.cepat + s.st.ramah + s.st.masak) * 500) * (loveIs('nirmala') ? 0.85 : 1) / 500) * 500;
const staffHireCost = s => 20000 + (s.st.cepat + s.st.ramah + s.st.masak) * 3000;
const staffTrainCost = s => (s.lv < 5 ? { money: s.lv * 25000, ilham: 1 } : { money: s.lv * 45000, ilham: 2 });
function staffRoll() { // kandidat acak
  const used = new Set([...(G.staff || []), ...((G.cands && G.cands.list) || [])].map(s => s.name)), name = STAFF_NAMES.filter(n => !used.has(n))[Math.floor(Math.random() * 10)] || 'Asep';
  if (VENUE === 'kawi') { const t = KW_CANDS.find(t => !used.has(t.name)); if (t) return { id: Date.now().toString(36) + Math.floor(Math.random() * 1e4), name: t.name, st: { ...t.st }, skill: t.skill, role: t.role, lv: 1, venue: 'kawi', look: t.look, from: t.from }; }
  const r = () => 1 + Math.floor(Math.random() * 4), st = { cepat: r(), ramah: r(), masak: r() };
  const best = st.masak >= st.cepat && st.masak >= st.ramah ? 'minuman' : Math.random() < 0.2 ? 'pemasok' : 'pelayan';
  const sk = Object.keys(STAFF_SKILLS)[Math.floor(Math.random() * 5)];
  return { id: Date.now().toString(36) + Math.floor(Math.random() * 1e4), name, st, skill: sk, role: best, lv: 1, venue: VENUE, look: 17 + Math.floor(Math.random() * 8) % 8 };
}
function staffCands() { if (!G.cands || G.cands.day !== G.day) G.cands = { day: G.day, list: [], open: false }; return G.cands; }
const staffHere = v => (G.staff || []).filter(s => s.venue === v);
const VEN_NM = { warung: 'Warung Pasar', kafe: 'Saung Seafood', kawi: 'Penyetan Kawi' };
const venNext = v => { const L = ['warung', 'kafe'].concat(kwRmOpen() ? ['kawi'] : []); return L[(L.indexOf(v) + 1) % L.length]; };
// --- saat shift dimulai
function staffStart(S) {
  staffFix();
  S.staff = staffHere(VENUE).filter(s => s.role !== 'pemasok').map((s, i) => ({ s, x: WR.door.x + (i - 0.5) * 50, y: Math.min(WR.door.y - 30, 660), task: null, path: null, t: 0, dir: 'u', carry: null }));
  S.wages = 0; S.stServed = 0; S.stClean = 0;
  for (const s of G.staff || []) if (s.role === 'pemasok' && s.lastDay !== G.day) staffBuy(s);
}
function staffBuy(s) { // pemasok belanja harian
  s.lastDay = G.day; s.mood = Math.max(0, staffMood(s) - 4); const disc = (hasSk(s, 'hemat') ? 0.8 : 1) * (hasSk(s, 'jaringan') ? 0.85 : 1); let cost = 0, nb = 0, nf = 0;
  const need = new Set(); for (const d in DISH) if (G.recipes[d]) for (const b of Object.keys(needOf(d))) need.add(b);
  const target = 6 + s.lv * 2;
  for (const b of need) { const add = Math.max(0, target - (G.bahan[b] || 0)); if (!add || !BAHAN[b]) continue; const c = Math.round(add * BAHAN[b].price * disc); if (G.money < cost + c) break; G.bahan[b] = (G.bahan[b] || 0) + add; cost += c; nb += add; }
  const venueFish = [...new Set(Object.keys(DISH).filter(d => G.recipes[d] && dishVenue(d) === s.venue).flatMap(d => DISH[d].fish))].filter(f => FISH[f] && FISH[f].rar === 'Umum');
  for (let i = 0; i < 1 + Math.floor(s.st.masak / 2) + Math.floor(s.lv / 2) + (hasSk(s, 'jaringan') ? 2 : 0) && venueFish.length && G.cooler.length < coolerMax(); i++) {
    const type = venueFish[Math.floor(Math.random() * venueFish.length)], f = { type, kg: +rand(0.4, 1.3).toFixed(2) }, c = Math.round(fishPrice(f) * 1.1 * disc);
    if (G.money < cost + c) break; G.cooler.push(f); cost += c; nf++;
  }
  cost += staffWage(s); G.money -= cost;
  setTimeout(() => toast(`🛒 <b>${s.name}</b> sudah belanja: bahan +${nb}, ikan +${nf} · total ${rp(cost)} (termasuk gaji)`, 4500), 2500);
}
const cookSpeed = () => 1; // koki hanya satu (koki utama); pegawai tidak ikut memasak
const staffPatBonus = () => { let b = 0; if (resto.S && resto.S.staff) for (const w of resto.S.staff) if (w.s.role === 'pelayan') b += (w.s.st.ramah * 2 + (hasSk(w.s, 'senyum') ? 8 : 0)) * moodK(w.s) + (hasSk(w.s, 'teladan') ? 6 : 0); return b; };
const potStand = d => { const p = pots().find(p => p.dish === d); return p ? { x: p.x, y: Math.max(POT_Y + 60, WR.floorTop + 12) } : null; };
const staffRoute = (w, to) => [{ x: WR.door.x, y: w.y }, { x: WR.door.x, y: to.y }, to];
function staffUpdate(dt, S) {
  for (const w of S.staff || []) {
    const s = w.s, sp = (110 + s.st.cepat * 14 + s.lv * 6) * (hasSk(s, 'sigap') ? 1.35 : 1) * (hasSk(s, 'kilat') ? 1.25 : 1) * moodK(s) * teamK(S) * dt;
    w.t += dt;
    if (w.serveT > 0) { w.serveT -= dt; continue; } // jeda pose menyajikan
    if (w.path) { // jalan
      const tg = w.path[0], dx = tg.x - w.x, dy = tg.y - w.y, dd = Math.hypot(dx, dy);
      if (dd <= sp) { w.x = tg.x; w.y = tg.y; w.path.shift(); if (!w.path.length) { w.path = null; w.t = 0; } }
      else { w.x += dx / dd * sp; w.y += dy / dd * sp; w.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'l' : 'r') : (dy < 0 ? 'u' : 'd'); }
      continue;
    }
    const T = w.task;
    if (!T) { staffPick(w, S); continue; }
    if (T.type === 'food' || T.type === 'drink') {
      const c = T.c, alive = S.cust.includes(c) && ['menu', 'order', 'eat'].includes(c.state);
      if (T.stage === 'get') {
        if (T.type === 'food') { if (!alive || c.gotFood || G.dishes[c.order] <= 0) { staffDrop(w); continue; } G.dishes[c.order]--; w.carry = { dish: c.order, price: (G.dishPrices[c.order] || []).shift() || DISH_BASE[c.order] }; }
        else { if (!alive || c.gotDrink) { staffDrop(w); continue; } const rt = (hasSk(s, 'andalan') ? 0.4 : hasSk(s, 'jago') ? 0.8 : 1.2) / (1 + s.st.masak * 0.08) / moodK(s); if (w.t < rt) { w.mixT = true; continue; } w.mixT = false; w.carry = { drink: c.drink }; }
        T.stage = 'go'; w.path = staffRoute(w, seatStand(c.seat)); sfx('step');
      } else { // sampai di meja
        if (alive && T.type === 'food' && !c.gotFood && c.state === 'order') { c.gotFood = true; c.say = SAYINGS(c.order); c.price = w.carry.price; c.patAtServe = c.pat; c.state = 'eat'; c.t = 0; S.stServed++; w.n = (w.n || 0) + 1; sfx('strike'); w.carry = null; w.serveT = 0.6; w.dir = 'd'; }
        else if (alive && T.type === 'drink' && !c.gotDrink) { c.gotDrink = true; c.drinkPrice = DRINKS[c.drink].price; c.pat = Math.min(c.patMax, c.pat + 12 + (hasSk(s, 'andalan') ? 8 : 0)); w.carry = null; w.n = (w.n || 0) + 1; }
        staffDrop(w);
      }
    } else if (T.type === 'clean') {
      if (!S.dirty.has(T.seat) || S.cust.some(c => c.seat === T.seat)) { w.task = null; continue; }
      if (w.t >= (hasSk(s, 'rajin') || hasSk(s, 'kilat') ? 0.6 : 1.4) / (1 + s.lv * 0.1)) { w.n = (w.n || 0) + 1; S.dirty.delete(T.seat); const p = dirtyPos(T.seat); S.pops.push({ x: p.x, y: p.y - 18, text: '✨', t: 0 }); S.stClean++; S.cleaned = (S.cleaned || 0) + 1; sfx('pop'); w.task = null; }
    }
  }
}
function staffDrop(w) { if (w.carry && w.carry.dish) { G.dishes[w.carry.dish]++; (G.dishPrices[w.carry.dish] = G.dishPrices[w.carry.dish] || []).unshift(w.carry.price); } w.carry = null; if (w.task && w.task.c) w.task.c.stTgt = null; w.task = null; }
function staffPick(w, S) {
  const taken = new Set(S.staff.map(o => o.task && (o.task.c || o.task.seat)).filter(Boolean));
  const bambiHas = d => R.carry.some(p => p.dish === d);
  const mix = S.staff.some(o => o.s.role === 'minuman'), isMix = w.s.role === 'minuman';
  const food = !isMix && S.cust.find(c => c.state === 'order' && !c.gotFood && !taken.has(c) && G.dishes[c.order] > 0 && !bambiHas(c.order) && potStand(c.order));
  if (food) { const ps = potStand(food.order); if (ps) { w.task = { type: 'food', c: food, stage: 'get' }; w.path = staffRoute(w, ps); return; } }
  const drink = (isMix || !mix) && S.cust.find(c => ['order', 'eat'].includes(c.state) && c.drink && !c.gotDrink && !taken.has(c) && !R.carry.some(p => p.drink === c.drink));
  if (drink) { w.task = { type: 'drink', c: drink, stage: 'get' }; w.path = staffRoute(w, { x: WR.drink.x, y: Math.max(WR.drink.y, WR.floorTop + 12) }); return; }
  if (isMix) { if (w.t > 2 && dist(w.x, w.y, WR.drink.x, Math.max(WR.drink.y, WR.floorTop + 12)) > 30) w.path = [{ x: WR.drink.x, y: Math.max(WR.drink.y, WR.floorTop + 12) }]; return; } // peracik menunggu di meja minuman
  const seat = [...S.dirty].find(st => !taken.has(st) && !S.cust.some(c => c.seat === st));
  if (seat) { w.task = { type: 'clean', seat }; w.path = staffRoute(w, seatStand(seat)); return; }
  if (w.t > 3 && dist(w.x, w.y, WR.door.x, 560) > 30) { w.path = [{ x: WR.door.x, y: 560 }]; } // nganggur: tunggu di tengah
}
function drawStaff(w) {
  const k = DSW(w.y), row = staffRow(w.s), moving = !!w.path, pose = IMG.pg_pose;
  scaled(w.x, w.y, k, () => {
    shadow(w.x, w.y, 16);
    const cleaning = w.task && w.task.type === 'clean' && !moving;
    let pc = -1, bottom = w.y; // pose (sel 170×210, digambar setengah ukuran)
    if (w.serveT > 0) { pc = 2; bottom = w.y - 36; }
    else if (cleaning) { pc = Math.floor(now * 5) % 2; bottom = w.y - 36; }
    else if (!moving && !w.carry && !w.task) pc = 3;
    if (pose && pc >= 0) { ctx.drawImage(pose, pc * 170, row * 210, 170, 210, w.x - 42.5, bottom - 104, 85, 105); return; }
    const sheet = IMG[(w.carry ? 'pg_nampan' : 'pg_jalan') + row];
    const dr = { d: 0, l: 1, r: 2, u: 3 }[w.dir || 'd'], f = moving ? Math.floor(w.t * 8) % 4 : 0;
    if (sheet) ctx.drawImage(sheet, (dr * 4 + f) * 112, 0, 112, 184, w.x - 28, w.y - 92, 56, 92);
    else { const ws = WALKSHEET[w.s.look]; if (ws && IMG[ws[0]]) ctx.drawImage(IMG[ws[0]], (dr * 4 + f) * 112, 0, 112, 184, w.x - 28, w.y - 92, 56, 92); }
  });
  label(`${STAFF_ROLES[w.s.role].ic} ${w.s.name}`, w.x, w.y - 100 * k, 11, '#bfe6ff');
}
// --- panel pegawai di papan menu
function staffPanel(body) {
  staffFix();
  G.staff = G.staff || []; const mx = staffMax(), here = G.staff;
  body.append(el('h3', {}, `👥 Pegawai (${here.length}/${mx})`));
  if (!mx && !here.length) { body.append(el('div', { class: 'sub', html: 'Lowongan pegawai terbuka di <b>Level 6</b> atau warung <b>⭐2</b>. Makin banyak bintang, makin banyak pegawai (⭐3: 2 orang, ⭐5: 3 orang).' })); return; }
  const stat = s => `⚡${s.st.cepat} 😊${s.st.ramah} 🥤${s.st.masak}`;
  for (const s of here) {
    const tc = staffTrainCost(s), roles = Object.keys(STAFF_ROLES), R0 = STAFF_ROLES[s.role], m = staffMood(s);
    const bar = (v, c) => `<span style="display:inline-block;width:54px;height:7px;background:#0003;border-radius:4px;vertical-align:middle"><span style="display:block;width:${v / 9 * 100}%;height:100%;background:${c};border-radius:4px"></span></span>`;
    const sk = [s.skill, ...(s.skills || [])].map(q => `<span title="${STAFF_SKILLS[q].desc}" style="background:${['kilat', 'andalan', 'jaringan', 'teladan'].includes(q) ? '#ffd76a' : '#e8d9b8'};border-radius:8px;padding:1px 6px;margin-right:3px;font-size:11px">✨${STAFF_SKILLS[q].name}</span>`).join('');
    const nextM = Object.keys(STAFF_MILE).map(Number).find(L => L > s.lv), treat = s.treatDay === G.day;
    body.append(el('div', { class: 'row', style: 'align-items:flex-start;gap:10px;background:#fff6e2;border:2px solid #d9b77a;border-radius:12px;padding:8px;margin:6px 0' },
      el('div', { html: staffFace(s, 70) }),
      el('div', { class: 'grow', html: `<b style="font-size:15px">${R0.ic} ${s.name}</b> · <b>Lv ${s.lv}</b>/${STAFF_LV_MAX}${s.lv >= 10 ? ' 🏅' : ''}
        <div style="font-size:12px;margin:3px 0">⚡ Cepat ${bar(s.st.cepat, '#4aa3df')} 😊 Ramah ${bar(s.st.ramah, '#f39c6b')} 🥤 Racik ${bar(s.st.masak, '#e05d5d')}</div>
        <div>${sk}</div>
        <div class="sub">${R0.name} di <b>${VEN_NM[s.venue] || 'Warung Pasar'}</b> · gaji ${rp(staffWage(s))}/shift · semangat ${moodIc(m)} ${Math.round(m)}${nextM ? ` · Lv ${nextM}: ${STAFF_MILE[nextM]}` : ''}</div>` }),
      el('div', { style: 'display:flex;flex-direction:column;gap:4px' },
        button(s.lv >= STAFF_LV_MAX ? 'MAX' : `📚 Latih ${rp(tc.money)}+💡${tc.ilham}`, 'green', () => { staffTrain(s); menuRefresh(); }, s.lv >= STAFF_LV_MAX || G.money < tc.money || (G.ilham || 0) < tc.ilham || resto.active),
        button(treat ? '🍱 Sudah ditraktir' : '🍱 Traktir Rp 15.000', 'orange', () => { G.money -= 15000; s.treatDay = G.day; s.mood = Math.min(100, m + 25); sfx('coin'); toast(`🍱 ${s.name}: "Hatur nuhun! Semangat lagi!" ${moodIc(s.mood)}`); menuRefresh(); }, treat || G.money < 15000),
        button(`Peran: ${R0.name}`, '', () => { s.role = roles[(roles.indexOf(s.role) + 1) % roles.length]; menuRefresh(); }),
        button('→ ' + VEN_NM[venNext(s.venue)], '', () => { s.venue = venNext(s.venue); menuRefresh(); }),
        button('Pecat', 'red', () => { if (confirm(`Berhentikan ${s.name}?`)) { G.staff = G.staff.filter(o => o !== s); menuRefresh(); } }, resto.active))));
  }
  if (here.length >= mx) { body.append(el('div', { class: 'sub' }, mx < 3 ? 'Slot pegawai penuh — naikkan bintang warung untuk slot tambahan.' : 'Slot pegawai penuh.')); return; }
  const C = staffCands();
  if (!C.open) { body.append(el('div', { class: 'big-actions' }, button('📋 Pasang lowongan (Rp 15.000)', 'orange', () => { G.money -= 15000; C.open = true; C.list = []; for (let i = 0; i < 3; i++) C.list.push(staffRoll()); menuRefresh(); }, G.money < 15000 || resto.active))); body.append(el('div', { class: 'sub' }, 'Pelamar baru datang tiap hari setelah lowongan dipasang.')); return; }
  body.append(el('div', { class: 'sub' }, 'Pelamar hari ini:'));
  for (const c of C.list) {
    const hc = staffHireCost(c), R0 = STAFF_ROLES[c.role];
    body.append(el('div', { class: 'row' }, el('div', { html: staffFace(c, 46) }), el('div', { class: 'grow', html: `<b>${c.name}</b> · ${stat(c)} · ✨${STAFF_SKILLS[c.skill].name}<div class="sub">Cocok jadi ${R0.ic} ${R0.name} · ${STAFF_SKILLS[c.skill].desc} · gaji ${rp(staffWage(c))}/shift</div>` }),
      button(`Rekrut ${rp(hc)}`, 'green', () => { G.money -= hc; c.venue = VENUE; G.staff.push(c); C.list = C.list.filter(o => o !== c); sfx('catch'); toast(`🤝 ${c.name} bergabung sebagai ${R0.name}!`); menuRefresh(); }, G.money < hc || resto.active)));
  }
}
const resto = {
  S: null,
  start() {
    energyAdd(-15); this.v = VENUE; const sh = shiftNow(VENUE) || SHIFTS[VENUE][SHIFTS[VENUE].length - 1];
    this.S = { shift: sh, m0: G.minute, dirty: new Set(), staff: [], t: 0, len: sh.len, spawnT: 1.5, cust: [], served: 0, lost: 0, income: 0, tips: 0, done: false, pops: [], kasirT: 0 };
    staffStart(this.S);
    if (VENUE === 'kawi') { const M = kwRm(); if (!M.ibu) this.S.ibuWait = true; else if (Math.random() < 0.35) this.S.guestWait = KW_GUESTS[Math.floor(Math.random() * KW_GUESTS.length)];
      if (G.love && G.love.wed && FRIENDS[G.love.id]) { this.S.spouse = FRIENDS[G.love.id].name; setTimeout(() => toast(`💞 ${this.S.spouse} ikut membantu di kasir malam ini`, 3000), 4600); } }
    toast(sh.ic + ' <b>' + sh.name + '</b> · ' + (VENUE === 'kawi' ? 'Penyetan Arek Bambi buka! Masak di <b>kompor kiri</b> (E), sendok dari panci, antar ke meja.' : VENUE === 'kafe' ? 'Saung Seafood buka! Turis berdatangan — sendok dari <b>panci</b>, antar ke meja dengan <b>E</b>.' : 'Warung buka! Sendok dari <b>panci</b> sesuai pesanan, antar ke meja dengan <b>E</b>.'), 4500);
  },
  get active() { return !!this.S && !this.S.done; },
  demand(d) { return this.S.cust.filter(c => c.order === d && !c.gotFood && c.state !== 'out' && c.state !== 'gone').length; },
  avail(d) { return G.dishes[d] + R.carry.filter(p => p.dish === d).length - this.demand(d); },
  update(dt) {
    const S = this.S; if (!S || S.done || menuOpen) return;
    S.t += dt; G.minute = Math.max(S.m0, S.shift.from) + Math.min(1, S.t / S.len) * S.shift.span;
    S.kasirT = Math.max(0, S.kasirT - dt);
    // ---- pelanggan baru (hanya pesan menu yang ada di panci)
    S.spawnT -= dt;
    const free = SEATS.filter(s => seatOpen(s) && !S.dirty.has(s) && !S.cust.some(c => c.seat === s)); // kursi dengan piring kotor harus dibersihkan dulu
    const inPot = new Set(pots().map(p => p.dish)), menu = VD().filter(d => this.avail(d) > 0 && inPot.has(d)); // hanya menu yang ada di panci
    if (S.t < S.len && S.spawnT <= 0 && free.length && menu.length) {
      S.spawnT = Math.max(2, (rand(5, 9) - (G.stars || 1) * 0.6) * (G.today && G.today.event === 'festival' ? 0.6 : 1) * S.shift.spawn * (mitraVenueLv(VENUE) >= 5 ? 0.85 : 1));
      const occ = t => S.cust.filter(c => c.seat.t === t && c.state !== 'gone').length, mn = Math.min(...free.map(f => occ(f.t)));
      const pool = free.filter(f => occ(f.t) === mn), seat = pool[Math.floor(Math.random() * pool.length)]; // isi meja yang paling sepi dulu → semua meja terpakai
      const order = menu[Math.floor(Math.random() * menu.length)];
      const DK = DV(), drink = Math.random() < 0.45 ? DK[Math.floor(Math.random() * DK.length)] : null;
      const uj = VENUE === 'warung' && S.shift.id === 'malam' && !S.ujangCame && S.t > 6 && Math.random() < 0.5; // Mang Ujang mampir makan
      if (uj) S.ujangCame = true;
      const vip = !uj && (G.stars || 1) >= 2 && Math.random() < 0.1, critic = !uj && !S.criticCame && Math.random() < 0.12;
      if (critic) S.criticCame = true;
      const pat = 42 + G.upg.decor * 10 + (vip ? 10 : 0) + staffPatBonus() + (mitraVenueLv(VENUE) >= 3 ? 6 : 0);
      S.cust.push({ vip, critic, seat, order, drink, x: WR.door.x, y: 718, state: 'in', t: 0, pat, patMax: pat, leg: 0,
        look: uj ? 25 : VENUE === 'kafe' ? 30 + Math.floor(Math.random() * 6) : VENUE === 'kawi' ? (S.ibuWait ? 49 : S.guestWait && S.t > 8 ? S.guestWait[1] : KW_RM_LOOKS[Math.floor(Math.random() * KW_RM_LOOKS.length)]) : pickLook(), ibu: VENUE === 'kawi' && !!S.ibuWait, guest: VENUE === 'kawi' && !S.ibuWait && S.guestWait && S.t > 8 ? S.guestWait : null, ujang: uj, gotFood: false, gotDrink: false,
        path: seatPathIn(seat) });
      if (S.cust[S.cust.length - 1].guest) { toast(`⭐ Tamu istimewa: <b>${S.guestWait[0]}</b> datang makan!`, 3000); S.guestWait = null; } S.ibuWait = false;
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
      else if (c.state === 'paying') { if (c.t > 1.6) { c.state = 'out'; c.leg = 0; const ay = c.seat.back ? c.seat.t.aisle : c.y; c.path = [...(c.seat.back ? [{ x: c.x, y: ay }] : []), { x: WR.door.x, y: ay }, { x: WR.door.x, y: 722 }]; } }
    }
    staffUpdate(dt, S);
    S.cust = S.cust.filter(c => c.state !== 'gone');
    for (const p of S.pops) p.t += dt; S.pops = S.pops.filter(p => p.t < 1.6);
    const anyAvail = VD().some(d => this.avail(d) > 0) || (G.cookQ || []).some(o => dishVenue(o.dish) === VENUE);
    if ((S.t >= S.len || (!anyAvail && S.t > 3)) && !S.cust.length) this.end(!anyAvail && S.t < S.len);
  },
  leave(c, happy) {
    const S = this.S, st = seatStand(c.seat), fy = c.seat.back ? c.seat.t.aisle : SEAT_FY(c.seat.t);
    c.leg = 0; c.t = 0; c.x = st.x; c.y = st.y; c.mood = happy ? '😋' : '😠';
    if (happy) S.dirty.add(c.seat); // bekas makan: piring kotor tertinggal di meja
    if (happy && LY.payAtSeat) { c.state = 'paying'; this.pay(c); return; }       // Saung: bayar langsung di meja
    if (happy) { // berdiri, jalan ke kasir untuk bayar
      const k = S.cust.filter(o => o.state === 'toPay' || o.state === 'paying').length;
      c.state = 'toPay'; c.payX = PAY.x - k * 46;
      c.path = [{ x: WR.door.x, y: fy }, { x: WR.door.x, y: PAY.y }, { x: c.payX, y: PAY.y }];
    } else {
      c.state = 'out'; c.path = [...(c.seat.back ? [{ x: c.x, y: fy }] : []), { x: WR.door.x, y: fy }, { x: WR.door.x, y: 722 }];
      S.lost++; if (this.v === 'kawi') kwRm().rep = Math.max(0, kwRm().rep - 2); if ((S.combo || 0) >= 3) toast(`💔 Combo ×${S.combo} putus!`, 2200); S.combo = 0; G.rep = Math.max(0, G.rep - (c.critic ? 5 : 1)); toast(c.critic ? '📝 Pengulas makanan kecewa… reputasi turun' : '😠 Pelanggan pergi kecewa…');
    }
  },
  pay(c) {
    const S = this.S; c.price = c.price || DISH_BASE[c.order] || 0; c.patAtServe = c.patAtServe ?? c.pat ?? 0; c.patMax = c.patMax || 1;
    const fast = c.patAtServe / c.patMax; S.combo = (S.combo || 0) + 1; S.comboMax = Math.max(S.comboMax || 0, S.combo); if (fast >= 0.66) S.fastN = (S.fastN || 0) + 1;
    const comboK = 1 + Math.min(10, S.combo - 1) * 0.05 + (fast >= 0.66 ? 0.15 : 0); // pelayanan beruntun tanpa ada yang kecewa & sajian cepat = tip lebih besar
    const tip = Math.round(c.price * (0.12 + G.upg.decor * 0.06) * fast * comboK / 500) * 500 + (c.gotDrink ? 2000 : 0);
    if (fast >= 0.66) S.pops.push({ x: c.x, y: c.y - 128, text: '⚡ Cepat!', t: 0 }); if (S.combo >= 3) S.pops.push({ x: c.x, y: c.y - 150, text: `🔥 Combo ×${S.combo}`, t: 0 });
    const mult = (c.vip ? 1.8 : 1) * (1 + ((G.stars || 1) - 1) * 0.05) * (G.today && G.today.event === 'festival' ? 1.4 : 1) * (this.v === 'kafe' ? 1.5 : 1) * (this.v === 'warung' && hperk('bandrek') ? 1.2 : 1); // turis pantai: tip lebih besar · bandrek Ceu Euis
    const ml = mitraVenueLv(this.v), sh = S.shift || { price: 1, tip: 1 }, total = Math.round(((c.price + (c.drinkPrice || 0)) * (c.vip ? 1.8 : 1) * (this.v === 'kafe' ? 1.2 : 1) * sh.price * (ml >= 2 ? 1.05 : 1) + tip * mult * sh.tip * (ml >= 4 ? 1.15 : 1)) / 500) * 500;
    G.money += total; S.income += total - Math.round(tip * mult * sh.tip); S.tips += Math.round(tip * mult * sh.tip); S.served++; if (this.v === 'kawi') kwRmServe(c); G.rep += c.vip ? 2 : 1; if (loveIs('rani') && Math.random() < 0.35) G.rep++; if (loveIs('dewi')) { const kb = Math.round(total * 0.05); G.money += kb; S.income += kb; }
    if (c.critic) { G.rep += 6; toast('📝 Pengulas makanan puas! Ulasan bagus → reputasi naik besar ⭐', 4000); }
    if (c.vip) toast('👑 Tamu VIP puas — bayar lebih!', 3000);
    missionProgress('serve', c.order, 1); missionProgress('earn', null, total); checkStars(); gainXp(8, 'pelanggan puas'); questProgress('serve');
    if (c.ujang && G.ujang.ateDay !== G.day) { G.ujang.ateDay = G.day; G.ujang.f += 1; toast('🎣 Mang Ujang: <i>"Terima kasih, Nak! Kenyang!"</i> · ⭐ keakraban +1', 3500); }
    S.kasirT = 1.6; S.pops.push({ x: c.x, y: c.y - 100, text: `+${rp(total)}`, t: 0, coin: true }); sfx('coin'); setTimeout(() => sfx('bell'), 120);
  },
  nearSeat(s) { return s.back ? Math.abs(R.x - s.x) < 80 && Math.abs(R.y - s.t.aisle) < 42 : nearTable(s.t); },
  dirtyNear() { const S = this.S; return S ? [...S.dirty].filter(s => this.nearSeat(s) && !S.cust.some(c => c.seat === s)) : []; },
  clean() { // bersihkan semua piring kotor yang terjangkau
    const S = this.S, near = this.dirtyNear(); if (!near.length) return false;
    for (const s of near) { S.dirty.delete(s); const p = dirtyPos(s); S.pops.push({ x: p.x, y: p.y - 18, text: '✨', t: 0 }); }
    R.serveT = 0.5; R.dir = 'u'; sfx('pop'); setTimeout(() => sfx('step'), 90); S.cleaned = (S.cleaned || 0) + near.length; missionProgress('clean', null, near.length);
    gainXp(2 * near.length, 'meja bersih'); return true;
  },
  nearCustomers() { return this.S.cust.filter(c => ['menu', 'order', 'eat'].includes(c.state) && (c.seat.back ? Math.abs(R.x - c.seat.x) < 80 && Math.abs(R.y - c.seat.t.aisle) < 42 : nearTable(c.seat.t))); },
  interact() {
    const S = this.S;
    for (const c of this.nearCustomers()) {
      const fi = R.carry.findIndex(p => p.dish === c.order);
      if (!c.gotFood && c.state === 'order' && fi >= 0) {
        const p = R.carry.splice(fi, 1)[0]; R.serveT = 0.7; R.dir = 'u'; c.gotFood = true; c.say = c.ujang ? ['Enak sekali, Nak! 👍', 'Ini juara!', 'Seperti masakan ibu dulu…'][Math.floor(Math.random() * 3)] : SAYINGS(c.order); c.price = p.price; c.patAtServe = c.pat; c.state = 'eat'; c.t = 0;
        toast(`✅ ${DISH[c.order].name} diantar!`); sfx('strike'); return;
      }
      const di = c.drink && !c.gotDrink ? R.carry.findIndex(p => p.drink === c.drink) : -1;
      if (di >= 0) {
        R.carry.splice(di, 1); R.serveT = 0.7; R.dir = 'u'; c.gotDrink = true; c.drinkPrice = DRINKS[c.drink].price; c.pat = Math.min(c.patMax, c.pat + 12);
        toast(`🥤 ${DRINKS[c.drink].name} diantar!`); return;
      }
    }
    if (this.clean()) return;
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
      R.carry.push({ drink: want ? want.drink : DV()[0] });
    }
  },
  end(soldOut) {
    const S = this.S; S.done = true; const kafe = this.v === 'kafe', sh = S.shift, last = sh.id === 'malam';
    (G.shiftLog = G.shiftLog || {})[shiftKey(this.v, sh)] = G.day;
    if (kafe) { if (sh.id === 'siang') G.kafeDay = G.day; } else if (last && this.v === 'warung') G.servedToday = true;
    if (S.served >= 6) gainIlham(1, kafe ? 'saung ramai' : 'warung ramai');
    S.allBonus = S.served >= 4 && !S.lost ? Math.round(S.income * 0.1 / 500) * 500 + 5000 : 0; if (S.allBonus) { G.money += S.allBonus; G.rep += 3; }
    const nx = shiftNext(this.v);
    S.wages = (S.staff || []).reduce((a, w) => a + staffWage(w.s), 0); G.money -= S.wages;
    const best = (S.staff || []).slice().sort((a, b) => (b.n || 0) - (a.n || 0))[0];
    for (const w of S.staff || []) w.s.mood = Math.max(0, Math.min(100, staffMood(w.s) - 8 + (w === best && (w.n || 0) > 0 ? 6 : 0)));
    for (const p of R.carry.filter(p => p.dish)) { G.dishes[p.dish]++; (G.dishPrices[p.dish] = G.dishPrices[p.dish] || []).unshift(p.price); }
    R.carry = []; if (this.v === 'kawi') kwRmEnd(S); save();
    openMenu(`${sh.ic} ${sh.name} Selesai`, body => {
      body.append(el('div', { html: `<h3>${soldOut ? '🎉 Panci habis terjual!' : 'Rekap ' + sh.name}</h3>
        ${S.allBonus ? `<div style="background:#fff3c4;border:2px solid #d4ac0d;border-radius:6px;padding:6px 10px;margin:4px 0">🏆 <b>Semua terlayani!</b> Tidak ada yang kecewa → bonus <b>${rp(S.allBonus)}</b> & reputasi +3</div>` : S.lost ? `<div class="sub">⏰ ${S.lost} pelanggan pergi karena menunggu terlalu lama. Layani lebih cepat atau tambah pegawai!</div>` : ''}Pelanggan puas: <b>${S.served}</b> · ⚡ cepat <b>${S.fastN || 0}</b> · 🔥 combo terbaik <b>×${S.comboMax || 0}</b><br>Pelanggan kecewa: <b>${S.lost}</b><br>Meja dibersihkan: <b>${S.cleaned || 0}</b> 🧽<br>${S.staff && S.staff.length ? `Pegawai: ${S.staff.map(w => STAFF_ROLES[w.s.role].ic + ' ' + w.s.name).join(', ')} · mengantar <b>${S.stServed}</b>, bersih <b>${S.stClean}</b> · gaji <b>-${rp(S.wages)}</b><br>` : ''}
        ${S.kawiTxt || ''}Penjualan: <b>${rp(S.income)}</b><br>Tip: <b>${rp(S.tips)}</b><br>Total uang: <b>${rp(G.money)}</b><br>Reputasi: <b>${G.rep}</b> · Warung <b style="color:#d4ac0d">${starTxt(G.stars || 1)}</b>${(G.stars || 1) < 5 ? `<div class="sub">Bintang berikutnya di reputasi ${STAR_REP[(G.stars || 1) + 1]}</div>` : ''}` }));
      if (best && (best.n || 0) > 0) body.append(el('div', { class: 'row', html: `${staffFace(best.s, 46)}<div class="grow">🏅 <b>Pegawai terbaik shift ini: ${best.s.name}</b><div class="sub">${best.n} tugas beres · semangat naik ${moodIc(staffMood(best.s))}</div></div>` }));
  if (nx) body.append(el('div', { class: 'sub', html: `Shift berikutnya: ${nx.ic} <b>${nx.name}</b> jam ${clock(nx.from)}–${clock(nx.to)}. Masak & isi panci lagi dulu!` }));
      body.append(el('div', { class: 'big-actions' }, kafe || this.v === 'kawi' || !last ? button(nx ? '👍 Lanjut (siapkan shift berikutnya)' : '👍 Lanjut', 'green', () => closeMenu()) : button('😴 Tidur → Hari berikutnya', 'green', () => { closeMenu(); sleep(); }), ...(kafe || !last ? [] : [button('Nanti dulu', '', () => closeMenu())])));
    });
  },
};

function warungUpdate(dt) {
  if (VENUE === 'kafe') natureSounds(dt, 'kafe'); // ombak, camar & genta bambu dari luar saung
  if (!standW(R.x, R.y)) { for (let r = 4, done = false; r <= 240 && !done; r += 4) for (let a = 0; a < 16; a++) { const x = R.x + Math.cos(a / 8 * Math.PI) * r, y = R.y + Math.sin(a / 8 * Math.PI) * r; if (standW(x, y)) { R.x = x; R.y = y; done = true; break; } } }
  resto.update(dt);
  R.serveT = Math.max(0, (R.serveT || 0) - dt);
  if (menuOpen) return;
  if (PG) { pgUpdate(dt); return; }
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
    if (VENUE === 'kawi' && dist(R.x, R.y, STOVE.x, STOVE.y) < 72 && !R.carry.length) { const n = kwQ().length; hint(n ? `<kbd>E</kbd> 🍳 Masak penyetan (${n} porsi antre)` : '🍳 Antrean masak kosong — tambah porsi di papan menu'); if (hit('e') && n) pgStart(); return; }
    const c = resto.nearCustomers().find(c => c.state === 'order');
    if (c) hint(R.carry.some(p => p.dish === c.order) || (c.drink && !c.gotDrink && R.carry.some(p => p.drink === c.drink))
      ? '<kbd>E</kbd> Sajikan pesanan' : `Pesan <b>${DISH[c.order].name}</b>${c.drink && !c.gotDrink ? ' + ' + DRINKS[c.drink].name : ''} — ambil di panci${c.drink && !c.gotDrink ? ' / toples minuman' : ''}`);
    else if (resto.dirtyNear().length) hint(`<kbd>E</kbd> 🧽 Bersihkan meja (${resto.dirtyNear().length} piring kotor)`);
    else if (pot) hint(G.dishes[pot.dish] > 0 ? `<kbd>E</kbd> Sendok <b>${DISH[pot.dish].name}</b> (sisa ${G.dishes[pot.dish]})` : `Panci <b>${DISH[pot.dish].name}</b> kosong`);
    else if (dist(R.x, R.y, WR.drink.x, WR.drink.y) < 70) hint('<kbd>E</kbd> Ambil minuman');
    else hint(`Tangan: ${R.carry.length ? R.carry.map(p => p.dish ? DISH[p.dish].name : DRINKS[p.drink].name).join(', ') : 'kosong'}`);
    if (hit('e')) resto.interact();
    return;
  }
  if (VENUE === 'kawi' && dist(R.x, R.y, STOVE.x, STOVE.y) < 72) { const n = kwQ().length; hint(n ? `<kbd>E</kbd> 🍳 Masak penyetan (${n} porsi antre)` : '<kbd>E</kbd> 🍳 Kompor — antrean kosong, isi panci dulu'); if (hit('e')) { if (R.carry.length) toast('Tangan masih penuh — antar dulu pesanannya'); else pgStart(); } }
  else if (dist(R.x, R.y, WR.door.x, WR.door.y) < 45 || R.y > 708) { const kafe = VENUE === 'kafe', kw = VENUE === 'kawi'; hint(kafe ? '<kbd>E</kbd> Keluar ke pantai' : kw ? '<kbd>E</kbd> Keluar ke Jalan Kawi' : '<kbd>E</kbd> Keluar ke pasar');
    if (hit('e') || R.y > 708) { if (kw) goto('kawi', () => { P.x = KW_RUKO.cx * SS; P.y = 712 * SS; P.dir = 'down'; R.y = 680; }); else if (kafe) goto('pantai', () => { const sp = CP('stall'); P.x = sp.x; P.y = sp.y + 6; P.dir = 'down'; R.y = 680; }); else goto('hub', () => { P.x = HUB_SPOTS.warung.x; P.y = HUB_SPOTS.warung.y + 8; P.dir = 'down'; R.y = 680; }); } }
  else if (!LY.noChef && dist(R.x, R.y, CHEF.x, CHEF.y) < 78) { const k = VENUE === 'kafe' ? 'kafe' : 'warung', m = (G.mitra || {})[k]; hint(`<kbd>E</kbd> Ngobrol sama <b>${MITRA[k].chef}</b>${k === 'warung' && !G.warungOk ? ' — ❗ ada tawaran' : ''}${m && m.active ? (m.order ? ' — kirim pesanan' : '') : MITRA[k].ok() ? ' — 🤝 ajakan kerja sama' : ''}`); if (hit('e')) { const sc = k === 'warung' && G.warungOk && sceneReady('dadang'); if (k === 'warung' && !G.warungOk) dadangStep(0); else if (sc) scenePlay('dadang', sc); else if (k === 'kafe' && sceneReady('odo')) scenePlay('odo', sceneReady('odo')); else chefTalk(); } }
  else if (VENUE === 'warung' && G.warungOk && dist(R.x, R.y, LY.pay.x, LY.pay.y) < 62) { hint(sceneReady('euis') ? '<kbd>E</kbd> ✨ Ceu Euis ingin bercerita…' : '<kbd>E</kbd> Ngobrol sama <b>Ceu Euis</b> (kasir)'); if (hit('e')) euisTalk(); }
  else if (VENUE === 'warung' && !G.warungOk && (pot || dist(R.x, R.y, WR.board.x, WR.board.y) < 70)) hint('🔒 Ngobrol dulu sama <b>Mang Dadang</b> (koki) sebelum boleh masak & jualan di warung');
  else if (pot) { hint('<kbd>E</kbd> Isi panci menu dengan masakan hasil tangkapan'); if (hit('e')) menuPapan(); }
  else if (dist(R.x, R.y, WR.board.x, WR.board.y) < 70) { hint(VENUE === 'kawi' ? '<kbd>E</kbd> Papan Menu — rencanakan menu & buka Penyetan' : VENUE === 'kafe' ? '<kbd>E</kbd> Papan Menu — masak seafood & buka Saung' : '<kbd>E</kbd> Papan Warung — upgrade & buka warung'); if (hit('e')) menuPapan(); }
  else if (!resto.active && VENUE === 'warung' && !G.warungOk) hint('👨‍🍳 Mang Dadang manggil — dekati <b>koki</b> di dapur lalu tekan <kbd>E</kbd>');
  else if (!resto.active) { const sh = shiftNow(VENUE); hint(sh && !shiftDone(VENUE, sh) ? `${sh.ic} Waktunya <b>${sh.name}</b>! Isi panci lalu buka di <b>papan menu</b> 📋` : null); }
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
function drawRoom() { // latar HD warung (1672x941) + cahaya hidup
  const bg = IMG[LY.bg]; if (bg) ctx.drawImage(bg, 0, 0, W, H); else { ctx.fillStyle = '#2a1608'; ctx.fillRect(0, 0, W, H); }
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const [x, y, r] of LY.lamps) { // lampu gantung berkedip halus
    const td = tod(), dusk = Math.min(1, td.sore + td.malam), fl = Math.sin(now * 2.3 + x) * 0.03 + Math.sin(now * 9.7 + x * 3) * 0.012 * (1 + dusk * 2);
    const a = (0.16 + dusk * 0.14) + fl, gl = ctx.createRadialGradient(x, y, 2, x, y, r * (1 + dusk * 0.35));
    const rr = r * (1 + dusk * 0.35); gl.addColorStop(0, `rgba(255,200,110,${a})`); gl.addColorStop(1, 'rgba(255,200,110,0)'); ctx.fillStyle = gl; ctx.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  const hot = (G.cookQ || []).length > 0;
  for (const [x, fy] of LY.fires) { // api hawu / panggangan
    const a = (hot ? 0.42 : 0.26) + Math.sin(now * 13 + x) * 0.06 + Math.sin(now * 7.3 + x * 2) * 0.04, gl = ctx.createRadialGradient(x, fy, 2, x, fy, 46);
    gl.addColorStop(0, `rgba(255,150,50,${a})`); gl.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = gl; ctx.fillRect(x - 46, fy - 46, 92, 92); }
  ctx.restore();
  if (VENUE === 'kafe' && IMG.fx_api) { const [x, fy] = LY.fires[0]; // bara panggangan Saung: api bergerak + asap dari ikan di atas panggangan saat masak
    for (let i = 0; i < 3; i++) { const fs = hot ? 44 : 34, fr = (Math.floor(now * 8) + i * 3) % 4; ctx.drawImage(IMG.fx_api, fr * 128, 0, 128, 128, x - 42 + i * 42 - fs / 2, fy + 10 - fs, fs, fs); }
    if (hot && IMG.fx_asap) for (let i = 0; i < 2; i++) { const sf = (Math.floor(now * 4) + i * 2) % 4; ctx.save(); ctx.globalAlpha = 0.55; ctx.drawImage(IMG.fx_asap, sf * 128, 0, 128, 128, x - 50 + i * 60 + Math.sin(now * 1.3 + i) * 4, fy - 128, 56, 56); ctx.restore(); } }
  if (VENUE === 'warung' && IMG.fx_api) LY.fires.forEach(([x, fy], i) => { // api hawu bergerak (sprite) + asap dari lubang tungku saat masak
    const fs = hot ? 46 : 38, fr = (Math.floor(now * 8) + i * 3) % 4; ctx.drawImage(IMG.fx_api, fr * 128, 0, 128, 128, x - fs / 2, fy + 24 - fs, fs, fs);
    if (hot && IMG.fx_asap) { const sf = (Math.floor(now * 4) + i) % 4; ctx.save(); ctx.globalAlpha = 0.5; ctx.drawImage(IMG.fx_asap, sf * 128, 0, 128, 128, x - 22 + Math.sin(now * 1.3 + i) * 3, fy - 112, 44, 44); ctx.restore(); } });
  label(starTxt(VENUE === 'kawi' ? kwRmStars() : G.stars || 1), LY.stars[0], LY.stars[1], 14, '#ffd23a');
  { const ml = mitraVenueLv(VENUE); if (ml) label(`🤝 Mitra Lv ${ml}${ml >= 5 ? ' · Pemasok Utama' : ''}`, LY.stars[0], LY.stars[1] + 17, 11, '#bfe6ff'); }
}
const cook = { t: 0, flies: [], sparks: [] };
const cookLive = () => resto.active && inResto() && VENUE !== 'kawi' && (G.cookQ || []).some(o => dishVenue(o.dish) === VENUE);
function cookUpdate(dt) { // porsi yang direncanakan baru dimasak saat shift dibuka
  const Q = G.cookQ || (G.cookQ = []);
  if (cookLive()) {
    cook.t += dt * cookSpeed();
    if (cook.t >= 1.4) {
      cook.t = 0; const qi = Q.findIndex(o => dishVenue(o.dish) === VENUE), it = Q.splice(qi, 1)[0];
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
  const cooking = cookLive(), k = STOVE;
  const atHawu = cooking && VENUE === 'warung' && IMG.dadang_hawu && IMG.wajan_aduk && LY.fires;
  const atGrill = cooking && VENUE === 'kafe' && IMG.odo_bakar;
  if (cooking && !atHawu && !atGrill) wdraw('uap' + (1 + Math.floor(now * 5) % 3), k.x - 4, k.y - 78, 0.9, false, 0.7);
  if (cooking) {
    // progres masak
    const pr = Math.min(1, cook.t / 1.4);
    roundRect(k.x - 40, k.y - 118, 80, 9, 4, 'rgba(0,0,0,.6)');
    ctx.fillStyle = '#ffb347'; ctx.fillRect(k.x - 38, k.y - 116, 76 * pr, 5);
  }
  // koki
  // Mang Dadang (iket Sunda, pangsi, celemek batik): 0 diam, 1-2 ngaduk kuali di hawu, 3 nyeka késang
  const fr = cooking ? 1 + Math.floor(now * 4) % 2 : (now % 9 < 1.6 ? 3 : 0);
  // Saung: Abah Odo (caping, celemek batik): 0 diam pegang kipas, 1 ngipas bara, 2 balik ikan, 3 nyeka késang
  const chH = LY.chefH || 104; // Bambi pelayan ±89 px: koki dewasa sedikit lebih tinggi (dulu 128 = kebesaran)
  if (atHawu) { // wajan di lubang tungku kanan (sinkron dengan api hawu), Mang Dadang mengaduk dari depan tungku
    const [hx] = LY.fires[2], wi = IMG.wajan_aduk, wf = Math.floor(now * 5) % 4, ww = 86, wh = ww * wi.height / (wi.width / 4), wy = 312;
    ctx.drawImage(wi, wf * wi.width / 4, 0, wi.width / 4, wi.height, hx - ww / 2, wy - wh, ww, wh);
    if (IMG.fx_asap) { ctx.save(); ctx.globalAlpha = 0.6; ctx.drawImage(IMG.fx_asap, (Math.floor(now * 4) % 4) * 128, 0, 128, 128, hx - 24 + Math.sin(now * 1.4) * 3, wy - wh - 40, 48, 48); ctx.restore(); }
    const di = IMG.dadang_hawu, df = Math.floor(now * 6) % 4, dh = chH, dw = dh * (di.width / 4) / di.height;
    ctx.drawImage(di, df * di.width / 4, 0, di.width / 4, di.height, px(hx - 34 - dw / 2), px(CHEF.y + 4 - dh), dw, dh); }
  else if (atGrill) { // Abah Odo berdiri di ujung kiri panggangan, mengipas bara & membalik ikan (sinkron dengan api panggangan)
    const oi = IMG.odo_bakar, of = [0, 1, 0, 1, 2, 2, 3, 1][Math.floor(now * 5) % 8], oh = chH * 1.05, ow = oh * (oi.width / 4) / oi.height, ox = 280, oy = 428;
    shadow(ox + 30, oy, 22); ctx.drawImage(oi, of * oi.width / 4, 0, oi.width / 4, oi.height, px(ox - ow * 40 / 260), px(oy - oh), ow, oh); }
  else if (!LY.noChef) drawWarungChar(LY.chefSprite || 'dadang', fr, 4, CHEF.x, CHEF.y + (cooking ? Math.abs(Math.sin(now * 8)) * -1.5 : Math.sin(now * 1.6) * 0.5), chH);
  if (!resto.active && !LY.noChef) friendMark(VENUE === 'kafe' ? 'odo' : 'dadang', CHEF.x, CHEF.y - chH, 150);
  { const CL = LY.chefLines, L = cooking ? (CL ? CL[0] : ['Sebentar, sebentar lagi matang!', 'Wangi sekali ini!', 'Sambalnya dijamin pedas!']) : (CL ? CL[1] : ['Ayo, Nak, ada pesanan?', 'Ikan apa hari ini?']);
    const t = now % 12; if (!LY.noChef && t < 2.6 && (cooking || now % 24 < 12)) speech(CHEF.x + 10, CHEF.y - chH - 6, L[Math.floor(now / 12) % L.length]); }
  if (cooking) { const it = G.cookQ.find(o => dishVenue(o.dish) === VENUE); if (it) label(`🍳 ${DISH[it.dish].name}`, k.x, k.y - 126, 11, '#ffe9b8'); }
}
function drawCookFx() {
  for (const f of cook.flies) { // piring melayang dari kompor ke panci
    const p = pots().find(p => p.dish === f.dish) || { x: 528, y: 252 }, t = Math.min(1, f.t / 0.7);
    const x = 300 + (p.x - 300) * t, y = 280 + (p.y - 30 - 280) * t - Math.sin(t * Math.PI) * 60;
    ctx.drawImage(DISH_ICON[f.dish], x - 20, y - 9, 40, 18);
  }
  for (const s of cook.sparks) wdraw('spark' + (1 + Math.floor(s.t * 6) % 3), s.x, s.y, 0.9);
}
// Saung Seafood: hidangan HD ditata di meja saji (etalase), kartu menu krem kecil — bukan wajan
const dishGray = {};
function dishImgGray(d) { if (dishGray[d]) return dishGray[d]; const im = IMG['wh_f_' + d]; if (!im) return null;
  const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.filter = 'grayscale(1) brightness(1.15)'; g.drawImage(im, 0, 0); return (dishGray[d] = c); }
function drawDisplayKafe() {
  const PL = pots();
  for (const p of PL) {
    const n = G.dishes[p.dish], sel = resto.active ? false : (potNear() === p), q = (G.cookQ || []).filter(o => o.dish === p.dish).length;
    const im = n > 0 ? IMG['wh_f_' + p.dish] : q ? dishImgGray(p.dish) : null, w = LY.potStep < 60 ? 42 : 62, h = im ? w * im.height / im.width : 0, by = p.y + 6;
    if (im) { ctx.globalAlpha = n > 0 ? 1 : 0.35; ctx.drawImage(im, p.x - w / 2, by - h, w, h); ctx.globalAlpha = 1; } // piring anyaman kosong sudah ada di latar
    if (n > 0) wdraw('steam' + (1 + Math.floor(now * 2 + p.x) % 2), p.x, by - h + 6, 0.7, false, 0.5);
    if (n > 1 && LY.potStep >= 60) label('×' + n, p.x + 27, by - 6, 11, '#fff3c4');
    if (LY.potStep < 60) { // konter sempit: cukup lencana jumlah kecil (nama muncul di petunjuk saat didekati)
      const ty = POT_Y + 10; roundRect(p.x - 19, ty, 38, 15, 5, sel ? '#fff3c4' : 'rgba(250,236,205,.95)', sel ? '#e0a020' : '#8a5a2b');
      label(n > 0 ? '×' + n : q ? '🔥' + q : '–', p.x, ty + 8, 9, n > 0 ? '#2e6b32' : q ? '#6b4a00' : '#6a1f15'); continue; }
    // kartu menu kecil (krem) di depan meja
    const ty = POT_Y + 16; roundRect(p.x - 31, ty, 62, 30, 6, sel ? '#fff3c4' : 'rgba(250,236,205,.95)', sel ? '#e0a020' : '#8a5a2b');
    label(DISH_SHORT[p.dish] || DISH[p.dish].name, p.x, ty + 10, 9, '#4a2a10');
    label(n > 0 ? `siap ${n}` : q ? `dimasak ${q}` : 'habis', p.x, ty + 22, 9, n > 0 ? '#2e6b32' : q ? '#6b4a00' : '#6a1f15');
  }
}
function drawBuffet() {
  if (VENUE === 'kafe') return drawDisplayKafe();
  // meja prasmanan kayu sudah ada di latar
  const PL = pots();
  const potSprite = (x, y, n) => { const im = IMG['wh_' + n] || wimg(n), w = 60 /* wajan diperkecil (dulu 76) */, h = w * im.height / im.width; ctx.drawImage(im, x - w / 2, y + 10 - h, w, h); };
  for (let i = PL.length; i < 5; i++) { // slot panci kosong
    const x = POT_X0 + i * 68, y = POT_Y;
    potSprite(x, y, 'panci_kosong');
    roundRect(x - 32, POT_Y + 14, 64, 38, 5, 'rgba(60,53,48,.92)', '#7a6a5a'); label('Kosong', x, POT_Y + 27, 10, '#a89a8a'); label(VENUE === 'kafe' ? 'belum ada' : 'riset resep', x, POT_Y + 42, 9, '#8a7a6a');
  }
  for (const p of PL) {
    const n = G.dishes[p.dish], sel = resto.active ? false : (potNear() === p), q = (G.cookQ || []).filter(o => o.dish === p.dish).length;
    // panci (sprite) + isi masakan
    if (n > 0 && p.dish === 'pindang') potSprite(p.x, p.y, 'panci_isi');
    else {
      potSprite(p.x, p.y, 'panci_kosong');
      if (n > 0) {
        ctx.save(); ctx.beginPath(); ctx.ellipse(p.x, p.y - 13, 20, 7, 0, 0, 7); ctx.clip();
        ctx.drawImage(DISH_ICON[p.dish], p.x - 27, p.y - 27, 54, 24); ctx.restore();
      }
    }
    if (n > 0 && p.dish !== 'pindang') wdraw('steam' + (1 + Math.floor(now * 2 + p.x) % 2), p.x, p.y - 20, 0.65, false, 0.55); // pindang: uap sudah tergambar di sprite
    // label
    roundRect(p.x - 32, POT_Y + 14, 64, 38, 5, n > 0 ? 'rgba(43,26,14,.94)' : 'rgba(60,53,48,.92)', sel ? '#ffd76a' : '#c99a50');
    const nm = (DISH[p.dish].name.startsWith('Ikan ') ? DISH[p.dish].name.replace('Ikan ', 'Ikan\n') : DISH[p.dish].name.replace(' ', '\n')).split('\n');
    nm.forEach((s, i) => label(s, p.x, POT_Y + 25 + i * 12 - (nm.length - 1) * 4, 10, '#f5e6c8'));
    label('×' + n + (q ? ` +${q}` : ''), p.x, POT_Y + 45, 11, n > 0 ? '#9cff8a' : (q ? '#ffd76a' : '#ff8a8a'));
  }
}
function drawKasir() {
  const S = resto.S;
  // Ceu Euis (kebaya + kerudung): 0 kipas-kipas, 1 ngitung duit / kembalian saat ada yang bayar
  const busy = resto.active && S && S.kasirT > 0;
  if (LY.noKasir) return;                                   // Saung: bayar langsung di meja, menu sudah tergambar di papan
  drawWarungChar('euis', busy ? 1 : 0, 2, WR.kasir.x, WR.kasir.y + 4 + (busy ? 0 : Math.sin(now * 2) * 0.6), 77 * DS(WR.kasir.y)); if (!resto.active) friendMark('euis', WR.kasir.x, WR.kasir.y - 77 * DS(WR.kasir.y) + 6, 150); // setengah badan di balik meja kasir yang kini setinggi pinggang; kepala ≈ kepala Bambi
  { const bg = IMG[LY.bg], k = bg ? bg.width / W : 1; // meja kasir & mesin kas (dari latar) digambar ulang di depan Ceu Euis
    if (bg) for (const [x, y, w, h] of LY.kasirRects) ctx.drawImage(bg, x * k, y * k, w * k, h * k, x, y, w, h); }
  const kafe = VENUE === 'kafe';
  if (busy) speech(WR.kasir.x, LY.speechY, kafe ? 'Terima kasih! Selamat berlibur 🌊' : 'Terima kasih! Selamat makan 🙏');
  else if (resto.active && now % 15 < 2.4) speech(WR.kasir.x, LY.speechY, (kafe ? ['Silakan, seafood segar!', 'Es kelapanya dingin sekali!', 'Selamat datang di Ciletuh!'] : ['Silakan, Kakak-kakak!', 'Datang lagi ya!', 'Coba sambalnya!'])[Math.floor(now / 15) % 3]);
  // papan menu (blackboard di latar): tulisan kapur
  const [bx, by, bix] = LY.boardTxt;
  label(LY.menuTitle, bx, by - (kafe ? 8 : 0), 12, '#fff8e6');
  let yy = by + 22; for (const { dish: d } of pots()) { ctx.drawImage(DISH_ICON[d], bix, yy - 6, 22, 11); label(DISH_SHORT[d] || DISH[d].name.replace('Ikan ', ''), bix + 25, yy, 9, G.dishes[d] ? '#f5f0e0' : '#8f8f86', 'left'); yy += 16; }
  label(`+ ${DV().length} minuman`, bx, yy + 2, 9, '#bfe6ff');
}
// meja lesehan digambar berlapis supaya urutan depan-belakang benar
const SEATED_ST = ['menu', 'order', 'eat', 'happy'];
function dirtyPos(s) { // posisi piring bekas di meja (sama dengan posisi piring makanan)
  const t = s.t;
  if (s.side) return { x: s.x + (s.side === 'r' ? 34 : -34), y: t.bar ? s.y - 40 : s.y - 30, k: DS(s.y + 40) * 0.85 };
  if (s.back) return { x: s.x + (s.x < t.cx ? 40 : -40), y: t.top + (t.floorY > 600 ? 26 : 16), k: DS(s.y + 40) * 0.85 };
  return { x: s.x, y: t.y - 20, k: seatK(t) };
}
function drawDirtyPlate(s) { // piring kosong + tulang ikan + remah, sedikit beda tiap kursi
  const p = dirtyPos(s), sd = (s.x * 7 + (s.y || 0)) % 5;
  scaled(p.x, p.y, p.k, () => {
    const x = p.x, y = p.y;
    ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(x + 1, y + 3, 21, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f4efe6'; ctx.strokeStyle = '#8f8778'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x, y, 20, 7.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#d9d1c2'; ctx.beginPath(); ctx.ellipse(x, y, 13, 4.6, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = 'rgba(190,60,25,.6)'; ctx.beginPath(); ctx.ellipse(x - 5 + sd, y + 1, 8, 2.8, 0.3, 0, Math.PI * 2); ctx.fill(); // sisa sambal/kuah
    ctx.strokeStyle = '#a8895a'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x - 9, y - 1); ctx.lineTo(x + 8, y - 1); // tulang ikan
    for (let i = -6; i <= 5; i += 3) { ctx.moveTo(x + i, y - 1); ctx.lineTo(x + i - 1.5, y - 4); ctx.moveTo(x + i, y - 1); ctx.lineTo(x + i - 1.5, y + 2); }
    ctx.stroke(); ctx.fillStyle = '#a8895a'; ctx.beginPath(); ctx.moveTo(x + 8, y - 1); ctx.lineTo(x + 13, y - 4); ctx.lineTo(x + 13, y + 2); ctx.fill(); // ekor
    ctx.strokeStyle = '#b9b9b9'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x + 15, y - 6); ctx.lineTo(x + 24, y - 1); ctx.stroke(); // sendok
  });
}
const dirtyAt = t => resto.active && resto.S.dirty ? [...resto.S.dirty].filter(s => s.t === t && !resto.S.cust.some(c => c.seat === s)) : [];
const seatedHere = t => resto.active ? resto.S.cust.filter(c => c.seat.t === t && SEATED_ST.includes(c.state)) : [];
const frontSeated = t => seatedHere(t).filter(c => !c.seat.back);
// pengunjung pantai (look 30-35): sheet 4 pose × 6 orang, sel 230×260, kaki/pantat di dasar sel
const TR_CELL = [230, 260];
const trPose = (c, back) => c.state === 'happy' ? 3 : c.state === 'eat' ? (back ? [1, 0][Math.floor(c.t * 2.2) % 2] : 1 + Math.floor(c.t * 2.2) % 2) : (back && c.state === 'order' && c.pat < c.patMax * 0.5 ? 2 : 0);
const BACK_H = 58; // tinggi orang duduk tampak belakang (sebelum skala kedalaman)
const SIDE_H = 74; // tinggi orang duduk tampak samping (kepala–kaki), pantat di 80% tinggi
function drawBackSeated(c) { // duduk di bangku: membelakangi kamera, atau tampak samping di ujung meja & bar
  const s = c.seat, K = DS(s.y + 40), t = s.t;
  if (s.side && IMG.tr_samping) {
    if ((c.state === 'eat' || c.state === 'happy') && !t.bar) { const dx = s.side === 'r' ? 34 : -34; scaled(s.x + dx, s.y - 30, K * 0.85, () => ctx.drawImage(DISH_ICON[c.order], s.x + dx - 24, s.y - 41, 48, 22)); }
    scaled(s.x, s.y + 3, K, () => { const k = SIDE_H / 246, w = TR_CELL[0] * k, h = TR_CELL[1] * k, top = s.y + 3 - SIDE_H * 0.8;
      ctx.save(); ctx.translate(s.x, 0); if (s.side === 'l') ctx.scale(-1, 1);
      ctx.drawImage(IMG.tr_samping, trPose(c, false) * TR_CELL[0], (c.look - 30) * TR_CELL[1], TR_CELL[0], TR_CELL[1], -w / 2, top - (h - SIDE_H) + 2 * k, w, h); ctx.restore(); });
    return;
  }
  const im = IMG.tr_belakang; if (!im) return;
  if ((c.state === 'eat' || c.state === 'happy') && !t.bar) { // piring di meja, sedikit ke samping kepala
    const dx = s.x < t.cx ? 40 : -40, dy = t.top + (t.floorY > 600 ? 26 : 16); scaled(s.x + dx, dy, K * 0.85, () => ctx.drawImage(DISH_ICON[c.order], s.x + dx - 24, dy - 11, 48, 22)); }
  scaled(s.x, s.y + 4, K, () => { const k = BACK_H / 238, w = TR_CELL[0] * k, h = TR_CELL[1] * k;
    ctx.drawImage(im, trPose(c, true) * TR_CELL[0], (c.look - 30) * TR_CELL[1], TR_CELL[0], TR_CELL[1], px(s.x - w / 2), px(s.y + 4 - h + 2 * k), w, h); });
}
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
const DS = y => LY.depth ? LY.depth(y) : 1; // skala kedalaman (1 = warung)
const DSW = y => DS(y) * (LY.walkK || 1); // orang berdiri/berjalan (Bambi, pegawai, pengunjung jalan)
function scaled(x, y, k, f) { if (k === 1) return f(); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y); f(); ctx.restore(); }
const seatK = t => t.floorY ? DS(t.floorY) : DS(t.y);
const bubX = c => { const t = c.seat.t; return t.floorY ? c.seat.x + (c.seat.x < t.x ? -10 : 10) : c.seat.x; }; // gelembung meja berdua tidak saling tumpuk
function drawTableSet(t, layer) { const im = IMG[layer]; if (im) ctx.drawImage(im, px(t.x - TBL_W / 2), px(t.y - TBL_H / 2), TBL_W, TBL_H); }
function drawTableBody(t) { // pelanggan duduk (di bantal belakang) + lapisan depan meja + makanan
  const cx = t.x, cy = t.y;
  const K = seatK(t);
  for (const c of frontSeated(t)) scaled(c.seat.x, cy - 33, K, () => {
    const bob = c.state === 'eat' ? Math.sin(c.t * 10) * 1.2 : 0;
    const ws = WALKSHEET[c.look], sd = IMG.pelanggan_duduk;
    if (c.look >= 30 && IMG.tr_depan) { // pengunjung pantai duduk tegak di bangku tinggi (kaki tertutup meja)
      const FH = 76, k = FH / 245, w = TR_CELL[0] * k, h = TR_CELL[1] * k, top = cy - 33 - 6 - FH * 0.56, an = cy - 33;
      const cut = an + ((t.top ?? an) + 6 - an) / K; // potong di tepi belakang meja (kaki & lutut tersembunyi di balik meja)
      ctx.save(); ctx.beginPath(); ctx.rect(c.seat.x - 200, cut - 400, 400, 400); ctx.clip();
      ctx.drawImage(IMG.tr_depan, trPose(c, false) * TR_CELL[0], (c.look - 30) * TR_CELL[1], TR_CELL[0], TR_CELL[1], px(c.seat.x - w / 2), px(top - (h - FH) + 2 * k), w, h); ctx.restore();
    } else if (sd && c.look >= 17 && c.look <= 25) { // pose duduk lesehan HD: 0 baca menu, 1-2 nyuap/ngunyah, 3 jempol
      const col = c.state === 'eat' ? 1 + Math.floor(c.t * 2.2) % 2 : c.state === 'happy' ? 3 : 0, dh = 72, dw = dh * 262 / 172;
      ctx.drawImage(sd, col * 262, (c.look - 17) * 172, 262, 172, px(c.seat.x - dw / 2), px(cy - 33 - dh), dw, dh);
    } else if (ws) ctx.drawImage(IMG[ws[0]], 0, ws[1] - 1, 112, 100, c.seat.x - 30, cy - 34 + bob - 54, 60, 54);
    else wpart('cust_' + c.look, 0, 37, c.seat.x, cy - 34 + bob, 1.45);
  });
  if (t.ov) { const im = IMG[t.ov]; if (im) ctx.drawImage(im, t.ovR[0], t.ovR[1], t.ovR[2], t.ovR[3]); } else drawTableSet(t, 'meja_depan');
  for (const s of dirtyAt(t)) drawDirtyPlate(s);
  for (const c of frontSeated(t)) scaled(c.seat.x, cy - 20, K, () => {
    const x = c.seat.x;
    if (c.state === 'eat' || c.state === 'happy') {
      ctx.drawImage(DISH_ICON[c.order], x - 24, cy - 30, 48, 22);
      if (c.state === 'eat') wdraw('steam' + (1 + Math.floor(now * 3) % 2), x, cy - 28, 0.8, false, 0.7);
    }
    if (c.gotDrink && DRINKS[c.drink]) wdraw(DRINKS[c.drink].img, x + (x < cx ? -26 : 26), cy - 10, 0.42);
  });
}
const SAYINGS = d => { const n = DISH[d].name; const L = [`${n} enak sekali!`, `${n}-nya enak!`, 'Mantap, Mas!', 'Sambalnya pedas 🔥', 'Terima kasih, Mas!', 'Enak banget!', 'Bumbunya pas sekali', 'Mau nambah ah…']; return L[Math.floor(Math.random() * L.length)]; };
function drawTableUI(t) { // gelembung pesanan selalu paling atas
  const cy = t.y;
  for (const c of seatedHere(t)) {
    let K = seatK(t), x = bubX(c), by = K === 1 ? cy - 150 : cy - 33 - 72 * K - 52, cx0 = c.seat.x, hy = cy - 33 - 60 * K;
    if (c.seat.back) { K = DS(c.seat.y + 40); x = c.seat.x; hy = c.seat.y + 4 - (c.seat.side ? SIDE_H * 0.8 : BACK_H) * K; by = hy - 58; }
    if (c.vip || c.critic) label(c.vip ? '👑' : '📝', cx0 + 26 * K, hy + 12, 16);
    if (c.state === 'eat' && c.say && c.t < 2.8) { speech(x, by + 46, c.say); continue; }
    if (c.state === 'menu') { bubble(x, by, 44); wdraw('ui_menu', x, by + 38, 0.7); }
    else if (c.state === 'order') {
      const w = c.drink && !c.gotDrink ? 104 : 72; bubble(x, by, w);
      ctx.drawImage(DISH_ICON[c.order], x - w / 2 + 5, by + 6, 60, 26);
      if (c.drink && !c.gotDrink) wdraw(DRINKS[c.drink].img, x + w / 2 - 17, by + 37, 0.6);
      const r = c.pat / c.patMax, urgent = r < 0.25;
      if (urgent) { x += Math.sin(now * 40) * 1.6; label('⏰', x + w / 2 + 4, by + 8, 15); } // hampir pergi: gelembung bergetar
      label(`${Math.ceil(c.pat)}`, x - w / 2 - 9, by + 46, 11, urgent ? '#ff6b6b' : r < 0.5 ? '#ffc04d' : '#bff0c8');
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
  // objek berurut y
  const list = [];
  for (const t of TABLES) {
    if (t.bar) { for (const s of dirtyAt(t)) list.push({ y: s.y + 49, f: () => drawDirtyPlate(s) }); continue; } // bar Saung: bagian dari latar
    if (t.ov) { list.push({ y: t.sortY, f: () => drawTableBody(t) }); continue; } // Saung: meja tergambar di latar
    list.push({ y: t.y - TBL_H / 2, f: () => drawTableSet(t, 'meja_set') });
    // Bambi berdiri DI SAMPING meja → dia harus di depan lapisan meja (karpet itu lantai, bukan penghalang)
    const beside = Math.abs(R.x - t.x) > TBL_W * 0.4 - 8;
    list.push({ y: beside ? t.y - TBL_H / 2 + 1 : t.y + TBL_H * 0.4, f: () => drawTableBody(t) });
  }
  if (resto.active) for (const c of resto.S.cust) if (c.seat.back && SEATED_ST.includes(c.state)) list.push({ y: c.seat.t.bar ? c.seat.y + 50 : c.seat.t.sortY + 0.5, f: () => drawBackSeated(c) });
  if (resto.active && resto.S.staff) for (const w of resto.S.staff) list.push({ y: w.y, f: () => drawStaff(w) });
  list.push({ y: CHEF.y, f: drawKitchen });
  if (resto.active) for (const c of resto.S.cust) if (['in', 'out', 'toPay', 'paying'].includes(c.state)) list.push({ y: c.y, f: () => drawWalker(c) });
  list.push({ y: R.y, f: drawBambiIn });
  list.sort((a, b) => a.y - b.y).forEach(o => o.f());
  if (LY.fg && IMG[LY.fg]) ctx.drawImage(IMG[LY.fg], 0, 0, W, H); // pot tanaman depan menutupi meja/orang di belakangnya
  drawCookFx();
  TABLES.forEach(drawTableUI);
  if (G.minute >= 18 * 60) { ctx.fillStyle = 'rgba(40,20,60,.12)'; ctx.fillRect(0, 0, W, H); }
  if (VENUE === 'kawi' && resto.active) for (const c of resto.S.cust) if (c.guest || c.ibu) label(c.ibu ? '👩 Ibu' : '⭐ ' + c.guest[0], c.x, c.y - 118, 11, '#ffe9b8');
  if (PG) pgDraw();
  if (VENUE === 'kawi' && !PG && kwQ().length) actMark(STOVE.x, STOVE.y - 150, STOVE.y);
  if (resto.active) warungUI();
  else {
    const bob = Math.sin(now * 4) * 3;
    label(VENUE === 'kafe' ? 'meja saji' : 'panci menu', POT_X0 + 2 * POT_STEP, POT_Y - 44, 12, '#ffd76a'); actMark(POT_X0 + 2 * POT_STEP, POT_Y - 62, POT_Y + 40); actMark(LY.boardArrow[0], LY.boardArrow[1], LY.boardArrow[1] + 90);
  }
}
function bubble(x, y, w) {
  roundRect(x - w / 2, y, w, 50, 8, '#fffaf0', '#3a2310');
  ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.moveTo(x - 7, y + 49); ctx.lineTo(x, y + 58); ctx.lineTo(x + 7, y + 49); ctx.fill();
}
function drawWalker(c) { const k = DSW(c.y); if (k !== 1) return scaled(c.x, c.y, k, () => drawWalker0(c)); drawWalker0(c); }
function drawWalker0(c) {
  shadow(c.x, c.y, 16);
  const moving = !!c.path, bob = moving ? Math.abs(Math.sin(c.t * 12)) * 3 : 0, sway = moving ? Math.sin(c.t * 12) * 0.05 : 0;
  const ws = WALKSHEET[c.look];
  if (ws) { // pelanggan dengan animasi jalan 4 arah
    const row = { d: 0, l: 1, r: 2, u: 3 }[c.dir || 'u'], f = moving ? Math.floor(c.t * 8) % 4 : 0;
    ctx.drawImage(IMG[ws[0]], (row * 4 + f) * 112, 0, 112, 184, c.x - 28, c.y - 92, 56, 92);
    if (c.state === 'paying') label('💸', c.x, c.y - 100, 18);
    else if (c.mood && (c.state === 'out' || c.state === 'toPay')) label(c.mood, c.x, c.y - 100, 20);
    return;
  }
  const im = wimg('cust_' + c.look), hd = IMG['wh_cust_' + c.look] || im; if (!im) return;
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
  const k = 92 / 45; ctx.save(); ctx.translate(px(x), px(y)); if (flip) ctx.scale(-1, 1);
  ctx.drawImage(im, -m[2] * k, -m[1] * k, m[0] * k, m[1] * k); ctx.restore();
}
function drawWaiter(row, f, x, y) {
  const k = 0.7, M = WAITER;
  ctx.drawImage(IMG.waiter, f * M.cw, row * M.ch, M.cw, M.ch, px(x - M.ax * k), px(y - M.ay * k), M.cw * k, M.ch * k);
}
// sheet pelayan lengkap (8x8): 0 jalan bawah, 1 kiri, 2 atas, 4 bawa-bawah, 5 bawa-kiri, 6 bawa-atas (kanan = kiri dibalik)
const PEL = { cw: 113, ch: 135, ax: 64, ay: 132 };
function drawPelayan(row, f, x, y, flip) {
  const k = 0.68, M = PEL; if (!IMG.pelayan) return;
  ctx.save(); ctx.translate(px(x), px(y)); if (flip) ctx.scale(-1, 1);
  ctx.drawImage(IMG.pelayan, f * M.cw, row * M.ch, M.cw, M.ch, -M.ax * k, -M.ay * k, M.cw * k, M.ch * k); ctx.restore();
}
const PELHD = { pel_d: { w: 147, h: 297, n: 4, ax: 76 }, pel_r: { w: 163, h: 290, n: 4, ax: 87 }, pel_l: { w: 167, h: 290, n: 4, ax: 77 }, pel_u: { w: 149, h: 301, n: 4, ax: 78 }, pelb_d: { w: 146, h: 291, n: 4, ax: 72 }, pelb_r: { w: 202, h: 289, n: 4, ax: 88 }, pelb_u: { w: 148, h: 286, n: 4, ax: 73 }, pel_serve: { w: 230, h: 345, n: 4, ax: 103 } }, PEL_K = 3.3409;
// nampan kosong (dibuat dari pelb_d / pelb_r): isi nampan digambar sesuai menu yang dibawa. TRAY = pusat permukaan nampan per frame (koordinat sprite)
PELHD.pelb_d_kosong = { ...PELHD.pelb_d }; PELHD.pelb_r_kosong = { ...PELHD.pelb_r };
const TRAY = { pelb_d: [[70, 146], [73, 145], [71, 147], [72, 145]], pelb_r: [[132, 141], [141, 141], [127, 135], [129, 133]] }, TRAY_W = { pelb_d: 105, pelb_r: 84 }; // sprite seragam ?s3
for (const k in PELHD) toLoad[k] = `assets/bambi_hd/${k}.webp?s3`; // termasuk pelb_d_kosong / pelb_r_kosong
function drawPelHD(n, f, x, y, flip = false) {
  const s = PELHD[n], im = IMG[n]; if (!im) return; const q = 1 / PEL_K;
  ctx.save(); ctx.translate(px(x), px(y)); if (flip) ctx.scale(-1, 1);
  ctx.drawImage(im, f * s.w, 0, s.w, s.h, -s.ax * q, -(s.h - 1) * q, s.w * q, s.h * q); ctx.restore();
}
function drawBambiIn() {
  if (PG && pgBambi()) return;
  const K = DSW(R.y);
  scaled(R.x, R.y, K, drawBambiBody);
  // gelembung kecil: apa yang sedang dibawa
  if (R.carry.length) {
    const bw = 12 + R.carry.length * 34, bx = R.x - bw / 2, by = R.y - 128 * K;
    roundRect(bx, by, bw, 26, 8, 'rgba(255,250,240,.92)', '#3a2310');
    R.carry.forEach((p, i) => {
      const x = bx + 8 + i * 34;
      if (p.dish) ctx.drawImage(DISH_ICON[p.dish], x - 2, by + 4, 34, 17);
      else wdraw(DRINKS[p.drink].img, x + 15, by + 23, 0.34);
    });
  }
  label('Bambi', R.x, R.y - (R.carry.length ? 128 * K + 10 : 104 * K), 11, '#ffd76a');
}
function drawTrayItems(sp, fr, x, y, flip, items) { // menu yang dibawa, diletakkan di atas nampan kosong
  const S = PELHD[sp], q = 1 / PEL_K, [tx, ty] = TRAY[sp][fr] || TRAY[sp][0], tw = TRAY_W[sp] * q;
  const cx = x + (tx - S.ax) * q * (flip ? -1 : 1), cy = y + (ty - (S.h - 1)) * q, n = items.length;
  items.forEach((p, i) => {
    const ix = cx + (n > 1 ? (i - 0.5) * tw * 0.46 : 0) * (flip ? -1 : 1);
    if (p.dish && DISH_ICON[p.dish]) { const w = tw * (n > 1 ? 0.56 : 0.86), h = w * 40 / 96; ctx.drawImage(DISH_ICON[p.dish], ix - w / 2, cy - h * 0.75, w, h); }
    else if (p.drink && DRINKS[p.drink]) { const im = wimg(DRINKS[p.drink].img); if (im) wdraw(DRINKS[p.drink].img, ix, cy + 2 * q, (tw * 0.44) / Math.max(im.width, im.height * 0.75)); }
  });
}
function drawBambiBody() {
  shadow(R.x, R.y, 18);
  const d = R.dir || 'd', carry = R.carry.length > 0;
  const base = { d: 0, l: 1, u: 2, r: 1 }[d] + (carry ? 4 : 0), f = R.moving ? Math.floor(R.t * 0.9) % 8 : 0;
  if (IMG.pel_d) { // Bambi pelayan HD: jalan 4 arah, bawa nampan (kiri = kanan dibalik), membungkuk saat menyajikan, lap keringat kalau lama diam
    R.idleT = R.moving ? 0 : (R.idleT || 0) + 1 / 60;
    const fr = R.moving ? Math.floor(R.t * 0.6) % 4 : 0;
    if (R.serveT > 0) drawPelHD('pel_serve', 2, R.x, R.y);
    else if (carry) { const sp = d === 'u' ? 'pelb_u' : d === 'd' ? 'pelb_d' : 'pelb_r';
      if (sp !== 'pelb_u' && IMG[sp + '_kosong']) { drawPelHD(sp + '_kosong', fr, R.x, R.y, d === 'l'); drawTrayItems(sp, fr, R.x, R.y, d === 'l', R.carry); }
      else drawPelHD(sp, fr, R.x, R.y, d === 'l'); }
    else if (!R.moving && R.idleT > 8 && R.idleT % 10 < 2) drawPelHD('pel_serve', 3, R.x, R.y);
    else drawPelHD('pel_' + d, fr, R.x, R.y);
  } else if (R.serveT > 0) drawWaiter(4 + WROW[d], Math.min(5, Math.floor((1 - R.serveT / 0.7) * 6)), R.x, R.y);
  else drawPelayan(base, f, R.x, R.y, d === 'r');
}
function warungUI() {
  const S = resto.S;
  roundRect(12, 612, 360, 34, 10, 'rgba(30,15,5,.88)', '#e0a650');
  label(`🏮 Buka · sisa ${Math.max(0, Math.ceil(S.len - S.t))} dtk · puas ${S.served} · kecewa ${S.lost}${(S.combo || 0) >= 2 ? ` · 🔥 combo ×${S.combo}` : ''}`, 24, 629, 14, '#ffd76a', 'left');
  for (const p of S.pops) { if (p.coin) wdraw('coin', p.x, p.y - p.t * 30 - 14, 0.7, false, Math.min(1, 2 - p.t)); label(p.text, p.x, p.y - p.t * 30, 18, '#9cff8a'); }
}

// =====================================================================
//  LOKASI 1: DI ATAS PERAHU — MANCING
// =====================================================================
const PS = W / 920;              // skala gambar perahu
const WATER_Y = 268;             // garis permukaan air (dunia)
const WORLD_H = 1380;
const SPOT_BOOST = { keramba: { nila: 1.8, ikan_mas: 1.8, tawes: 1.5, patin: 1.5, lalawak: 1.3, kerapu: 1.8, kakatua: 1.8, lobster: 1.5, kakap: 1.4, mujair: 1.8 }, tengah: { wader: 1.5, tombro_kencana: 1.5, nilem: 1.4, hampal: 1.3, betutu: 1.3, paray: 1.3, tongkol: 1.6, layaran: 1.6, layur: 1.4 }, tepi: { gabus: 2, betok: 1.6, red_devil: 1.5, baronang: 1.6, cumi: 1.6, kuwe: 1.3, lele: 1.6, sidat: 1.4 } };
const BOAT = { x: 1000, y: 232, face: -1, vx: 0 }; // posisi kaki Bambi (di haluan perahu), face -1 = hadap kiri
// ---- TAHAP 3 MANCING: umpan, spot riak, rekor & medali (27 Des 2026)
const BAITS = {
  cacing:  { name: 'Cacing', ic: '🪱', price: 0, desc: 'Umpan biasa, gratis & tak terbatas. Disukai ikan kecil.', like: ['nilem', 'tawes', 'betok', 'paray', 'beunteur', 'wader', 'nila', 'mujair', 'lele', 'red_devil'] },
  pelet:   { name: 'Pelet', ic: '🟤', price: 2000, desc: 'Disukai ikan budidaya & pemakan tumbuhan: mas, nila, patin, baronang…', like: ['nila', 'ikan_mas', 'mas_merah', 'patin', 'mujair', 'lalawak', 'nilem', 'tombro_kencana', 'kakatua', 'baronang'] },
  udang:   { name: 'Udang Hidup', ic: '🦐', price: 4000, desc: 'Disukai ikan predator & ikan laut besar: gabus, hampal, kakap, kerapu…', like: ['gabus', 'hampal', 'betutu', 'betutu_emas', 'kancra', 'sidat', 'lele', 'kakap', 'kerapu', 'kuwe', 'layur', 'tongkol', 'layaran', 'lobster', 'cumi'] },
  rahasia: { name: 'Umpan Rahasia', ic: '✨', price: 0, desc: 'Racikan sendiri dari 2 ikan kecil. Ikan langka & legenda jauh lebih sering datang.', like: [] },
};
const isRareT = t => FISH[t].rar === 'Langka' || FISH[t].rar === 'Legenda';
function baitCur() { G.bait = G.bait || { cur: 'cacing', inv: {} }; const b = G.bait; if (b.cur !== 'cacing' && !(b.inv[b.cur] > 0)) b.cur = 'cacing'; return b.cur; }
const baitLikes = (bait, t) => BAITS[bait].like.includes(t);
function baitWeight(t) { const b = baitCur(); if (b === 'rahasia') return isRareT(t) ? 2.2 : 0.9; if (b === 'cacing') return 1; return baitLikes(b, t) ? 2.5 : 0.7; }
function baitApproach(t) { const b = baitCur(); return b === 'rahasia' ? 1.3 : b !== 'cacing' && baitLikes(b, t) ? 1.6 : 1; }
function baitUse() { const b = baitCur(); if (b === 'cacing') return b; G.bait.inv[b]--; if (G.bait.inv[b] <= 0) setTimeout(() => toast(`${BAITS[b].ic} ${BAITS[b].name} habis, kembali pakai 🪱 Cacing.`), 600); return b; }
function baitLearn(t, bait) {
  G.baitKnow = G.baitKnow || {}; if (!bait || bait === 'rahasia' || !baitLikes(bait, t) || G.baitKnow[t]) return; G.baitKnow[t] = bait;
  setTimeout(() => toast(`📖 Catatan Buku Ikan: <b>${FISH[t].name}</b> suka ${BAITS[bait].ic} <b>${BAITS[bait].name}</b>`, 4000), 1200);
}
function baitShop(body) {
  baitCur(); body.append(el('h3', {}, '🪱 Umpan'));
  for (const k of ['pelet', 'udang']) { const B = BAITS[k], n = G.bait.inv[k] || 0;
    body.append(el('div', { class: 'row' }, el('div', { class: 'grow', html: `<span style="font-size:22px">${B.ic}</span> <b>${B.name}</b> — ${rp(B.price)}/buah<div class="sub">${B.desc} Punya: <b>${n}</b></div>` }),
      button(`+10 (${rp(B.price * 10)})`, 'green', () => { G.money -= B.price * 10; G.bait.inv[k] = n + 10; sfx('coin'); toast(`${B.ic} +10 ${B.name}`); }, G.money < B.price * 10))); }
  const smallIdx = () => G.cooler.map((c, i) => i).filter(i => ['Umum', 'Invasif'].includes(FISH[G.cooler[i].type].rar)).sort((a, b) => fishPrice(G.cooler[a]) - fishPrice(G.cooler[b]));
  const s = smallIdx();
  body.append(el('div', { class: 'row' }, el('div', { class: 'grow', html: `<span style="font-size:22px">✨</span> <b>Racik Umpan Rahasia</b><div class="sub">2 ikan kecil (Umum/Invasif) termurah dari cooler → 2 Umpan Rahasia. Punya: <b>${G.bait.inv.rahasia || 0}</b> · ikan kecil di cooler: ${s.length}</div>` }),
    button('Racik', 'orange', () => { const i2 = smallIdx().slice(0, 2).sort((a, b) => b - a); for (const i of i2) G.cooler.splice(i, 1); G.bait.inv.rahasia = (G.bait.inv.rahasia || 0) + 2; sfx('sparkle'); toast('✨ +2 Umpan Rahasia'); }, s.length < 2)));
}
function baitMenu() {
  openMenu('🪱 Pilih Umpan', body => {
    baitCur();
    body.append(el('div', { class: 'sub', html: 'Tiap lemparan memakai 1 umpan (cacing gratis). Ikan yang suka umpanmu lebih sering muncul & lebih cepat menyambar. Kesukaan ikan tercatat di 📖 Buku Ikan setelah ketahuan.' }));
    for (const k in BAITS) { const B = BAITS[k], n = k === 'cacing' ? '∞' : (G.bait.inv[k] || 0), cur = G.bait.cur === k;
      body.append(el('div', { class: 'row' }, el('div', { class: 'grow', html: `<span style="font-size:22px">${B.ic}</span> <b>${B.name}</b> ×${n}<div class="sub">${B.desc}</div>` }),
        button(cur ? '✔ Dipakai' : 'Pakai', cur ? '' : 'green', () => { G.bait.cur = k; toast(`${B.ic} Sekarang pakai <b>${B.name}</b>`); for (let i = 0; i < 5; i++) { const o = fishing.fish.find(f => f.state === 'swim' && f !== fishing.target); if (o) o.dead = true; } }, cur || (k !== 'cacing' && !(G.bait.inv[k] > 0))))); }
    body.append(el('div', { class: 'sub', html: '🛶 Umpan bisa dibeli di sini (diantar perahu warung) atau di Lapak Ikan Segar di pasar.' }));
    baitShop(body);
  });
}
const MEDAL = ['', '🥉', '🥈', '🥇'], MEDAL_NAME = ['', 'perunggu', 'perak', 'emas'];
function medalOf(t, kg) { const F = FISH[t]; if (kg == null) { const d = G.dex[t]; if (!d) return 0; kg = d.max; } const fr = (kg - F.kg[0]) / (F.kg[1] - F.kg[0]); return fr >= 0.8 ? 3 : fr >= 0.5 ? 2 : 1; }
const FLOC_NAME = { saguling: 'Waduk Saguling', situ: 'Situ Datar Buana', pantai: 'Pantai Ciletuh', sarangan: 'Telaga Sarangan', leuwi: 'Leuwi Hutan Pinus', bakau: 'Hutan Bakau Alas Purwo' };
function locFish(loc) { return Object.keys(FISH).filter(k => { const F = FISH[k]; if (F.rain) return F.rain === loc; return loc === 'bakau' ? F.bakau > 0 : loc === 'leuwi' ? LEUWI_FISH[k] > 0 : loc === 'pantai' ? F.laut > 0 : loc === 'sarangan' ? (SAR_FISH[k] || F.sar) > 0 : loc === 'situ' ? (SITU_FISH[k] || F.situW) > 0 : F.w > 0; }); }
function recordCheck(f, prevMax, loc) {
  const out = [], m0 = prevMax ? medalOf(f.type, prevMax) : 0, m1 = medalOf(f.type, Math.max(prevMax || 0, f.kg));
  if (prevMax && f.kg > prevMax) out.push(`🏆 Rekor baru! (sebelumnya ${prevMax.toFixed(2)} kg)`);
  if (m1 > m0 && m1 >= 2) { const xp = m1 === 3 ? 80 : 30, cash = m1 === 3 ? Math.round(FISH[f.type].price / 1000) * 1000 : 0; gainXp(xp, `medali ${MEDAL_NAME[m1]}`); G.money += cash; out.push(`${MEDAL[m1]} Medali ${MEDAL_NAME[m1]}! +${xp} XP${cash ? ' · +' + rp(cash) : ''}`); }
  G.locDone = G.locDone || {}; const L = locFish(loc);
  if (!G.locDone[loc] && L.every(k => G.dex[k])) { G.locDone[loc] = 1; G.money += 75000; gainXp(150, 'koleksi lengkap');
    setTimeout(() => { jingle('level'); toast(`📚 <b>Koleksi ${FLOC_NAME[loc]} lengkap!</b> Semua ${L.length} jenis ikan sudah tertangkap · +Rp 75.000 · +150 XP`, 6500); }, 1600); }
  if (G.locDone[loc] === 1 && L.every(k => medalOf(k) === 3)) { G.locDone[loc] = 2; G.money += 250000; gainXp(300, 'master mancing');
    setTimeout(() => { jingle('legend'); toast(`🏅 <b>Master ${FLOC_NAME[loc]}!</b> Semua ikan di sini bermedali emas · +Rp 250.000 · +300 XP`, 7000); }, 2400); }
  return out;
}
const NO_JUMP = ['lobster', 'cumi', 'sidat', 'lele', 'betok', 'red_devil'];
const fishing = {
  state: 'idle', cam: 0, power: 0, powDir: 1, t: 0, hook: null, fish: [], fx: [], target: null,
  tension: 0, thrash: 0, thrashT: 0, msg: null, catchCard: null, bubbles: [],
  loc: 'saguling',
  enter() {
    BOAT.x = 1000; BOAT.face = -1; BOAT.vx = 0;
    this.state = 'idle'; this.cam = 0; this.hook = null; this.target = null; this.fish = []; this.fx = []; this.catchCard = null;
    for (let i = 0; i < 16; i++) this.spawn(true);
    if (this.loc === 'saguling' && tourOpen()) setTimeout(menuTour, 600);
    else if (isNight() && (this.loc === 'saguling' || this.loc === 'situ' || this.loc === 'leuwi') && G.nightTip !== G.day) { G.nightTip = G.day; setTimeout(() => toast(`🌙 <b>Mancing malam</b> — Ikan Lele & Sidat keluar dari persembunyian${hasGear('lentera') ? ' · 🏮 lentera menarik lebih banyak ikan' : ''}.`, 4500), 700); }
    for (let i = 0; i < 30; i++) this.bubbles.push({ x: rand(0, W), y: rand(WATER_Y, WORLD_H), s: rand(1, 3) });
  },
  rodTip() { // ujung joran (diukur dari sprite HD, skala perahu 0.72)
    const f = 0.72 / SPR.reel.k, st = this.state; let ox = 178, oy = -198;
    if (st === 'cast' || st === 'charge') { ox = 122; oy = -215; }
    else if (st === 'fight') { const fr = Math.floor(1 + (keys[' '] ? now * 14 : now * 3) % 7); oy = [-198, -198, -162, -162, -144, -144, -129, -129][fr]; }
    return { x: BOAT.x + BOAT.face * ox * f, y: BOAT.y + oy * f + this.bob() };
  },
  get raft() { return this.loc === 'situ' && !!IMG.rakit_samping; }, // di Situ mancing dari rakit (geladak lebih rendah dari perahu)
  bob() { return this.raft ? 14 + Math.sin(now * 1.6) * 1.2 : this.loc === 'pantai' ? Math.sin(now * 1.7) * 4 + Math.sin(now * 0.8) * 2.5 : Math.sin(now * 2.2) * 2; }, // laut: ombak lebih besar
  spawn(initial, at) {
    const w = {}; let tot = 0;
    const rn = isRaining();
    for (const k in FISH) {
      const F = FISH[k];
      if (F.season && !F.season.includes(musim()) && !(this.loc === 'leuwi' && k === 'kancra')) continue; // ikan musiman (Kancra di Leuwi sepanjang tahun)
      let v = F.rain ? (rn && F.rain === this.loc ? 4 : 0) : this.loc === 'bakau' ? ((KY_FISH[this.bkZone || 'dangkal'] || {})[k] || 0) : this.loc === 'leuwi' ? (LEUWI_FISH[k] || 0) : this.loc === 'pantai' ? (F.laut || 0) : this.loc === 'sarangan' ? (SAR_FISH[k] || F.sar || 0) : (this.loc === 'situ' ? (SITU_FISH[k] || F.situW || 0) : F.w);
      v = Math.max(v, nightFishW(k, this.loc));
      if (!v) continue;
      if (this.loc === 'pantai' && F.rar === 'Langka' && hperk('lautDalam')) v *= 1.3;
      if (F.rar === 'Langka' || F.rar === 'Legenda') v *= (campBuff('bintang') ? 1.3 : 1) * (campBuff('pepes') ? 1.2 : 1) * (1 + G.upg.bait * 0.5) * (rn ? 2.5 : 1) * (ujPerk('umpan') ? 1.3 : 1) * (catFed() ? 1.25 : 1) * lvRare(F.rar) * (this.loc === 'saguling' && hperk('lubuk') ? 1.25 : 1) * (F.rar === 'Legenda' && hperk('warisan') ? 1.2 : 1);
      if (G.today && G.today.featured === k) v *= 2;
      v *= baitWeight(k); if (at && isRareT(k)) v *= 3; // umpan & spot riak
      if (G.today && G.today.event === 'legenda' && F.rar === 'Legenda' && this.loc !== 'situ') v *= 4;
      w[k] = v; tot += v;
    }
    // spot: kiri = dekat keramba (ikan budidaya), kanan = dekat tepi (predator)
    const dir = Math.random() < .5 ? -1 : 1, x0 = at ? clamp(at.x + rand(-50, 50), 40, W - 40) : initial ? rand(40, W - 40) : (dir > 0 ? -60 : W + 60);
    const spot = x0 < W * 0.36 ? 'keramba' : x0 > W * 0.66 ? 'tepi' : 'tengah';
    for (const k in w) { const m = SPOT_BOOST[spot][k]; if (m) { tot += w[k] * (m - 1); w[k] *= m; } }
    let r = Math.random() * tot, type = 'nila';
    for (const k in w) { r -= w[k]; if (r <= 0) { type = k; break; } }
    const F = FISH[type];
    const kg = Math.min(F.kg[1], rand(F.kg[0], F.kg[1]) * lvKg());
    this.fish.push({
      type, kg, x: x0, y: at ? clamp(at.y + rand(-50, 50), F.zone[0], F.zone[1]) : rand(F.zone[0], F.zone[1]), hot: !!at,
      vx: dir * rand(25, 55) * (0.8 + F.str * 0.2), scale: 0.42 + (kg - F.kg[0]) / (F.kg[1] - F.kg[0]) * 0.3 + (F.rar === 'Legenda' ? .1 : 0),
      state: 'swim', scared: 0, ph: rand(0, 6), baseY: 0,
    });
    const f = this.fish[this.fish.length - 1]; f.baseY = f.y;
  },
  bkCroc(dt) { // buaya tetap mengintai saat mancing dari kayak: tanda bahaya → diam (tidak memancing) = aman
    if (G.minute >= 19 * 60) { this.croc = null; KY.st = 'paddle'; toast('🌙 Sudah jam 7 malam, kayak harus kembali.', 2600); goto('kayak'); return true; }
    const C = this.croc;
    if (!C) { this.crocCd = (this.crocCd || 0) - dt; if (this.crocCd <= 0 && this.state !== 'caught' && Math.random() < kyCrocChance() * dt) { this.croc = { t: 0, warn: 5, x: rand(W * 0.25, W * 0.8) }; sfx('bell'); } return false; }
    C.t += dt;
    if (hit('q') && this.state !== 'idle') { if (this.target) { this.target.state = 'swim'; this.target.scared = 8; this.target.baseY = this.target.y; } this.target = null; this.hook = null; this.state = 'idle'; toast('✂️ Senar digulung cepat. Diam…', 1800); }
    if (C.t < C.warn) return false;
    if (this.state === 'idle') { this.croc = null; this.crocCd = 40; bakau().crocSafe = (bakau().crocSafe || 0) + 1; toast('😮‍💨 Buaya berlalu… kamu tetap tenang. Aman!', 2800); save(); return false; }
    this.croc = null; this.hook = null; this.target = null; this.state = 'idle'; KY.lostN = KY.basket.length; KY.basket = []; bakau().crocLost++; sfx('splash');
    toast('🐊 <b>BYUR!</b> Buaya menghantam kayak saat kamu memancing… <b>kayak terbalik!</b>', 3000); setTimeout(rescueScene, 900); return true;
  },
  update(dt) {
    if (menuOpen) return;
    if (this.loc === 'bakau' && scene === 'perahu' && this.bkCroc(dt)) return;
    this.t += dt; advanceTime(dt * 1.2); ambientUpdate(dt, this.loc === 'situ' ? 'perahu_situ' : 'perahu'); windUpdate(dt, 'leaf');
    if (this.loc === 'pantai') { surfS.t -= dt; if (surfS.t <= 0) { surfS.t = rand(4, 7); sfx('wave', 0.55); } }
    const tip = this.rodTip();
    this.hotUpdate(dt);
    // ---- ikan berenang
    for (const f of this.fish) {
      if (f === this.target && (this.state === 'fight' || this.state === 'bite')) continue;
      f.ph += dt; f.scared = Math.max(0, f.scared - dt);
      if (f.state === 'approach' && this.hook && this.state === 'sink') {
        const dx = this.hook.x - f.x, dy = this.hook.y - f.y, d = Math.hypot(dx, dy);
        f.vx = dx / d * 70; f.x += dx / d * 70 * dt; f.y += dy / d * 70 * dt;
        if (d < 16) { this.state = 'bite'; this.target = f; this.biteT = 1.0 + (ujPerk('sentak') ? 0.3 : 0) + (hperk('warisan') ? 0.2 : 0) + (campBuff('melek') ? 0.25 : 0); f.state = 'bite'; sfx('bite'); }
      } else {
        if (f.state === 'approach') f.state = 'swim';
        f.x += f.vx * dt * (f.scared > 0 ? 2.5 : 1);
        f.y = f.baseY + Math.sin(f.ph * 1.3) * 8;
        if (Math.random() < dt * 0.15) f.vx *= -1;
        if (f.x < -80 || f.x > W + 80) f.dead = true;
        // tertarik umpan?
        if (this.state === 'sink' && this.hook && f.scared <= 0) {
          const d = dist(f.x, f.y, this.hook.x, this.hook.y);
          if (d < 120 + G.upg.bait * 30 && Math.random() < dt * (0.55 + G.upg.bait * 0.3) * (isRaining() ? 1.5 : 1) * (G.buff && G.buff.manis === G.day ? 1.12 : 1) * ((campBuff('subuh') || hperk('fajar')) && G.minute < 480 ? 1.5 : 1) * (campBuff('segar') ? 1.2 : 1) * (isRaining() && hperk('caping') ? 1.15 : 1) * baitApproach(f.type) * (f.hot ? 1.5 : 1) * (hasGear('lentera') && (G.minute >= 1110 || G.minute < 300) ? 1.2 : 1) && !this.fish.some(o => o.state === 'approach')) f.state = 'approach';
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
        if (this.loc === 'situ' && this.from === 'camp') { this.from = null; goto('camp', () => { P.x = CP('boat').x; P.y = CP('boat').y; P.dir = 'right'; }); }
        else if (this.loc === 'situ') goto('situ', () => { P.x = SITU.boat.x; P.y = SITU.boat.y; P.dir = 'down'; });
        else if (this.loc === 'pantai') goto('pantai', () => { const pp = pierPt(); P.x = pp.x + 12; P.y = pp.y + 30; P.dir = 'down'; });
        else if (this.loc === 'sarangan') goto('sarangan', () => { P.x = 2260 * SS; P.y = 640 * SS; P.dir = 'down'; });
        else if (this.loc === 'leuwi') goto('hutan', () => { P.x = LEUWI_PT[0] * SS - 20; P.y = LEUWI_PT[1] * SS; P.dir = 'left'; });
        else if (this.loc === 'bakau') { this.croc = null; KY.st = 'paddle'; KY.v = 0; goto('kayak'); }
        else goto('dermaga', () => { P.x = DERMAGA.boat.x; P.y = DERMAGA.boat.y + 30; P.dir = 'down'; });
        return;
      }
      if (hit('e')) { baitMenu(); return; }
      // jalankan perahu
      let mv = 0; if (down('a', 'arrowleft')) mv -= 1; if (down('d', 'arrowright')) mv += 1;
      if (mv) BOAT.face = mv;
      BOAT.vx += (mv * 170 - BOAT.vx) * Math.min(1, dt * 3);
      BOAT.x = clamp(BOAT.x + BOAT.vx * dt, 90, W - 90);
      if (Math.abs(BOAT.vx) > 40 && Math.random() < dt * 5) this.addFx('ripple', BOAT.x - BOAT.face * 150, WATER_Y - 22, 0.55);
      if (hit(' ')) {
        if (this.loc === 'bakau' && KY.basket.length >= KY_CAP) { toast('🧺 Keranjang kayak penuh! Tekan Q lalu dayung pulang ke dermaga.'); }
        else if (this.loc === 'bakau' && this.croc) { toast('🐊 Jangan melempar, ada buaya! Diam dulu…', 2000); }
        else if (G.cooler.length >= coolerMax()) { toast('🧊 Cooler penuh! Kembali (Q) dan jual ikan.'); }
        else if (energy() <= 0) { toast('😵 Tenaga Bambi habis, tidak kuat melempar. Ngemil dulu (<kbd>G</kbd>) — Q kembali ke darat.', 2600); }
        else { this.state = 'charge'; this.power = 0; this.powDir = 1; BOAT.vx = 0; }
      }
    } else if (this.state === 'charge') {
      this.power += this.powDir * dt * 1.4;
      if (this.power > 1) { this.power = 1; this.powDir = -1; } if (this.power < 0) { this.power = 0; this.powDir = 1; }
      if (!keys[' ']) { this.state = 'cast'; this.castT = 0; sfx('cast'); energyAdd(-1.5); }
    } else if (this.state === 'cast') {
      this.castT += dt;
      if (this.castT > 0.32 && !this.hook) {
        const lx = BOAT.face < 0 ? clamp(tip.x - 120 - this.power * 760, 50, tip.x - 60) : clamp(tip.x + 120 + this.power * 760, tip.x + 60, W - 50);
        // lintasan peluru: kecepatan awal dihitung supaya jatuh di sekitar lx dalam ±0.75 detik
        const T = 0.8 + this.power * 0.4, GR = 900;
        this.hook = { x: tip.x, y: tip.y, vx: (lx - tip.x) / T, vy: (WATER_Y - tip.y - 0.5 * GR * T * T) / T, fly: true };
      }
      if (this.hook && this.hook.fly) {
        const h = this.hook;
        h.vy += 900 * dt; h.vx *= Math.exp(-0.12 * dt); h.vy *= Math.exp(-0.12 * dt); // gravitasi + hambatan udara kecil
        h.x += h.vx * dt; h.y += h.vy * dt;
        if (h.x < 30 || h.x > W - 30) { h.x = clamp(h.x, 30, W - 30); h.vx = 0; }
        if (h.y >= WATER_Y) { // masuk air: kecepatan teredam tajam
          h.y = WATER_Y; h.fly = false; h.vx *= 0.2; h.vy *= 0.3; this.state = 'sink'; this.castBait = baitUse(); this.hotCheck(h);
          this.addFx('splash', h.x, WATER_Y - 30, 0.6 + Math.min(0.6, Math.abs(h.vy) / 900)); sfx('splash');
        }
      }
    } else if (this.state === 'sink') {
      const h = this.hook, md = maxDepth(); h.vx = h.vx || 0; h.vy = h.vy || 0;
      if (down('w', 'arrowup') || down(' ')) { // gulung: senar menarik umpan ke perahu (ada percepatan)
        const dx = tip.x - h.x, dy = WATER_Y - 10 - h.y, d = Math.hypot(dx, dy);
        if (d < 30) { this.hook = null; this.state = 'idle'; return; }
        const k = Math.min(1, dt * 5); h.vx += (dx / d * 260 - h.vx) * k; h.vy += (dy / d * 260 - h.vy) * k;
      } else {
        // berat umpan vs hambatan air → kecepatan tenggelam terminal (S = umpan diberi beban, lebih cepat)
        const term = down('s', 'arrowdown') ? 190 : 70;
        h.vy += (term - h.vy) * Math.min(1, dt * 2.5);
        let ax = 0; if (down('a', 'arrowleft')) ax -= 420; if (down('d', 'arrowright')) ax += 420;
        ax += (tip.x - h.x) * 0.12;            // senar mengayun umpan pelan ke arah joran (bandul)
        ax += Math.sin(now * 0.7) * 14;         // arus air
        h.vx += ax * dt; h.vx *= Math.exp(-3.5 * dt); // hambatan air
      }
      h.x += h.vx * dt; h.y += h.vy * dt;
      if (h.x < 30 || h.x > W - 30) { h.x = clamp(h.x, 30, W - 30); h.vx *= -0.2; }
      if (h.y >= md) { h.y = md; h.vy = Math.min(0, h.vy); }
      if (h.y < WATER_Y + 2) { h.y = WATER_Y + 2; h.vy = Math.max(0, h.vy); }
      if (h.y >= md - 1 && !this.depthWarned) { this.depthWarned = true; toast('Senar mentok! Upgrade <b>Senar</b> untuk lebih dalam.'); }
      this.cam += (camTarget - this.cam) * Math.min(1, dt * 3);
    } else if (this.state === 'bite') {
      this.biteT -= dt; this.hook.vx = 0; this.hook.vy = 0;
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
    this.lineUpdate(dt);
    // fx
    for (const fx of this.fx) fx.t += dt * 14;
    this.fx = this.fx.filter(fx => fx.t < 8);
    for (const b of this.bubbles) { b.y -= b.s * 14 * dt; if (b.y < WATER_Y + 4) { b.y = WORLD_H; b.x = rand(0, W); } }
  },
  hotUpdate(dt) { // spot riak: berpindah tiap 18–28 detik
    const h = this.hot;
    if (!h || (h.t -= dt) <= 0) this.hot = { x: rand(140, W - 140), y: rand(WATER_Y + 200, Math.max(WATER_Y + 260, Math.min(maxDepth() - 40, WATER_Y + 900))), t: rand(18, 28), life: 0 };
    else h.life += dt;
  },
  hotCheck(hk) {
    const h = this.hot; this.hotCast = false; if (!h || h.life < 0.6) return;
    if (Math.abs(hk.x - h.x) < 85) {
      this.hotCast = true; sfx('sparkle'); this.addFx('ripple', h.x, WATER_Y - 22, 1.1);
      toast(`🎯 <b>Tepat di riak!</b> Ikan langka berkumpul di kedalaman ±${Math.round((h.y - WATER_Y) / 30)} m. Turunkan umpan ke sana!`, 3800);
      for (let i = 0; i < 2; i++) this.spawn(false, { x: h.x, y: h.y });
      h.t = Math.min(h.t, 8);
    }
  },
  hotDraw() {
    const h = this.hot; if (!h) return; const a = Math.min(1, h.life, h.t) * (this.state === 'fight' ? 0.4 : 1); if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    for (let i = 0; i < 3; i++) { const k = ((now * 0.6 + i / 3) % 1), rx = 16 + k * 56; ctx.strokeStyle = `rgba(255,255,255,${0.95 * (1 - k)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(h.x, WATER_Y + 2, rx, rx * 0.22, 0, 0, 7); ctx.stroke(); }
    for (let i = 0; i < 7; i++) { const k = ((now * 0.35 + i / 7) % 1), y = h.y - (h.y - WATER_Y) * k, x = h.x + Math.sin(now * 2 + i * 1.7) * 10; ctx.fillStyle = `rgba(220,250,255,${0.8 * (1 - k * 0.5)})`; ctx.beginPath(); ctx.arc(x, y, 3 + (i % 3) * 1.5, 0, 7); ctx.fill(); }
    for (let i = 0; i < 5; i++) { const sx = h.x + Math.sin(now * 3 + i * 2.1) * 34, sy = WATER_Y - 4 + Math.cos(now * 4 + i) * 3; if ((now * 5 + i) % 2 < 1) { ctx.fillStyle = '#fffbe0'; ctx.fillRect(sx - 1.5, sy - 1.5, 3, 3); } }
    const g = ctx.createRadialGradient(h.x, h.y, 4, h.x, h.y, 70); g.addColorStop(0, 'rgba(255,230,140,.35)'); g.addColorStop(1, 'rgba(255,230,140,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(h.x, h.y, 70, 0, 7); ctx.fill();
    if (this.state === 'idle' || this.state === 'charge') { roundRect(h.x - 52, WATER_Y - 46, 104, 22, 8, 'rgba(20,40,60,.7)'); label('✨ RIAK IKAN', h.x, WATER_Y - 35, 13, '#fff6c8'); }
    ctx.restore();
  },
  jumpUpdate(dt, f, h) { // ikan melompat keluar air: LEPAS SPASI supaya kail tidak lepas
    const J = this.jump; J.t += dt; const k = J.t / J.dur;
    if (k < 0.15) h.y = J.y0 + (WATER_Y - J.y0) * (k / 0.15);
    else { if (!J.out) { J.out = true; this.addFx('splash', h.x, WATER_Y - 30, 0.9); sfx('splash'); } h.y = WATER_Y - Math.sin(Math.PI * clamp((k - 0.15) / 0.85, 0, 1)) * J.hgt; if (keys[' ']) J.bad += dt; }
    h.x = clamp(h.x + J.dir * 110 * dt, 30, W - 30); h.vx = J.dir * 110; h.vy = 0; f.x = h.x; f.y = h.y; f.vx = J.dir;
    this.tension = Math.max(0, this.tension - 25 * dt);
    if (J.t >= J.dur) {
      this.jump = null; h.y = WATER_Y + 24; this.addFx('splash', h.x, WATER_Y - 30, 1); sfx('splash');
      if (J.bad > 0.2) { if (Math.random() < 0.5) return this.lose('🐟 Ikannya lepas waktu melompat! Lepas SPASI saat ikan lompat.'); this.tension = Math.min(92, this.tension + 35); toast('😬 Hampir lepas! Jangan gulung saat ikan melompat.', 2400); }
      else { this.stamina -= this.staminaMax * 0.22; toast('👍 Pas! Ikannya kelelahan setelah melompat.', 2000); sfx('chime'); }
    }
  },
  addFx(kind, x, y, s) { this.fx.push({ kind, x, y, s, t: 0 }); },
  // Senar = tali lentur (verlet): melengkung kena gravitasi, melambai di air, kencang saat ditarik
  lineUpdate(dt) {
    const h = this.hook;
    if (!h || this.state === 'caught') { this.line = null; return; }
    const tip = this.rodTip(), N = 24;
    if (!this.line || this.lineHook !== h) { this.lineHook = h; this.line = []; for (let i = 0; i < N; i++) { const k = i / (N - 1), x = tip.x + (h.x - tip.x) * k, y = tip.y + (h.y - tip.y) * k; this.line.push({ x, y, px: x, py: y }); } }
    const P = this.line, d = Math.hypot(h.x - tip.x, h.y - tip.y);
    const slack = h.fly ? 1.03 : this.state === 'fight' ? 1 + 0.1 * Math.pow(1 - clamp(this.tension / 100, 0, 1), 1.5) : this.state === 'bite' ? 1.03 : 1.09;
    const seg = d * slack / (N - 1);
    const steps = 2, sdt = Math.min(dt, 0.05) / steps;
    for (let s = 0; s < steps; s++) {
      for (let i = 1; i < N - 1; i++) {
        const p = P[i], wet = p.y > WATER_Y, damp = wet ? 0.86 : 0.985;
        const vx = (p.x - p.px) * damp, vy = (p.y - p.py) * damp;
        p.px = p.x; p.py = p.y;
        const ax = wet ? Math.sin(now * 0.9 + i * 0.45) * 40 : 0, ay = wet ? 70 : 900;
        p.x += vx + ax * sdt * sdt; p.y += vy + ay * sdt * sdt;
      }
      P[0].x = tip.x; P[0].y = tip.y; P[N - 1].x = h.x; P[N - 1].y = h.y;
      for (let it = 0; it < 12; it++) {
        for (let i = 0; i < N - 1; i++) {
          const a = P[i], b = P[i + 1], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 0.001, df = (l - seg) / l;
          const wa = i > 0 ? 1 : 0, wb = i + 1 < N - 1 ? 1 : 0, ws = wa + wb; if (!ws) continue;
          a.x += dx * df * wa / ws; a.y += dy * df * wa / ws; b.x -= dx * df * wb / ws; b.y -= dy * df * wb / ws;
        }
      }
    }
  },
  startFight() {
    const f = this.target; this.state = 'fight'; f.state = 'hooked';
    this.tension = 25; this.stamina = FISH[f.type].sta * (0.8 + f.kg / FISH[f.type].kg[1] * 0.4); this.staminaMax = this.stamina;
    this.thrash = 0; this.warn = 0; this.zig = 1; this.zigT = 0; this.thrashT = rand(0.8, 2); this.slack = 0; this.depthWarned = false;
    { const F = FISH[f.type]; this.phase = 1; this.maxPhase = F.rar === 'Legenda' ? 3 : 1; this.jump = null; this.run = 0; this.jumps = 0;
      this.canJump = !NO_JUMP.includes(f.type) && (f.kg >= F.kg[0] + (F.kg[1] - F.kg[0]) * 0.5 || F.str >= 1.6 || isRareT(f.type)); }
    sfx('strike'); { const g = rodGap(f.type); toast(g > 0 ? `🎣 Strike! ⚠ <b>${rodName()}</b> (${'★'.repeat(rodPow())}) kurang kuat untuk ikan ${difTxt(f.type)}: senar cepat tegang, sabar ya! Upgrade joran di toko.` : `🎣 Strike! Tahan <b>SPASI</b> untuk gulung, lepas kalau tegang!`, g > 0 ? 4000 : 2500); }
  },
  fightUpdate(dt) {
    const f = this.target, F = FISH[f.type], h = this.hook;
    const bx = BOAT.x + BOAT.face * 90, by = WATER_Y + 12;
    const ox = h.x, oy = h.y; h.vx = h.vx || 0; h.vy = h.vy || 0;
    const PT = patOf(f.type);
    if (this.jump) return this.jumpUpdate(dt, f, h);
    // siklus: tenang → ⚠ aba-aba → MERONTA → tenang ...
    this.thrashT -= dt;
    if (this.thrashT <= 0) {
      if (this.thrash) { this.thrash = 0; this.thrashT = rand(...PT.calm); }
      else if (!this.warn) { this.warn = 1; this.thrashT = PT.warn; }
      else { this.warn = 0; this.thrash = 1; this.thrashT = rand(...PT.burst); this.zig = Math.random() < .5 ? -1 : 1; this.zigT = 0.3; this.addFx('ripple', h.x, Math.max(WATER_Y, h.y) - 40, .6); if (PT.k > 3) sfx('bite');
        if (this.canJump && h.y < WATER_Y + 280 && this.jumps < 3 && Math.random() < 0.5) { this.jumps++; this.thrash = 0; this.thrashT = rand(...PT.calm); this.jump = { t: 0, dur: 1.15, y0: h.y, hgt: 70 + Math.min(70, f.kg * 6), dir: Math.random() < .5 ? -1 : 1, bad: 0 }; sfx('splash'); } }
    }
    const st = clamp(this.stamina / this.staminaMax, 0.25, 1);
    const pull = F.str * st * (this.thrash ? PT.k : 1) * (1 + f.kg / F.kg[1] * 0.3) * (1 + (this.phase - 1) * 0.15);
    const rodK = (1 - G.upg.rod * 0.13) * (campBuff('kenyang') ? 0.9 : 1) * rodGapK(f.type);
    const reeling = keys[' '];
    if (reeling) { this.reelT = (this.reelT || 0) - dt; if (this.reelT <= 0) { this.reelT = 0.075; sfx('reel'); } } else this.reelT = 0;
    let dx = bx - h.x, dy = by - h.y, d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
    if (PT.zig && this.thrash) { this.zigT -= dt; if (this.zigT <= 0) { this.zig *= -1; this.zigT = rand(0.22, 0.4); if (reeling) this.tension += 7; } }
    if (reeling) {
      const sp = (135 + G.upg.rod * 25) * (this.thrash ? 0.35 : 1);
      h.x += dx * sp * dt; h.y += dy * sp * dt;
      this.tension += (14 + pull * 26) * rodK * dt;
      if (PT.dive && this.thrash) { h.y += pull * 30 * dt; this.tension += 10 * rodK * dt; } // ditarik ke dasar
      this.stamina -= (this.thrash ? 2.2 : 1.4) * dt;
    } else {
      // ikan menarik menjauh (arahnya tergantung pola)
      let ang = Math.atan2(-dy, -dx) + Math.sin(this.t * 1.7) * 0.9, sp = pull * 36;
      if (PT.dive && this.thrash) { ang = Math.PI / 2 + Math.sin(this.t * 3) * 0.25; sp *= 1.25; }
      if (PT.zig && this.thrash) ang = Math.atan2(-dy, -dx) + this.zig * 1.25;
      h.x += Math.cos(ang) * sp * dt; h.y += Math.sin(ang) * sp * dt;
      this.tension -= (38 + G.upg.rod * 4) * dt;
      this.stamina -= 0.5 * dt;
    }
    h.x += Math.sin(this.t * (PT.zig ? 9 : 6)) * pull * (PT.zig ? 45 : 25) * dt;
    // inersia: ikan & kail punya massa → kecepatan berubah bertahap (ikan berat lebih lamban berbelok)
    if (dt > 0) { const m = Math.min(1, dt * 9 / (0.7 + f.kg * 0.25)); h.vx += ((h.x - ox) / dt - h.vx) * m; h.vy += ((h.y - oy) / dt - h.vy) * m; h.x = ox + h.vx * dt; h.y = oy + h.vy * dt; }
    { // ikan lari ke kiri/kanan saat meronta → tahan arah sebaliknya
      this.run = this.thrash && Math.abs(h.vx) > 35 ? Math.sign(h.vx) : 0;
      if (this.run) { const Lk = down('a', 'arrowleft'), Rk = down('d', 'arrowright'), opp = this.run > 0 ? Lk : Rk, same = this.run > 0 ? Rk : Lk;
        if (opp) { this.tension -= 16 * dt; this.stamina -= 1.0 * dt; h.x -= this.run * 45 * dt; } else if (same) this.tension += 10 * dt; }
    }
    h.x = clamp(h.x, 30, W - 30); h.y = clamp(h.y, WATER_Y + 8, maxDepth() + 80);
    this.tension = clamp(this.tension, 0, 110);
    f.x = h.x; f.y = h.y; f.vx = (bx - h.x) < 0 ? -1 : 1; if (!reeling) f.vx *= -1;
    d = dist(h.x, h.y, bx, by);
    if (this.phase < this.maxPhase && (this.stamina <= 0 || d < 70)) { // ikan legenda: melawan 3 fase
      this.phase++; this.stamina = this.staminaMax * 0.75; this.thrash = 1; this.warn = 0; this.thrashT = rand(...PT.burst) + 0.8; h.y = Math.min(maxDepth(), h.y + 160); h.vy = 200;
      this.tension = Math.min(80, this.tension + 15); sfx('strike'); this.addFx('ripple', h.x, Math.max(WATER_Y, h.y) - 40, 1); toast(`🔥 <b>Fase ${this.phase}/${this.maxPhase}</b> — ${FISH[f.type].name} mengamuk!`, 2600); return;
    }
    if (this.tension >= 100) return this.lose('💥 Senar putus! Jangan tahan terlalu lama saat ikan meronta.');
    if (h.y >= maxDepth() + 79 && !reeling) this.tension += 30 * dt; // senar habis, tegang
    if (d < 34) return this.land();
  },
  lose(msg) {
    const f = this.target; f.state = 'swim'; f.scared = 8; f.baseY = f.y; f.vx = (Math.random() < .5 ? -1 : 1) * 80;
    this.target = null; this.state = 'idle'; this.hook = null; toast(msg, 2800); sfx('lose');
  },
  land() {
    energyAdd(-3);
    const f = this.target; this.fish = this.fish.filter(o => o !== f); this.target = null;
    const isNew = !G.dex[f.type], prevMax = G.dex[f.type] ? G.dex[f.type].max : 0;
    const d = G.dex[f.type] = G.dex[f.type] || { n: 0, max: 0 }; d.n++; d.max = Math.max(d.max, f.kg);
    (this.loc === 'bakau' ? KY.basket : G.cooler).push({ type: f.type, kg: +f.kg.toFixed(2) }); missionProgress('catch', f.type, 1); missionProgress('any', null, 1); missionProgress('big', null, 1, f.kg); missionProgress('loc', this.loc, 1);
    if (FISH[f.type].rar === 'Langka' || FISH[f.type].rar === 'Legenda') missionProgress('rare', null, 1); tutCheck();
    gainXp((FISH_XP[FISH[f.type].rar] || 6) + (isNew ? 50 : 0), isNew ? 'ikan jenis baru!' : FISH[f.type].name); questProgress('catch'); if (f.kg >= 2) questProgress('big');
    if (isNew) { const ide = Object.keys(DISH).filter(k => !G.recipes[k] && DISH[k].fish.includes(f.type)).map(k => DISH[k].name); gainIlham(1, ide.length ? `ikan baru! Bambi kepikiran bikin ${ide[0]}` : `ikan baru: ${FISH[f.type].name}`); }
    tourCatch(f, this.loc); const rec = recordCheck(f, prevMax, this.loc); baitLearn(f.type, this.castBait);
    this.state = 'caught'; this.catchT = 0.6; this.catchCard = { f, isNew, t: 0, rec, medal: medalOf(f.type, f.kg) };
    this.addFx('splash', BOAT.x + BOAT.face * 90, WATER_Y - 30, 1); if (FISH[f.type].rar === 'Legenda') jingle('legend'); else { sfx('catch'); if (isNew) setTimeout(() => sfx('sparkle'), 380); } save();
  },
  draw() {
    const cam = px(this.cam);
    ctx.save(); ctx.translate(0, -cam);
    // langit + permukaan + penampang bawah air (gambar perahu)
    // air dalam: gradasi dasar
    // gradasi air halus: terang toska dekat permukaan → biru gelap di dasar (tanpa gambar yang ditarik/pecah)
    const situ = this.loc === 'situ', laut = this.loc === 'pantai';
    let g = ctx.createLinearGradient(0, WATER_Y, 0, WORLD_H);
    g.addColorStop(0, situ ? '#3fc1bd' : laut ? '#36cfe0' : '#2a93b5'); g.addColorStop(0.07, situ ? '#2aa6a8' : laut ? '#1db3cf' : '#1a78a0'); g.addColorStop(0.22, situ ? '#13788a' : laut ? '#0b84ad' : '#0c5784');
    g.addColorStop(0.45, '#063a62'); g.addColorStop(0.75, '#021f3c'); g.addColorStop(1, '#010e1e');
    ctx.fillStyle = g; ctx.fillRect(0, WATER_Y, W, WORLD_H - WATER_Y);
    // pantulan cahaya permukaan yang bergelombang (dilihat dari bawah)
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 2; i++) { const yb = WATER_Y + 4 + i * 16; ctx.fillStyle = `rgba(160,240,255,${0.08 - i * 0.03})`; ctx.beginPath(); ctx.moveTo(0, yb);
      for (let x = 0; x <= W; x += 10) ctx.lineTo(x, yb + 10 + Math.sin(x * 0.02 + now * 1.4 + i) * 6 + Math.sin(x * 0.007 - now * 0.8) * 5);
      ctx.lineTo(W, yb); ctx.fill(); }
    ctx.restore();
    // langit + permukaan air (gambar perahu, hanya bagian atas)
    // pemandangan atas ikut bergeser saat perahu jalan (parallax): jendela 80% gambar digeser sesuai posisi perahu
    { const pan = clamp((BOAT.x - 90) / (W - 180), 0, 1), Z = 0.86;
      if (this.loc === 'situ') { const sw = 1672 * Z, sh = 350 * Z, sx = pan * (1672 - sw), sy = 120 + 350 - sh; drawTOD('situ_siang', 'situ_sore', 'situ_malam', sx, sy, sw, sh, 0, 0, W, 268);
        surfaceWaves(['situ_siang', 'situ_sore', 'situ_malam'], sx, sy, sw, sh, 268, 214, 266); }
      else { // panorama 2000x667 (Saguling / Pantai Ciletuh), cakrawala di y≈386 disejajarkan dgn garis air game (y≈182)
        const dh = 196 * PS, sw = 2000 * Z, sh = sw * dh / W, sx = pan * (2000 - sw), sy = 386 - sh * (182 / dh);
        const K = this.loc === 'pantai' ? ['pano_pantai_siang', 'pano_pantai_sore', 'pano_pantai_malam'] : this.loc === 'sarangan' ? ['pano_sar_siang', 'pano_sar_sore', 'pano_sar_malam'] : this.loc === 'leuwi' ? ['pano_leuwi_siang', 'pano_leuwi_sore', 'pano_leuwi_malam'] : this.loc === 'bakau' ? Array(3).fill('lorong_' + (this.bkZone || 'dangkal')) : ['pano_siang', 'pano_sore', 'pano_malam'];
        drawTOD(K[0], K[1], K[2], sx, sy, sw, sh, 0, 0, W, dh);
        if (this.loc === 'bakau') { const T = tod(); if (T.sore > 0) { ctx.fillStyle = `rgba(255,120,40,${T.sore * 0.2})`; ctx.fillRect(0, 0, W, dh); } if (T.malam > 0) { ctx.fillStyle = `rgba(10,20,50,${T.malam * 0.55})`; ctx.fillRect(0, 0, W, dh); } }
        if (this.loc === 'pantai') drawFalls(612, 718, 158, 340, x => (x - sx) * W / sw, y => (y - sy) * dh / sh, W / sw); // air terjun di panorama
        surfaceWaves(K, sx, sy, sw, sh, dh, 184, dh - 2); } }
    drawWater(this.loc === 'situ' ? 'perahu_situ' : 'perahu');
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, WATER_Y); ctx.clip(); drawWind(); ctx.restore(); drawRain(WATER_Y); if (tod().malam < 0.5 && !isRaining()) drawBirds(); drawKingfisher();
    // dasar waduk (bagian bawah gambar air dalam)
    const sbH = 330, sbY = WORLD_H - sbH;
    uwMidLayer(this.loc);                                        // lapisan tengah: kampung tenggelam (Saguling) / teratai (Situ)
    uwSchools(cam);                                              // siluet kawanan ikan jauh di belakang
    const bed = seabedImg(laut);                                 // dasar (sudah diwarnai sekali, tanpa filter per frame)
    for (let r = 0, R = 32; r < R; r++) {                        // dasar danau: tanaman bergoyang terbawa arus
      const sy = r * 8, dy = sbY + r * sbH / R, amp = Math.pow(1 - r / R, 1.7) * 5;
      const off = Math.sin(now * 1.1 + r * 0.46) * amp + Math.sin(now * 0.47 + r * 0.18) * amp * 0.6;
      ctx.globalAlpha = Math.min(1, r / 9);                      // tepi atas dasar memudar → menyatu dgn lapisan tengah
      ctx.drawImage(bed, 0, sy, bed.width, 8, off - 6, dy, W + 12, sbH / R + 0.6);
    }
    ctx.globalAlpha = 1;
    g = ctx.createLinearGradient(0, sbY - 160, 0, sbY + 150); g.addColorStop(0, 'rgba(1,28,54,0)'); g.addColorStop(0.55, 'rgba(1,28,54,.75)'); g.addColorStop(1, 'rgba(1,28,54,0)');
    ctx.fillStyle = g; ctx.fillRect(0, sbY - 160, W, 310);
    // makin dalam makin gelap
    g = ctx.createLinearGradient(0, WATER_Y + 300, 0, WORLD_H);
    g.addColorStop(0, 'rgba(0,8,20,0)'); g.addColorStop(1, 'rgba(0,8,20,.45)');
    ctx.fillStyle = g; ctx.fillRect(0, WATER_Y + 300, W, WORLD_H - WATER_Y - 300);
    // gelembung (dengan kilau) + partikel melayang
    for (const b of this.bubbles) { const wx = Math.sin(now * 3 + b.x) * 2; ctx.fillStyle = 'rgba(180,230,255,.28)'; ctx.beginPath(); ctx.arc(b.x + wx, b.y, b.s, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(b.x + wx - b.s * 0.4, b.y - b.s * 0.5, Math.max(1, b.s * 0.4), Math.max(1, b.s * 0.4)); }
    uwParticles(cam);
    if (this.loc === 'situ') { ctx.fillStyle = 'rgba(0,140,120,.06)'; ctx.fillRect(0, WATER_Y, W, WORLD_H - WATER_Y); }   // situ: air lebih jernih kehijauan
    drawUnderwaterLight(cam); uwCaustics(cam);
    { const r = rainLevel(); if (r) { ctx.fillStyle = `rgba(20,30,45,${0.22 * r})`; ctx.fillRect(0, WATER_Y, W, WORLD_H - WATER_Y); } }
    { const t = tod(), a = t.sore * 0.15 + t.malam * 0.4; if (a > 0) { ctx.fillStyle = `rgba(0,10,40,${a})`; ctx.fillRect(0, WATER_Y, W, WORLD_H - WATER_Y); } }
    { const t = tod(), o = t.sore * (1 - t.malam) * 0.16; if (o > 0) { const g2 = ctx.createLinearGradient(0, WATER_Y, 0, WATER_Y + 420); g2.addColorStop(0, `rgba(255,140,60,${o})`); g2.addColorStop(1, 'rgba(255,140,60,0)'); ctx.fillStyle = g2; ctx.fillRect(0, WATER_Y, W, 420); } }
    // zona kedalaman
    for (const [y, t] of [[640, 'Dangkal'], [960, 'Sedang'], [1240, 'Dalam']]) label(`— ${t} · ${Math.round((y - WATER_Y) / 30)} m —`, 70, y, 12, 'rgba(160,210,240,.55)', 'left');
    // label spot mancing
    for (const [x, t] of this.loc === 'pantai' ? [[W * 0.18, '🪸 Dekat Karang · kerapu & kakatua'], [W * 0.51, '🌊 Laut Lepas · tongkol & layaran'], [W * 0.83, '🏖️ Dekat Pantai · baronang & cumi']] : this.loc === 'bakau' ? [[W * 0.18, '🌿 Akar Bakau · udang & glodok'], [W * 0.51, '🌊 Tengah Lorong · belanak & udang galah'], [W * 0.83, '🦀 Lumpur Tepi · kepiting & kakap']] : this.loc === 'leuwi' ? [[W * 0.18, '🪨 Dekat Batu · paray & wader'], [W * 0.51, '🌊 Lubuk Tengah · soro & baung'], [W * 0.83, '💦 Bawah Curug · hampal & kancra']] : this.loc === 'sarangan' ? [[W * 0.18, '🏘️ Dekat Kota · mujair & nila'], [W * 0.51, '🌊 Tengah Telaga · wader & tombro'], [W * 0.83, '🌲 Dekat Pulau · lele & sidat']] : [[W * 0.18, '🐟 Dekat Keramba · nila & mas'], [W * 0.51, '🌊 Tengah · campuran'], [W * 0.83, '🦈 Dekat Tepi · gabus & betok']])
      label(t, x, WATER_Y + 22, 11, 'rgba(220,240,255,.55)');
    // batas senar
    const md = maxDepth();
    ctx.setLineDash([8, 8]); ctx.strokeStyle = 'rgba(255,120,120,.35)'; ctx.beginPath(); ctx.moveTo(0, md + 6); ctx.lineTo(W, md + 6); ctx.stroke(); ctx.setLineDash([]);
    label('batas senar', W - 70, md - 4, 11, 'rgba(255,150,150,.6)');
    this.hotDraw();
    // ikan
    for (const f of this.fish) {
      const sil = !seeFish(), img = sil ? fishSil(f.type) : IMG['f_' + f.type], s = f.scale; if (!img) continue;
      const deep = clamp((f.y - WATER_Y) / (WORLD_H - WATER_Y), 0, 1);
      ctx.save(); ctx.translate(f.x, f.y + Math.sin(f.ph * 8) * (f.state === 'hooked' ? 3 : 0));
      if (f.vx < 0) ctx.scale(-1, 1);
      ctx.rotate(Math.sin(f.ph * 6) * 0.05);
      ctx.globalAlpha = sil ? 0.78 - deep * 0.25 : 1 - deep * 0.35;
      { // berenang: badan dibagi irisan, ekor (kiri gambar) bergoyang lebih besar
        const N = 6, sw = img.width / N, sp = f.state === 'hooked' ? 18 : 7 + Math.abs(f.vx) * 0.05;
        for (let i = 0; i < N; i++) {
          const k = Math.pow(1 - i / N, 1.6), off = Math.sin(now * sp + f.ph * 3 - i * 0.92) * 2.4 * k * s * 2;
          const q = s / fhd(img); ctx.drawImage(img, i * sw, 0, sw + 0.5, img.height, -img.width * q / 2 + i * sw * q, -img.height * q / 2 + off, sw * q + 0.6, img.height * q);
        }
      }
      ctx.restore();
      if (f.state === 'bite') label('!', f.x, f.y - 30, 26, '#ff4d4d');
    }
    uwFrontPlants(this.loc);                                     // tanaman depan bergoyang (ikan lewat di belakangnya)
    // Bambi di perahu (menghadap kiri / ke air)
    const tip = this.rodTip(), sc = 0.72, fl = BOAT.face < 0, by0 = BOAT.y + this.bob();
    // perahu (gambar perahu menghadap kiri; dibalik saat hadap kanan)
    const bim = IMG.boat, bs = 1.25, bw = bim.width * bs, bh = bim.height * bs, bcx = BOAT.x - BOAT.face * 62, bby = by0 + 26;
    const drawBoat = (sy0 = 0) => { if (this.loc === 'bakau') return drawKayakHull(BOAT.x, by0 - 2, fl, sy0 > 0); ctx.save(); ctx.translate(bcx, bby); if (!fl) ctx.scale(-1, 1);
      ctx.drawImage(bim, 0, sy0, bim.width, bim.height - sy0, -bw / 2, -bh + sy0 * bs, bw, bh - sy0 * bs); ctx.restore(); };
    const raft = this.raft;
    if (raft) { // rakit tampak samping: Bambi berdiri di geladak depan, batang bawah terendam
      const im = IMG.rakit_samping, k = 0.22, rw = im.width * k, rh = im.height * k; ctx.save(); const cf = charFilter(); if (cf) ctx.filter = cf;
      ctx.translate(BOAT.x, by0); if (!fl) ctx.scale(-1, 1); ctx.rotate(Math.sin(now * 1.3) * 0.01);
      ctx.drawImage(im, -330 * k, -505 * k, rw, rh); ctx.restore();
      const wy = WATER_Y, xa = fl ? BOAT.x - 340 * k : BOAT.x - (im.width - 340) * k, xb = xa + rw + 10 * k;
      ctx.fillStyle = 'rgba(40,110,140,.5)'; ctx.fillRect(xa, wy - 4, xb - xa, 12);
      ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1.5; ctx.beginPath();
      for (let x = xa; x <= xb; x += 6) { const y = wy - 4 + Math.sin(x * 0.08 + now * 3) * 1.4; x === xa ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
    else { const cf = charFilter(); if (cf) ctx.filter = cf; drawBoat(); ctx.filter = 'none'; }
    ctx.save(); ctx.translate(0, by0 - BOAT.y);
    if (this.state === 'idle') drawChar(Math.abs(BOAT.vx) > 20 ? 'walk_' + (fl ? 'left' : 'right') : 'idle', now * 4, BOAT.x, BOAT.y, sc);
    else if (this.state === 'charge') drawChar('cast', 1 + Math.floor(this.power * 2), BOAT.x, BOAT.y, sc, fl);
    else if (this.state === 'cast') drawChar('cast', Math.min(6, 2 + this.castT * 12), BOAT.x, BOAT.y, sc, fl);
    else if (this.state === 'fight') drawChar('reel', 1 + (keys[' '] ? now * 14 : now * 3) % 7, BOAT.x, BOAT.y, sc, fl);
    else if (this.state === 'bite') drawChar('reel', 0, BOAT.x, BOAT.y, sc, fl);
    else if (this.state === 'caught') drawChar('catch', 3 + Math.min(2, this.catchCard.t * 6), BOAT.x, BOAT.y, sc, fl);
    else drawChar('reel', 1, BOAT.x, BOAT.y, sc, fl);
    if (catOwned()) { const cx = BOAT.x - BOAT.face * (raft ? 44 : 58), st = this.state; // Si Oyen ikut di perahu / rakit
      drawCatSpr(3, st === 'caught' ? 1 : st === 'idle' && Math.floor(now / 20) % 3 === 2 && Math.abs(BOAT.vx) < 5 ? 2 : 0, cx, BOAT.y + 2, sc * 0.95, !fl); }
    ctx.restore();
    if (!raft) { const cf = charFilter(); if (cf) ctx.filter = cf; drawBoat(Math.round(IMG.boat.height * 0.62)); ctx.filter = 'none'; } // lambung depan menutupi kaki
    // senar
    if (this.hook && this.state !== 'caught') {
      const h = this.hook;
      ctx.strokeStyle = this.state === 'fight' && this.tension > 75 ? 'rgba(255,90,90,.95)' : this.state === 'fight' && this.warn && Math.floor(now * 12) % 2 ? 'rgba(255,170,40,.95)' : 'rgba(255,255,255,.85)';
      ctx.lineWidth = 1.4; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(tip.x, tip.y);
      const L = this.line;
      if (L) { for (let i = 1; i < L.length - 1; i++) ctx.quadraticCurveTo(L[i].x, L[i].y, (L[i].x + L[i + 1].x) / 2, (L[i].y + L[i + 1].y) / 2); }
      ctx.lineTo(h.x, h.y); ctx.stroke();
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
    if (this.loc !== 'pantai') fireflyDraw(0);
    ctx.restore();
    this.drawUI(); tourDraw();
  },
  drawUI() {
    if (this.loc === 'bakau' && this.croc) { const C = this.croc, wy = WATER_Y - px(this.cam), sink = Math.max(0, C.t - C.warn + 1);
      for (let i = 0; i < 2; i++) { const ex = C.x + i * 26; ctx.fillStyle = '#3d5a2a'; ctx.beginPath(); ctx.ellipse(ex, wy - 4 + sink * 8, 13, 8, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#f5d742'; ctx.beginPath(); ctx.ellipse(ex, wy - 7 + sink * 8, 5, 4, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#111'; ctx.fillRect(ex - 1, wy - 10 + sink * 8, 2, 7); }
      for (let i = 0; i < 4; i++) { const u = (now * 1.6 + i / 4) % 1; ctx.fillStyle = `rgba(230,250,240,${1 - u})`; ctx.beginPath(); ctx.arc(C.x - 30 + i * 30, wy - u * 14, 2 + u * 3, 0, 7); ctx.fill(); }
      const left = Math.max(0, Math.ceil(C.warn - C.t)); roundRect(W / 2 - 330, 300, 660, 54, 12, 'rgba(120,20,10,.88)', '#ffcf66');
      label(`🐊 Mata buaya muncul! ${this.state === 'idle' ? 'Tetap DIAM, jangan melempar…' : 'Gulung senar cepat: tekan Q!'} (${left})`, W / 2, 334, 21, '#fff', 'center'); }
    const tip = this.rodTip();
    if (this.state === 'idle') hint(`<kbd>A</kbd>/<kbd>D</kbd> jalankan ${this.loc === 'situ' ? 'rakit' : this.loc === 'pantai' ? 'jukung' : this.loc === 'bakau' ? 'kayak' : 'perahu'} · <kbd>SPASI</kbd> lempar (bidik ✨ riak!) · <kbd>E</kbd> umpan · <kbd>Q</kbd> ${this.loc === 'situ' ? 'ke tepi situ' : this.loc === 'pantai' ? 'ke pantai' : this.loc === 'leuwi' ? 'ke tepi sungai' : this.loc === 'bakau' ? 'lanjut mendayung' : 'ke dermaga'}`);
    else if (this.state === 'charge') {
      hint('Lepas <kbd>SPASI</kbd> untuk melempar!');
      roundRect(BOAT.x - 90, BOAT.y - 130, 180, 18, 6, 'rgba(0,0,0,.6)', '#fff');
      const gr = ctx.createLinearGradient(BOAT.x - 88, 0, BOAT.x + 88, 0); gr.addColorStop(0, '#2ecc71'); gr.addColorStop(1, '#e74c3c');
      ctx.fillStyle = gr; ctx.fillRect(BOAT.x - 87, BOAT.y - 127, 174 * this.power, 12);
      label('JAUH', BOAT.x + 110, BOAT.y - 121, 11);
    } else if (this.state === 'sink') hint('<kbd>A</kbd>/<kbd>D</kbd> geser umpan · <kbd>S</kbd> turun cepat · <kbd>W</kbd> gulung naik · tunggu ikan menyambar!');
    else if (this.state === 'bite') hint('<kbd>SPASI</kbd> SENTAK SEKARANG!');
    else if (this.state === 'fight') {
      hint(this.jump ? '🐟 <b>IKAN MELOMPAT! LEPAS <kbd>SPASI</kbd>!</b>' : this.run ? `Ikan lari ke ${this.run > 0 ? 'kanan' : 'kiri'}! Tahan <kbd>${this.run > 0 ? 'A' : 'D'}</kbd> ${this.run > 0 ? '⬅' : '➡'}` : 'Tahan <kbd>SPASI</kbd> gulung · lepas saat merah / ikan meronta');
      if (this.jump && this.hook) label('🐟 LOMPAT! LEPAS SPASI!', this.hook.x, this.hook.y - this.cam - 40, 20, '#ffe066');
      else if (this.run && this.hook) label(this.run > 0 ? '⬅ tahan A' : 'tahan D ➡', this.hook.x - this.run * 60, this.hook.y - this.cam - 30, 16, '#9ff0ff');
      const x = W - 70, y = 140, h = 360;
      roundRect(x - 6, y - 6, 42, h + 12, 8, 'rgba(0,0,0,.65)', '#fff');
      const g = ctx.createLinearGradient(0, y + h, 0, y); g.addColorStop(0, '#2ecc71'); g.addColorStop(0.65, '#f1c40f'); g.addColorStop(1, '#e74c3c');
      ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(x, y, 30, h);
      const tv = clamp(this.tension / 100, 0, 1);
      ctx.fillStyle = g; ctx.fillRect(x, y + h * (1 - tv), 30, h * tv);
      label('TEGANG', x + 15, y - 20, 13); { const g = rodGap(f0t(this)); label(`🎣 ${'★'.repeat(rodPow())}`, x + 15, y - 40, 12, g > 0 ? '#ff8a8a' : '#bff0c8'); if (g > 0 && Math.floor(now * 2) % 2) label('Joran kurang kuat!', x - 60, y - 40, 12, '#ff8a8a'); } label(Math.round(this.tension) + '%', x + 15, y + h + 22, 14, tv > .8 ? '#ff6b6b' : '#fff');
      // stamina ikan
      const f = this.target;
      const PT = patOf(f.type);
      roundRect(W / 2 - 170, H - 146, 340, 62, 8, 'rgba(0,0,0,.65)', this.warn ? '#ffaa28' : '#fff');
      label((seeFish() ? `${FISH[f.type].name}  ${difTxt(f.type)}` : `Ikan ??? · ±${f.kg.toFixed(1)} kg  ${difTxt(f.type)}`) + (this.maxPhase > 1 ? `  🔥 Fase ${this.phase}/${this.maxPhase}` : ''), W / 2, H - 131, 15, '#ffd76a');
      label(this.thrash ? `${seeFish() ? PT.ic : '🌀'} MERONTA!` : this.warn ? '⚠ AWAS, mau meronta!' : seeFish() ? `${PT.ic} ${PT.name}` : '🌀 Pola ??? · pakai Kacamata Polarisasi', W / 2, H - 112, 13, this.thrash ? '#ff6b6b' : this.warn ? '#ffaa28' : '#cfe8ff');
      ctx.fillStyle = '#444'; ctx.fillRect(W / 2 - 150, H - 100, 300, 8);
      ctx.fillStyle = '#3498db'; ctx.fillRect(W / 2 - 150, H - 100, 300 * clamp(this.stamina / this.staminaMax, 0, 1), 8);
      if (this.warn && this.hook) label('⚠', this.hook.x, this.hook.y - this.cam - 26 + Math.sin(now * 20) * 2, 22, '#ffaa28');
    } else if (this.state === 'caught') hint('<kbd>SPASI</kbd> lanjut mancing');
    else hint(null);
    { const b = baitCur(), B = BAITS[b]; if (this.state === 'idle' || this.state === 'sink') { const t = `${B.ic} ${B.name}${b === 'cacing' ? '' : ' ×' + G.bait.inv[b]}${this.state === 'idle' ? '  · E ganti umpan' : ''}`; ctx.font = 'bold 14px sans-serif'; roundRect(12, H - 100, ctx.measureText(t).width + 26, 26, 8, 'rgba(20,12,4,.72)'); label(t, 24, H - 86, 14, '#ffe9b8', 'left'); } }
    // kedalaman
    if (this.hook && !this.hook.fly) label(`Kedalaman: ${Math.max(0, Math.round((this.hook.y - WATER_Y) / 30))} m`, 20, H - 60, 16, '#bfe6ff', 'left');
    // kartu tangkapan
    if (this.catchCard) {
      const c = this.catchCard; c.t += 1 / 60; const F = FISH[c.f.type], img = IMG['f_' + c.f.type];
      const s = Math.min(1, c.t * 5);
      ctx.save(); ctx.translate(W / 2, H / 2 - 20); ctx.scale(s, s);
      const nr = (c.rec || []).length; roundRect(-230, -140, 460, 270 + nr * 24, 16, 'rgba(25,14,4,.92)', '#ffd76a');
      if (c.medal) label(MEDAL[c.medal], 196, -108, 30, '#fff');
      (c.rec || []).forEach((t, i) => label(t, 0, 144 + i * 24, 15, '#9ff09f'));
      if (c.isNew) label('★ JENIS BARU! ★', 0, -115, 18, '#ffd76a');
      { const q = Math.min(2.8 / fhd(img), 150 / img.height, 330 / img.width), dh = img.height * q; ctx.drawImage(img, -img.width * q / 2, -20 - dh / 2, img.width * q, dh); }
      label(F.name, 0, 65, 30, '#fff');
      label(`${c.f.kg.toFixed(2)} kg · ${F.rar} · ±${rp(fishPrice({ type: c.f.type, kg: c.f.kg }))}`, 0, 96, 16, '#bfe6ff');
      label(`Kesulitan ${difTxt(c.f.type)} · ${patOf(c.f.type).ic} ${patOf(c.f.type).name}`, 0, 118, 14, '#ffd76a');
      ctx.restore();
    }
  },
};

// ---------------------------------------------------------------- sound (WebAudio kecil)
let AC = null;
// ---------------------------------------------------------------- AUDIO: efek suara & musik latar (dibuat lewat kode, tanpa file)
let MASTER = null, SFXBUS = null, MUSBUS = null, MUSF = null, NOISE = null, RAINS = null;
const soundOn = () => localStorage.getItem('bambi_sound') !== 'off', musicOn = () => localStorage.getItem('bambi_music') !== 'off';
const volPref = k => { const v = parseFloat(localStorage.getItem('bambi_vol_' + k)); return isNaN(v) ? 0.8 : clamp(v, 0, 1); }; // 0..1, default 80%
const musVol = () => volPref('music') / 0.8, sfxVol = () => volPref('sfx') / 0.8; // 80% = volume lama
let duckUntil = 0; // musik dikecilkan sebentar saat jingle diputar
function audioInit() {
  if (AC) return true;
  try {
    AC = new (window.AudioContext || window.webkitAudioContext)();
    MASTER = AC.createGain(); MASTER.gain.value = 0.9; MASTER.connect(AC.destination);
    SFXBUS = AC.createGain(); SFXBUS.gain.value = 0.8 * sfxVol(); SFXBUS.connect(MASTER);
    MUSF = AC.createBiquadFilter(); MUSF.type = 'lowpass'; MUSF.frequency.value = 18000; MUSF.Q.value = 0.5; MUSF.connect(MASTER); // malam: lagu siang dibuat lebih redup
    MUSBUS = AC.createGain(); MUSBUS.gain.value = musicOn() ? 0.55 * musVol() : 0; MUSBUS.connect(MUSF);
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
let stepAlt = false;
function sfx(kind, v = 1) {
  if (!soundOn() || !audioInit()) return;
  try {
    const t = AC.currentTime;
    if (sfxNature(kind, t, v)) return;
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
    else if (kind === 'click') tone(1250, t, 0.035, 'sine', 0.03, SFXBUS, 900);
    else if (kind === 'shutter') { noise(t, 0.04, 0.2, 'highpass', 2500); noise(t + 0.09, 0.06, 0.16, 'bandpass', 1800); tone(900, t + 0.09, 0.03, 'square', 0.02); }
    else if (kind === 'stepgrass' || kind === 'stepsand' || kind === 'stepwood') { // langkah gaya game retro santai: "puk-tuk" pendek & lembut, kaki kiri/kanan bergantian
      stepAlt = !stepAlt; const a = stepAlt ? 1 : 1.12, j = 1 + (Math.random() - 0.5) * 0.04, vv = Math.min(1.2, v);
      if (kind === 'stepgrass') { tone(260 * a * j, t, 0.05, 'sine', 0.06 * vv, SFXBUS, 120); tone(520 * a * j, t, 0.025, 'square', 0.008 * vv, SFXBUS, 300); noise(t, 0.035, 0.012 * vv, 'lowpass', 900); }
      else if (kind === 'stepwood') { tone(440 * a * j, t, 0.045, 'triangle', 0.055 * vv, SFXBUS, 250); tone(880 * a * j, t, 0.02, 'square', 0.01 * vv, SFXBUS, 600); }
      else { tone(200 * a * j, t, 0.06, 'sine', 0.05 * vv, SFXBUS, 110); noise(t, 0.06, 0.016 * vv, 'lowpass', 1400, 500); }
    }
    else if (kind === 'reel') { noise(t, 0.025, 0.06, 'highpass', 3500); tone(2400 + Math.random() * 200, t, 0.02, 'square', 0.012); }
    else if (kind === 'sparkle') { [1568, 1976, 2349, 3136].forEach((f, i) => { tone(f, t + i * 0.06, 0.4, 'sine', 0.03); tone(f * 2.01, t + i * 0.06, 0.15, 'sine', 0.008); }); }
    else if (kind === 'thunder') { noise(t, 3, 0.45 * v, 'lowpass', 420, 50); noise(t + 0.08, 1.4, 0.3 * v, 'lowpass', 1100, 90); noise(t + 0.6, 2.2, 0.2 * v, 'lowpass', 300, 40); }
  } catch (e) {}
}
// ---- JINGLE: naik level & ikan legenda. Kalau ada file assets/music/jingle_level|jingle_legenda (.ogg/.mp3) → file dipakai, kalau tidak → dibuat lewat kode
function angklung(f, t, dur, vol) { // angklung: bambu digoyang → petikan cepat berulang (tremolo ±16x/detik)
  const n = Math.max(2, Math.round(dur / 0.06));
  for (let i = 0; i < n; i++) { const tt = t + i * 0.06, vv = vol * (1 - i / n * 0.7) * (0.8 + Math.random() * 0.4);
    tone(f, tt, 0.09, 'triangle', vv); tone(f * 2.01, tt, 0.06, 'sine', vv * 0.45); tone(f * 3.98, tt, 0.03, 'sine', vv * 0.12); }
}
function gong(f, t, vol) { tone(f, t, 3.6, 'sine', vol, SFXBUS, f * 0.97); tone(f * 1.5, t, 2.4, 'sine', vol * 0.35, SFXBUS, f * 1.46); tone(f * 2.02, t, 1.6, 'sine', vol * 0.25); noise(t, 0.12, vol * 0.5, 'lowpass', 500, 120); }
const JINGLE_FILE = { level: 'assets/music/jingle_level', legend: 'assets/music/jingle_legenda' }, jbuf = {};
function jingleLoad() { // dicoba sekali; file tidak ada → diam saja, pakai versi kode
  if (jbuf._tried || !AC) return; jbuf._tried = true;
  for (const k in JINGLE_FILE) for (const ext of OGG_OK ? ['.ogg', '.mp3'] : ['.mp3']) fetch(JINGLE_FILE[k] + ext, { cache: 'no-cache' }).then(r => r.ok ? r.arrayBuffer() : Promise.reject())
    .then(a => new Promise((res, rej) => AC.decodeAudioData(a, res, rej))).then(b => { if (!jbuf[k]) jbuf[k] = b; }).catch(() => {});
}
function jingle(kind) {
  if (!soundOn() || !audioInit()) return;
  jingleLoad(); const t = AC.currentTime;
  try {
    if (jbuf[kind]) { const s = AC.createBufferSource(); s.buffer = jbuf[kind]; s.connect(SFXBUS); s.start(t); duckUntil = t + jbuf[kind].duration + 0.3; return; }
    if (kind === 'level') { // angklung naik pentatonis → akor terang + kilau lonceng
      duckUntil = t + 2.6;
      [523.25, 587.33, 659.25, 783.99, 880, 1046.5].forEach((f, i) => angklung(f, t + i * 0.11, 0.22, 0.05));
      [1046.5, 1318.5, 1568].forEach(f => angklung(f, t + 0.72, 0.9, 0.04));
      tone(130.81, t + 0.72, 1.2, 'triangle', 0.08); sfx('sparkle'); setTimeout(() => sfx('sparkle'), 750);
    } else if (kind === 'legend') { // gong agung → angklung megah → akor panjang
      duckUntil = t + 3.8;
      gong(98, t, 0.16);
      [392, 440, 523.25, 587.33, 659.25, 783.99].forEach((f, i) => angklung(f, t + 0.45 + i * 0.13, 0.26, 0.05));
      [783.99, 987.77, 1174.66, 1567.98].forEach(f => angklung(f, t + 1.3, 1.4, 0.035));
      tone(196, t + 1.3, 2, 'triangle', 0.07); tone(98, t + 1.3, 2.2, 'sine', 0.08); gong(98, t + 1.3, 0.1);
      noise(t + 1.3, 1.8, 0.05, 'highpass', 6000, 9000); setTimeout(() => sfx('sparkle'), 1500);
    }
  } catch (e) {}
}
// ---- hujan: desis terus-menerus yang mengikuti deras-tidaknya hujan (lebih pelan di dalam ruangan)
function rainSoundUpdate() {
  if (!AC || !SFXBUS) return;
  const want = soundOn() && scene !== 'title' ? rainLevel() * 0.14 * (inResto() ? 0.4 : 1) : 0;
  if (!RAINS && want > 0.003) {
    const src = AC.createBufferSource(), lp = AC.createBiquadFilter(), hp = AC.createBiquadFilter(), g = AC.createGain();
    src.buffer = NOISE; src.loop = true; lp.type = 'lowpass'; lp.frequency.value = 2600; hp.type = 'highpass'; hp.frequency.value = 350; g.gain.value = 0.0001;
    src.connect(hp); hp.connect(lp); lp.connect(g); g.connect(SFXBUS); src.start(); RAINS = { src, g };
  }
  if (RAINS) { RAINS.g.gain.setTargetAtTime(Math.max(0.0001, want), AC.currentTime, 0.8);
    if (want <= 0.003 && RAINS.g.gain.value < 0.002) { try { RAINS.src.stop(); } catch (e) {} RAINS = null; } }
  if (want > 0.04 && Math.random() < 0.02) tone(1800 + Math.random() * 1600, AC.currentTime, 0.04, 'sine', 0.01 * want / 0.14); // tetes air
}
// suara alam: burung & serangga (semua dibuat lewat osilator/noise)
function sfxNature(kind, t, v) {
  const r = (a, b) => a + Math.random() * (b - a);
  if (kind === 'chirp') { const n = 2 + Math.floor(Math.random() * 3), f = r(3600, 4600); for (let i = 0; i < n; i++) tone(f + r(-200, 300), t + i * r(0.07, 0.11), 0.05, 'sine', 0.035 * v, SFXBUS, f * 1.25); }
  else if (kind === 'flutter') { for (let i = 0; i < 6; i++) noise(t + i * 0.055, 0.05, 0.07 * v, 'bandpass', 900 + i * 60, 500); }
  else if (kind === 'egret') { tone(330, t, 0.22, 'sawtooth', 0.045 * v, SFXBUS, 210); noise(t, 0.2, 0.05 * v, 'bandpass', 900, 600); sfxNature('flutter', t + 0.1, v); }
  else if (kind === 'kingfisher') { for (let i = 0; i < 3; i++) tone(r(3000, 3400), t + i * 0.13, 0.09, 'triangle', 0.04 * v, SFXBUS, 2600); }
  else if (kind === 'swift') { const n = 4 + Math.floor(Math.random() * 4); for (let i = 0; i < n; i++) tone(r(5200, 6400), t + i * 0.035, 0.03, 'sine', 0.02 * v, SFXBUS, r(4800, 6800)); }
  else if (kind === 'cricket') { const f = r(4300, 4900); for (let k = 0; k < 2; k++) for (let i = 0; i < 3; i++) tone(f, t + k * 0.22 + i * 0.045, 0.028, 'square', 0.009 * v); }
  else if (kind === 'wave') { noise(t, 2.2, 0.07 * v, 'lowpass', 900, 220); noise(t + 0.25, 1.6, 0.04 * v, 'bandpass', 1800, 600); }
  else if (kind === 'gull') { const n = 2 + Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) { const tt = t + i * r(0.22, 0.32); tone(r(1500, 1750), tt, 0.2, 'sawtooth', 0.012 * v, SFXBUS, r(950, 1100)); tone(r(1500, 1750), tt, 0.2, 'sine', 0.03 * v, SFXBUS, 1000); } }
  else if (kind === 'chime') { const G5 = [784, 880, 988, 1175, 1319]; for (let i = 0; i < 3; i++) { const f = G5[Math.floor(Math.random() * 5)], tt = t + i * r(0.18, 0.4); tone(f, tt, 0.9, 'sine', 0.025 * v, SFXBUS); tone(f * 2.76, tt, 0.25, 'sine', 0.006 * v, SFXBUS); } }
  else if (kind === 'meow') { tone(560, t, 0.14, 'triangle', 0.06 * v, SFXBUS, 880); tone(880, t + 0.13, 0.3, 'triangle', 0.06 * v, SFXBUS, 520); }
  else if (kind === 'purr') { for (let i = 0; i < 8; i++) noise(t + i * 0.09, 0.08, 0.06 * v, 'lowpass', 220, 120); }
  else if (kind === 'dove') { tone(520, t, 0.16, 'sine', 0.05 * v, SFXBUS, 470); tone(500, t + 0.24, 0.32, 'sine', 0.05 * v, SFXBUS, 400); tone(480, t + 0.62, 0.18, 'sine', 0.035 * v, SFXBUS, 430); }
  else return false;
  return true;
}
const natS = { chirp: 1, swift: 2, cricket: 0.5, dove: 6, gull: 5, chime: 8, wave: 1 };
function natureSounds(dt, sc) { // suasana: kicau burung gereja, walet senja, tekukur pagi, jangkrik malam
  for (const k in natS) natS[k] -= dt;
  const coast = sc === 'pantai' || sc === 'kafe' || (sc === 'perahu' && fishing.loc === 'pantai');
  if (coast && !menuOpen) { const td0 = tod();
    if (td0.malam < 0.6 && !isRaining() && natS.gull <= 0) { natS.gull = rand(9, 20); sfx('gull', sc === 'kafe' ? 0.55 : 0.9); } // camar
    if (sc === 'kafe') {
      if (natS.wave <= 0) { natS.wave = rand(4, 6.5); sfx('wave', 0.45); }            // ombak terdengar dari dalam saung
      if (natS.chime <= 0) { natS.chime = rand(10, 22); sfx('chime', 0.8); }          // genta bambu tertiup angin laut
    }
  }
  const outdoor = ['dermaga', 'situ', 'camp', 'hub', 'perahu', 'pantai', 'sarangan', 'hutan', 'puncak', 'bedul', 'kayak', 'kawi', 'sigura'].includes(sc); if (!outdoor || menuOpen) return;
  const F = birdz.flock, td = tod();
  if (F && !F.flee && natS.chirp <= 0) { natS.chirp = rand(0.7, 2.2); sfx('chirp', clamp(1.3 - dist(P.x, P.y, F.x, F.y) / 600, 0.2, 1)); }
  if (amb.birds.length && td.sore > 0.3 && natS.swift <= 0) { natS.swift = rand(1.5, 4); sfx('swift', 0.8); }
  if (td.malam > 0.5 && sc !== 'hub' && natS.cricket <= 0) { natS.cricket = rand(0.35, 1.3); sfx('cricket', sc === 'camp' ? 1 : 0.7); }
  if (G.minute > 5 * 60 && G.minute < 9 * 60 + 30 && !isRaining() && sc !== 'hub' && natS.dove <= 0) { natS.dove = rand(9, 18); sfx('dove', 0.6); }
}
// musik: riang gaya kacapi-suling + kendang (tangga nada pentatonis mayor/salendro, BUKAN pelog yang terdengar seram)
const PENTA = [261.63, 293.66, 329.63, 392.0, 440.0];             // C D E G A
const music = { next: 0, step: 0, motif: null, mood: null, style: null, riff: null };
function penta(i) { const o = Math.floor(i / 5), n = ((i % 5) + 5) % 5; return PENTA[n] * Math.pow(2, o - 1); }
function kecapi(f, t, vol) { // petikan kacapi: cerah & pendek
  tone(f, t, 0.55, 'triangle', vol, MUSBUS); tone(f * 2, t, 0.3, 'sine', vol * 0.4, MUSBUS); tone(f * 3.01, t, 0.12, 'sine', vol * 0.15, MUSBUS);
}
function suling(f, t, dur, vol) { // suling: sinus dengan vibrato & napas
  const o = AC.createOscillator(), g = AC.createGain(), lfo = AC.createOscillator(), lg = AC.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(f, t); lfo.frequency.value = 5.5; lg.gain.value = f * 0.01; lfo.connect(lg); lg.connect(o.frequency);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.06); g.gain.setValueAtTime(vol, t + Math.max(0.07, dur - 0.1)); g.gain.linearRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(MUSBUS); o.start(t); lfo.start(t); o.stop(t + dur + 0.05); lfo.stop(t + dur + 0.05);
  noise(t, Math.min(0.15, dur), vol * 0.12, 'bandpass', f * 2, f * 2, MUSBUS);
}
function bass(f, t, vol) { tone(f, t, 0.32, 'triangle', vol, MUSBUS); tone(f * 2, t, 0.14, 'sine', vol * 0.3, MUSBUS); }
function kendang(kind, t, vol) { // dung (rendah), tak (tepak), ting (kecrek)
  if (kind === 'dung') tone(150, t, 0.16, 'sine', vol, MUSBUS, 70);
  else if (kind === 'tak') { noise(t, 0.07, vol * 0.55, 'bandpass', 1400, 1000, MUSBUS); tone(420, t, 0.05, 'triangle', vol * 0.3, MUSBUS, 300); }
  else noise(t, 0.06, vol * 0.22, 'bandpass', 4200, 3000, MUSBUS); // kecrek lembut (bukan klik tajam)
}
// motif 1 bar (8 ketuk 1/8), angka = indeks nada pentatonis (5 = C5), -1 = jeda
const MOTIF = [[5, 7, 8, 7, 5, -1, 4, 5], [7, -1, 7, 8, 9, 8, 7, -1], [9, 8, 7, 5, 7, -1, 5, -1], [5, 5, 7, -1, 8, 7, 5, 4],
  [4, 5, 7, 8, 9, -1, 8, -1], [10, 9, 8, 7, 8, -1, 7, -1], [7, 8, 9, -1, 9, 8, 7, 8], [8, -1, 7, 5, 4, 5, 7, -1]];
const CADENCE = [[8, 7, 5, -1, 5, -1, -1, -1], [7, 8, 9, 8, 7, -1, 5, -1], [9, 8, 7, 8, 5, -1, -1, -1]];
const PROG = [130.81, 110.0, 87.31, 98.0];                        // C – Am – F – G (riang)
const PROG_TONES = [[5, 7, 8], [4, 5, 7], [4, 5, 10], [6, 8, 3]];   // nada akor (indeks pentatonis) untuk arpeggio malam
function musicMood() {
  if (scene === 'title') return 'day';
  if ((inResto()) && resto.active) return 'warung';
  return tod().malam > 0.5 ? 'night' : 'day';
}
const musicStyle = () => localStorage.getItem('bambi_music_style') === 'funky' ? 'funky' : 'riang';
// ---- MUSIK FILE (dari Suno): file diunduh utuh lalu di-decode → diputar lewat WebAudio (loop mulus tanpa jeda,
// tidak butuh server yang mendukung Range seperti <audio>), masuk ke MUSBUS → ikut tombol musik & volume. Gagal dimuat → musik kode tetap jalan
const TRACKS = { intro: 'assets/music/intro', dermaga: 'assets/music/dermaga', mancing: 'assets/music/mancing', pasar: 'assets/music/pasar', resto: 'assets/music/resto', pantai: 'assets/music/pantai', resto_pantai: 'assets/music/resto_pantai', situ: 'assets/music/situ', sarangan: 'assets/music/sarangan', malam: 'assets/music/malam' };
// lagu per lokasi: lokasi yang belum punya lagu sendiri memakai lagu dermaga ("Dawn over the Lake")
const LOC_TRACK = { hub: 'pasar', warung: 'pasar', pantai: 'pantai', kafe: 'pantai', situ: 'situ', camp: 'situ', sarangan: 'sarangan' }; // contoh nanti: { hub: 'pasar', warung: 'pasar', pantai: 'pantai', kafe: 'pantai' }
LOC_TRACK.susur = 'pantai';
const MUS_V = 4; // naikkan tiap ganti file lagu → browser tidak memakai lagu lama dari cache
const IS_SAFARI = /^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent);
const OGG_OK = !IS_SAFARI && !!document.createElement('audio').canPlayType('audio/ogg; codecs="vorbis"'); // Safari: OGG bisa terbaca tapi hening → selalu MP3
const trk = { buf: {}, st: {}, src: {}, g: {}, bad: {} };
const trackGet = (k, ext) => fetch(TRACKS[k] + ext + '?v=' + MUS_V).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); });
// file lagu (versi terkompresi, kecil) diunduh sejak halaman dibuka dan DISIMPAN; versi siap-putar (besar di RAM) hanya dibuat
// untuk lagu yang sedang/akan diputar, lalu dibuang lagi setelah selesai → hemat memori tanpa menurunkan kualitas suara
const trkRaw = {}, trkHas = {};
for (const k of ['intro', 'dermaga', 'pasar', 'mancing', 'resto', 'pantai', 'resto_pantai', 'situ', 'sarangan', 'malam']) trkRaw[k] = trackGet(k, OGG_OK ? '.ogg' : '.mp3').then(a => { trkHas[k] = true; return a; }).catch(() => null);
function trackLoad(k) {
  if (trk.st[k]) return; trk.st[k] = 'loading';
  const dec = a => new Promise((res, rej) => AC.decodeAudioData(a, res, rej));
  const get = ext => trackGet(k, ext).then(dec);
  const first = trkRaw[k] ? trkRaw[k].then(a => { if (!a) throw 0; return dec(a.slice(0)); }) : get(OGG_OK ? '.ogg' : '.mp3'); // slice: salinan, karena decode menghabiskan datanya
  first.catch(() => get(OGG_OK ? '.mp3' : '.ogg')) // Safari tidak bisa OGG → MP3
    .then(b => { if (trk.st[k] === 'loading') { trk.buf[k] = b; trk.st[k] = 'ok'; } }).catch(() => { trk.bad[k] = true; trk.st[k] = 'bad'; });
}
function trackWant() { // lagu apa yang cocok sekarang
  if (scene === 'title') return 'intro'; // layar judul + cerita pembuka; memudar saat game mulai
  if (scene === 'kafe' && resto.active && !trk.bad.resto_pantai) return 'resto_pantai'; // Saung Seafood (pantai) sedang buka: "Island Feast"
  if ((inResto()) && resto.active && !trk.bad.resto) return 'resto'; // warung pasar sedang buka: "The Great Feast Chase"
  if (tod().malam > 0.5 && trk.st.malam !== 'bad' && trkHas.malam) return 'malam'; // lagu malam (kalau file malam.ogg/mp3 ada)
  if (scene === 'perahu' && !trk.bad.mancing) return 'mancing'; // di perahu memancing (semua lokasi): "Lempar Kail"
  const loc = scene === 'perahu' ? (fishing.loc === 'saguling' ? 'dermaga' : fishing.loc) : scene;
  const k = LOC_TRACK[loc]; return k && TRACKS[k] && !trk.bad[k] ? k : 'dermaga';
}
const TRK_VOL = 0.6;
function trackUpdate() {
  let want = trackWant(); if (want && trk.bad[want]) want = null;
  // volume diatur manual tiap frame (bukan otomasi WebAudio): Safari kadang membuat lagu yang mulai di detik-detik awal tetap hening
  trk.out = trk.out || [];
  for (const k in trk.src) if (k !== want) {
    trk.out.push({ k, s: trk.src[k], g: trk.g[k], v: trk.g[k].gain.value }); delete trk.src[k];
  }
  trk.out = trk.out.filter(f => { f.v -= 0.01; if (f.v > 0) { f.g.gain.value = f.v; return true; } try { f.s.stop(); } catch (e) {} f.s.disconnect(); f.g.disconnect(); return false; });
  for (const k in trk.buf) if (k !== want && !trk.src[k] && !trk.out.some(f => f.k === k) && !(scene === 'title' && k === 'dermaga')) { delete trk.buf[k]; delete trk.st[k]; } // lepas lagu yang tidak diputar
  if (!want) return false;
  trackLoad(want); if (scene === 'title' && trk.buf.intro) trackLoad('dermaga'); // di layar judul siapkan lagu pertama di game → masuk game tanpa jeda
  if (!trk.buf[want]) return trk.st[want] === 'loading'; // sedang disiapkan (± ½ detik) → hening sebentar, bukan musik kode
  if (!trk.src[want]) { const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = trk.buf[want]; s.loop = true;
    g.gain.value = 0.001; s.connect(g); g.connect(MUSBUS); s.start(0); trk.src[want] = s; trk.g[want] = g; }
  { const g = trk.g[want]; if (g.gain.value < TRK_VOL) g.gain.value = Math.min(TRK_VOL, g.gain.value + 0.008); } // fade-in ±1,2 detik
  return true;
}
function musicUpdate() {
  if (!AC || !MUSBUS) return;
  const duck = AC.currentTime < duckUntil ? 0.25 : 1;
  SFXBUS.gain.setTargetAtTime(0.8 * sfxVol(), AC.currentTime, 0.1);
  if (scene === 'title') { MUSBUS.gain.setTargetAtTime(musicOn() ? 0.5 * musVol() : 0, AC.currentTime, 0.4); MUSF.frequency.setTargetAtTime(18000, AC.currentTime, 0.5); trackUpdate(); return; }
  rainSoundUpdate();
  const nightDim = tod().malam > 0.5 && !trk.src.malam && !resto.active; // malam tanpa lagu malam → lagu siang diredupkan & dipelankan
  MUSF.frequency.setTargetAtTime(nightDim ? 1400 : 18000, AC.currentTime, 1.5);
  MUSBUS.gain.setTargetAtTime(musicOn() && !nap ? (isRaining() ? 0.32 : 0.5) * (nightDim ? 0.8 : 1) * duck * musVol() : 0, AC.currentTime, duck < 1 ? 0.12 : 0.4);
  if (trackUpdate()) { music.next = 0; return; } // lagu file sedang diputar → musik kode diam
  const style = musicStyle(), beachNow = scene === 'pantai' || scene === 'kafe' || (scene === 'perahu' && fishing.loc === 'pantai');
  if (!beachNow && music.style !== style) { music.style = style; music.step = 0; music.next = 0; }
  const beach = scene === 'pantai' || scene === 'kafe' || (scene === 'perahu' && fishing.loc === 'pantai');
  if (beach) { if (music.style !== 'pantai') { music.style = 'pantai'; music.step = 0; music.next = 0; } return musicPantai(); }
  if (style === 'funky') return musicFunky();
  musicRiang();
}
function musicRiang() {
  const mood = musicMood(), bpm = mood === 'warung' ? 124 : mood === 'night' ? 84 : 108, beat = 60 / bpm / 2;
  if (music.next < AC.currentTime) music.next = AC.currentTime + 0.1;
  while (music.next < AC.currentTime + 0.6) {
    const t = music.next, st = music.step % 8, bar = Math.floor(music.step / 8) % 4, root = PROG[bar];
    if (st === 0) music.motif = bar === 3 ? CADENCE[Math.floor(Math.random() * CADENCE.length)] : MOTIF[Math.floor(Math.random() * MOTIF.length)];
    if (mood === 'night') { // malam: arpeggio kacapi lembut + suling panjang, tanpa kendang
      const ch = PROG_TONES[bar]; if (st % 2 === 0) kecapi(penta(ch[(st / 2) % 3]), t, 0.03);
      if (st === 0) bass(root, t, 0.05);
      if (st === 0 && bar % 2 === 0 && Math.random() < 0.6) suling(penta(ch[2] + 5), t + beat, beat * 5, 0.025);
    } else {
      const n = music.motif[st], lead = mood === 'warung' || bar % 2 === 1; // suling & kacapi bergantian memegang melodi
      if (n >= 0) { if (lead && Math.random() < 0.85) suling(penta(n + 5), t, beat * 0.9, 0.028); else kecapi(penta(n + 5), t, st % 2 ? 0.032 : 0.042); }
      if (st === 0 || st === 4) bass(st === 0 ? root : root * 1.5, t, 0.07);
      else if (st === 6 && mood === 'warung') bass(root * 2, t, 0.045);
      if (st % 2 === 1) kecapi(penta(PROG_TONES[bar][st % 3]), t, 0.014); // iringan petik pelan di sela ketukan
      const v = mood === 'warung' ? 0.07 : 0.05;
      if (st === 0 || st === 3 || (mood === 'warung' && st === 5)) kendang('dung', t, v);
      if (st === 2 || st === 6) kendang('tak', t, v * 0.8);
      if (st === 3 || st === 7) kendang('ting', t, v * 0.5);
    }
    music.step++; music.next += beat;
  }
}
// ---- tema PANTAI (Ciletuh / Saung Seafood): calung bambu + kendang ketipung + gitar petik offbeat + suling — komposisi orisinal
// G mayor pentatonis, akor G – Em – C – D, rasa santai pinggir laut (petikan di sela ketukan seperti ayunan ombak)
function calung(f, t, vol) { // bilah bambu dipukul: nada kayu pendek + ketukan
  tone(f, t, 0.22, 'sine', vol, MUSBUS); tone(f * 3.98, t, 0.05, 'sine', vol * 0.18, MUSBUS); noise(t, 0.02, vol * 0.15, 'bandpass', f * 4, f * 4, MUSBUS);
}
function petik(freqs, t, vol) { // gitar/kacapi dipetik cepat (strum) di ketukan lemah
  freqs.forEach((f, i) => { tone(f, t + i * 0.012, 0.18, 'triangle', vol, MUSBUS); tone(f * 2, t + i * 0.012, 0.08, 'sine', vol * 0.3, MUSBUS); });
}
function ketipung(kind, t, vol) { // kendang kecil: 'tung' (tinggi, bernada), 'pak' (tepakan), 'dut' (rendah), kecrek
  if (kind === 'tung') tone(330, t, 0.12, 'sine', vol, MUSBUS, 260);
  else if (kind === 'pak') { noise(t, 0.06, vol * 0.5, 'bandpass', 1800, 1200, MUSBUS); tone(520, t, 0.04, 'triangle', vol * 0.25, MUSBUS); }
  else if (kind === 'dut') tone(120, t, 0.2, 'sine', vol * 1.2, MUSBUS, 60);
  else noise(t, 0.07, vol * 0.2, 'bandpass', 4000, 2800, MUSBUS);
}
const GP = [196.0, 220.0, 246.94, 293.66, 329.63];               // G A B D E
const gp = i => GP[((i % 5) + 5) % 5] * Math.pow(2, Math.floor(i / 5));
const PT_ROOT = [98.0, 82.41, 65.41, 73.42];                       // G – Em – C – D
const PT_CHORD = [[196, 246.94, 293.66], [164.81, 196, 246.94], [130.81, 164.81, 196], [146.83, 185, 220]];
const PT_MEL = [[5, -1, 6, 7, -1, 6, 5, -1], [7, 8, 7, -1, 6, 5, 6, -1], [8, -1, 7, 6, 5, -1, 3, -1], [5, 6, 7, -1, 9, -1, 8, 7],
  [10, -1, 9, 8, 7, -1, 8, -1], [6, 7, -1, 5, 6, -1, 4, 5]];
const PT_END = [[7, 6, 5, -1, 5, -1, -1, -1], [6, -1, 5, 4, 5, -1, -1, -1]];
function musicPantai() {
  const mood = musicMood(), sunset = mood === 'warung' && resto.S && resto.S.shift && resto.S.shift.id === 'sunset', busy = mood === 'warung' && !sunset, night = mood === 'night';
  const bpm = sunset ? 92 : busy ? 116 : night ? 78 : 100, beat = 60 / bpm / 2;
  if (music.next < AC.currentTime) music.next = AC.currentTime + 0.1;
  while (music.next < AC.currentTime + 0.6) {
    const t = music.next, st = music.step % 8, bar = Math.floor(music.step / 8) % 4, root = PT_ROOT[bar], ch = PT_CHORD[bar];
    if (st === 0) music.motif = bar === 3 ? PT_END[Math.floor(Math.random() * PT_END.length)] : PT_MEL[Math.floor(Math.random() * PT_MEL.length)];
    const n = music.motif[st];
    if (night) { // malam: calung pelan + petikan arpeggio, ombak yang menemani
      if (st % 2 === 0) calung(ch[(st / 2) % 3] * 2, t, 0.03);
      if (st === 0) bass(root, t, 0.05);
      if (n >= 0 && st % 4 === 0 && Math.random() < 0.5) suling(gp(n + 5), t, beat * 3, 0.02);
    } else {
      if (n >= 0) { if (bar % 2 === 1 && Math.random() < 0.7) suling(gp(n + 5), t, beat * 0.95, 0.026); else calung(gp(n + 5), t, st % 2 ? 0.04 : 0.05); }
      if (st === 0) bass(root, t, 0.075); else if (st === 3) bass(root * 1.5, t, 0.05); else if (st === 6 && busy) bass(root * 2, t, 0.04);
      if (st % 2 === 1) petik(ch.map(f => f * 2), t, busy ? 0.016 : 0.012); // offbeat seperti ombak mengayun
      const v = busy ? 0.065 : 0.05;
      if (st === 0 || st === 5) ketipung('dut', t, v);
      if (st === 2 || st === 6) ketipung('pak', t, v * 0.8);
      if (st === 3 || (busy && st === 7)) ketipung('tung', t, v * 0.7);
      if (st === 2 || st === 6) ketipung('kecrek', t, v * 0.45);
    }
    music.step++; music.next += beat;
  }
}
// ---- gaya 2: FUNKY ANGKLUNG (acid-jazz energik: bass slap, piano elektrik, breakbeat, melodi angklung) — komposisi orisinal
function angklung(f, t, dur, vol) { // tabung bambu digoyang: getar cepat (tremolo) nada + oktaf, bunyi kayu
  const n = Math.max(2, Math.round(dur * 16));
  for (let i = 0; i < n; i++) { const tt = t + i / 16, v = vol * (i === 0 ? 1 : 0.62) * (1 - i / (n + 2));
    tone(f, tt, 0.07, 'triangle', v, MUSBUS); tone(f * 2, tt + 0.008, 0.05, 'sine', v * 0.45, MUSBUS); }
  noise(t, 0.03, vol * 0.2, 'bandpass', f * 3, f * 3, MUSBUS);
}
function epiano(freqs, t, dur, vol) { // piano elektrik: sinus + sedikit harmonik, pukulan pendek (stab)
  for (const f of freqs) { tone(f, t, dur, 'sine', vol, MUSBUS); tone(f * 2, t, dur * 0.5, 'triangle', vol * 0.18, MUSBUS); }
}
function slap(f, t, dur, vol) { tone(f, t, dur, 'sawtooth', vol * 0.5, MUSBUS, f * 0.98); tone(f, t, dur, 'triangle', vol, MUSBUS); noise(t, 0.02, vol * 0.6, 'bandpass', 900, 900, MUSBUS); }
function drum(kind, t, vol) {
  if (kind === 'kick') tone(110, t, 0.18, 'sine', vol, MUSBUS, 45);
  else if (kind === 'snare') { noise(t, 0.14, vol * 0.9, 'bandpass', 2200, 1500, MUSBUS); tone(220, t, 0.08, 'triangle', vol * 0.35, MUSBUS, 170); }
  else if (kind === 'hat') noise(t, 0.04, vol * 0.25, 'highpass', 7000, 6000, MUSBUS);
  else if (kind === 'open') noise(t, 0.16, vol * 0.35, 'highpass', 7000, 6000, MUSBUS);
  else if (kind === 'rim') noise(t, 0.04, vol * 0.4, 'bandpass', 2600, 2200, MUSBUS);
}
// akor: Am9 – D9 – Gmaj9 – E7#9 (bar ke-4 memberi tegangan lalu kembali)
const FK_BASS = [110.0, 73.42, 98.0, 82.41];
const FK_CHORD = [[220, 261.63, 329.63, 392, 493.88], [185, 261.63, 329.63, 440], [246.94, 293.66, 369.99, 440], [207.65, 293.66, 392, 493.88]];
const AMPENTA = [220, 261.63, 293.66, 329.63, 392];               // A minor pentatonis (cocok untuk angklung)
const amp = i => AMPENTA[((i % 5) + 5) % 5] * Math.pow(2, Math.floor(i / 5));
// riff angklung 16 ketuk (1/16): [langkah, nada, panjang dalam 1/16]
const FK_RIFF = [
  [[0, 5, 2], [3, 7, 1], [4, 8, 2], [7, 7, 1], [8, 9, 3], [12, 8, 2], [14, 7, 2]],
  [[0, 10, 2], [2, 9, 1], [3, 8, 2], [6, 7, 2], [10, 8, 1], [11, 9, 2], [14, 10, 2]],
  [[0, 7, 1], [1, 8, 1], [2, 9, 2], [6, 9, 1], [7, 10, 3], [11, 9, 1], [12, 8, 2], [14, 7, 2]],
  [[0, 8, 3], [4, 7, 1], [6, 5, 2], [8, 7, 1], [9, 8, 1], [10, 9, 4]],
  [[2, 9, 1], [3, 10, 2], [6, 12, 2], [10, 10, 1], [11, 9, 1], [12, 8, 3]],
];
const FK_BASSPAT = [[0, 1, 2], [3, 1, 1], [6, 2, 1], [8, 1, 2], [10, 2, 1], [11, 1, 1], [14, 1.5, 1]]; // [langkah, kali root, panjang]
const FK_STAB = [2, 7, 10, 13];
function musicFunky() {
  const mood = musicMood(), night = mood === 'night', bpm = mood === 'warung' ? 138 : night ? 100 : 128, s16 = 60 / bpm / 4;
  if (music.next < AC.currentTime) music.next = AC.currentTime + 0.1;
  while (music.next < AC.currentTime + 0.5) {
    const t = music.next, st = music.step % 16, bar = Math.floor(music.step / 16) % 4, root = FK_BASS[bar], ch = FK_CHORD[bar];
    if (st === 0) music.riff = bar === 3 && Math.random() < 0.5 ? null : FK_RIFF[Math.floor(Math.random() * FK_RIFF.length)];
    const dv = night ? 0.03 : mood === 'warung' ? 0.075 : 0.06;
    // drum breakbeat
    if (!night) { if (st === 0 || st === 6 || st === 10) drum('kick', t, dv * 1.4); if (st === 4 || st === 12) drum('snare', t, dv * 1.2);
      if (st % 2 === 0) drum(st % 4 === 2 ? 'open' : 'hat', t, dv); else if (mood === 'warung') drum('hat', t, dv * 0.6);
      if (bar === 3 && st >= 12) drum('snare', t, dv * (0.5 + (st - 12) * 0.2)); // isian drum sebelum ulang
    } else { if (st === 0 || st === 10) drum('kick', t, 0.05); if (st === 4 || st === 12) drum('rim', t, 0.05); if (st % 4 === 2) drum('hat', t, 0.03); }
    // bass slap sinkopasi
    for (const [s0, m, len] of FK_BASSPAT) if (s0 === st && !(night && st % 4 !== 0)) slap(root * m, t, s16 * len * 0.9, night ? 0.05 : 0.075);
    // piano elektrik: stab akor
    if (FK_STAB.includes(st) && !(night && st !== 2)) epiano(ch, t, night ? s16 * 6 : s16 * 1.6, night ? 0.018 : 0.014);
    // melodi angklung
    if (music.riff) for (const [s0, n, len] of music.riff) if (s0 === st && !(night && Math.random() < 0.4)) angklung(amp(n), t, s16 * len, night ? 0.028 : 0.04);
    music.step++; music.next += s16;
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
  if (last) perfWatch(ts - last);
  const dt = clamp((ts - last) / 1000 || 0, 0, 0.05); last = Math.max(last, ts); now += dt;
  if (scene === 'title') musicUpdate(); // lagu intro di layar judul
  if (scene !== 'title') {
    if (ujang.dlg && hit('e', 'enter', 'escape')) { if (ujang.next) ujang.next(); else ujDialogClose(); }
    else if (hit('escape') && phone.open) phoneBack();
    else if (hit('escape') && menuOpen) closeMenu();
    else if (hit('p') && !menuOpen && !nap && !fadeTo) phoneOpen();
    else if (hit('f') && !menuOpen) menuDex();
    else if (hit('i') && !menuOpen) menuTas();
    else if (hit('n') && !menuOpen && !nap) menuNap();
    else if (hit('c') && !menuOpen && !nap && !fadeTo) photoReq = true;
    else if (hit('g') && !menuOpen && !nap && !fadeTo && !EAT && scene !== 'perahu' && scene !== 'title') menuSnack();
    if (nap) napUpdate(dt);
    rainUpdate(dt); musicUpdate();
    if (Math.floor(now * 4) !== Math.floor((now - dt) * 4)) { tutCheck(); tipsTick(); drawGuide(); storyTick(); mitraTick(); }
    if (!fadeTo && !menuOpen && !nap) cookUpdate(dt);
    if (BOARD && !fadeTo) boardUpdate(dt);
    if (EAT && !fadeTo) eatUpdate(dt);
    if (!fadeTo && !nap) {
      if (scene === 'dermaga') dermagaUpdate(dt);
      else if (scene === 'hub') hubUpdate(dt);
      else if (inResto()) warungUpdate(dt);
      else if (scene === 'perahu') fishing.update(dt);
      else if (scene === 'situ') situUpdate(dt);
      else if (scene === 'camp') campSceneUpdate(dt);
      else if (scene === 'hutan') hutanUpdate(dt);
      else if (scene === 'bedul') bedulUpdate(dt);
      else if (scene === 'kayak') kayakUpdate(dt);
      else if (scene === 'puncak') puncakUpdate(dt);
      else if (scene === 'pantai') pantaiUpdate(dt);
      else if (scene === 'sarangan') saranganUpdate(dt);
      else if (scene === 'lembur') lemburUpdate(dt);
      else if (scene === 'susur') susurUpdate(dt);
      else if (scene === 'selam') selamUpdate(dt);
      else if (scene === 'kawi') kawiUpdate(dt);
      else if (scene === 'sigura') siguraUpdate(dt);
      else if (scene === 'rumah') rumahUpdate(dt);
      ujangUpdate(dt);
    }
    ctx.setTransform(RES, 0, 0, RES, 0, 0); ctx.clearRect(0, 0, W, H);
    if (scene === 'dermaga') dermagaDraw();
    else if (scene === 'hub') hubDraw();
    else if (inResto()) warungDraw();
    else if (scene === 'perahu') fishing.draw();
    else if (scene === 'situ') situDraw();
    else if (scene === 'camp') campSceneDraw();
    else if (scene === 'hutan') hutanDraw();
    else if (scene === 'bedul') bedulDraw();
    else if (scene === 'kayak') kayakDraw();
    else if (scene === 'puncak') puncakDraw();
    else if (scene === 'pantai') pantaiDraw();
    else if (scene === 'sarangan') saranganDraw();
    else if (scene === 'lembur') lemburDraw();
    else if (scene === 'susur') susurDraw();
    else if (scene === 'selam') selamDraw();
    else if (scene === 'kawi') kawiDraw();
    else if (scene === 'sigura') siguraDraw();
    else if (scene === 'rumah') rumahDraw();
    boardDraw(); drawChill(); drawXpFx(); drawLvUp(); drawEnergyPops();
    if (nap) { drawNap(); hint(null); }
    if (menuOpen) hint(null);
    // fade transisi
    if (fadeTo) { fade += dt * 3; if (fade >= 1) { fade = 1; const cb = fadeCb; enterScene(fadeTo); fadeTo = null; if (cb) cb(); } }
    else if (fade > 0) { if (bgBusy()) { bgWait += dt; } else fade = Math.max(0, fade - dt * 3); }
    if (fade > 0) { ctx.fillStyle = `rgba(0,0,0,${fade})`; ctx.fillRect(0, 0, W, H);
      if (fade >= 1 && bgWait > 0.15) { ctx.fillStyle = '#fff'; ctx.font = '600 22px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Memuat' + '.'.repeat(1 + Math.floor(now * 3) % 3), W / 2, H / 2); ctx.textAlign = 'left'; } }
    if (!fade) bgWait = 0;
    if (photoReq) photoTake(); drawPhotoFlash(dt);
    if (Math.floor(now * 4) !== Math.floor((now - dt) * 4)) updateHUD();
    if (scene !== 'perahu' && scene !== 'title' && Math.floor(now / 10) !== Math.floor((now - dt) / 10)) save();
  } else if (loaded === total) {
    ctx.drawImage(IMG.dermaga, 0, 0, W, H);
    drawChar('walk_right', now * 8, ((now * 90) % (W + 200)) - 100, 650, 1.1);
  }
}

const SAR_MIG = { bawal: 'mujair', baung: 'lele', jelawat: 'wader', tagih: 'sidat', belida: 'tombro_kencana', jatiluhur: 'sarangan', pasar_jatiluhur: 'pasar_sarangan' };
function migrateSar(g) { // save lama: lokasi Jatiluhur diganti Telaga Sarangan (ikan & kunci lokasi ikut pindah)
  if (!g || g.sarMig) return g;
  const o = JSON.parse(JSON.stringify(g).replace(/"(bawal|baung|jelawat|tagih|belida|jatiluhur|pasar_jatiluhur)"/g, (m, k) => `"${SAR_MIG[k]}"`).replace(/"jatiOk"/g, '"sarOk"'));
  o.sarMig = true; return o;
}
function start(g) {
  g = migrateSar(g);
  const devNew = devOn() && !g.devDone; if (devNew) g.devDone = true;
  audioInit(); if (AC && AC.state === 'suspended') AC.resume();
  G = g; $('title').classList.add('hidden'); $('hud').classList.remove('hidden');
  resto.S = null; G.dishPrices = G.dishPrices || {}; G.cookQ = G.cookQ || [];
  for (const d in DISH) G.dishes[d] = G.dishes[d] || 0;
  for (const k of KAFE_DISHES) G.recipes[k] = true;           // menu Saung Seafood langsung bisa dimasak
  if (G.bahan && G.bahan.kecap === undefined) G.bahan.kecap = 4;
  G.bahan = G.bahan || { cabai: 4, bawang: 4, kemangi: 3, kunyit: 3, asam: 3, garam: 4 };
  G.recipes = G.recipes || { bakar: true, pepes: true, pindang: true, asin: true, asap: true }; // save lama: resep lama tetap
  G.recipeLv = G.recipeLv || {}; if (G.ilham === undefined) G.ilham = 2; // save lama: modal ilham
  G.upg.kacamata = G.upg.kacamata || 0;
  G.ujang = G.ujang || { f: 0, lastTalk: -1, req: null };
  if (G.scene === 'kafe') G.scene = 'pantai';
  if (G.scene === 'penyetan') G.scene = 'kawi';
  if (G.scene === 'hub' || G.scene === 'warung') { scene = 'hub'; P.x = HUB_SPOTS.warung.x; P.y = HUB_SPOTS.warung.y + 8; }
  else if (G.scene === 'situ') { scene = 'situ'; P.x = SITU.boat.x + 40; P.y = SITU.boat.y; }
  else if (G.scene === 'camp') { scene = 'camp'; P.x = 1470 * SS; P.y = 470 * SS; }
  else if (G.scene === 'pantai') { scene = 'pantai'; CAMP_PT = CAMP_SITES.pantai; P.x = 1240 * SS; P.y = 760 * SS; }
  else if (G.scene === 'kawi') { scene = 'kawi'; P.x = 280 * SS; P.y = 700 * SS; }
  else if (G.scene === 'sigura') { scene = 'sigura'; P.x = 300 * SS; P.y = 680 * SS; }
  else if (G.scene === 'rumah') { scene = 'rumah'; P.x = 856 * SS; P.y = 800 * SS; }
  else if (G.scene === 'susur') { scene = 'susur'; P.x = 120 * SS; P.y = 630 * SS; }
  else if (G.scene === 'lembur') { scene = 'lembur'; P.x = (LB_W - 90) * SS; P.y = 660 * SS; }
  else if (G.scene === 'sarangan') { scene = 'sarangan'; P.x = SAR_HALTE[0] * SS + 40; P.y = SAR_HALTE[1] * SS; }
  else if (G.scene === 'hutan' || G.scene === 'puncak') { scene = 'hutan'; CAMP_PT = CAMP_SITES.hutan; P.x = 650 * SS; P.y = 820 * SS; }
  else if (G.scene === 'bedul' || G.scene === 'kayak') { scene = 'bedul'; CAMP_PT = CAMP_SITES.bedul; P.x = 1080 * SS; P.y = 790 * SS; }
  else { scene = 'dermaga'; P.x = 300; P.y = 650; }
  if (!G.weather || G.weather.day !== G.day || !G.today || G.today.day !== G.day) rollDay();
  if (G.tut === undefined) G.tut = -1;            // save lama: tanpa tutorial
  G.stars = G.stars || starsOf(G.rep);
  if (G.lv === undefined) { // save lama: hitung level dari pencapaian, lokasi yang sudah ada tetap terbuka
    G.xp = Object.keys(G.dex || {}).length * 50 + ((G.stars || 1) - 1) * 150 + Math.max(0, G.day - 1) * 60 + (G.rep || 0) * 3; G.lv = 1;
    while (G.lv < LV_MAX && G.xp >= lvTotal(G.lv + 1)) G.lv++;
    G.unlocked = { situ: true, pantai: true }; G.lq = {};
  }
  G.unlocked = G.unlocked || {}; G.lq = G.lq || {}; lockCheck();
  if (!G.cuti) G.cuti = { start: G.day, len: CUTI_HARI }; G.msgs = G.msgs || []; G.mitra = G.mitra || {}; for (const k in G.mitra) if (G.mitra[k].active === undefined) G.mitra[k].active = true; // save lama: cuti mulai hari ini; mitra lama tetap aktif
  if (!G.perkGot) { G.perkGot = {}; for (let l = 2; l <= (G.lv || 1); l++) lvPerkGive(l); } /* save lama: hadiah level yang terlewat */
  if (G.warungOk === undefined) G.warungOk = true; /* save lama: warung sudah terbuka */
  if (G.prolog === undefined) G.prolog = !(G.tut === 0 && G.day === 1); // save lama: tanpa prolog
  if (devNew) { devAll(); G.tut = -1; G.prolog = true; setTimeout(() => toast('🛠️ <b>Mode Developer</b>: uang Rp10 juta, semua lokasi, resep, upgrade & ikan sudah terbuka. Save asli kamu tidak tersentuh.', 6000), 1500); }
  P.dir = 'right'; enterScene(scene);
  if (!G.prolog && scene === 'dermaga') { P.x = 1240; P.y = 690; P.dir = 'left'; introWalk = { pts: [[800, 672], [680, 656]], i: 0, t: 0, called: false };
    { const sd = ujSchedule().find(x => x.scene === 'dermaga' && G.minute >= x.from && G.minute < x.to); if (sd) G.minute = Math.ceil(sd.from + ujLen(sd.inP) / (UJ_SPEED / 1.2)) + 1; } /* Mang Ujang sudah tiba di dermaga */
    ujOv = { x: 592, y: 660, dir: 'r', pts: null }; } /* Bambi baru turun dari travel: jalan masuk dari kanan menuju Mang Ujang */
  setTimeout(() => todayInfo().forEach((m, i) => setTimeout(() => toast(m, 5000), i * 700)), 800);
  toast(`Halo, <b>Bambi</b>! Hari ${G.day} — ${clock(G.minute)} · <b>I</b> tas · <b>N</b> istirahat`, 3500);
}

// ---------------------------------------------------------------- boot
// semua gambar dipakai dalam format .webp (jauh lebih ringan untuk HP). Kalau file .webp belum ada — misalnya gambar baru
// ditaruh sebagai .png — otomatis dicoba versi .png-nya.
function pngFallback(im) { if (!im.src.includes('.webp') || im.dataset.png) return false; im.dataset.png = 1; im.src = im.src.replace('.webp', '.png'); return true; }
// gambar opsional (boleh belum ada): perluasan peta pantai ke kanan
const OPTIONAL_IMG = { lvup_badge: 'assets/ui/lvup_badge.webp', pantai2_siang: 'assets/bg/pantai2_siang.webp', pantai2_sore: 'assets/bg/pantai2_sore.webp', pantai2_malam: 'assets/bg/pantai2_malam.webp' };
for (const k in FISH) if (FISH[k].opt) OPTIONAL_IMG['f_' + k] = `assets/fish/${k}.webp`; // sprite asli ikan Jatiluhur (kalau sudah ada)
function loadOptional() { for (const k in OPTIONAL_IMG) { if (k.startsWith('f_')) { const im = new Image(), t = k.slice(2); im.onload = () => { im.hd = im.width / (FISH_LW[t] || 110); FISH_REAL[t] = true; IMG[k] = im; toLoad[k] = im.src; delete fishSilC[t]; }; im.onerror = () => { pngFallback(im); }; im.src = OPTIONAL_IMG[k]; continue; } const im = new Image(); im.onload = () => { IMG[k] = im; if (Object.keys(BG_ORIG).length) BG_ORIG[k] = im; }; im.onerror = () => { pngFallback(im); }; im.src = OPTIONAL_IMG[k]; } }
for (const n of ['rani', 'nirmala', 'wulan', 'dewi']) toLoad['pas_' + n] = `assets/npc/pas_${n}.webp?c3`; // calon pasangan (v3 semi-chibi gaya Mas Tejo) (blok CALON PASANGAN)
for (const t of ['siang', 'sore', 'malam']) { toLoad['sigura_' + t] = `assets/bg/sigura_${t}.webp`; for (const n of ['beli', 'renov']) toLoad[`rm_${n}_${t}`] = `assets/rumah/rumah_${n}_${t}.webp`; }
Object.assign(toLoad, { rumah_dalam: 'assets/bg/rumah_dalam.webp?r2', sg_endah: 'assets/npc/sg_endah.webp', sg_darto: 'assets/npc/sg_darto.webp', sg_lumi: 'assets/npc/sg_lumi.webp', papan_sigura: 'assets/extra/papan_sigura.webp', papan_kawi: 'assets/extra/papan_kawi.webp' });
for (const t of ['siang', 'sore', 'malam']) toLoad['kwsr_' + t] = `assets/kawi/showroom_${t}.webp?s2`; toLoad.kw_bayu = 'assets/npc/kawi_bayu.webp';
toLoad.fx_aksi = 'assets/extra/fx_aksi.webp'; toLoad.papan_buka = 'assets/extra/papan_buka.webp'; // TITIK AKSI
toLoad.kawi_rm = 'assets/bg/kawi_rm.webp'; toLoad.bambi_masak = 'assets/kawi/bambi_masak.webp'; // PENYETAN
let loaded = 0, loadDone = false; const total = Object.keys(toLoad).length, loadFail = [];
function loadFinish() { // dipanggil sekali: saat semua aset selesai, atau oleh pengaman waktu kalau ada aset yang macet
  if (loadDone) return; loadDone = true;
  fishHD(); buildTintedFish(); buildDishIcons(); warmCaches(); spritePin(); loadOptional();
  $('loading').textContent = loadFail.length ? `⚠️ ${loadFail.length} gambar gagal dimuat, game tetap bisa dimainkan` : '';
  if (load()) $('btn-continue').classList.remove('hidden');
  if (devOn()) { $('btn-new').textContent = '🛠️ Main Baru (Developer)'; $('btn-continue').textContent = '🛠️ Lanjutkan (Developer)'; }
  if ([1, 2, 3].some(i => readSlot(i))) $('btn-slots').classList.remove('hidden');
}
const loadTick = () => { $('loading').textContent = `Memuat aset... ${loaded}/${total}`; if (loaded >= total) loadFinish(); };
for (const k in toLoad) {
  const im = new Image(); let done = false;
  im.onload = () => { if (done) return; done = true; IMG[k] = im; loaded++; if (!loadDone) loadTick(); };
  im.onerror = () => { if (pngFallback(im)) return; if (done) return; done = true; loaded++; loadFail.push(toLoad[k]); console.warn('Gagal memuat', toLoad[k]); if (!loadDone) loadTick(); };
  im.src = toLoad[k];
}
// pengaman: kalau ada gambar yang tidak kunjung selesai (jaringan lambat/putus), game tetap jalan; gambar itu menyusul di belakang
setTimeout(() => { if (!loadDone && loaded >= total - 3) loadFinish(); }, 12000);
setTimeout(() => { if (!loadDone) loadFinish(); }, 30000);
// =====================================================================
//  HP BAMBI (tombol P): Simpan, Galeri Ikan, Tas, Resep, Cuaca, Peta, Pengaturan
// =====================================================================
const SLOT_KEY = i => (devOn() ? 'bambi_dev_slot_' : 'bambi_slot_') + i;
const SCENE_NAME = { sarangan: 'Telaga Sarangan', pantai: 'Pantai Ciletuh', camp: 'Area Camping Situ', dermaga: 'Dermaga Saguling', hub: 'Pasar & Warung', warung: 'Dalam Warung', situ: 'Situ Datar Buana', perahu: 'Danau' };
function readSlot(i) { try { return JSON.parse(localStorage.getItem(SLOT_KEY(i))); } catch (e) { return null; } }
function slotInfo(g) { return g ? `Hari ${g.day} · ${clock(g.minute)} · ${rp(g.money)} · ${SCENE_NAME[g.scene] || ''}` : 'Kosong'; }
function loadGame(g) {
  if (!g) return; phoneClose(); closeMenu(); g.servedToday = g.servedToday || false;
  fadeTo = null; fade = 0; nap = null; start(JSON.parse(JSON.stringify(g))); toast('📂 Simpanan dimuat', 2500);
}
// cadangan simpanan: ekspor/impor file JSON (simpan otomatis + slot)
function saveExport() {
  save(); const data = { app: 'bambi-mancing', ver: 1, at: new Date().toISOString(), auto: load(), slots: {} };
  for (let i = 1; i <= 6; i++) { const g = readSlot(i); if (g) data.slots[i] = g; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }));
  a.download = `bambi_save_hari${G.day}.json`; document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  toast('💾 Cadangan diunduh ke folder Downloads', 3000);
}
function saveImport() {
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json,application/json';
  inp.onchange = () => { const f = inp.files[0]; if (!f) return; const rd = new FileReader();
    rd.onload = () => { try {
        const d = JSON.parse(rd.result), ok = g => g && typeof g === 'object' && typeof g.day === 'number' && typeof g.money === 'number';
        if (!d || d.app !== 'bambi-mancing' || !ok(d.auto)) throw new Error('bukan file simpanan Bambi');
        if (!confirm(`Muat cadangan: Hari ${d.auto.day} · ${rp(d.auto.money)}?\nProgres sekarang akan diganti.`)) return;
        localStorage.setItem(SAVE_KEY, JSON.stringify(d.auto));
        for (const i in d.slots || {}) if (ok(d.slots[i]) && +i >= 1 && +i <= 6) localStorage.setItem(SLOT_KEY(i), JSON.stringify(d.slots[i]));
        loadGame(d.auto);
      } catch (e) { toast('⚠️ File tidak bisa dimuat: ' + e.message, 3500); } };
    rd.readAsText(f); };
  inp.click();
}
const phone = { open: false, stack: [] };
// =====================================================================
//  CERITA: Bambi pekerja kantoran kota yang cuti besar → memancing & camping jadi mata pencaharian → bermitra dengan restoran
// =====================================================================
const CUTI_HARI = 60;
const cutiLeft = () => G.cuti ? G.cuti.len - (G.day - G.cuti.start) : CUTI_HARI;
// ---- panel cerita (pembuka & akhir). Gambar opsional assets/story/<id>.webp; kalau belum ada, digambar dengan kode
const STORY_IMG = {};
function storyLoadImgs(ids) { for (const id of ids) if (!STORY_IMG[id]) { const im = new Image(); im.onload = () => { STORY_IMG[id] = im; }; im.onerror = () => { if (!pngFallback(im)) STORY_IMG[id] = false; }; im.src = `assets/story/${id}.webp`; STORY_IMG[id] = null; } }
const INTRO = [
  { id: 'intro1', bg: 'kota', text: 'Jakarta. Gedung-gedung tinggi, macet setiap pagi, dan target yang tak pernah habis.' },
  { id: 'intro2', bg: 'laptop', text: 'Bambi sudah tiga tahun hampir tiap hari lembur. Kepala penuh angka, hati terasa kosong.' },
  { id: 'intro3', bg: 'email', text: 'Suatu pagi, Bambi memberanikan diri mengajukan cuti besar.', card: { from: 'HRD', subj: 'Pengajuan Cuti Besar — DISETUJUI', body: `Cuti ${CUTI_HARI} hari mulai besok. Selamat beristirahat.` } },
  { id: 'intro4', bg: 'jalan', van: 'kanan', text: 'Bambi, arek Malang yang merantau ke Jakarta, naik travel pagi menuju Waduk Saguling, tempat ia dulu menghabiskan liburan sekolah di rumah Budhe dan belajar mancing dari Mang Ujang.' },
  { id: 'intro5', bg: 'dermaga', text: 'Satu musim untuk beristirahat… atau awal dari hidup yang baru?' },
];
function storyBG(c, p, t) { // latar panel yang digambar kode (dipakai kalau gambar panel belum ada)
  const g = c.getContext('2d'), w = c.width, h = c.height, im = STORY_IMG[p.id];
  if (im) { g.drawImage(im, 0, 0, w, h); return; }
  if (p.bg === 'jalan') { // perjalanan: panorama danau & bukit bergeser, jalan aspal, travel BABAYA melaju
    storyLoadImgs(['van_kanan', 'van_kiri']);
    const pano = IMG.pano_siang, roadY = h * 0.55;
    if (pano) { const sc = roadY / (pano.height * 0.62), dw = pano.width * sc, off = (t * 0.03) % dw; for (let x = -off; x < w; x += dw) g.drawImage(pano, 0, 0, pano.width, pano.height * 0.62, x, 0, dw, roadY); }
    else { g.fillStyle = '#8fd0ff'; g.fillRect(0, 0, w, roadY); }
    g.fillStyle = '#5b8f3a'; g.fillRect(0, roadY - 10, w, 16);                        // bahu jalan rumput
    g.fillStyle = '#3d3f47'; g.fillRect(0, roadY + 6, w, h - roadY);                  // aspal
    g.fillStyle = '#bfc3cc'; g.fillRect(0, roadY + 6, w, 4); g.fillRect(0, h - 8, w, 4);
    g.fillStyle = '#f2f2f2'; const dash = 90, ofs = (t * 0.45) % (dash * 2); for (let x = -ofs; x < w; x += dash * 2) g.fillRect(x, roadY + (h - roadY) * 0.36, dash, 7); // marka bergerak
    const van = STORY_IMG['van_' + (p.van || 'kanan')];
    if (van) { const vw = w * 0.36, vh = vw * van.height / van.width, bob = Math.abs(Math.sin(t / 90)) * 3;
      g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(w * 0.5, roadY + (h - roadY) * 0.3 + vh * 0.02, vw * 0.46, 12, 0, 0, Math.PI * 2); g.fill();
      g.drawImage(van, w * 0.5 - vw / 2, roadY + (h - roadY) * 0.3 - vh - bob, vw, vh); }
    return;
  }
  if (p.bg === 'dermaga' || p.bg === 'bus') {
    const bg = IMG[p.bg === 'dermaga' ? 'dermaga' : 'hub_siang']; if (bg) g.drawImage(bg, 0, 0, w, h);
    if (p.bg === 'bus' && IMG.bus_img) { const bw = w * 0.42, bh = bw * IMG.bus_img.height / IMG.bus_img.width, x = w * 1.1 - ((t * 0.08) % (w * 1.6)); g.drawImage(IMG.bus_img, x, h * 0.62, bw, bh); }
    g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 0, w, h); return;
  }
  // kota: gambar panorama gedung Jakarta, bergeser pelan (kalau gambarnya ada); malam/laptop/email = digelapkan
  storyLoadImgs(['kota']); const kota = STORY_IMG.kota;
  if (kota) {
    const sc = h / kota.height, dw = kota.width * sc, pan = (dw - w) * (0.5 - 0.5 * Math.cos(t / 9000));
    g.drawImage(kota, -pan, 0, dw, h);
    if (p.bg !== 'kota') { g.fillStyle = 'rgba(8,12,40,.72)'; g.fillRect(0, 0, w, h); }
  } else {
  // kota malam: gedung-gedung dengan jendela menyala
  const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#0b1026'); sky.addColorStop(1, '#2b2a4a'); g.fillStyle = sky; g.fillRect(0, 0, w, h);
  let x = -10, s = 7;
  while (x < w) { s = (s * 9301 + 49297) % 233280; const bw = 60 + (s % 90), bh = h * (0.35 + (s % 100) / 180); g.fillStyle = '#151a33'; g.fillRect(x, h - bh, bw, bh);
    for (let yy = h - bh + 12; yy < h - 10; yy += 16) for (let xx = x + 8; xx < x + bw - 8; xx += 14) { const on = ((xx * 7 + yy * 13 + s) % 5) < 2; if (on) { g.fillStyle = 'rgba(255,214,120,.75)'; g.fillRect(xx, yy, 7, 9); } }
    x += bw + 6; }
  }
  if (p.bg === 'laptop' || p.bg === 'email') {
    if (!kota) { g.fillStyle = 'rgba(8,10,22,.65)'; g.fillRect(0, 0, w, h); }
    const lx = w * 0.3, ly = h * 0.28, lw = w * 0.4, lh = h * 0.42; // laptop
    const glow = g.createRadialGradient(w / 2, h * 0.5, 10, w / 2, h * 0.5, w * 0.5); glow.addColorStop(0, 'rgba(120,170,255,.35)'); glow.addColorStop(1, 'rgba(120,170,255,0)'); g.fillStyle = glow; g.fillRect(0, 0, w, h);
    g.fillStyle = '#2a2f45'; g.fillRect(lx - 10, ly - 10, lw + 20, lh + 20); g.fillStyle = '#cfe0ff'; g.fillRect(lx, ly, lw, lh);
    g.fillStyle = '#2a2f45'; g.fillRect(lx - 40, ly + lh + 10, lw + 80, 18);
    if (p.bg === 'laptop') { g.fillStyle = '#8aa4d6'; for (let i = 0; i < 9; i++) g.fillRect(lx + 20, ly + 20 + i * 22, (lw - 40) * (0.4 + ((i * 37) % 60) / 100), 10); }
  }
}
function storyPlay(panels, done, opts = {}) {
  storyLoadImgs(panels.map(p => p.id));
  const ov = el('div', { id: 'story' }), cv2 = el('canvas', { width: 1280, height: 720 }), box = el('div', { class: 'st-text' }), card = el('div', { class: 'st-card hidden' });
  const skip = el('button', { class: 'st-skip' }, opts.skipLabel || 'Lewati ⏭'), next = el('div', { class: 'st-next' }, '▶ klik / E');
  if (opts.noSkip) skip.style.display = 'none';
  ov.append(cv2, card, box, next, skip); $('wrap').append(ov);
  let i = -1, typed = 0, full = '', t0 = performance.now(), raf = 0, finished = false;
  const show = () => {
    i++; if (i >= panels.length) return end(); const p = panels[i]; full = p.text; typed = 0; t0 = performance.now();
    if (p.card) { card.classList.remove('hidden'); card.innerHTML = `<div class="from">📧 ${p.card.from}</div><div class="subj">${p.card.subj}</div><div class="body">${p.card.body}</div>`; } else card.classList.add('hidden');
  };
  const end = () => { if (finished) return; finished = true; cancelAnimationFrame(raf); window.removeEventListener('keydown', key, true); ov.classList.add('fade'); setTimeout(() => { ov.remove(); done && done(); }, 450); };
  const adv = () => { if (typed < full.length) typed = full.length; else { sfx('pop'); show(); } };
  const key = e => { if (['e', 'E', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); e.stopPropagation(); adv(); } else if (e.key === 'Escape' && !opts.noSkip) { e.stopPropagation(); end(); } };
  const loop = () => { const t = performance.now() - t0; if (panels[i]) { storyBG(cv2, panels[i], performance.now()); typed = Math.min(full.length, Math.max(typed, Math.floor(t / 32))); box.textContent = full.slice(0, typed); } raf = requestAnimationFrame(loop); };
  ov.onclick = e => { if (e.target === skip) return; adv(); }; skip.onclick = e => { e.stopPropagation(); end(); };
  window.addEventListener('keydown', key, true); show(); loop();
}
// ---- akhir cuti: email atasan → pilihan
const USAHA_TARGET = 18; /* poin usaha minimal agar Bambi berani resign */
function usahaParts() { const dex = Object.keys(G.dex || {}).length, mitra = Object.values(G.mitra || {}).filter(m => m.active).length;
  return [['💰 Tabungan', Math.min(10, Math.floor(G.money / 200000)), 'tiap Rp200rb = 1 (maks 10)'], ['⭐ Bintang warung', (G.stars || 1) * 2, 'tiap ⭐ = 2'],
    ['🎣 Level', Math.floor((G.lv || 1) / 2), 'tiap 2 level = 1'], ['🐟 Jenis ikan', Math.floor(dex / 4), 'tiap 4 jenis = 1'],
    ['🤝 Mitra restoran', mitra * 3, 'tiap mitra aktif = 3'], ['👥 Pegawai', (G.staff || []).length, 'tiap pegawai = 1'], ['🏖️ Sampai Ciletuh', isUnlocked('pantai') ? 2 : 0, '2']]; }
function storyScore() { return usahaParts().reduce((a, p) => a + p[1], 0); }
function usahaHTML() { const s = storyScore(), ok = s >= USAHA_TARGET;
  return `<div class="ph-usaha"><b>🎯 Poin Usaha ${s} / ${USAHA_TARGET}</b> ${ok ? '✅ cukup untuk resign' : ''}<div class="bar"><i style="width:${Math.min(100, s / USAHA_TARGET * 100)}%"></i></div>`
    + usahaParts().map(p => `<div class="sub">${p[0]} <b>+${p[1]}</b> <span style="opacity:.6">(${p[2]})</span></div>`).join('') + '</div>'; }
function resignNow() { closeMenu(); G.cuti.end = 'resign'; save(); storyPlay(endingPanels('resign'), () => toast('Babak baru dimulai! 🌅 Terus kembangkan usahamu.', 4000), { skipLabel: 'Tutup ✕' }); }
function storyEnding() {
  G.cuti.asked = true; save(); const sc = storyScore(), ok = sc >= USAHA_TARGET, canExt = !G.cuti.ext;
  openMenu('📧 Email dari Pak Hendra (Atasan)', body => {
    body.append(el('div', { html: `<i>"Bambi, cuti besarmu sudah selesai. Kami tunggu di kantor Senin pagi. Proyek baru sudah menunggu."</i>` }));
    body.append(el('h3', {}, `Selama ${G.cuti.len} hari di Jawa Barat`));
    body.append(el('div', { html: usahaHTML() }));
    body.append(el('div', { class: 'sub', html: ok ? 'Usahamu sudah cukup kuat untuk jadi sandaran hidup. Pilihan ada di tanganmu.' : `Usahamu belum cukup kuat untuk resign (kurang <b>${USAHA_TARGET - sc}</b> poin).${canExt ? ' Kamu bisa minta cuti tambahan sekali.' : ' Kembali ke kantor dulu; kamu tetap bisa resign lewat HP begitu poinnya cukup.'}` }));
    body.append(el('div', { class: 'big-actions' },
      button('🏢 Kembali ke kantor', '', () => { closeMenu(); G.cuti.end = 'kantor'; save(); storyPlay(endingPanels('kantor'), () => toast(`Akhir pekan tetap milik Saguling 🎣 Kumpulkan ${USAHA_TARGET} Poin Usaha untuk resign lewat HP.`, 5000), { skipLabel: 'Tutup ✕' }); }),
      ...(canExt && !ok ? [button('📝 Minta cuti tambahan 20 hari', 'green', () => { closeMenu(); G.cuti.ext = true; G.cuti.len += 20; G.cuti.asked = false; save(); updateHUD(); toast('📧 Pak Hendra: "Baik, 20 hari lagi. Ini yang terakhir ya." 🎯 Kejar Poin Usaha-mu!', 5500); })] : []),
      button(ok ? '🎣 Mengundurkan diri — jadi pengusaha' : `🔒 Resign (butuh ${USAHA_TARGET} poin)`, 'green', resignNow, !ok)));
  });
}
function endingPanels(kind) {
  const s = storyScore();
  if (kind === 'kantor') return [
    { id: 'end_kantor1', bg: 'kota', text: 'Senin pagi. Bambi kembali duduk di meja kantor, tapi ada yang berbeda.' },
    { id: 'end_kantor2', bg: 'jalan', van: 'kanan', text: 'Setiap Jumat sore, satu kursi di travel menuju Saguling selalu terisi. Mang Ujang sudah hafal jadwalnya.' },
    { id: 'end_kantor3', bg: 'dermaga', text: '— TAMAT: "Pemancing Akhir Pekan" — (permainan berlanjut)' }];
  const tier = s >= 34 ? ['Juragan Muda Saguling–Ciletuh', 'Ikan dari kapal Bambi kini memasok warung dan saung dari Saguling sampai Ciletuh. Warga menyebutnya juragan muda.'] :
    s >= 25 ? ['Pemasok Ikan Terpercaya', 'Restoran-restoran mitra memesan ikan langsung ke Bambi setiap minggu. Usahanya tumbuh bersama mereka.'] :
    ['Hidup Sederhana yang Tenang', 'Penghasilannya belum besar, tapi setiap pagi Bambi bangun tanpa alarm, dan itu sudah cukup.'];
  return [
    { id: 'end_resign1', bg: 'email', text: 'Bambi menulis email terpanjang dalam hidupnya: surat pengunduran diri.', card: { from: 'Bambi', subj: 'Surat Pengunduran Diri', body: 'Terima kasih atas tiga tahun yang berharga. Saya memilih jalan yang membuat saya bahagia.' } },
    { id: 'end_resign2', bg: 'dermaga', text: tier[1] },
    { id: 'end_resign3', bg: 'dermaga', text: `— TAMAT: "${tier[0]}" — (permainan berlanjut)` }];
}
// ---- pesan di HP (cerita kecil dari kota)
const CONTACTS = { ibu: { name: 'Ibu', ic: '👩' }, rani: { name: 'Rani (rekan kantor)', ic: '👩‍💼' }, hendra: { name: 'Pak Hendra (Atasan)', ic: '👔' }, dadang: { name: 'Mang Dadang (Warung)', ic: '👨‍🍳' }, odo: { name: 'Abah Odo (Saung)', ic: '🧑‍🌾' }, dimas: { name: 'Kang Dimas', ic: '📷' } };
const MSGS = [
  { id: 'ibu1', from: 'ibu', when: () => true, text: 'Le, wis tekan Saguling? Ojo lali maem yo. Salam buat Mang Ujang, sama Budhe juga.' },
  { id: 'rani1', from: 'rani', when: () => G.day >= G.cuti.start + 1, text: 'Bam! Kantor sepi tanpa kamu wkwk. Kirim foto ikan dong 🐟' },
  { id: 'rani2', from: 'rani', when: () => Object.keys(G.dex || {}).length >= 3, text: 'Serius itu kamu yang mancing?? Aku jadi pengen cuti juga 😭' },
  { id: 'ibu2', from: 'ibu', when: () => (G.stars || 1) >= 2, text: 'Ibu dengar warung tempat kamu bantu makin laris. Ibu bangga, Le.' },
  { id: 'dadang0', from: 'dadang', when: () => G.day >= G.cuti.start + 5, text: `Nak Bambi, kalau mau hidup dari mancing, usahamu harus kuat dulu. Kumpulkan 🎯 ${USAHA_TARGET} Poin Usaha sebelum cuti habis (cek di HP).` },
  { id: 'hendra1', from: 'hendra', when: () => G.day >= G.cuti.start + 20, text: 'Bambi, semoga cutinya menyenangkan. Istirahat yang cukup ya, proyek Q1 menunggu.' },
  { id: 'rani3', from: 'rani', when: () => isUnlocked('pantai') && !devOn(), text: 'Ciletuh?! Itu kan geopark! Kamu sekarang influencer mancing ya 😂' },
  { id: 'ibu3', from: 'ibu', when: () => G.money >= 1000000, text: 'Kamu kirim uang ke Ibu? Walah… simpan juga buat dirimu ya, Le.' },
  { id: 'rani4', from: 'rani', when: () => (G.staff || []).length >= 1, text: 'Hah, kamu udah punya pegawai?? Bos Bambi 🫡' },
  { id: 'hendra2', from: 'hendra', when: () => cutiLeft() <= 10, text: 'Sisa cutimu tinggal 10 hari. Saya harap kamu siap kembali.' },
  { id: 'rani5', from: 'rani', when: () => cutiLeft() <= 5, text: 'Bam, jujur… kamu kelihatan jauh lebih bahagia di foto-foto itu. Pikirin baik-baik ya.' },
  { id: 'ibu4', from: 'ibu', when: () => cutiLeft() <= 3, text: 'Apa pun keputusanmu nanti, Ibu dukung. Sing penting kowe sehat lan seneng, Le.' },
];
const unreadMsgs = () => (G.msgs || []).filter(m => !m.read).length;
function storyTick() { // dicek beberapa kali per detik
  if (!G || scene === 'title' || !G.cuti) return;
  G.msgs = G.msgs || []; const have = new Set(G.msgs.map(m => m.id));
  for (const m of MSGS) if (!have.has(m.id) && m.when()) { G.msgs.push({ id: m.id, from: m.from, text: m.text, day: G.day, time: G.minute, read: false }); toast(`📩 Pesan baru dari <b>${CONTACTS[m.from].name}</b> — buka HP (P)`, 3500); sfx('bell'); break; }
  const b = $('hud-phone'); if (b) b.classList.toggle('unread', unreadMsgs() > 0);
  if (cutiLeft() <= 0 && !G.cuti.asked && !menuOpen && !resto.active && scene !== 'perahu' && !fadeTo && !nap) storyEnding();
}
// ---------------------------------------------------------------- KEMITRAAN RESTORAN: pesanan pasokan mingguan, tingkat kemitraan, berkembang bersama
const MITRA = {
  warung: { name: 'Warung Sambelan Sunda', chef: 'Mang Dadang', contact: 'dadang', venue: 'warung', ok: () => G.day >= G.cuti.start + 1,
    ask: ['Nak, minggu ini warung butuh ikan segar:', 'Permisi Nak, pelanggan nanyain lagi. Minggu ini kirim:', 'Nak, pesanan minggu ini ya:'] },
  kafe: { name: 'Saung Seafood Ciletuh', chef: 'Abah Odo', contact: 'odo', venue: 'kafe', ok: () => isUnlocked('pantai'),
    ask: ['Nak, turis lagi banyak. Abah butuh ikan laut:', 'Minggu ini Saung harus nyetok:', 'Nak, bantu Abah lagi ya, kirim:'] },
};
// misi perkenalan sebelum kerja sama (diberikan koki saat diajak ngobrol)
const MITRA_INTRO = {
  warung: { ok: f => FISH[f.type] && !FISH[f.type].laut, n: 3, need: '3 ikan danau segar (jenis apa saja)',
    offer: 'Nak, Mang Dadang butuh pemasok ikan yang bisa dipercaya. Gimana kalau kita kerja sama? Tapi dicoba dulu — bawa 3 ikan danau yang segar, Mamang mau lihat kualitasnya.',
    done: 'Wah, ikannya segar sekali! Sepakat, Nak — mulai sekarang kita mitra. Tiap minggu Mamang kirim pesanan ke HP kamu ya.' },
  kafe: { ok: f => FISH[f.type] && FISH[f.type].laut && FISH[f.type].rar !== 'Umum', n: 2, need: '2 ikan laut kelas Sedang ke atas (Kakap, Layur, Kakatua, …)',
    offer: 'Nak, turis di Saung makin banyak, Abah tidak sempat cari ikan sendiri. Kalau kamu bisa bawa 2 ikan laut yang bagus — Kakap atau Layur — kita kerja sama!',
    done: 'Bagus sekali ikan ini! Ayo kita tumbuh bersama, Nak. Pesanan Saung bakal datang ke HP kamu tiap minggu.' },
};
const mitraActive = k => !!(G.mitra && G.mitra[k] && G.mitra[k].active);
const MITRA_PTS = [0, 0, 4, 9, 15, 22]; // poin minimal untuk Lv 1..5
const MITRA_PERK = ['', 'Mitra baru', 'Harga menu +5% di tempat ini', '💡 +2 Ilham & pelanggan lebih sabar', 'Tip pelanggan +15%', '⭐ Pemasok Utama: bayaran tetap Rp50.000/hari & pelanggan lebih ramai'];
const mitraLv = k => { const m = (G.mitra || {})[k]; if (!m || !m.active) return 0; let l = 1; while (l < 5 && m.pts >= MITRA_PTS[l + 1]) l++; return l; };
const mitraVenueLv = v => v === 'kawi' ? 0 : mitraLv(v === 'kafe' ? 'kafe' : 'warung');
function mitraNewOrder(k) {
  const M = MITRA[k], m = G.mitra[k], lv = mitraLv(k);
  const pool = [...new Set(Object.keys(DISH).filter(d => dishVenue(d) === M.venue && G.recipes[d]).flatMap(d => DISH[d].fish))]
    .filter(t => FISH[t] && (k === 'kafe' ? FISH[t].laut : !FISH[t].laut) && (FISH[t].rar === 'Umum' || FISH[t].rar === 'Sedang' || (lv >= 4 && FISH[t].rar === 'Langka')));
  if (!pool.length) return;
  const types = pool.sort(() => Math.random() - 0.5).slice(0, lv >= 3 ? 3 : 2);
  const items = types.map(t => ({ type: t, n: 2 + Math.floor(lv / 2) + Math.floor(Math.random() * 2), got: 0 }));
  const reward = Math.round(items.reduce((a, it) => a + FISH[it.type].price * ((FISH[it.type].kg[0] + FISH[it.type].kg[1]) / 2) * it.n, 0) * (1.35 + lv * 0.05) / 1000) * 1000;
  m.order = { items, due: G.day + 7, reward, made: G.day };
  const txt = `${M.ask[Math.floor(Math.random() * M.ask.length)]} ${items.map(it => `${it.n} ${FISH[it.type].name}`).join(', ')}. Paling lambat Hari ${G.day + 7}. Dibayar ${rp(reward)}.`;
  G.msgs.push({ id: 'm_' + k + G.day + Math.floor(Math.random() * 1e4), from: M.contact, text: txt, day: G.day, time: G.minute, read: false });
  toast(`📩 Pesanan baru dari <b>${M.chef}</b> (${M.name}) — buka HP (P)`, 3800); sfx('bell');
}
function mitraTick() {
  if (!G || !G.cuti) return; G.mitra = G.mitra || {};
  for (const k in MITRA) {
    if (!MITRA[k].ok()) continue;
    const m = G.mitra[k]; if (!m || !m.active) continue; // kerja sama baru mulai setelah misi perkenalan dari koki
    if (m.order && G.day > m.order.due) { // lewat tenggat
      m.pts = Math.max(0, m.pts - 1); toast(`⌛ Pesanan ${MITRA[k].chef} lewat tenggat… kemitraan turun sedikit`, 3500); m.order = null; m.next = G.day + 1;
    }
    if (!m.order && G.day >= (m.next || 0)) { mitraNewOrder(k); return; }
  }
}
function mitraDeliver(k) { // kirim ikan dari cooler sesuai pesanan
  const m = G.mitra[k], o = m && m.order; if (!o) return;
  let sent = 0;
  for (const it of o.items) while (it.got < it.n) { const i = G.cooler.findIndex(f => f.type === it.type); if (i < 0) break; removeFish([i]); it.got++; sent++; }
  if (!sent) { toast('Belum ada ikan yang cocok di cooler'); return; }
  sfx('pop');
  if (o.items.every(it => it.got >= it.n)) {
    const before = mitraLv(k), early = o.due - G.day >= 3;
    G.money += o.reward; missionProgress('earn', null, o.reward); m.pts += 3 + (early ? 1 : 0); m.done++; m.order = null; m.next = G.day + 2;
    gainXp(40, 'pesanan mitra'); sfx('catch');
    toast(`🤝 Pesanan ${MITRA[k].chef} lengkap! +${rp(o.reward)}${early ? ' · tepat waktu +1 poin' : ''}`, 4000);
    const after = mitraLv(k);
    if (after > before) { if (after === 3) G.ilham = (G.ilham || 0) + 2;
      setTimeout(() => { toast(`🎉 <b>Kemitraan ${MITRA[k].name} naik ke Lv ${after}!</b> ${MITRA_PERK[after]}`, 5000); sfx('bell'); }, 1200);
      G.msgs.push({ id: 'mlv_' + k + after, from: MITRA[k].contact, text: after >= 5 ? 'Nak, sekarang kamu pemasok utama kami. Terima kasih banyak, kita tumbuh bersama!' : `Terima kasih, Nak! Usaha kita makin maju. Kemitraan kita naik ke tingkat ${after}.`, day: G.day, time: G.minute, read: false }); }
  } else toast(`📦 Terkirim ${sent} ekor. Sisa: ${o.items.filter(it => it.got < it.n).map(it => `${it.n - it.got} ${FISH[it.type].name}`).join(', ')}`, 3500);
  if (menuRefresh) menuRefresh();
}
function menuChef() { // ngobrol dengan koki: ajakan kerja sama, misi perkenalan, atau pesanan mingguan
  const k = VENUE === 'kafe' ? 'kafe' : 'warung', M = MITRA[k], I = MITRA_INTRO[k]; G.mitra = G.mitra || {};
  openMenu(`💬 ${M.chef}`, body => {
    const m = G.mitra[k]; friendHead(body, k === 'kafe' ? 'odo' : 'dadang');
    if (!M.ok()) { body.append(el('div', { html: `<i>"${k === 'kafe' ? 'Iya, Nak. Kamu dari mana?' : 'Ayo, Nak! Istirahat dulu, besok kita ngobrol lagi ya.'}"</i>` })); return; }
    if (!m || (!m.active && !m.intro)) {
      body.append(el('div', { html: `<i>"${I.offer}"</i>` }));
      body.append(el('div', { class: 'sub', html: `📜 Misi perkenalan: bawa <b>${I.need}</b>.` }));
      body.append(el('div', { class: 'big-actions' }, button('🤝 Siap, saya bawakan!', 'green', () => { G.mitra[k] = { pts: 0, done: 0, order: null, intro: true, active: false }; sfx('bell'); toast(`📜 Misi baru: bawa ${I.need} ke ${M.chef}`, 4000); menuRefresh(); })));
      return;
    }
    if (!m.active) {
      const idx = G.cooler.map((f, i) => i).filter(i => I.ok(G.cooler[i])).slice(0, I.n);
      body.append(el('div', { html: `<i>"Gimana, Nak? Sudah dapat ikannya?"</i>` }));
      body.append(el('div', { class: 'sub', html: `📜 Bawa ${I.need} · di cooler cocok: <b>${Math.min(idx.length, I.n)}/${I.n}</b>` }));
      body.append(el('div', { class: 'big-actions' }, button('🐟 Serahkan ikan', 'green', () => {
        removeFish(idx); m.active = true; m.intro = false; m.next = G.day + 1; G.money += 20000; gainXp(60, 'mitra baru'); sfx('catch');
        G.msgs = G.msgs || []; G.msgs.push({ id: 'mstart_' + k, from: M.contact, text: I.done, day: G.day, time: G.minute, read: false });
        toast(`🤝 <b>Resmi bermitra dengan ${M.name}!</b> +Rp 20.000 · pesanan mingguan mulai besok`, 5000); menuRefresh();
      }, idx.length < I.n)));
      return;
    }
    const lines = k === 'kafe' ? ['Turis suka sekali sama ikan dari kamu, Nak!', 'Abah senang, Saung makin ramai.', 'Angin laut enak ya, Nak.'] : ['Pelanggan nanyain terus ikan dari kamu, Nak!', 'Sambalnya makin enak kalau ikannya segar.', 'Terima kasih sudah bantu warung.'];
    body.append(el('div', { html: `<i>"${lines[G.day % lines.length]}"</i>` }));
    body.append(el('div', { class: 'ph-lv', html: mitraCard(k) }));
    if (m.order) body.append(el('div', { class: 'big-actions' }, button('📦 Kirim pesanan dari cooler', 'green', () => mitraDeliver(k), !m.order.items.some(it => it.got < it.n && G.cooler.some(f => f.type === it.type)))));
  });
}
function mitraRetainer() { // dipanggil tiap hari baru: Pemasok Utama dapat bayaran tetap
  for (const k in MITRA) if (mitraLv(k) >= 5) { G.money += 50000; setTimeout(() => toast(`🤝 Bayaran tetap dari ${MITRA[k].name}: +Rp 50.000`, 3500), 2600); }
}
function mitraCard(k, compact) { // ringkasan kemitraan (HP & papan menu)
  const M = MITRA[k], m = (G.mitra || {})[k], lv = mitraLv(k);
  if (!m || !m.active) { const I = MITRA_INTRO[k];
    if (!M.ok()) return `<b>🤝 ${M.name}</b><div class="sub">${k === 'kafe' ? '🔒 Terbuka setelah sampai di Pantai Ciletuh.' : '🔒 Mulai hari ke-2 cuti.'}</div>`;
    if (m && m.intro) return `<b>🤝 ${M.name}</b><div class="sub">📜 Misi dari ${M.chef}: bawa <b>${I.need}</b> lalu ngobrol lagi dengannya (${k === 'kafe' ? 'di panggangan Saung' : 'di dapur warung'}).</div>`;
    return `<b>🤝 ${M.name}</b><div class="sub">💬 Belum bermitra — ngobrol dengan <b>${M.chef}</b> ${k === 'kafe' ? 'di panggangan Saung Seafood' : 'di dapur warung'} untuk mengajak kerja sama.</div>`; }
  const a = MITRA_PTS[lv], b = MITRA_PTS[Math.min(5, lv + 1)], pct = lv >= 5 ? 100 : (m.pts - a) / (b - a) * 100, o = m.order;
  return `<b>🤝 ${M.name}</b> · ${M.chef} · <b>Lv ${lv}</b>${lv >= 5 ? ' ⭐' : ''}<div class="bar"><i style="width:${pct}%"></i></div>` +
    (o ? `<div class="sub">📦 Pesanan (tenggat Hari ${o.due}, ${rp(o.reward)}): ${o.items.map(it => `${it.got >= it.n ? '✅' : '⬜'} ${FISH[it.type].name} ${it.got}/${it.n}`).join(' · ')}</div>` : `<div class="sub">Pesanan berikutnya sebentar lagi.</div>`) +
    (compact ? '' : `<div class="sub">Keuntungan: ${MITRA_PERK.slice(2, lv + 1).join(' · ') || '— (naik ke Lv 2 untuk keuntungan pertama)'}${lv < 5 ? `<br>Berikutnya (Lv ${lv + 1}): ${MITRA_PERK[lv + 1]}` : ''}</div>`);
}
// ---------------------------------------------------------------- PENCAPAIAN / BADGE (app HP "Pencapaian")
const statOf = () => { if (!G.stat) { G.stat = {}; let a = 0, r = 0; for (const k in G.dex || {}) { if (!FISH[k]) continue; const n = G.dex[k].n || 0; a += n; if (FISH[k].rar === 'Langka' || FISH[k].rar === 'Legenda') r += n; } G.stat.any = a; G.stat.rare = r; } return G.stat; }; // simpanan lama: hitungan awal dari Galeri Ikan
function statAdd(k, n = 1) { if (!G || !k || !(n > 0)) return; const S = statOf(); S[k] = (S[k] || 0) + n; }
const dexN = f => Object.keys(G.dex || {}).filter(k => FISH[k] && (G.dex[k].n || 0) > 0 && (!f || f(FISH[k]))).length;
const BADGES = [ // id, nama, keterangan, fungsi nilai, target, hadiah Rp
  ['ikan1', 'Tarikan Pertama', 'Tangkap ikan pertamamu', () => statOf().any || 0, 1, 5000],
  ['ikan50', 'Pemancing Rajin', 'Tangkap 50 ikan', () => statOf().any || 0, 50, 20000],
  ['ikan300', 'Raja Kail', 'Tangkap 300 ikan', () => statOf().any || 0, 300, 60000],
  ['langka1', 'Mata Jeli', 'Tangkap 1 ikan langka', () => statOf().rare || 0, 1, 10000],
  ['langka25', 'Pemburu Langka', 'Tangkap 25 ikan langka atau legenda', () => statOf().rare || 0, 25, 50000],
  ['legenda', 'Sang Legenda', 'Tangkap 1 ikan legenda', () => dexN(F => F.rar === 'Legenda'), 1, 50000],
  ['jenis25', 'Ensiklopedia Ikan', 'Kumpulkan 25 jenis ikan di Galeri', () => dexN(), 25, 40000],
  ['laris50', 'Warung Laris', 'Layani 50 pelanggan puas', () => statOf().serve || 0, 50, 25000],
  ['laris300', 'Juragan Kuliner', 'Layani 300 pelanggan puas', () => statOf().serve || 0, 300, 80000],
  ['masak50', 'Tangan Dapur', 'Masak 50 porsi di warung', () => statOf().cook || 0, 50, 25000],
  ['uang', 'Sejuta Pertama', 'Kumpulkan total penghasilan Rp 1.000.000', () => statOf().earn || 0, 1000000, 50000],
  ['kemah', 'Juru Masak Kemah', 'Masak 10 kali di api unggun', () => statOf().camp || 0, 10, 20000],
  ['bintang', 'Pengamat Bintang', 'Temukan 3 rasi bintang', () => Object.keys(G.rasi || {}).length, 3, 20000],
  ['awan', 'Di Atas Awan', 'Saksikan lautan awan di Puncak Bukit', () => G.awanN || 0, 1, 20000],
  ['jelajah', 'Penjelajah Nusantara', 'Kunjungi 12 tempat berbeda', () => (statOf().visit || []).length, 12, 40000],
  ['selam', 'Anak Laut', 'Bawa pulang 20 temuan dari menyelam', () => statOf().selam || 0, 20, 30000],
  ['mutiara', 'Pemburu Mutiara', 'Temukan sebutir mutiara', () => statOf().mutiara || 0, 1, 30000],
  ['sampah', 'Pahlawan Laut', 'Pungut 10 sampah plastik dari laut', () => statOf().sampah || 0, 10, 25000],
  ['sahabat', 'Sahabat Desa', 'Akrab ❤8 / ★8 dengan satu tokoh', () => Math.max(0, ...Object.keys(FRIENDS).map(id => fHearts(id))), 8, 40000],
  ['juara', 'Juara Turnamen', 'Juara 1 turnamen mancing Sabtu', () => (G.trophies || []).length, 1, 50000],
];
for (const b of BADGES) toLoad['bd_' + b[0]] = `assets/badge/${b[0]}.webp`;
function badgeCheck() {
  if (!G || scene === 'title') return; const got = (G.badges = G.badges || {}); let n = 0;
  for (const [id, nm, , fn, tg, rw] of BADGES) { if (got[id]) continue; let v = 0; try { v = fn(); } catch (e) { continue; } if (v < tg) continue;
    got[id] = G.day; G.money += rw; n++; if (n > 3) continue;
    setTimeout(() => { sfx('level'); toast(`<img src="assets/badge/${id}.webp" style="width:44px;height:44px;vertical-align:middle;margin-right:6px">🏅 <b>Pencapaian baru: ${nm}!</b> Hadiah ${rp(rw)} · lihat di HP › Pencapaian`, 5500); }, n * 1800); }
  if (n > 3) setTimeout(() => toast(`🏅 … dan <b>${n - 3} pencapaian lain</b>! Lihat semua di HP › Pencapaian`, 5000), 4 * 1800);
  if (n) { updateHUD(); save(); }
}
setInterval(() => { try { if (!menuOpen) badgeCheck(); } catch (e) {} }, 3000);
// =====================================================================
//  CALON PASANGAN (Tahap 2, 27 Des 2026): 4 perempuan dewasa seumuran Bambi (±27 th) — Rani (rekan kantor Jakarta),
//  Teh Nirmala (guru SD Saguling), Teh Wulan (pemandu Geopark Ciletuh), Mbak Dewi (barista Kopi Pojok, Malang).
//  Keakraban ♥ 0–10 seperti teman lain, adegan ♥2/4/6/8. Kencan & lamaran = Tahap 3.
// =====================================================================
const PASANGAN = ['rani', 'nirmala', 'wulan', 'dewi'];
for (const n of PASANGAN) FEM_F.add(n);
Object.assign(FRIENDS, {
  rani:    { name: 'Rani',        ic: '👩‍💼', face: 'assets/npc/pas_rani_potret.webp', role: 'Rekan kantor dari Jakarta', where: 'Area Camping Situ, akhir pekan (setelah sering dikirimi foto)', day: 6, cand: 1, from: 'Jakarta' },
  nirmala: { name: 'Teh Nirmala', ic: '📚', face: 'assets/npc/pas_nirmala_potret.webp', role: 'Guru SD di Saguling', where: 'Dermaga Saguling, sore 15:30–18:00 (Minggu juga pagi)', day: 2, cand: 1, from: 'Saguling' },
  wulan:   { name: 'Teh Wulan',   ic: '🗺️', face: 'assets/npc/pas_wulan_potret.webp', role: 'Pemandu Geopark Ciletuh', where: 'Susur Pantai Ciletuh, dekat tebing (08:00–16:00, Senin libur)', day: 4, cand: 1, from: 'Ciletuh' },
  dewi:    { name: 'Mbak Dewi',   ic: '☕', face: 'assets/npc/pas_dewi_potret.webp', role: 'Barista Kopi Pojok, Malang', where: 'Jalan Kawi, depan Kopi Pojok (07:00–20:00, Rabu libur)', day: 3, cand: 1, from: 'Malang' },
});
Object.assign(SPK, { ra: { name: 'Rani', face: FRIENDS.rani.face }, ni: { name: 'Teh Nirmala', face: FRIENDS.nirmala.face }, wu: { name: 'Teh Wulan', face: FRIENDS.wulan.face }, de: { name: 'Mbak Dewi', face: FRIENDS.dewi.face } });
// tempat berdiri (koordinat P scene itu) + fungsi skala orang
const PAS_SPOT = {
  nirmala: { scene: 'dermaga', x: 520, y: 640, sc: y => dermagaScale(y) },
  rani:    { scene: 'camp', x: 990 * SS, y: 1085 * SS, sc: y => campScale(y) },
  wulan:   { scene: 'susur', x: 2700 * SS, y: 640 * SS, sc: y => ssScale(y) },
  dewi:    { scene: 'kawi', x: 965 * SS, y: 700 * SS, sc: y => kwScale(y) },
};
const raniCome = () => (G.raniPhoto || 0) >= 3 || G.day >= ((G.cuti && G.cuti.start) || 1) + 12;
function pasOn(id) { // sedang ada di tempatnya?
  const m = G.minute, w = dow(G.day), H = (a, b) => m >= a * 60 && m < b * 60;
  if (id === 'nirmala') return !isRaining() && (H(15.5, 18) || (w === 7 && H(8, 11)));
  if (id === 'wulan') return isUnlocked('pantai') && w !== 1 && H(8, 16) && !isRaining();
  if (id === 'dewi') return isUnlocked('kawi') && w !== 3 && H(7, 20);
  if (id === 'rani') return raniCome() && (w === 6 || w === 7) && H(9, 21);
  return false;
}
const spotOf = id => (typeof spouseSpot === 'function' && spouseSpot(id)) || PAS_SPOT[id];
const pasAt = id => !!(typeof spouseSpot === 'function' && spouseSpot(id)) || pasOn(id);
const pasHere = id => scene === spotOf(id).scene && pasAt(id);
function pasNow(id) { // untuk Peta Tokoh: [lokasi, kegiatan, aktif]
  const on = pasOn(id), w = dow(G.day);
  { const sp = spouseSpot(id); if (sp) return sp.scene === 'rumah' ? ['sigura', 'Di rumah, Jl. Sigura-gura 21', true] : [sp.scene, 'Menemani Bambi di tenda (kavling Bambi)', true]; }
  if (id === 'nirmala') return ['dermaga', on ? 'Membaca buku di tepi dermaga' : w <= 6 && G.minute >= 7 * 60 && G.minute < 13 * 60 ? 'Mengajar di SD (sore biasanya ke dermaga)' : 'Di rumah, memeriksa tugas murid', on];
  if (id === 'wulan') return ['susur', on ? 'Memandu wisatawan di tebing geopark' : w === 1 ? 'Libur, membantu ibunya menjemur ikan' : 'Pulang ke kampung nelayan', on];
  if (id === 'dewi') return ['kawi', on ? 'Meracik kopi di Kopi Pojok' : w === 3 ? 'Libur, belanja biji kopi ke Dampit' : 'Kopi Pojok sudah tutup', on];
  if (!raniCome()) return [null, 'Kerja di kantor Jakarta · kirimi foto dari HP › Album, siapa tahu dia ingin datang', false];
  return on ? ['camp', 'Berkemah akhir pekan di Area Camping Situ', true] : [null, 'Kerja di Jakarta · datang ke Situ tiap Sabtu & Minggu', false];
}
function pasDraw(sc, items, cf) { // items = daftar urut-kedalaman; tanpa items (dermaga) digambar langsung
  for (const id of PASANGAN) { const S = spotOf(id); if (S.scene !== sc || !pasAt(id) || !IMG['pas_' + id]) continue;
    const I = IMG['pas_' + id], fw = I.width / 4, tall = 96 * S.sc(S.y), k = tall / I.height, near = dist(P.x, P.y, S.x, S.y) < 120;
    const fr = near ? (now % 4 < 1.3 ? 2 : 3) : (now % 5 < 0.15 ? 1 : 0), flip = P.x < S.x - 30;
    const d = () => { shadow(S.x, S.y, tall * 0.17); ctx.save(); if (cf) ctx.filter = cf; ctx.translate(S.x, S.y); if (flip && fr !== 3) ctx.scale(-1, 1); ctx.drawImage(I, fr * fw, 0, fw, I.height, -fw * k / 2, -tall, fw * k, tall); ctx.restore();
      friendMark(id, S.x, S.y - tall, 120, FRIENDS[id].name); };
    if (items) items.push({ y: S.y, d }); else d(); }
}
function pasCheck(sc) { // dipanggil di update scene; true kalau Bambi sedang dekat salah satu calon
  for (const id of PASANGAN) { const S = spotOf(id); if (S.scene !== sc || !pasAt(id)) continue;
    if (dist(P.x, P.y, S.x, S.y) < 62) { hint(`<kbd>E</kbd> 💬 Ngobrol dengan <b>${FRIENDS[id].name}</b>${sceneReady(id) ? ' ✨' : ''}`); if (hit('e')) pasTalk(id); return true; } }
  return false;
}
const PAS_LINES = {
  rani: [['Bam! Akhirnya aku lihat sendiri tempat di foto-fotomu. Ternyata lebih bagus aslinya!', 2], ['Di Jakarta jam segini aku pasti masih rapat. Di sini? Aku lagi lihat capung. Bahagia sesederhana itu ternyata.', 1],
    ['Kamu kelihatan beda, Bam. Lebih hidup. Dulu tiap lembur mukamu kayak printer macet.', 1], ['Aku belajar bikin api unggun dari video. Hasilnya… asap doang. Ajarin dong!', 0]],
  nirmala: [['Oh, A Bambi. Punten, Teteh lagi baca. Tapi ngobrol mah boleh, sok calik di dieu.', 0], ['Murid Teteh tadi nanya, kenapa ikan teu tilelep. Teteh jawab: karena ikan pinter berenang. Hehe, padahal mah ada gelembung renangnya.', 1],
    ['Sore di Saguling teh paling geulis. Cahayanya kayak kertas buku lama.', 0], ['A Bambi teh suka baca? Teteh lagi baca novel tentang nelayan. Cocok sama Aa, nya.', 1]],
  wulan: [['Kang Bambi! Mau ikut tur? Gratis buat yang rajin mungut sampah, hehe.', 1], ['Batuan di sini umurnya puluhan juta tahun, Kang. Kita mah cuma numpang lewat sebentar.', 0],
    ['Tadi ada turis nanya, curug ini airnya dari mana. Teteh jawab: dari hati yang tulus. Mereka percaya! Hahaha.', 1], ['Kulit Teteh jadi hideung kieu gara-gara tiap hari di pantai. Tapi Teteh bangga, ini tanda kerja.', 0]],
  dewi: [['Mas Bambi! Arek Malang balik kampung, rek. Kopi tubruk Dampit, kayak biasa?', 1], ['Ojok lali, kopi sing enak iku sabar ngenteni. Kayak mancing, kan?', 0],
    ['Kemarin ada tamu minta kopi pakai susu oat, gula aren, es dikit, panas. Aku sampai bingung, iki kopi apa ramuan, hahaha.', 1], ['Ruko grafiti sebelah itu… beneran mau dijadikan rumah makan? Wah, nanti aku yang pasok kopinya ya.', 2]],
};
function pasTalk(id) {
  { const s = sceneReady(id); if (s) return scenePlay(id, s); }
  if (talkAskMaybe(id)) return;
  const first = fTalk(id), L = PAS_LINES[id], [t, f] = L[(G.day + fHearts(id)) % L.length];
  const more = fHearts(id) >= 6 ? `<div class="dlg-req">${id === 'dewi' ? '"Mampir terus ya, Mas. Kopi pojok rasanya beda kalau kamu ada."' : id === 'rani' ? '"Aku senang kamu memilih jalan ini, Bam."' : '"Hatur nuhun sudah sering nemenin, nya."'}</div>` : '';
  const wed = loveIs(id), line = wed ? { rani: 'Bam, nanti malam kita masak bareng di tenda ya. Aku yang jaga apinya, kamu yang bakar ikannya.', nirmala: 'A, jangan lupa makan siang, nya. Teteh tunggu di tenda nanti malam.', wulan: 'Kang! Hari ini angin bagus, ikan pasti banyak. Semangat, suamiku!', dewi: 'Mas, nanti malam aku bawa kopi ke tenda. Jangan pulang kemaleman, ya.' }[id] : t;
  friendChat(id, (first ? '' : '<i>(sudah ngobrol hari ini)</i> ') + line + (wed ? '' : more) + loveBekal(id), wed ? 1 : f, [...loveActs(id), ...(id === 'dewi' && pasOn('dewi') && scene === 'kawi' ? [['☕ Pesan kopi', 'green', () => kwEat('kopi')]] : [])]);
}
// hadiah kesukaan
GIFT_PREF.rani = it => it.k === 'dish' ? (['bakar', 'cumibakar', 'kakapbakar', 'lobsterbakar'].includes(it.key) ? 3 : 2) : isRare(it.key) ? 2 : 1;
GIFT_PREF.nirmala = it => it.k === 'dish' ? (['pepes', 'sayurasem', 'lalapan', 'tahutempe'].includes(it.key) ? 3 : 2) : ['nilem', 'kancra'].includes(it.key) ? 3 : it.key === 'red_devil' ? -1 : 1;
GIFT_PREF.wulan = it => it.k === 'fish' ? (FISH[it.key].laut ? (isRare(it.key) ? 3 : 2) : 1) : (DISH[it.key].venue === 'kafe' ? 3 : ['goreng', 'sambal'].includes(it.key) ? 2 : 1);
GIFT_PREF.dewi = it => it.k === 'dish' ? (['pecak', 'sambal', 'goreng', 'tongkolbalado'].includes(it.key) ? 3 : ['asin', 'pindang'].includes(it.key) ? 2 : 1) : (FISH[it.key].sar ? 2 : it.key === 'red_devil' ? -1 : 1);
Object.assign(GIFT_SAY, {
  rani: { 3: 'Hah, ini kamu yang masak?! Enak banget, Bam! Aku foto dulu buat story, eh, buat kenangan aja deh.', 2: 'Wah, makasih, Bam! Seriusan perhatian banget.', 1: 'Hehe, makasih ya. Aku bawa pulang ke Jakarta deh.', '-1': 'Eh… makasih, Bam. Tapi aku nggak tahu cara masaknya, hehe.' },
  nirmala: { 3: 'Aduh, A Bambi… ini kesukaan Teteh pisan. Kok tahu? Hatur nuhun, nya.', 2: 'Hatur nuhun, A. Nanti Teteh bagi sama ibu di rumah.', 1: 'Hatur nuhun, A Bambi.', '-1': 'Ikan ini mah hama, A… kasihan ikan lain. Tapi niatnya Teteh terima, nya.' },
  wulan: { 3: 'Wah, juara! Ini mah rezeki laut kelas satu, Kang! Teteh senang pisan!', 2: 'Seger! Nanti dibakar bareng bapak, ah.', 1: 'Makasih, Kang. Ikan darat mah jarang Teteh makan, hehe.', '-1': 'Hmm, makasih, Kang.' },
  dewi: { 3: 'Wuenak polll! Iki sambel-e pas, Mas. Kamu pancen arek Malang tulen!', 2: 'Suwun, Mas Bambi. Tak makan pas istirahat ya.', 1: 'Wah, suwun lho, Mas.', '-1': 'Waduh… Red Devil, Mas? Iku ikan nakal, hehe. Tapi suwun.' },
});
Object.assign(TALK_Q, {
  rani: [
    ['Bam, kamu nyesel nggak sih ambil cuti besar?', 0, [['Nggak sama sekali. Ini keputusan terbaikku.', 2, 'Kelihatan kok. Matamu nggak capek lagi. Aku ikut senang.', 1], ['Kadang takut juga, sih.', 2, 'Wajar, Bam. Berani takut itu juga berani, tahu.', 0], ['Ya… lumayan lah.', 0, 'Lumayan? Fotomu tiap hari senyum terus, lho.', 1]], 'rani1'],
    ['Kalau aku pindah kerja ke tempat kayak gini, aneh nggak?', 0, [['Nggak aneh. Kamu cocok kok di alam.', 2, 'Serius? Duh, jangan bikin aku kepikiran beneran ya.', 1], ['Coba dulu pas libur, Ran.', 1, 'Iya juga. Pelan-pelan, kayak kamu dulu.', 0], ['Di sini nggak ada mal, lho.', 0, 'Hahaha, justru itu bagusnya!', 1]]],
    ['Makanan apa yang paling kamu kangenin dari Jakarta?', 0, [['Nasi uduk dekat kantor.', 2, 'YA AMPUN sama! Yang sambal kacangnya banyak itu kan!', 1], ['Nggak ada, di sini lebih enak.', 1, 'Dasar pengkhianat kuliner, hahaha.', 1], ['Kopi sachet pantry.', 0, 'Itu mah bukan kangen, itu trauma, Bam.', 1]]],
  ],
  nirmala: [
    ['A Bambi teh lebih suka buku atau film?', 0, [['Buku, Teh. Imajinasinya lebih luas.', 2, 'Sami! Teteh juga. Nanti Teteh pinjamkan novel kesukaan Teteh, nya.', 1], ['Film, biar nggak ngantuk.', 0, 'Hihi, jujur pisan. Teu nanaon, A.', 1], ['Dua-duanya, tergantung suasana.', 1, 'Bijak, A. Kayak Pak Kepala Sekolah.', 0]], 'nir1'],
    ['Murid Teteh pengin jadi nelayan kayak A Bambi. Teteh harus jawab apa?', 0, [['Bilang semua kerja itu mulia kalau dijalani jujur.', 2, 'Masya Allah… itu jawaban yang Teteh cari. Hatur nuhun, A.', 1], ['Bilang sekolah dulu yang rajin.', 1, 'Leres. Ilmu dulu, baru ikan, hehe.', 0], ['Bilang jangan, capek.', 0, 'Ih, A Bambi mah… padahal Aa kelihatan bahagia.', 0]]],
    ['Kalau hujan sore-sore, A Bambi ngapain?', 0, [['Ngopi sambil dengar suara hujan.', 2, 'Romantis, nya… eh, maksud Teteh, menenangkan.', 2], ['Tetap mancing, ikan banyak!', 1, 'Hihi, dasar nelayan.', 1], ['Tidur.', 0, 'Jujur pisan, A.', 1]]],
  ],
  wulan: [
    ['Kang, berani nggak loncat dari batu karang itu ke laut?', 0, [['Berani, asal Teteh yang pandu.', 2, 'Hahaha, gombal! Tapi oke, Teteh pegang janji itu.', 2], ['Nggak, aku sayang nyawa.', 1, 'Pinter. Laut harus dihormati, Kang.', 1], ['Sekarang juga!', 0, 'Eh eh, jangan! Itu lagi pasang, bahaya!', 0]], 'wul1'],
    ['Menurut Kang Bambi, apa yang paling indah di Ciletuh?', 0, [['Matahari terbenam di balik tebing.', 2, 'Bener! Teteh nggak pernah bosan lihat itu.', 1], ['Ikannya, hehe.', 1, 'Dasar pemancing, hahaha.', 1], ['Pemandunya.', 1, '…Kang Bambi teh suka bercanda, nya. Ih.', 2]]],
    ['Kalau Teteh bikin tur khusus mancing, Kang Bambi mau bantu?', 0, [['Mau banget, bareng kita bikin.', 2, 'Deal! Kita jadi tim, nya.', 1], ['Boleh, asal dibayar ikan.', 1, 'Hahaha, gampang!', 1], ['Aku sibuk, Teh.', 0, 'Oh… nya teu nanaon.', 0]]],
  ],
  dewi: [
    ['Mas, kopi favoritmu apa? Aku mau ingat-ingat.', 0, [['Kopi tubruk Dampit, tanpa gula.', 2, 'Wah, selera arek Malang tulen! Tak catet, Mas.', 1], ['Kopi susu gula aren.', 1, 'Manis kayak orangnya. Eh, kayak minumannya maksudku.', 2], ['Apa aja, yang penting gratis.', 0, 'Hahaha, iki arek medit!', 1]], 'dew1'],
    ['Kamu kangen Malang nggak waktu kerja di Jakarta?', 0, [['Kangen banget, apalagi hawanya.', 2, 'Hawa Malang memang nggak ada lawan, rek.', 1], ['Kangen Ibu, terutama.', 2, 'Duh… Ibumu sering cerita soal kamu lho, Mas.', 1], ['Biasa aja.', 0, 'Halah, mosok?', 0]]],
    ['Kalau rumah makanmu buka, aku boleh jualan kopi di pojoknya?', 0, [['Boleh banget, kita kerja sama.', 2, 'Yes! Tumbuh bareng ya, Mas.', 1], ['Nanti kita lihat dulu.', 1, 'Oke, aku sabar kok.', 0], ['Kopiku sendiri aja.', 0, 'Yowes… semangat, Mas.', 0]]],
  ],
});
Object.assign(TALK_MEM, {
  rani1: ['Aku masih kepikiran jawabanmu soal cuti itu. Aku jadi berani ngajuin cuti juga, lho.', 'Aku inget kamu bilang takut. Lihat sekarang, kamu hebat, Bam.', 'Katanya "lumayan", tapi senyummu nggak bohong, hehe.'],
  nir1: ['Teteh bawakan novel yang Teteh janjikan. Sok dibaca, A, jangan sampai basah, nya.', 'Teteh nonton film yang Aa sebut kemarin. Lumayan, hihi.', 'Teteh jadi ingat jawaban Aa, tergantung suasana. Sekarang suasananya pas buat ngobrol.'],
  wul1: ['Teteh masih pegang janji Kang Bambi soal loncat dari karang, lho. Hahaha.', 'Kang Bambi bener, laut harus dihormati. Teteh cerita ke turis tadi.', 'Jangan nekat lagi ya, Kang. Teteh khawatir, tahu.'],
  dew1: ['Kopi tubruk Dampit tanpa gula, sudah tak siapkan. Aku inget kok, Mas.', 'Kopi susu gula aren, kayak kemarin? Hehe.', 'Hari ini gratis buatmu, arek medit. Hahaha.'],
});
const PAS_W = id => () => pasHere(id);
SCENES.rani = [
  { id: 'ra2', h: 2, title: 'Akhirnya Datang', hint: 'Rani penasaran dengan api unggun di Situ…', when: PAS_W('rani'), lines: [
    ['n', 0, 'Rani berdiri di dekat api unggun, memegang korek yang dari tadi gagal menyala.'],
    ['ra', 2, 'Bam! Tolong. Aku sudah lima belas menit di sini dan apinya cuma pamer asap.'],
    ['b', 0, 'Kayunya terlalu besar, Ran. Mulai dari ranting kecil dulu, baru tiup pelan-pelan.'],
    ['ra', 1, 'Nyala! Ya ampun, nyala! Aku merasa kayak penemu api.'],
    ['ra', 0, 'Dulu di kantor kamu yang paling sering lembur. Aku pikir kamu bakal tumbang. Ternyata kamu malah tumbuh.'],
    { ask: 'Bambi menjawab…', opts: [{ t: 'Aku cuma butuh jeda, Ran.', gain: 2, then: [['ra', 1, 'Jeda yang berani. Aku iri, tapi iri yang baik.']] }, { t: 'Kamu juga harus coba.', gain: 1, then: [['ra', 2, 'Makanya aku di sini sekarang, kan? Hehe.']] }] },
  ] },
  { id: 'ra4', h: 4, title: 'Langit Tanpa Gedung', hint: 'Rani ingin melihat bintang malam ini…', when: () => PAS_W('rani')() && G.minute >= 19 * 60, lines: [
    ['n', 0, 'Malam di Situ. Rani rebahan di atas matras, menatap langit penuh bintang.'],
    ['ra', 2, 'Bam… aku nggak pernah lihat bintang sebanyak ini. Di Jakarta yang kelihatan cuma lampu gedung.'],
    ['b', 0, 'Itu Lintang Waluku. Kata Mang Ujang, tandanya musim tanam.'],
    ['ra', 0, 'Kamu sekarang tahu nama bintang. Dulu kamu cuma tahu nama file presentasi, hahaha.'],
    ['ra', 1, 'Makasih ya, sudah sering kirim foto. Tiap fotomu masuk, rasanya kayak buka jendela.'],
  ] },
  { id: 'ra6', h: 6, title: 'Surat Pengunduran Diri', hint: 'Rani kelihatan memegang sebuah amplop…', when: PAS_W('rani'), lines: [
    ['n', 0, 'Rani memegang amplop putih. Tangannya sedikit gemetar.'],
    ['ra', 0, 'Bam, aku mau minta pendapatmu. Ada lowongan di dinas pariwisata Bandung. Gajinya lebih kecil, tapi dekat alam.'],
    ['ra', 2, 'Aku takut. Tapi tiap lihat kamu, aku jadi ingat orang boleh memilih hidup yang bikin bahagia.'],
    { ask: 'Bambi menjawab…', opts: [{ t: 'Ambil, Ran. Aku dukung.', gain: 2, then: [['ra', 1, 'Oke. Aku kirim lamarannya besok. Kalau keterima, kita jadi tetanggaan, hehe.']] }, { t: 'Pikirkan matang-matang dulu.', gain: 1, then: [['ra', 0, 'Iya. Kamu dulu juga begitu, kan? Aku pikirkan baik-baik.']] }] },
  ] },
  { id: 'ra8', h: 8, title: 'Rumah', hint: 'Rani ingin bicara berdua di tepi Situ…', when: () => PAS_W('rani')() && G.minute >= 16 * 60, reward: () => { G.hperk = G.hperk || {}; G.hperk.raniCam = 1; return '📷 Rani memberi foto kalian berdua di tepi Situ (Album).'; }, lines: [
    ['n', 0, 'Senja di tepi Situ. Air memantulkan langit jingga.'],
    ['ra', 0, 'Lamaranku diterima, Bam. Mulai bulan depan aku kerja di Bandung.'],
    ['ra', 2, 'Jujur… aku memilih Bandung bukan cuma karena alam. Tapi karena dekat dengan… tempat ini. Dengan kamu.'],
    ['b', 0, 'Ran…'],
    ['ra', 1, 'Nggak usah dijawab sekarang. Aku cuma mau kamu tahu. Rasanya lega banget, hehe.'],
  ] },
];
SCENES.nirmala = [
  { id: 'ni2', h: 2, title: 'Buku yang Basah', hint: 'Angin sore bertiup kencang di dermaga…', when: PAS_W('nirmala'), lines: [
    ['n', 0, 'Angin kencang menerbangkan selembar kertas dari buku Teh Nirmala ke arah air.'],
    ['ni', 2, 'Aduh! Itu catatan nilai murid-murid!'],
    ['n', 0, 'Bambi sigap menangkap kertas itu dengan gagang jorannya sebelum jatuh ke waduk.'],
    ['ni', 1, 'Hatur nuhun pisan, A Bambi! Kalau sampai hilang, Teteh harus menilai ulang tiga puluh murid.'],
    { ask: 'Bambi menjawab…', opts: [{ t: 'Joran ini memang serbaguna, Teh.', gain: 1, then: [['ni', 1, 'Hihi, bisa buat nangkap ikan, bisa buat nangkap rapor.']] }, { t: 'Untung anginnya ke arahku.', gain: 2, then: [['ni', 0, 'Mungkin bukan untung, A. Mungkin memang sudah jalannya.']] }] },
  ] },
  { id: 'ni4', h: 4, title: 'Kelas di Tepi Waduk', hint: 'Teh Nirmala sedang memikirkan pelajaran…', when: PAS_W('nirmala'), lines: [
    ['ni', 0, 'A, Teteh punya ide. Bagaimana kalau murid-murid belajar tentang ikan langsung di dermaga? Aa jadi guru tamunya.'],
    ['b', 0, 'Aku? Ngajar? Nanti malah muridnya ketiduran, Teh.'],
    ['ni', 1, 'Moal! Mereka pasti senang. Aa cerita saja soal ikan dan sabar menunggu.'],
    ['n', 0, 'Beberapa hari kemudian, sepuluh anak berseragam merah putih duduk di dermaga, mendengarkan Bambi dengan mata berbinar.'],
    ['ni', 1, 'Lihat, A? Mereka nggak ngantuk. Aa teh guru yang baik.'],
  ] },
  { id: 'ni6', h: 6, title: 'Kampung di Bawah Air', hint: 'Teh Nirmala menatap tengah waduk lama sekali…', when: PAS_W('nirmala'), lines: [
    ['ni', 0, 'Nenek Teteh dulu tinggal di kampung yang sekarang ada di bawah waduk. Mang Ujang juga, nya?'],
    ['ni', 0, 'Makanya Teteh suka baca di sini. Rasanya kayak menemani kampung yang tidur.'],
    ['b', 0, 'Mang Ujang pernah cerita. Katanya tiap pagi mancing di sini rasanya kayak pulang.'],
    ['ni', 2, 'Sami… Teteh juga merasa begitu. Apalagi sekarang ada yang menemani.'],
  ] },
  { id: 'ni8', h: 8, title: 'Halaman Terakhir', hint: 'Teh Nirmala selesai membaca sebuah novel…', when: PAS_W('nirmala'), reward: () => { G.hperk = G.hperk || {}; G.hperk.nirBuku = 1; return '📖 Teh Nirmala memberimu novel kesayangannya.'; }, lines: [
    ['n', 0, 'Teh Nirmala menutup bukunya pelan, matanya sedikit berkaca-kaca.'],
    ['ni', 0, 'Ceritanya selesai, A. Nelayannya akhirnya pulang dan menetap di desa yang dia cintai.'],
    ['ni', 2, 'Teteh mau tanya… A Bambi teh nanti pulang ke Malang? Atau…'],
    { ask: 'Bambi menjawab…', opts: [{ t: 'Aku belum tahu, Teh. Tapi aku senang di sini.', gain: 2, then: [['ni', 1, 'Teu nanaon. Yang penting sekarang Aa di sini. Novel ini buat Aa, nya.']] }, { t: 'Malang itu rumah, Saguling juga.', gain: 1, then: [['ni', 0, 'Dua rumah… Teteh ikut senang, A.']] }] },
  ] },
];
SCENES.wulan = [
  { id: 'wu2', h: 2, title: 'Pemandu Baru', hint: 'Teh Wulan sedang kerepotan dengan rombongan turis…', when: PAS_W('wulan'), lines: [
    ['n', 0, 'Rombongan turis berpencar ke mana-mana. Teh Wulan meniup peluit berkali-kali.'],
    ['wu', 2, 'Kang! Tolong, bantu Teteh kumpulkan bapak-bapak yang lagi foto di ujung karang itu!'],
    ['n', 0, 'Bambi membantu menggiring rombongan kembali ke jalur aman.'],
    ['wu', 1, 'Fiuh, makasih, Kang! Kang Bambi teh cocok jadi asisten pemandu. Gajinya… kelapa muda gratis, hahaha.'],
  ] },
  { id: 'wu4', h: 4, title: 'Batu yang Bercerita', hint: 'Teh Wulan ingin menunjukkan sesuatu di tebing…', when: PAS_W('wulan'), lines: [
    ['wu', 0, 'Kang, lihat garis-garis di tebing ini. Tiap lapisan itu jutaan tahun. Dulu ini dasar laut.'],
    ['b', 0, 'Jadi kita berdiri di atas bekas lautan?'],
    ['wu', 1, 'Betul! Makanya Teteh cinta kerjaan ini. Bumi teh punya cerita, tinggal kita mau dengar atau nggak.'],
    ['wu', 0, 'Bapak Teteh nelayan. Dulu Teteh pengin kerja di kota. Tapi ternyata cerita paling bagus ada di kampung sendiri.'],
  ] },
  { id: 'wu6', h: 6, title: 'Badai Sore', hint: 'Langit di atas laut mulai gelap…', when: PAS_W('wulan'), lines: [
    ['n', 0, 'Awan hitam datang tiba-tiba. Perahu bapak Teh Wulan belum kembali.'],
    ['wu', 2, 'Kang… bapak masih di laut. Biasanya jam segini sudah pulang.'],
    { ask: 'Bambi…', opts: [{ t: 'Menemani Teh Wulan menunggu di bibir pantai.', gain: 2, then: [['n', 0, 'Mereka menunggu dalam diam. Setengah jam kemudian, lampu perahu terlihat di balik ombak.'], ['wu', 1, 'Itu bapak! Alhamdulillah… Makasih sudah menemani, Kang. Teteh nggak sendirian.']] },
      { t: 'Lari minta tolong ke Mang Oyo.', gain: 1, then: [['n', 0, 'Mang Oyo menyalakan senter besar ke arah laut. Tak lama perahu itu kembali.'], ['wu', 1, 'Makasih, Kang. Cepat tanggap pisan.']] }] },
  ] },
  { id: 'wu8', h: 8, title: 'Mercusuar', hint: 'Teh Wulan mengajak naik ke dekat mercusuar sore ini…', when: () => PAS_W('wulan')() && G.minute >= 14 * 60, reward: () => { G.hperk = G.hperk || {}; G.hperk.wulTur = 1; return '🗺️ Teh Wulan memberimu peta jalur rahasia geopark.'; }, lines: [
    ['n', 0, 'Dari dekat mercusuar, seluruh Teluk Ciletuh terlihat berkilau.'],
    ['wu', 0, 'Kang, Teteh mau jujur. Tur paling seru tahun ini bukan yang bareng turis.'],
    ['wu', 2, 'Tapi yang bareng Kang Bambi. Mungut sampah, kabur dari kepiting, nunggu bapak pulang…'],
    ['wu', 1, 'Ih, Teteh jadi malu. Pokoknya… ini peta jalur rahasia. Cuma buat orang yang spesial.'],
  ] },
];
SCENES.dewi = [
  { id: 'de2', h: 2, title: 'Teman Masa Kecil', hint: 'Mbak Dewi sepertinya mengingat sesuatu…', when: PAS_W('dewi'), lines: [
    ['de', 0, 'Mas… kamu dulu sekolah di SD dekat Gang Kawi Atas, kan? Yang sering bawa joran bambu ke sekolah?'],
    ['b', 0, 'Kok tahu?'],
    ['de', 1, 'Aku adik kelasmu! Yang pernah kamu kasih ikan cupang, terus ikannya mati besoknya, hahaha.'],
    ['de', 1, 'Aku nangis seharian. Tapi aku inget kamu baik banget waktu itu.'],
    { ask: 'Bambi menjawab…', opts: [{ t: 'Maaf ya, telat dua puluh tahun.', gain: 2, then: [['de', 1, 'Hahaha, dimaafkan! Gantinya, sering-sering mampir.']] }, { t: 'Cupangnya pasti bahagia sempat jadi milikmu.', gain: 1, then: [['de', 2, 'Iki arek gombal… tapi suwun, hehe.']] }] },
  ] },
  { id: 'de4', h: 4, title: 'Biji Kopi Dampit', hint: 'Mbak Dewi sedang menyangrai kopi…', when: PAS_W('dewi'), lines: [
    ['n', 0, 'Aroma kopi sangrai memenuhi Jalan Kawi. Mbak Dewi mengaduk wajan tanah liat.'],
    ['de', 0, 'Ini biji kopi dari kebun Pakdhe di Dampit. Aku sangrai sendiri, pakai wajan warisan Mbah.'],
    ['de', 1, 'Mimpiku punya kedai kopi sendiri. Nggak usah besar, yang penting jujur rasanya.'],
    ['b', 0, 'Sama kayak aku dengan rumah makan. Mulai dari kecil.'],
    ['de', 1, 'Lho, kita satu frekuensi, Mas. Ojok-ojok jodoh… eh, maksudku, jodoh bisnis! Hahaha.'],
  ] },
  { id: 'de6', h: 6, title: 'Hujan di Jalan Kawi', hint: 'Sore ini Mbak Dewi kelihatan lelah…', when: PAS_W('dewi'), lines: [
    ['n', 0, 'Kopi Pojok sepi. Mbak Dewi duduk menatap jalan yang basah.'],
    ['de', 2, 'Mas, pemilik ruko Kopi Pojok mau naikkan sewa. Mungkin bulan depan aku harus berhenti.'],
    { ask: 'Bambi menjawab…', opts: [{ t: 'Nanti buka di rumah makanku saja, ada pojok kopi.', gain: 2, then: [['de', 1, 'Mas… serius? Aku… nggak tahu harus ngomong apa. Suwun, Mas Bambi.']] }, { t: 'Kita cari jalan keluar bareng.', gain: 1, then: [['de', 0, 'Iya. Ngomong sama kamu aja rasanya sudah ringan.']] }] },
  ] },
  { id: 'de8', h: 8, title: 'Kopi Pertama', hint: 'Mbak Dewi membuatkan racikan baru untukmu…', when: PAS_W('dewi'), reward: () => { G.hperk = G.hperk || {}; G.hperk.dewKopi = 1; return '☕ "Kopi Bambi", racikan khusus Mbak Dewi, kini ada di Kopi Pojok.'; }, lines: [
    ['de', 0, 'Mas, cobain. Ini racikan baru. Kopi Dampit, sedikit gula aren, sejumput garam laut Ciletuh.'],
    ['b', 0, '…Enak banget. Ada rasa laut, ada rasa rumah.'],
    ['de', 2, 'Namanya "Kopi Bambi". Soalnya… aku bikinnya sambil mikirin kamu.'],
    ['de', 1, 'Wis, wis, jangan dilihatin terus! Aku isin, Mas!'],
  ] },
];
// ---- HP & Menu Bambi bersatu: wajah tokoh pakai potret asli
function faceIco(src, fs, size = 28, ic = '') { return src ? `<span class="fico" style="width:${size}px;height:${size}px;background-image:url(${src});background-size:${fs === 2 ? '200%' : '300%'} auto;background-position:0 ${fs === 2 ? '8%' : '0'}"></span>` : `<span style="font-size:${Math.round(size * 0.8)}px">${ic}</span>`; }
const fFace = (id, size) => { const F = FRIENDS[id] || {}; return faceIco(F.face, F.fs, size, F.ic); };
const cFace = (k, size) => { const C = CONTACTS[k] || {}, F = FRIENDS[k]; return F ? fFace(k, size) : faceIco(k === 'ibu' ? 'assets/npc/kawi_ibu_potret.webp' : null, 3, size, C.ic); };
document.head.append(el('style', {}, '.fico{display:inline-block;vertical-align:middle;border-radius:50%;border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.35);background-color:#f3dfb4;background-repeat:no-repeat;margin-right:4px}'));
const PK_TXT = { caping: '🎩 Caping Mang Ujang — ikan cepat mendekat saat hujan', pepes: '🍃 Rahasia Pepes — harga Pepes Ikan +10%', lubuk: '🗺️ Lubuk Rahasia — ikan langka lebih sering di Saguling', warisan: '🎣 Joran Warisan — sentak lebih lama, ikan Legenda lebih sering', mitraW: '🤝 Pemilik bersama warung — harga masakan +5%', bandrek: '☕ Bandrek Ceu Euis — tip pelanggan warung +20%', lensa: '📷 Ilmu fotografer — meter santai +25% lebih cepat', fajar: '🌄 Semangat Subuh — ikan cepat mendekat sebelum 08:00', regu: '🏕️ Regu Saguling — Dimas & Sari datang kemah bersama' };
const PETA_INFO = [['dermaga', '⛵ Dermaga Saguling', 'Mancing ikan waduk & ikan langka di kedalaman. Jalan ke kanan → pasar.'],
      ['hub', '🏪 Pasar & Warung', 'Lapak Ikan Segar, Toko Bumbu & Resep, Warung Sambelan Sunda, Halte bus.'],
      ['pantai', '🏖️ Pantai Palangpang (Ciletuh)', 'Naik bus ke Pantai dari halte pasar (Rp 15.000, 40 menit, tiap 1,5 jam). Ikan laut: tongkol, kakap, kerapu… legenda: Ikan Layaran!'],
      ['sarangan', '🏔️ Telaga Sarangan (Magetan, Jawa Timur)', 'Bus antarkota dari halte pasar (Rp 45.000, 2 jam). Telaga di kaki Gunung Lawu: sate kelinci, naik kuda, perahu. Ikan: mujair, wader, lele, sidat… legenda: Tombro Kencana!'],
      ['situ', '🌿 Situ Datar Buana', 'Naik bus dari halte pasar (Rp 5.000, lihat jadwal di halte). Ikan mas & nila melimpah.'],
      ['bedul', '🐊 Hutan Bakau Bedul (Alas Purwo, Banyuwangi)', 'Bus antarkota dari halte pasar (Rp 55.000, 2,5 jam). Susur bakau naik kayak, mancing udang galah, pasang bubu, kemah di tepi sungai. Awas buaya muara! Legenda: Udang Galah Raksasa & Kepiting Bakau Raja.'],
      ['kawi', '🏠 Jalan Kawi (Malang, kampung halaman)', 'Bus antarkota dari halte pasar (Rp 50.000, 2 jam 20 menit). Ruko warna-warni, Pecel Mbok Kawi & Bakso Gendhut. Di sini Bambi membangun rumah makannya sendiri.']];
const BM_OF = { kenalan: 'teman', badge: 'badge', gallery: 'koleksi', peta: 'peta' };

// =====================================================================
//  CINTA (Tahap 3, 27 Des 2026): nembak dengan melati (♥8) → pacaran → kencan mingguan → adegan ♥10 keluarga
//  → Kalung Mutiara (Mang Oyo) + restu Ibu → lamaran → pernikahan adat (CG) → hidup bersama (tinggal di tenda dulu;
//  rumah di Jl. Sigura-gura & mobil = Tahap 4). Satu pasangan saja; hati tidak turun.
// =====================================================================
const LOVE = () => (G.love = G.love || {});
const loveIs = id => !!(G && G.love && G.love.wed && G.love.id === id);
const lovePartner = () => (G && G.love && G.love.id) || null;
const MELATI_PR = 25000, KALUNG_PR = 500000;
const LOVE_PERK = { rani: '📣 Rani mempromosikan warung: reputasi naik lebih cepat', nirmala: '📒 Nirmala merapikan pembukuan: gaji pegawai 15% lebih hemat', wulan: '🐟 Bapak Wulan mengirim 2 ikan laut segar tiap Senin', dewi: '☕ Pojok kopi Dewi: penghasilan warung +5%' };
const CONFESS = {
  rani: [['n', 0, 'Bambi menyodorkan seikat melati. Rani terdiam, lalu tertawa kecil sambil menutup mulutnya.'], ['ra', 2, 'Bam… ini maksudnya…?'], ['b', 0, 'Ran, aku suka kamu. Dari dulu di kantor, cuma aku nggak berani bilang.'], ['ra', 1, 'Kamu lambat banget, tahu nggak? Aku sampai pindah kerja ke Bandung biar dekat… Iya, Bam. Aku juga.']],
  nirmala: [['n', 0, 'Matahari sore memantul di waduk. Bambi menyerahkan melati dengan tangan sedikit gemetar.'], ['ni', 2, 'A Bambi… melati teh…'], ['b', 0, 'Teh Nirmala, aku ingin mengenal Teteh lebih serius. Boleh?'], ['ni', 1, 'Teteh… Teteh juga sudah lama berharap Aa bilang begitu. Insya Allah, nya, A.']],
  wulan: [['n', 0, 'Ombak berdebur pelan. Bambi menyodorkan melati yang sedikit layu kena angin laut.'], ['wu', 2, 'Kang?! Ini buat Teteh? Ih, kok tiba-tiba…'], ['b', 0, 'Teh Wulan, aku suka sama Teteh. Mau nggak jalan bareng, bukan sebagai pemandu dan turis?'], ['wu', 1, 'Hahaha, akhirnya! Teteh kira Kang Bambi teh nggak bakal berani. Mau, Kang. Mau pisan.']],
  dewi: [['n', 0, 'Kopi Pojok sudah sepi. Bambi meletakkan seikat melati di samping cangkir.'], ['de', 2, 'Mas… iki opo? Melati?'], ['b', 0, 'Dew, aku suka kamu. Bukan cuma kopimu, tapi kamu.'], ['de', 1, 'Duh… arek iki. Aku nunggu kamu ngomong itu dari pas kamu pulang ke Malang, Mas. Iya, aku mau.']],
};
const DATES = {
  piknik:   { name: '🧺 Piknik di tepi Situ', min: 120, en: 15, ok: () => G.minute < 17 * 60 && !isRaining(), why: 'siang hari & tidak hujan' },
  bintang:  { name: '🔭 Nonton bintang dari kemah', min: 150, en: 10, ok: () => hasGear('teleskop') && (G.minute >= 19 * 60 || G.minute < 4 * 60) && !isRaining(), why: 'punya teleskop, malam (19:00+) & cerah' },
  sarangan: { name: '🚤 Speedboat di Telaga Sarangan', min: 180, en: 5, ok: () => !!G.sarOk && G.minute < 16 * 60, why: 'sudah pernah ke Sarangan, sebelum 16:00' },
  kopi:     { name: '☕ Ngopi sore di Jalan Kawi', min: 120, en: 20, ok: () => isUnlocked('kawi') && G.minute < 21 * 60, why: 'Jalan Kawi sudah terbuka, sebelum 21:00' },
};
const DATE_FAV = { rani: 'bintang', nirmala: 'piknik', wulan: 'sarangan', dewi: 'kopi' };
const DATE_SAY = {
  rani: ['Seru juga ya, Bam. Tapi aku paling suka kalau kita lihat bintang.', 'Ini… persis yang aku impikan tiap lembur di kantor. Makasih, Bam.'],
  nirmala: ['Hatur nuhun, A. Seneng pisan. Tapi Teteh paling suka piknik yang tenang.', 'Teh hangat, buku, dan Aa di sebelah. Teteh teu butuh nanaon deui.'],
  wulan: ['Asyik, Kang! Tapi Teteh lebih suka yang bikin deg-degan, hehe.', 'WUHUUU! Lagi, Kang! Kencan paling seru sedunia!'],
  dewi: ['Suwun, Mas. Aku seneng. Tapi lebih seneng lagi kalau sambil ngopi, hehe.', 'Hujan, kopi, kamu. Wis, lengkap uripku, Mas.'],
};
const FAMILY = { // adegan ♥10 (bertemu keluarga), hanya untuk pacar
  rani: { title: 'Video Call dari Bekasi', hint: 'Rani bilang orang tuanya ingin berkenalan…', lines: [['ra', 2, 'Bam, Mama Papaku mau video call. Jangan panik ya. Senyum aja.'], ['n', 0, 'Layar HP menampilkan dua wajah ramah yang menyipitkan mata ke kamera.'], ['ra', 0, '"Oh ini toh yang suka kirim foto ikan," kata Mama Rani. "Kapan-kapan bawakan ikannya ke Bekasi ya, Nak."'], ['b', 1, 'Siap, Tante! Nanti saya bakarkan sekalian.'], ['ra', 1, 'Mereka suka kamu, Bam. Papa jarang senyum selebar itu, lho.']] },
  nirmala: { title: 'Teh Manis Ibu Nirmala', hint: 'Teh Nirmala mengajak mampir ke rumahnya…', lines: [['n', 0, 'Rumah panggung kecil di bukit dekat Saguling. Ibu Nirmala menyuguhkan teh manis dan ulen bakar.'], ['ni', 0, 'Ibu, ieu A Bambi. Nu sok nemenin Nirmala di dermaga.'], ['n', 0, 'Ibu Nirmala menatap Bambi lama, lalu tersenyum. "Nenek Nirmala dulu juga ketemu kakeknya di tepi air. Jodoh mah sok aneh, Jang."'], ['ni', 1, 'Ibu mah… Tapi Teteh lega, A. Ibu kelihatan suka sama Aa.']] },
  wulan: { title: 'Perahu Bapak', hint: 'Bapak Teh Wulan ingin mengajak Bambi melaut…', lines: [['n', 0, 'Subuh di Ciletuh. Bapak Wulan, nelayan berkulit legam, menyerahkan dayung tanpa banyak bicara.'], ['wu', 2, 'Kang, Bapak teh kalau mau kenal orang, diajak melaut dulu. Hati-hati, nya.'], ['n', 0, 'Mereka pulang membawa tongkol sekeranjang. Bapak Wulan menepuk bahu Bambi.'], ['wu', 1, '"Lumayan, bisa narik jaring," kata Bapak. Dari Bapak, itu pujian paling tinggi, Kang!']] },
  dewi: { title: 'Kebun Kopi Dampit', hint: 'Mbak Dewi mengajak ke kebun kopi Pakdhe-nya…', lines: [['n', 0, 'Lereng hijau di Dampit. Pakdhe Dewi memetik ceri kopi merah sambil bersiul.'], ['de', 0, 'Pakdhe, iki Mas Bambi. Arek Kawi Atas, anaké Bu ... sing rumah makan itu lho.'], ['n', 0, 'Pakdhe tertawa keras. "Oalah, iki to! Ibumu sering pamer soal kamu di pasar, Le!"'], ['de', 1, 'Wis, sah. Kalau Pakdhe sudah ketawa begitu, artinya kamu diterima, Mas.']] },
};
for (const id of PASANGAN) { const F = FAMILY[id]; SCENES[id].push({ id: id.slice(0, 2) + '10', h: 10, title: F.title, hint: F.hint, when: () => pasHere(id) && lovePartner() === id, lines: F.lines }); }
const SPK_OF = { rani: 'ra', nirmala: 'ni', wulan: 'wu', dewi: 'de' };
const once = fn => { let d = false; return (...a) => { if (d) return; d = true; return fn && fn(...a); }; };
function loveCG(src, title, lines, done) { done = once(done); const ov = el('div', { class: 'meal-cg' }); ov.innerHTML = `<img src="${src}" alt=""><div class="meal-title">${title}</div>`; $('wrap').append(ov); sfx('sparkle'); narrate(title, lines, () => { ov.remove(); done && done(); }); }
function loveActs(id) { // tombol tambahan di obrolan calon pasangan
  const L = LOVE(), h = fHearts(id), x8 = id.slice(0, 2) + '8', out = [];
  if (!L.id && h >= 8 && G.scenes && G.scenes[x8]) out.push([(L.melati || 0) > 0 ? '💐 Beri melati & nyatakan perasaan' : '💐 (butuh Seikat Melati)', (L.melati || 0) > 0 ? 'green' : '', () => (L.melati || 0) > 0 ? loveConfess(id) : toast('💐 Beli <b>Seikat Melati</b> dulu di Toko Bumbu (pasar) atau pos jaga kemah.', 3600)]);
  if (L.id === id && !L.engaged) {
    const wait = 7 - (G.day - (L.lastDate ?? -99)); out.push([wait > 0 ? `💑 Kencan lagi ${wait} hari lagi` : '💑 Ajak kencan', wait > 0 ? '' : 'green', () => wait > 0 ? toast('💑 Kencan seminggu sekali biar tetap istimewa.', 2600) : dateMenu(id)]);
    if (h >= 10) out.push(['💍 Lamar', 'green', () => loveProposeCheck(id)]);
  }
  return out;
}
function loveConfess(id) {
  const L = LOVE(); L.melati--; narrate('💐 Menyatakan perasaan', CONFESS[id], once(() => { L.id = id; L.since = G.day; L.lastDate = G.day - 7; fAdd(id, 3); jingle('level');
    toast(`💕 Sekarang <b>pacaran</b> dengan <b>${FRIENDS[id].name}</b>! Ajak kencan seminggu sekali. Di ${fIcS(id)}10 ada adegan keluarga, lalu siapkan lamaran.`, 6500); save(); }));
}
function dateMenu(id) {
  openMenu(`💑 Kencan dengan ${FRIENDS[id].name}`, body => {
    body.append(el('div', { class: 'sub', html: `Pilih acara kencan. Yang paling disukai ${FRIENDS[id].name} memberi ♥ lebih banyak dan kenangan bergambar.` }));
    for (const k in DATES) { const D = DATES[k], ok = D.ok(), fav = DATE_FAV[id] === k && (G.love.dateSeen || {})[k + id];
      body.append(el('div', { class: 'row' }, el('div', { class: 'grow', html: `<b>${D.name}</b>${fav ? ' 💖 favorit' : ''}<div class="sub">⏱️ ${D.min / 60} jam · ⚡ +${D.en}${ok ? '' : ` · <b>syarat:</b> ${D.why}`}</div>` }), button('Pilih', 'green', () => { closeMenu(); dateGo(id, k); }, !ok))); }
  });
}
function dateGo(id, k) {
  const L = LOVE(), D = DATES[k], fav = DATE_FAV[id] === k, s = SPK_OF[id];
  L.lastDate = G.day; (L.dateSeen = L.dateSeen || {})[k + id] = G.day; L.dates = (L.dates || 0) + 1;
  advanceTime(D.min); energyAdd(D.en); fAdd(id, fav ? 6 : 3); santaiAdd && santaiAdd(10, '💑 Kencan');
  const lines = [['n', 0, `${D.name.slice(2)} bersama ${FRIENDS[id].name}. Waktu terasa berjalan cepat.`], [s, fav ? 1 : 0, DATE_SAY[id][fav ? 1 : 0]]];
  const end = () => toast(`💑 Kencan selesai · ${fIc(id)} +${fav ? 6 : 3}${fav ? ' · kencan favoritnya!' : ''}`, 3400);
  if (fav) loveCG(`assets/cinta/kencan_${id}.webp`, `💑 ${D.name.slice(2)}`, lines, end); else narrate('💑 Kencan', lines, once(end));
  save();
}
function loveProposeCheck(id) {
  const L = LOVE(), need = [];
  if (G.day - L.since < 7) need.push(`pacaran minimal 7 hari (baru ${G.day - L.since} hari)`);
  if (!(G.scenes || {})[id.slice(0, 2) + '10']) need.push('lihat adegan keluarga (♥10)');
  if (!L.kalung) need.push('💍 Kalung Mutiara Ciletuh (pesan ke Mang Oyo di Susur Pantai: 1 mutiara + Rp 500.000)');
  if (!L.restu) need.push('🙏 restu Ibu (ngobrol dengan Ibu di Jalan Kawi)');
  if (need.length) { friendChat(id, `<i>Bambi merasa belum siap melamar. Masih perlu:</i><ul style="margin:4px 0 0 16px">${need.map(n => `<li>${n}</li>`).join('')}</ul>`, 0); return; }
  const s = SPK_OF[id];
  narrate('💍 Lamaran', [['n', 0, `Bambi membuka kotak kayu kecil. Mutiara Ciletuh berkilau di dalamnya.`], ['b', 0, `${FRIENDS[id].name.replace(/^(Teh|Mbak) /, '')}, maukah kamu menikah denganku? Hidup sederhana, mancing, kemah, masak bareng… tumbuh bersama.`],
    [s, 2, { rani: 'Bam… YA. Ya ampun, iya! Aku mau!', nirmala: 'A… Bismillah. Teteh mau, A.', wulan: 'Kang… Teteh mau! Ih, Teteh nangis, jangan lihat!', dewi: 'Mas… iyo. Aku gelem. Aku gelem banget.' }[id]]], once(() => {
    L.engaged = G.day; L.wedDay = G.day + 2; fAdd(id, 5); jingle('legenda');
    toast(`💍 <b>Lamaran diterima!</b> Pernikahan digelar <b>2 hari lagi</b> (hari ke-${L.wedDay}). Keluarga & teman-teman sedang bersiap.`, 7000); save(); }));
}
const WED_PLACE = { rani: 'taman pinus dekat Situ', nirmala: 'rumah keluarga Nirmala di Saguling', wulan: 'kampung nelayan Ciletuh, di tepi laut', dewi: 'depan Rumah Makan Bambi, Jalan Kawi' };
const WED_ADAT = { rani: 'sederhana dan modern', nirmala: 'adat Sunda, lengkap dengan siger dan untaian melati', wulan: 'adat Sunda pesisir, di bawah janur dan angin laut', dewi: 'adat Jawa Timuran, beskap hitam dan paes Malangan' };
function loveWedding() {
  const L = LOVE(), id = L.id, s = SPK_OF[id], guests = Object.keys(FRIENDS).filter(f => f !== id && !PASANGAN.includes(f) && fHearts(f) >= 5).map(f => FRIENDS[f].name);
  L.wed = G.day; menuOpen = true;
  loveCG(`assets/cinta/nikah_${id}.webp`, `💒 Pernikahan Bambi & ${FRIENDS[id].name}`, [
    ['n', 0, `Hari yang ditunggu tiba. Pernikahan digelar di ${WED_PLACE[id]}, ${WED_ADAT[id]}.`],
    ['ibu', 2, 'Le… Ibu bahagia sekali. Jaga dia baik-baik, ya. Seperti kamu menjaga api unggun: sabar dan telaten.'],
    ...(guests.length ? [['n', 0, `Yang datang memberi selamat: ${guests.join(', ')}.`]] : []),
    ...(fHearts('ujang') >= 5 ? [['u', 1, 'Nak Bambi… dulu Mamang ajari kamu pegang joran. Sekarang kamu pegang tangan istrimu. Mamang terharu.']] : []),
    [s, 1, { rani: 'Dari teman kantor yang sama-sama capek, jadi teman hidup yang sama-sama bahagia. Aku sayang kamu, Bam.', nirmala: 'Hatur nuhun sudah memilih Teteh, A. Mulai hari ini, Teteh pulang ke Aa.', wulan: 'Mulai sekarang, tur paling seru Teteh ya hidup bareng Kang Bambi!', dewi: 'Mulai hari ini, kopiku cuma buat kamu… sama pelanggan sih, hehe. Sayang kamu, Mas.' }[id]],
    ['b', 1, 'Dari healing, jadi mata pencaharian, dan sekarang… tumbuh bersama kamu.'],
  ], () => { fAdd(id, 6); gainXp(200, 'pernikahan'); G.money += 300000; updateHUD(); jingle('level');
    toast(`💍 <b>Selamat menempuh hidup baru!</b> Amplop dari tamu <b>+Rp 300.000</b>.<br>🏕️ Sementara kalian tinggal di tenda: ${FRIENDS[id].name} menemani di kavlingmu tiap malam & membawakan bekal pagi.<br>${LOVE_PERK[id]}`, 9000); save(); });
}
function loveTick() {
  if (!G || scene === 'title' || menuOpen || typeof fadeTo !== 'undefined' && fadeTo) return; const L = G.love; if (!L) return;
  if (L.wedDay && !L.wed && G.day >= L.wedDay && G.minute >= 7 * 60 && G.minute < 20 * 60) return loveWedding();
  if (L.wed && L.id === 'wulan' && dow(G.day) === 1 && L.wulDay !== G.day) { L.wulDay = G.day; let n = 0; const pool = Object.keys(FISH).filter(k => FISH[k].laut && FISH[k].rar !== 'Legenda');
    for (let i = 0; i < 2 && G.cooler.length < coolerMax(); i++) { const k = pool[Math.floor(Math.random() * pool.length)], [a, b] = FISH[k].kg; G.cooler.push({ type: k, kg: +(a + Math.random() * (b - a) * 0.7).toFixed(2) }); n++; }
    if (n) toast(`🐟 Kiriman Senin dari Bapak Wulan: <b>${n} ikan laut segar</b> masuk cooler!`, 4500); }
}
setInterval(loveTick, 2000);
// pasangan menemani di kavling tenda Bambi tiap malam (sebelum punya rumah)
function spouseSpot(id) {
  if (!loveIs(id)) return null; const C = campState(), m = G.minute;
  if (homeOwn() && !(C.tent && scene === (C.tent.site || 'camp'))) { if (!(m >= 18 * 60 || m < 8 * 60)) return null; const [hx, hy] = spouseHomeSpot(); return { scene: 'rumah', x: hx * SS, y: hy * SS, sc: y => rmScale(y) * 1.12 }; }
  if (!C.tent || !(m >= 18 * 60 || m < 7 * 60)) return null; const site = C.tent.site || 'camp', S = CAMP_SITES[site], sp = S && S.spots.find(q => q.id === C.tent.spot); if (!sp) return null;
  const B = sp.big; return { scene: site, x: (B ? B.cx - B.rx * 0.62 : sp.x - 70) * SS, y: (B ? B.cy + B.ry * 0.45 : sp.y + 60) * SS, sc: y => campScale(y) };
}
function loveBekal(id) { const L = LOVE(); if (!loveIs(id) || L.bekal === G.day) return ''; L.bekal = G.day; energyAdd(25); return `<div class="dlg-req">🍱 ${FRIENDS[id].name} membawakan bekal · ⚡ +25</div>`; }

// =====================================================================
//  JALAN SIGURA-GURA & RUMAH BAMBI (Tahap 4A, 27 Des 2026). Jalan perumahan di Malang (foto Street View pemilik):
//  deretan kaki lima (rujak, Nasi Uduk Bu Lumi, Sego Contong), rumah klasik no. 21 DIJUAL, gapura RW 08 + pos satpam.
//  Angkot dari Jalan Kawi. Beli rumah (tunai / cicil) dari Bu Endah → pasangan pindah dari tenda ke rumah.
// =====================================================================
Object.assign(BG_SETS, { sigura: /^sigura_/, rumah: /^rumah_dalam$/ });
Object.assign(LOCNAME, { sigura: 'Malang · Jalan Sigura-gura', rumah: 'Malang · Rumah Bambi (Jl. Sigura-gura 21)' });
Object.assign(PLACE_NAME, { sigura: 'Jalan Sigura-gura, Malang', rumah: 'Rumah Bambi' });
LOOK_REGION.sigura = 'sarangan';
Object.assign(SPK, { en: { name: 'Bu Endah', face: 'assets/npc/sg_endah_potret.webp' }, dt: { name: 'Pak Darto (satpam RW 08)', face: 'assets/npc/sg_darto_potret.webp' }, lm: { name: 'Bu Lumi', face: 'assets/npc/sg_lumi_potret.webp' } });
PETA_INFO.push(['sigura', '🏡 Jalan Sigura-gura (Malang)', 'Naik angkot dari ujung kanan Jalan Kawi (Rp 5.000, 15 menit, 05:00–21:00). Nasi Uduk Bu Lumi, Sego Contong, gapura RW 08, dan rumah klasik no. 21 yang dijual.']);
const SG_W = 3529; let sgCam = 0;
const sgWW = () => SG_W * SS, sgScale = y => kwScale(y);
const sgStand = (x, y) => { const ix = x / SS, iy = y / SS; return ix > 16 && ix < SG_W - 16 && iy > 632 && iy < 735; };
const SG_RUMAH = { x: 1449, y: 473, w: 662, h: 142, cx: 1777 };
const SG_NPC = { endah: [1640, 668], darto: [3110, 660], lumi: [470, 662] };
const SG_SHOP = { uduk: [470, 662], contong: [745, 662], rujak: [170, 662], kelontong: [3430, 664] };
const HOME_PR = 3000000, HOME_DP = 750000, HOME_CICIL = 25000, HOME_DAYS = 100;
const RENOV = [ // [kunci, nama, biaya, keterangan]
  ['taman', '🌺 Cat ulang & taman depan', 400000, 'Pagar dicat, taman bunga di halaman. Rumah terlihat dicintai.'],
  ['dapur', '🍳 Dapur lengkap', 350000, 'Kompor baru & rak bumbu: masak di rumah memulihkan ⚡ lebih banyak.'],
  ['tamu', '🛏️ Kamar tamu', 500000, 'Ibu bisa menginap: tiap Minggu Ibu berkunjung dan membawakan oleh-oleh.'],
  ['lemari', '🏆 Lemari koleksi', 300000, 'Memajang piala, ikan legenda, dan foto perjalanan.'],
];
const homeState = () => (G.home = G.home || { own: false, renov: {} });
const homeOwn = () => !!(G && G.home && G.home.own);
const renovOk = k => { const R = homeState().renov || {}; return R[k] != null && G.day >= R[k]; };
const angHide = () => !!(ANG && ANG.gone);

// ---- angkot Kawi ⇄ Sigura-gura (angkot datang, Bambi naik, angkot pergi)
let ANG = null;
const ANG_FARE = 5000, ANG_MIN = 15;
function menuAngkot(from) {
  const to = from === 'kawi' ? 'sigura' : 'kawi', nm = to === 'sigura' ? 'Jalan Sigura-gura' : 'Jalan Kawi', run = G.minute >= 5 * 60 && G.minute < 21 * 60;
  openMenu('🚐 Angkot Malang', body => {
    body.append(el('div', { class: 'row' }, el('img', { src: 'assets/kawi/v_angkot.webp', style: 'width:96px;height:56px;object-fit:cover;object-position:0 50%' }), el('div', { class: 'grow', html: `<b>Angkot biru ke ${nm}</b><div class="sub">💰 ${rp(ANG_FARE)} · ⏱️ ${ANG_MIN} menit · lewat tiap beberapa menit, 05:00–21:00</div>` })));
    { const d = driveBtn(); if (d) body.append(d); }
    const btn = [];
    if (run && G.money >= ANG_FARE) btn.push(button(`🚐 Naik angkot (${rp(ANG_FARE)})`, 'green', () => { closeMenu(); angStart(to, false); }));
    else if (run && !(G.utang > 0)) btn.push(button(`🙏 Naik dulu, ${rp(ANG_FARE)} dibayar nanti`, 'orange', () => { closeMenu(); angStart(to, true); }));
    if (!run) body.append(el('div', { class: 'sub', html: '🌙 Angkot sudah tidak lewat jam segini.' }));
    btn.push(button('🚶 Jalan kaki (40 menit, ⚡ −4)', '', () => { closeMenu(); goto(to, () => { advanceTime(40); energyAdd(-4, true); angArrive(to); toast(`🚶 Jalan kaki ke ${nm}. Lumayan, sambil lihat-lihat kota Malang.`, 3200); }); }));
    btn.push(button('Tutup', 'orange', closeMenu)); body.append(el('div', { class: 'big-actions' }, ...btn));
  });
}
function angArrive(sc) { if (sc === 'sigura') { P.x = 150 * SS; P.y = 700 * SS; P.dir = 'right'; } else { P.x = 3330 * SS; P.y = 720 * SS; P.dir = 'left'; } }
function angStart(to, bon) {
  if (bon) { G.utang = (G.utang || 0) + ANG_FARE; toast(`🧾 Sopir angkot: <i>"Wis, gampang, Mas. Bayar besok ae."</i> (utang ${rp(ANG_FARE)})`, 3600); } else { G.money -= ANG_FARE; updateHUD(); }
  const dir = scene === 'kawi' ? -1 : 1, ww = scene === 'kawi' ? KW_W : SG_W, stop = clamp(P.x / SS + (dir > 0 ? -150 : 150), 200, ww - 200);
  ANG = { to, sc: scene, dir, x: dir > 0 ? P.x / SS - 1400 : P.x / SS + 1400, stop, y: 768, ph: 'in', t: 0, v: 280, k: 'angkot', gone: false }; ANG.ph2 = 0;
  if (dir < 0) ANG.y = 885;
  menuOpen = true; toast('🚐 Angkot datang… (E untuk lewati)', 2000);
}
function angUpdate(dt) {
  const A = ANG; if (!A) return false; if (scene !== A.sc) { ANG = null; menuOpen = false; return false; }
  A.t += dt; const fin = () => { ANG = null; menuOpen = false; energyAdd(-1, true); goto(A.to, () => { advanceTime(ANG_MIN); angArrive(A.to); toast(`🚐 Turun di ${A.to === 'sigura' ? 'Jalan Sigura-gura' : 'Jalan Kawi'}. Matur suwun, Pak Sopir!`, 2800); }); };
  if (hit('e') || A.t > 20) return fin(), true;
  if (A.ph === 'in') { const left = (A.stop - A.x) * A.dir; A.v = 60 + clamp(left / 300, 0, 1) * 300; A.x += A.v * dt * A.dir; if (left <= 0) { A.x = A.stop; A.ph = 'stop'; A.w = 0; sfx('bell', 0.5); } }
  else if (A.ph === 'stop') { A.w += dt; const door = (A.x + (A.dir > 0 ? 75 : -75)) * SS, gy = (A.y - 60) * SS, dx = door - P.x, dy = gy - P.y, d = Math.hypot(dx, dy);
    if (!A.gone) { P.moving = d > 4; if (P.moving) { const st = Math.min(d, 190 * dt); P.x += dx / d * st; P.y += dy / d * st; P.t += dt * 8; P.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'); } else if (A.w > 0.4) { A.gone = true; A.gw = A.w; sfx('stepwood'); } }
    else if (A.w - A.gw > 0.9) { A.ph = 'out'; A.v = 40; } }
  else { A.v = Math.min(420, A.v + 300 * dt); A.x += A.v * dt * A.dir; if (Math.abs(A.x - A.stop) > 1500) fin(); }
  return true;
}
function angDraw(items, cf, cam) { if (ANG && ANG.sc === scene) kwVehicle(ANG, items, cf, cam); }

// ---- tokoh: Bu Endah (penjual rumah), Pak Darto (satpam), Bu Lumi (nasi uduk)
function sgTalk(lines, onEnd) { narrate('🏡 Jalan Sigura-gura', lines, onEnd); }
function homeCanBuy() { return !!(G.love && G.love.wed) || kawiState().st >= 5; }
function sgEndahTalk() {
  const H = homeState();
  if (H.own) return sgTalk([['en', 1, ['Rumahnya kelihatan makin hidup, Mas. Saya tenang rumah itu jatuh ke orang yang tepat.', 'Kamboja di depan itu saya tanam waktu anak saya lahir. Tolong dirawat, nggih.'][G.day % 2]]]);
  const offer = () => openMenu('🏡 Rumah Klasik No. 21, Jl. Sigura-gura', body => {
    body.append(el('div', { class: 'row' }, el('img', { src: 'assets/npc/sg_endah_potret.webp', style: 'width:72px;height:72px;object-fit:cover;object-position:0 0' }), el('div', { class: 'grow', html: '<b>Rumah klasik satu lantai, genteng merah, pintu kayu melengkung.</b><div class="sub">Dua kamar, dapur, teras, halaman kecil dengan pohon kamboja. Dekat warung, aman (satpam RW 08), ada angkot ke Jalan Kawi.</div>' })));
    if (!homeCanBuy()) { body.append(el('div', { class: 'dlg-req', html: '🔒 Bu Endah ingin menjual ke orang yang usahanya sudah mapan: <b>resmikan Rumah Makan Jalan Kawi</b> atau <b>menikah</b> dulu.' })); body.append(el('div', { class: 'big-actions' }, button('Tutup', 'orange', closeMenu))); return; }
    body.append(el('div', { class: 'row', html: `<div class="grow"><b>💵 Tunai</b> — ${rp(HOME_PR)}<div class="sub">Lunas hari ini.</div></div>` }), el('div', { class: 'row', html: `<div class="grow"><b>🧾 Cicil</b> — uang muka ${rp(HOME_DP)}, lalu ${rp(HOME_CICIL)}/hari selama ${HOME_DAYS} hari<div class="sub">Dipotong otomatis tiap pagi. Kalau uang kurang, dicatat dan dibayar begitu ada uang (tidak disita).</div></div>` }));
    body.append(el('div', { class: 'big-actions' }, button(`💵 Bayar tunai`, 'green', () => homeBuy('tunai'), G.money < HOME_PR), button(`🧾 Cicil (DP ${rp(HOME_DP)})`, 'green', () => homeBuy('cicil'), G.money < HOME_DP), button('Nanti dulu', 'orange', closeMenu)));
  });
  if (!H.endah) { H.endah = true; return sgTalk([
    ['en', 0, 'Monggo, Mas. Lagi lihat-lihat rumah saya, nggih? Yang ada tulisan DIJUAL itu.'],
    ['b', 0, 'Iya, Bu. Rumahnya cantik sekali. Pintunya melengkung, gentengnya merah… kayak rumah zaman Belanda.'],
    ['en', 1, 'Dibangun tahun 1950-an, Mas. Almarhum suami saya yang merawat. Sekarang saya mau ikut anak ke Surabaya, jadi rumah ini cari pemilik baru.'],
    ['en', 0, 'Saya nggak mau jual ke sembarang orang. Maunya ke keluarga muda yang mau merawat. Tiga juta saja, Mas. Boleh dicicil.'],
  ], offer); }
  sgTalk([['en', 0, ['Kalau sudah mantap, rumahnya menunggu, Mas.', 'Sore-sore enak duduk di teras, lihat anak-anak main layangan.'][G.day % 2]]], offer);
}
function homeBuy(plan) {
  const H = homeState(), n = plan === 'tunai' ? HOME_PR : HOME_DP; if (!kwPay(n)) return; closeMenu();
  H.own = true; H.day = G.day; H.plan = plan; H.left = plan === 'cicil' ? HOME_DAYS : 0; H.payDay = G.day; H.debt = 0; gainXp(120, 'membeli rumah');
  const L = G.love || {}, sp = L.wed ? FRIENDS[L.id].name : null;
  sgTalk([['en', 1, 'Alhamdulillah. Rumah ini sudah dapat jodohnya.'], ['b', 1, 'Terima kasih, Bu Endah. Saya janji merawatnya baik-baik.']], () =>
    loveCG('assets/rumah/kunci.webp', '🔑 Rumah Pertama Bambi', [
      ['en', 2, 'Ini kuncinya, Mas. Kunci besar pintu depan, yang kecil pintu dapur. Jangan lupa siram kambojanya, nggih.'],
      ['ibu', 2, 'Le… Ibu dulu cuma bisa mimpi punya rumah begini. Sekarang anak Ibu punya. Ibu bangga sekali.'],
      ...(sp ? [[SPK_OF[L.id], 1, { rani: 'Bam, akhirnya kita nggak tidur di tenda lagi! Tapi… kemah sesekali tetap ya, hehe.', nirmala: 'A, rumah ini teh hangat pisan. Teteh mau tanam melati di depan, nya.', wulan: 'Kang! Ada jendela besar! Teteh mau pasang foto laut Ciletuh di dinding!', dewi: 'Mas… dapurnya ada! Aku mau taruh mesin kopi kecil di pojok. Rumah kita, Mas.' }[L.id]]] : []),
      ['b', 1, sp ? 'Dari tenda kecil di tepi Situ… sampai rumah ini. Pelan-pelan, tapi kita sampai.' : 'Rumah sendiri di kota kelahiran. Dari healing, jadi mata pencaharian, sekarang punya tempat pulang.'],
    ], () => { jingle('level'); toast(`🏡 <b>Rumah Jl. Sigura-gura 21 milik Bambi!</b>${plan === 'cicil' ? ` Cicilan ${rp(HOME_CICIL)}/hari × ${HOME_DAYS} hari.` : ''}<br>🛏️ Masuk lewat pagar: tidur, masak, sarapan${sp ? `. ${sp} pindah dari tenda ke rumah` : ''}.`, 7500); save(); }));
}
function sgDartoTalk() {
  const H = homeState(), night = G.minute >= 21 * 60 || G.minute < 4 * 60;
  if (!H.darto) { H.darto = true; return sgTalk([['dt', 2, 'Sugeng rawuh, Mas! Darto, satpam RW 08. Wajah baru ya? Ngontrak atau mau beli rumah Bu Endah?'], ['b', 0, 'Lagi lihat-lihat, Pak. Saya Bambi, asli Kawi Atas.'], ['dt', 1, 'Lho, arek Kawi! Tonggo dhewe iki. Tenang, Mas, di sini aman. Tiap malam saya ronda, kentongan saya bunyikan.']]); }
  sgTalk([['dt', night ? 0 : 1, night ? ['Ronda dulu, Mas. Tidur yang nyenyak, saya jaga.', 'Malam-malam begini kucing kampung yang paling ramai, hehe.'][G.day % 2] : ['Siang, Mas Bambi! Angkotnya barusan lewat, tunggu sebentar lagi pasti ada.', 'Nasi uduk Bu Lumi itu langganan saya tiap habis ronda, Mas. Josss.', 'Anak-anak sini suka main layangan sore. Hati-hati kabel, saya sering teriak-teriak.'][G.day % 3]]]);
}
function sgEat(k) {
  const M = { uduk: ['🍚 Nasi Uduk Bu Lumi', 'Nasi uduk, ayam goreng, telur, sambal kacang, kerupuk', 12000, 30, 'Gurih santannya pas, sambalnya pedas manis.'],
    contong: ['🍙 Sego Contong', 'Nasi bungkus kerucut daun pisang + lauk', 8000, 20, 'Murah, kenyang, khas Malang.'],
    rujak: ['🍍 Rujak Buah', 'Rujak buah segar sambal gula merah', 7000, 12, 'Segar! Bikin melek di siang yang panas.'],
    kelontong: ['🛒 Warung Kelontong', 'Kopi sachet & roti', 5000, 8, 'Kopi sachet hangat dan roti sobek.'] }[k];
  const T = homeState(); if (T.eatDay !== G.day) { T.eatDay = G.day; T.ate = []; }
  openMenu(M[0], body => {
    body.append(el('div', { html: `<b>${M[1]}</b><div class="sub">${M[4]}</div><div class="dlg-req">💰 ${rp(M[2])} · ⚡ +${M[3]}</div>` }));
    body.append(el('div', { class: 'big-actions' }, button('🍽️ Beli & makan', 'green', () => { if (T.ate.includes(k)) { toast('😋 Sudah dari sini tadi. Besok lagi, ya!', 2400); return; } if (!kwPay(M[2])) return; T.ate.push(k); closeMenu(); advanceTime(20); energyAdd(M[3]); sfx('pop');
      if (k === 'uduk') sgTalk([['lm', 1, ['Monggo, Mas, nasi uduknya masih anget! Sambelnya tak tambahi.', 'Langganan baru! Besok mampir lagi, nggih.', 'Mas Bambi yang beli rumah Bu Endah itu, to? Tetangga baru!'][homeOwn() ? 2 : G.day % 2]]]); }), button('Lain kali', 'orange', closeMenu)));
  });
}

// ---- cicilan rumah (otomatis tiap hari) & kunjungan Ibu (kamar tamu)
function homeTick() {
  if (!G || scene === 'title') return; const H = G.home; if (!H || !H.own) return;
  if (H.left > 0 && H.payDay !== G.day) { H.payDay = G.day; H.left--; if (G.money >= HOME_CICIL) { G.money -= HOME_CICIL; updateHUD(); toast(`🏡 Cicilan rumah ${rp(HOME_CICIL)} terbayar · sisa ${H.left} hari${H.left ? '' : ' · <b>LUNAS!</b> 🎉'}`, 3000); } else { H.debt = (H.debt || 0) + HOME_CICIL; toast(`🏡 Uang belum cukup untuk cicilan hari ini. Dicatat ${rp(H.debt)}, dibayar otomatis nanti.`, 3600); } }
  if (H.debt > 0 && G.money >= H.debt + 20000 && !menuOpen) { G.money -= H.debt; toast(`🏡 Tunggakan cicilan ${rp(H.debt)} lunas.`, 2800); H.debt = 0; updateHUD(); }
}
setInterval(homeTick, 2500);
const ibuVisit = () => homeOwn() && renovOk('tamu') && dow(G.day) === 0 && G.minute >= 9 * 60 && G.minute < 17 * 60;

// ---- area luar: Jalan Sigura-gura
const SG = { cars: [], carT: 1, peds: [] }, SG_OPT = { where: 'sigura', lanes: [768, 885, 922], pedY: 648, quiet: true };
const SWAY_SIGURA = [[150, 0, 900, 440, 'bottom', 2.0], [900, 0, 1120, 300, 'bottom', 1.6], [1412, 190, 1700, 470, 'bottom', 1.8], [2180, 0, 2560, 500, 'bottom', 1.8], [2470, 0, 2740, 300, 'bottom', 2.6], [2880, 0, 3140, 300, 'bottom', 2.6], [3060, 0, 3330, 340, 'bottom', 1.6]];
const SG_GLOW = [[340, 450, 600, 640], [620, 470, 870, 640], [3110, 400, 3260, 560], [3370, 380, 3529, 630]];
function siguraUpdate(dt) {
  if (!G.siguraSeen) G.siguraSeen = G.day;
  ambientUpdate(dt, 'sigura'); windUpdate(dt, 'leaf'); kwLifeUpdate(dt, SG, SG_OPT);
  if (angUpdate(dt)) return;
  if (menuOpen) return;
  walkUpdate(dt, 170, sgStand, sgScale);
  advanceTime(dt * 1.2);
  const H = homeState(), ix = P.x / SS, near = (p, r = 62) => dist(P.x, P.y, p[0] * SS, p[1] * SS) < r, m = G.minute;
  if (ix < 230) { hint('<kbd>E</kbd> 🚐 Angkot ke <b>Jalan Kawi</b>'); if (hit('e')) menuAngkot('sigura'); return; }
  if (pasCheck('sigura')) return;
  if (!H.own && m >= 7 * 60 && m < 17 * 60 && near(SG_NPC.endah)) { hint('<kbd>E</kbd> 💬 Ngobrol dengan <b>Bu Endah</b> (pemilik rumah no. 21)'); if (hit('e')) sgEndahTalk(); return; }
  if (sgDartoOn() && near(sgDartoPos(), 70)) { hint('<kbd>E</kbd> 💬 Ngobrol dengan <b>Pak Darto</b> (satpam RW 08)'); if (hit('e')) sgDartoTalk(); return; }
  if (Math.abs(ix - SG_RUMAH.cx) < 95 && P.y / SS < 700) { hint(H.own ? '<kbd>E</kbd> 🏡 Masuk rumah · <kbd>R</kbd> renovasi' : '<kbd>E</kbd> 🏡 Lihat rumah no. 21 (DIJUAL)'); if (hit('e')) { if (H.own) goto('rumah', () => { P.x = 856 * SS; P.y = 820 * SS; P.dir = 'up'; }); else sgEndahTalk(); } else if (H.own && hit('r')) menuRenov(); return; }
  for (const k in SG_SHOP) { const open = k === 'uduk' ? (m >= 5.5 * 60 && m < 10 * 60) || (m >= 17 * 60 && m < 21.5 * 60) : k === 'contong' ? m >= 16 * 60 && m < 23 * 60 : k === 'rujak' ? m >= 10 * 60 && m < 17 * 60 : m >= 6 * 60 && m < 22 * 60;
    if (open && near(SG_SHOP[k], 66)) { hint(`<kbd>E</kbd> 🍽️ ${{ uduk: 'Nasi Uduk Bu Lumi', contong: 'Sego Contong', rujak: 'Rujak buah', kelontong: 'Warung kelontong' }[k]}`); if (hit('e')) sgEat(k); return; } }
  hint(null);
}
const sgLumiOn = () => (G.minute >= 5.5 * 60 && G.minute < 10 * 60) || (G.minute >= 17 * 60 && G.minute < 21.5 * 60);
const sgDartoOn = () => G.minute >= 7 * 60 && G.minute < 18 * 60 || G.minute >= 21 * 60 || G.minute < 3 * 60;
function sgDartoPos() { const m = G.minute; if (m >= 21 * 60 || m < 3 * 60) { const ph = (now * 0.018) % 2, u = ph < 1 ? ph : 2 - ph; return [1100 + u * 2000, 668]; } return SG_NPC.darto; }
function siguraDraw() {
  const HS = homeState(), t = tod(), m = G.minute;
  { const tg = clamp(P.x - W / 2, 0, sgWW() - W); sgCam = Math.abs(tg - sgCam) > 400 ? tg : sgCam + (tg - sgCam) * 0.12; }
  ctx.save(); ctx.translate(-Math.round(sgCam * RES) / RES, 0);
  { const a = sgCam / SS; drawTOD('sigura_siang', 'sigura_sore', 'sigura_malam', a, 0, W / SS, 941, sgCam, 0, W, H);
    const v0 = a - 40, v1 = a + W / SS + 40, rg = []; for (const r of SWAY_SIGURA) { const x0 = Math.max(r[0], v0), x1 = Math.min(r[2], v1); if (x1 > x0) rg.push([x0, r[1], x1, r[3], r[4], r[5]]); }
    drawSway(['sigura_siang', 'sigura_sore', 'sigura_malam'], SS, rg); }
  if (HS.own) { const n = renovOk('taman') ? 'renov' : 'beli', R = SG_RUMAH; for (const [tt, al] of [['siang', 1], ['sore', t.malam < 1 ? t.sore : 0], ['malam', t.malam]]) { const im = IMG[`rm_${n}_${tt}`]; if (!im || al <= 0) continue; ctx.globalAlpha = al; ctx.drawImage(im, R.x * SS, R.y * SS, R.w * SS, R.h * SS); } ctx.globalAlpha = 1; }
  if (t.malam > 0.2) { ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const glows = [...SG_GLOW.filter((g, i) => i > 1 || (i === 0 ? sgLumiOn() : m < 23 * 60)), ...(HS.own ? [[1590, 330, 1960, 520]] : [])];
    for (const [x0, y0, x1, y1] of glows) { const cx = (x0 + x1) / 2 * SS, cy = (y0 + y1) / 2 * SS, r = (x1 - x0) * 0.62 * SS; if (cx + r < sgCam || cx - r > sgCam + W) continue;
      ctx.globalAlpha = 0.3 * t.malam * (0.94 + Math.sin(now * 3 + x0) * 0.06); const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, r); g.addColorStop(0, 'rgba(255,190,110,1)'); g.addColorStop(1, 'rgba(255,190,110,0)'); ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2); }
    for (const lx of [52, 1360, 2153, 3341]) { const x = lx * SS, y = 120 * SS; if (x < sgCam - 200 || x > sgCam + W + 200) continue; ctx.globalAlpha = 0.5 * t.malam; let g = ctx.createRadialGradient(x, y, 2, x, y, 40); g.addColorStop(0, 'rgba(255,245,210,1)'); g.addColorStop(1, 'rgba(255,245,210,0)'); ctx.fillStyle = g; ctx.fillRect(x - 40, y - 40, 80, 80);
      ctx.globalAlpha = 0.15 * t.malam; g = ctx.createRadialGradient(x, 670 * SS, 4, x, 670 * SS, 170); g.addColorStop(0, 'rgba(255,230,170,1)'); g.addColorStop(1, 'rgba(255,230,170,0)'); ctx.fillStyle = g; ctx.fillRect(x - 170, 500 * SS, 340, 340); }
    ctx.restore(); }
  if (IMG.fx_asap && sgLumiOn()) { const x = 520 * SS, y = 545 * SS, f = Math.floor(now * 6) % 4; ctx.save(); ctx.globalAlpha = 0.32; ctx.drawImage(IMG.fx_asap, f * 128, 0, 128, 128, x - 15, y - 30 - Math.sin(now) * 2, 30, 30); ctx.restore(); }
  signPost(115 * SS, 668 * SS, 'kawi');
  const items = [], cf = charFilter();
  for (const c of SG.cars) kwVehicle(c, items, cf, sgCam);
  angDraw(items, cf, sgCam); carParked('sigura', items, cf, sgCam); actDraw('sigura', items);
  for (const p of SG.peds) { const ws = WALKSHEET[p.look]; if (!ws || !IMG[ws[0]]) continue; const x = p.x * SS, y = p.y * SS; if (x < sgCam - 60 || x > sgCam + W + 60) continue;
    const tall = 112 * sgScale(y) * 0.9, kk = tall / 184, row = p.dir > 0 ? 2 : 1, fr = Math.floor(now * 6 + p.ph) % 4;
    items.push({ y, d: () => { shadow(x, y, tall * 0.16); ctx.save(); if (cf) ctx.filter = cf; ctx.drawImage(IMG[ws[0]], (row * 4 + fr) * 112, 0, 112, 184, x - 56 * kk, y - 184 * kk, 112 * kk, 184 * kk); ctx.restore(); } }); }
  const nearP = p => dist(P.x, P.y, p[0] * SS, p[1] * SS) < 110, blink = o => (now + o) % 4 < 0.15 ? 1 : 0;
  if (!HS.own && m >= 7 * 60 && m < 17 * 60) kwNpc('sg_endah', ...SG_NPC.endah, 116, nearP(SG_NPC.endah) ? (now % 3 < 1.4 ? 2 : 3) : blink(0.4), false, cf, items, 'Bu Endah', nearP(SG_NPC.endah));
  if (sgLumiOn()) kwNpc('sg_lumi', ...SG_NPC.lumi, 118, nearP(SG_NPC.lumi) ? (now % 3 < 1.4 ? 2 : 3) : blink(1.1), false, cf, items, 'Bu Lumi', nearP(SG_NPC.lumi));
  if (sgDartoOn()) { const dp = sgDartoPos(), patrol = m >= 21 * 60 || m < 3 * 60; kwNpc('sg_darto', ...dp, 124, patrol ? 3 : nearP(dp) ? (now % 3 < 1.4 ? 2 : 0) : blink(2.2), patrol && Math.floor(now * 0.018) % 2 === 1, cf, items, 'Pak Darto', nearP(dp));
    if (patrol && Math.floor(now * 0.7) !== SG.tok && dist(P.x, P.y, dp[0] * SS, dp[1] * SS) < 700) { SG.tok = Math.floor(now * 0.7); if (SG.tok % 6 === 0) sfx('stepwood', 0.6); } }
  pasDraw('sigura', items, cf);
  if (!angHide()) items.push({ y: P.y, d: () => drawPlayer(sgScale(P.y)) });
  items.sort((a, b) => a.y - b.y).forEach(i => i.d());
  if (!HS.own && !HS.endah && m >= 7 * 60 && m < 17 * 60) label('🏡 Rumah klasik no. 21 dijual', SG_RUMAH.cx * SS, 150 * SS + Math.sin(now * 3) * 2, 11, '#ffe9b8');
  if (HS.own) label('🏡 Rumah Bambi', SG_RUMAH.cx * SS, 150 * SS, 11, '#ffe9b8');
  ctx.restore();
  drawWind(); drawRain();
}

// ---- dalam rumah
const RM_BLOCK = [[0, 0, 1672, 397], [637, 0, 945, 485], [1012, 0, 1672, 510], [265, 422, 590, 682], [0, 0, 270, 690], [1520, 0, 1672, 560]];
const rmStand = (x, y) => { const ix = x / SS, iy = y / SS; if (ix < 20 || ix > 1650 || iy > 935) return false; if (iy > 790 && (ix < 745 || ix > 965)) return false; return !RM_BLOCK.some(b => ix > b[0] && ix < b[2] && iy > b[1] && iy < b[3]); };
const rmScale = y => 1.114 + (y / SS - 506) * 0.00042;
const RM_PT = { dapur: [384, 422], meja: [797, 506], kasur: [1295, 530], lemari: [1447, 540], sofa: [637, 591], pintu: [856, 880] };
function spouseHomeSpot() { const m = G.minute; return m >= 6 * 60 && m < 8 * 60 ? [451, 420] : m >= 22 * 60 || m < 6 * 60 ? [1185, 540] : [721, 523]; }
function rumahUpdate(dt) {
  if (menuOpen) return;
  walkUpdate(dt, 150, rmStand, rmScale);
  advanceTime(dt * 1.2);
  const H = homeState(), L = G.love || {}, near = (p, r = 80) => dist(P.x, P.y, p[0] * SS, p[1] * SS) < r, m = G.minute;
  if (P.y / SS > 870) { hint('<kbd>E</kbd> 🚪 Keluar ke Jalan Sigura-gura'); if (hit('e')) goto('sigura', () => { P.x = SG_RUMAH.cx * SS; P.y = 690 * SS; P.dir = 'down'; }); return; }
  if (pasCheck('rumah')) return;
  if (ibuVisit() && near([654, 641], 90)) { hint('<kbd>E</kbd> 💬 Ngobrol dengan <b>Ibu</b> (berkunjung hari Minggu)'); if (hit('e')) rmIbuTalk(); return; }
  if (near(RM_PT.kasur, 95)) { hint('<kbd>E</kbd> 🛏️ Tidur / istirahat'); if (hit('e')) rmBed(); return; }
  if (near(RM_PT.dapur, 95)) { hint('<kbd>E</kbd> 🍳 Masak di dapur'); if (hit('e')) rmCook(); return; }
  if (near(RM_PT.meja, 90)) { const ok = L.wed && m >= 6 * 60 && m < 9.5 * 60 && H.sarapan !== G.day; hint(ok ? `<kbd>E</kbd> 🍳 Sarapan bareng <b>${FRIENDS[L.id].name}</b>` : '<kbd>E</kbd> 🪑 Duduk di meja makan'); if (hit('e')) rmMeja(); return; }
  if (near(RM_PT.lemari, 80)) { hint(renovOk('lemari') ? '<kbd>E</kbd> 🏆 Lemari koleksi' : '<kbd>E</kbd> 🚪 Lemari'); if (hit('e')) rmLemari(); return; }
  hint(null);
}
function rumahDraw() {
  const t = tod(); ctx.drawImage(IMG.rumah_dalam, 0, 0, W, H);
  if (t.malam > 0 || t.sore > 0) { ctx.save(); ctx.fillStyle = `rgba(20,24,60,${0.38 * t.malam + 0.1 * t.sore * (1 - t.malam)})`; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'lighter';
    for (const [lx, ly, r] of [[563, 175, 127], [994, 175, 127], [1214, 175, 127], [1104, 276, 101], [797, 321, 219]]) { ctx.globalAlpha = 0.34 * Math.max(t.malam, t.sore * 0.4) * (0.95 + Math.sin(now * 4 + lx) * 0.05); const g = ctx.createRadialGradient(lx * SS, ly * SS, 2, lx * SS, ly * SS, r * SS); g.addColorStop(0, 'rgba(255,200,120,1)'); g.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = g; ctx.fillRect((lx - r) * SS, (ly - r) * SS, r * 2 * SS, r * 2 * SS); }
    ctx.restore(); }
  if (homeState().cookT > now && IMG.fx_asap) { const f = Math.floor(now * 6) % 4; ctx.save(); ctx.globalAlpha = 0.45; ctx.drawImage(IMG.fx_asap, f * 128, 0, 128, 128, 270 * SS, 228 * SS - Math.sin(now) * 3, 36, 36); ctx.restore(); }
  const items = [];
  if (ibuVisit()) kwNpc('kw_ibu', 654, 641, 140, dist(P.x, P.y, 654 * SS, 641 * SS) < 140 ? (now % 3 < 1.4 ? 2 : 0) : ((now % 4) < 0.15 ? 1 : 0), false, null, items, 'Ibu', dist(P.x, P.y, 654 * SS, 641 * SS) < 140);
  pasDraw('rumah', items, null); actDraw('rumah', items);
  items.push({ y: P.y, d: () => drawPlayer(rmScale(P.y)) });
  items.sort((a, b) => a.y - b.y).forEach(i => i.d());
  if (renovOk('lemari')) { const n = (G.trophies || []).length + Object.keys(G.badges || {}).length; label(`🏆 ${n}`, 1472 * SS, 169 * SS, 11, '#ffe9b8'); }
}
function rmBed() {
  const night = G.minute >= 19 * 60 || G.minute < 4 * 60;
  openMenu('🛏️ Kamar Bambi', body => {
    body.append(el('div', { class: 'sub', html: `Kasur empuk di rumah sendiri. Tidur di rumah: ⚡ penuh + 😌 bangun segar (mancing sedikit lebih beruntung).${G.love && G.love.wed ? ` ${FRIENDS[G.love.id].name} menyiapkan sarapan.` : ''}` }));
    const b = [button('💤 Istirahat sebentar', '', () => { closeMenu(); setTimeout(menuNap, 40); })];
    if (night) b.unshift(button('🌙 Tidur sampai pagi', 'green', () => { closeMenu(); homeSleep(); })); else body.append(el('div', { class: 'sub' }, 'Tidur malam bisa mulai jam 19:00.'));
    b.push(button('Tutup', 'orange', closeMenu)); body.append(el('div', { class: 'big-actions' }, ...b));
  });
}
function homeSleep() {
  G.day++; G.minute = 6 * 60; G.servedToday = false; resto.S = null; rollDay(); G.energy = 100;
  G.buff = G.buff || {}; G.buff.segar = Math.max(G.buff.segar || 0, G.day); setTimeout(() => gainXp(10, 'tidur di rumah'), 1200);
  const L = G.love || {};
  toast(`☀️ Hari ${G.day} — bangun di rumah sendiri.${L.wed ? ` ${FRIENDS[L.id].name}: <i>"Pagi! Sarapan sudah siap di meja."</i>` : ''}`, 4500); setTimeout(() => todayInfo().forEach((m, i) => setTimeout(() => toast(m, 5000), i * 700)), 900);
  goto('rumah', () => { P.x = 1295 * SS; P.y = 545 * SS; P.dir = 'down'; });
}
function rmMeja() {
  const H = homeState(), L = G.love || {}, m = G.minute;
  if (L.wed && m >= 6 * 60 && m < 9.5 * 60 && H.sarapan !== G.day) { H.sarapan = G.day; advanceTime(25); energyAdd(30); fAdd(L.id, 1); santaiAdd(8, '🍳 Sarapan bareng');
    return narrate('🍳 Sarapan di rumah', [['n', 0, 'Nasi hangat, telur dadar, sambal, dan teh manis. Matahari pagi masuk lewat jendela hijau.'], [SPK_OF[L.id], 1, { rani: 'Makan yang banyak, Bam. Mancing itu olahraga, tahu.', nirmala: 'Bismillah. Hari ini Teteh ngajar sampai siang, Aa hati-hati di jalan, nya.', wulan: 'Habis ini Teteh pulang ke Ciletuh dulu, Kang. Bawa oleh-oleh ikan ya nanti!', dewi: 'Kopi pertama hari ini buat kamu, Mas. Rahasia: biji Dampit sangrai sendiri.' }[L.id]]], () => toast(`🍳 Sarapan bareng · ⚡ +30 · ${fIc(L.id)} +1`, 2800)); }
  advanceTime(10); santaiAdd(3, '🪑 Duduk sebentar'); toast('🪑 Duduk sebentar di meja makan, menikmati rumah sendiri.', 2400);
}
function rmCook() {
  const H = homeState(), L = G.love || {}, wed = L.wed && spouseSpot(L.id) && spouseSpot(L.id).scene === 'rumah', bonus = renovOk('dapur') ? 12 : 0;
  if (H.cook === G.day) { toast('🍳 Sudah masak hari ini. Dapurnya sudah bersih lagi.', 2400); return; }
  const fi = G.cooler.length ? G.cooler.reduce((b, f, i) => f.kg < G.cooler[b].kg ? i : b, 0) : -1;
  openMenu('🍳 Dapur Rumah', body => {
    body.append(el('div', { class: 'sub', html: `${fi >= 0 ? `Pakai 1 ikan terkecil dari cooler (<b>${FISH[G.cooler[fi].type].name}</b> ${G.cooler[fi].kg} kg).` : 'Cooler kosong: masak nasi, sayur & telur saja.'}${renovOk('dapur') ? ' Dapur lengkap: ⚡ +12.' : ''}` }));
    body.append(el('div', { class: 'big-actions' }, button(wed ? `👩‍🍳 Masak bareng ${FRIENDS[L.id].name}` : '🍳 Masak sendiri', 'green', () => { closeMenu(); H.cook = G.day; H.cookT = now + 6; if (fi >= 0) G.cooler.splice(fi, 1); advanceTime(45); sfx('sizzle');
      const en = (fi >= 0 ? 26 : 16) + bonus + (wed ? 6 : 0); energyAdd(en); santaiAdd(wed ? 14 : 8, '🍳 Masak di rumah'); if (wed) fAdd(L.id, 1);
      toast(`🍳 ${wed ? `Masak bareng ${FRIENDS[L.id].name}. Dapur penuh tawa dan wangi bawang.` : 'Masak sendiri di dapur rumah.'} · ⚡ +${en}${wed ? ` · ${fIc(L.id)} +1` : ''}`, 3400); save(); }), button('Nanti', 'orange', closeMenu)));
  });
}
function rmLemari() {
  if (!renovOk('lemari')) { toast('🚪 Lemari baju. Kemeja kantor lama Bambi masih tergantung, rasanya sudah lama sekali.', 3200); return; }
  const tr = (G.trophies || []).length, lg = Object.keys(G.dex || {}).filter(k => FISH[k] && FISH[k].rar === 'Legenda').length, bd = Object.keys(G.badges || {}).length;
  openMenu('🏆 Lemari Koleksi', body => {
    body.append(el('div', { html: `<div class="row"><div class="grow">🏆 Piala turnamen: <b>${tr}</b></div></div><div class="row"><div class="grow">🐉 Ikan legenda tertangkap: <b>${lg}</b></div></div><div class="row"><div class="grow">🏅 Pencapaian: <b>${bd}</b> / ${BADGES.length}</div></div><div class="row"><div class="grow">🐚 Koleksi pantai: <b>${Object.values(G.koleksi || {}).reduce((a, b) => a + b, 0)}</b></div></div>` }));
    body.append(el('div', { class: 'big-actions' }, button('📖 Buka Koleksi', 'green', () => { closeMenu(); bmOpen('koleksi'); }), button('Tutup', 'orange', closeMenu)));
  });
}
function rmIbuTalk() {
  const H = homeState(); if (H.ibuDay === G.day) return kwTalk([['ibu', 0, 'Ibu istirahat dulu ya, Le. Kamar tamunya nyaman.']]);
  H.ibuDay = G.day; const gifts = [['bahan', 'sekantong bumbu dapur', () => { for (const k in G.bahan) G.bahan[k] += 2; }], ['uang', 'amplop Rp 30.000 "buat bensin"', () => { G.money += 30000; updateHUD(); }], ['kue', 'rantang kue lumpur', () => energyAdd(25)]], g = gifts[G.day % 3];
  kwTalk([['ibu', 1, ['Le, Ibu bawakan oleh-oleh. Rumahmu makin rapi saja.', 'Ibu tidur nyenyak di sini, Le. Kayak di rumah Mbah dulu.', 'Kapan-kapan Ibu ajari masak rawon di dapurmu, ya.'][G.day % 3]]], () => { g[2](); toast(`🧕 Ibu memberi ${g[1]}!`, 3000); save(); });
}
function menuRenov() {
  const R = homeState().renov = homeState().renov || {};
  openMenu('🔨 Renovasi Rumah (Mas Tejo)', body => {
    body.append(el('div', { class: 'sub', html: 'Mas Tejo & tukangnya dari Jalan Kawi. Satu renovasi selesai besok pagi.' }));
    for (const [k, nm, pr, ds] of RENOV) { const st = R[k] == null ? '' : renovOk(k) ? ' ✅' : ' 🔨 selesai besok';
      body.append(el('div', { class: 'row' }, el('div', { class: 'grow', html: `<b>${nm}</b>${st}<div class="sub">${ds} · ${rp(pr)}</div>` }), button('Pesan', 'green', () => { if (!kwPay(pr)) return; R[k] = G.day + 1; closeMenu(); sfx('bell'); toast(`🔨 <b>${nm}</b> dikerjakan Mas Tejo. Selesai besok pagi!`, 3600); save(); }, R[k] != null || G.money < pr))); }
    body.append(el('div', { class: 'big-actions' }, button('Tutup', 'orange', closeMenu)));
  });
}

// =====================================================================
//  MOBIL (Tahap 4B, 27 Des 2026): showroom KAWI MOTOR di ujung kanan Jalan Kawi (Mas Bayu), SIM (teori + praktik parkir),
//  3 mobil tanpa merek (sprite KW_CARS), menyetir ke lokasi mana saja kapan saja: bayar bensin, bukan jadwal bus.
// =====================================================================
Object.assign(SPK, { by: { name: 'Mas Bayu (Kawi Motor)', face: 'assets/npc/kawi_bayu_potret.webp' } });
const KW_SHOWROOM = { x: 3066, y: 101, w: 292, h: 544, cx: 3236 }, KW_BAYU = [3200, 700];
const CAR_SHOP = { // [nama, harga, keterangan, faktor waktu tempuh]
  suvbox: ['🚙 Mobil bekas kotak', 1200000, 'Murah & irit. Kadang mogok sebentar kalau telat servis.', 1],
  mpv: ['🚐 MPV keluarga (7 penumpang)', 3000000, 'Nyaman & cepat. Bisa menjemput teman kemah: ajakan kemah berlaku sampai 19:00.', 0.9],
  jimny: ['🛻 4x4 retro', 5000000, 'Tangguh di jalan hutan: ke Bedul & Situ lebih cepat, bawa kayak sendiri (sewa kayak gratis).', 0.85],
};
const SIM_PR = 150000, SERVIS_PR = 30000, SERVIS_DAYS = 14;
const carState = () => (G.car = G.car || {});
const carType = () => (G && G.car && G.car.type) || null;
const DRIVE = { // [nama, peta (x,y kira-kira), kunci lokasi, tiba]
  hub: ['🏪 Pasar & Warung', [0, 0], null, () => { P.x = 1392 * HS; P.y = 470 * HS; P.dir = 'left'; }],
  dermaga: ['⛵ Dermaga Saguling', [-1, 0], null, () => { P.x = 300; P.y = 650; P.dir = 'right'; }],
  camp: ['🏕️ Situ Datar Buana', [1.2, 1], null, () => { P.x = CP('halte').x - 30; P.y = CP('halte').y; P.dir = 'left'; }],
  pantai: ['🏖️ Pantai Ciletuh', [-1, 3], 'pantai', () => { P.x = 1240 * SS; P.y = 765 * SS; P.dir = 'up'; }],
  sarangan: ['🏔️ Telaga Sarangan', [10, 0], 'sarangan', () => { P.x = SAR_HALTE[0] * SS + 40; P.y = SAR_HALTE[1] * SS; P.dir = 'right'; sarCam = 0; G.sarOk = true; }],
  kawi: ['🏠 Jalan Kawi, Malang', [13, 1], 'kawi', () => { P.x = 3060 * SS; P.y = 715 * SS; P.dir = 'left'; G.kawiOk = true; }],
  sigura: ['🏡 Jl. Sigura-gura (rumah)', [13.3, 1.2], 'kawi', () => { P.x = 1560 * SS; P.y = 700 * SS; P.dir = 'right'; }],
  bedul: ['🐊 Bedul, Alas Purwo', [19, 3.5], 'bedul', () => { P.x = 1080 * SS; P.y = 790 * SS; P.dir = 'up'; G.bedulOk = true; }],
};
const driveHere = () => ({ hub: 'hub', warung: 'hub', dermaga: 'dermaga', lembur: 'dermaga', camp: 'camp', situ: 'camp', hutan: 'camp', puncak: 'camp', pantai: 'pantai', kafe: 'pantai', susur: 'pantai', selam: 'pantai', sarangan: 'sarangan', kawi: 'kawi', sigura: 'sigura', rumah: 'sigura', bedul: 'bedul', kayak: 'bedul' }[scene]);
const driveLand = k => DRIVE[k][1][0] >= 15 ? 'bwi' : DRIVE[k][1][0] >= 8 ? 'jatim' : 'sunda';
function driveCost(a, b) {
  const [x0, y0] = DRIVE[a][1], [x1, y1] = DRIVE[b][1], d = Math.hypot(x1 - x0, y1 - y0), ct = carType();
  let min = (10 + d * 8) * CAR_SHOP[ct][3]; if (ct === 'jimny' && (b === 'bedul' || b === 'camp')) min *= 0.85;
  return { min: Math.round(min / 5) * 5, fuel: Math.round((3000 + d * 2500) / 1000) * 1000, en: Math.round(2 + d * 0.35) };
}
function menuDrive() {
  const here = driveHere(), C = carState(), ct = carType(); if (!here || !ct) return;
  openMenu(`🚗 ${CAR_SHOP[ct][0].slice(2)} · mau ke mana?`, body => {
    const late = G.day - (C.serv ?? C.day) > SERVIS_DAYS;
    body.append(el('div', { class: 'sub', html: `Bebas jadwal: berangkat sekarang, bayar bensin saja. ⚡ ${Math.round(G.energy)}${G.energy < 15 ? ' · <b>terlalu ngantuk untuk menyetir</b>: istirahat (N) atau ngemil (G) dulu.' : ''}${late ? ' · 🔧 <b>sudah waktunya servis</b> (Mas Bayu, Jalan Kawi)' : ''}` }));
    for (const k in DRIVE) { if (k === here) continue; const D = DRIVE[k], lock = D[2] && !isUnlocked(D[2]), c = driveCost(here, k);
      body.append(el('div', { class: 'row' }, el('div', { class: 'grow', html: `<b>${lock ? '🔒 ' : ''}${D[0]}</b><div class="sub">${lock ? 'belum terbuka' : `⏱️ ${c.min} menit · ⛽ ${rp(c.fuel)} · ⚡ −${c.en}`}</div>` }), button('Berangkat', 'green', () => { closeMenu(); driveGo(here, k); }, lock || G.money < c.fuel || G.energy < 15))); }
    body.append(el('div', { class: 'big-actions' }, button('Tutup', 'orange', closeMenu)));
  });
}
function driveGo(a, b) {
  const c = driveCost(a, b), C = carState(), ct = carType(); G.money -= c.fuel; updateHUD(); C.at = b;
  const mogok = ct === 'suvbox' && G.day - (C.serv ?? C.day) > SERVIS_DAYS && Math.random() < 0.3, D = DRIVE[b];
  const says = ['Bebas jadwal bus. Rasanya kayak liburan sendiri.', 'Jendela dibuka, angin sawah masuk. Enak tenan.', 'Radio memutar lagu lawas. Bambi ikut bersenandung.', 'Dulu tiap pagi macet di Jakarta. Sekarang nyetir buat mancing. Hidup memang lucu.'];
  busRide(null, 0, { po: { n: CAR_SHOP[ct][0].slice(2), img: `assets/kawi/v_${ct}.webp`, say: [says[G.day % says.length]] }, tujuan: D[0].slice(2), min: c.min + (mogok ? 30 : 0), land: driveLand(b),
    go: () => goto(b, () => { advanceTime(c.min + (mogok ? 30 : 0)); energyAdd(-c.en, true); D[3](); if (b === 'kawi') kwCam = Math.max(0, kwWW() - W); if (b === 'sigura') sgCam = 0;
      toast(`🚗 Sampai di <b>${D[0].slice(2)}</b> jam ${clock(G.minute)} · ⛽ ${rp(c.fuel)}${mogok ? '<br>🔧 Tadi sempat mogok 30 menit di jalan. Waktunya servis ke Mas Bayu!' : ''}`, 4200); save(); }) });
}
// ---- SIM: teori (rambu) + praktik parkir (tekan saat penanda di zona hijau)
const SIM_Q = [
  ['Rambu bulat merah dengan garis putih mendatar artinya…', ['Dilarang masuk', 'Boleh parkir', 'Jalan satu arah'], 0],
  ['Lampu kuning menyala di perempatan. Yang benar…', ['Tancap gas biar sempat', 'Bersiap berhenti', 'Klakson panjang'], 1],
  ['Sebelum belok kiri, kamu harus…', ['Nyalakan lampu sein kiri', 'Nyalakan lampu hazard', 'Langsung belok'], 0],
  ['Batas kecepatan di jalan perumahan biasanya…', ['80 km/jam', '30 km/jam', '120 km/jam'], 1],
  ['Saat ada pejalan kaki di zebra cross…', ['Berhenti, beri jalan', 'Bunyikan klakson', 'Lewat di belakangnya'], 0],
];
function simTest() {
  const C = carState(); if (C.simTry === G.day) { toast('🪪 Ujian SIM bisa diulang besok, ya.', 2600); return; }
  if (!C.simPaid) { if (!kwPay(SIM_PR)) return; C.simPaid = true; }
  C.simTry = G.day; let qi = 0, ok = 0; const qs = [...SIM_Q].sort(() => Math.random() - 0.5).slice(0, 4);
  const ask = () => openMenu(`🪪 Ujian Teori SIM (${qi + 1}/4)`, body => { const [q, opts, ans] = qs[qi];
    body.append(el('div', { html: `<b>${q}</b>` }), el('div', { class: 'big-actions' }, ...opts.map((o, i) => button(o, '', () => { if (i === ans) { ok++; sfx('pop'); } else sfx('lose'); qi++; closeMenu(); setTimeout(qi < 4 ? ask : afterTheory, 60); })))); });
  const afterTheory = () => { if (ok < 3) { toast(`🪪 Teori: ${ok}/4 benar. Belum lulus. Belajar rambu dulu, coba lagi besok!`, 4000); return; } toast(`🪪 Teori lulus (${ok}/4)! Sekarang praktik parkir.`, 2600); setTimeout(parkTest, 400); };
  ask();
}
function parkTest() {
  let tries = 0, good = 0, x = 0, v = 1, raf = 0, last = performance.now();
  openMenu('🅿️ Ujian Praktik: Parkir Mundur', body => {
    body.append(el('div', { class: 'sub', html: 'Tekan <b>STOP</b> saat mobil tepat di kotak parkir hijau. Butuh 2 dari 3 percobaan.' }));
    const track = el('div', { style: 'position:relative;height:64px;margin:10px 0;background:#5a5f6b;border-radius:8px;overflow:hidden;border:3px solid #333' });
    const zone = el('div', { style: 'position:absolute;top:0;bottom:0;background:rgba(80,200,90,.55);border-left:3px dashed #fff;border-right:3px dashed #fff' });
    const car = el('img', { src: `assets/kawi/v_${carState().pick || 'mpv'}.webp`, style: 'position:absolute;bottom:4px;height:50px;width:84px;object-fit:cover;object-position:0 0' });
    const info = el('div', { class: 'sub' }, 'Percobaan 1 dari 3');
    const z0 = () => { const w = 22 - tries * 3, s = 20 + Math.random() * (60 - w); zone.style.left = s + '%'; zone.style.width = w + '%'; zone.dataset.s = s; zone.dataset.w = w; };
    z0(); track.append(zone, car);
    const tick = t => { const dt = Math.min(0.05, (t - last) / 1000); last = t; x += v * dt * (38 + tries * 10); if (x > 92) { x = 92; v = -1; } if (x < 0) { x = 0; v = 1; } car.style.left = x + '%'; raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    const stop = button('🛑 STOP', 'green', () => { const s = +zone.dataset.s, w = +zone.dataset.w, cx = x + 3.5, hit2 = cx >= s && cx <= s + w; tries++; if (hit2) { good++; sfx('pop'); } else sfx('lose');
      info.textContent = `${hit2 ? '✅ Pas!' : '❌ Meleset.'} (${good} berhasil)`; if (tries >= 3 || good >= 2) { cancelAnimationFrame(raf); setTimeout(() => { closeMenu(); simResult(good >= 2); }, 500); } else z0(); });
    body.append(track, info, el('div', { class: 'big-actions' }, stop));
  });
}
function simResult(pass) {
  const C = carState();
  if (!pass) { toast('🅿️ Praktik belum lulus. Besok coba lagi (tidak bayar lagi).', 3600); return; }
  C.sim = G.day; gainXp(40, 'lulus SIM'); jingle('level');
  narrate('🪪 SIM A', [['by', 1, 'Lulus! Wis, Mas Bambi resmi punya SIM A. Monggo pilih mobilnya!'], ['b', 1, 'Akhirnya. Dulu di Jakarta naik KRL terus, sekarang bisa nyetir sendiri.']], () => toast('🪪 <b>SIM A</b> didapat! Pilih mobil di Kawi Motor.', 3500));
}
// ---- showroom
function bayuTalk() {
  const C = carState();
  const menu = () => openMenu('🚗 KAWI MOTOR', body => {
    body.append(el('div', { class: 'row' }, el('img', { src: 'assets/npc/kawi_bayu_potret.webp', style: 'width:72px;height:72px;object-fit:cover;object-position:0 0' }), el('div', { class: 'grow', html: '<b>Mobil baru & bekas, tanpa ribet.</b><div class="sub">Punya mobil = pergi ke lokasi mana saja kapan saja (tombol 🚗 di halte & angkot), cukup bayar bensin.</div>' })));
    if (!C.sim) { body.append(el('div', { class: 'dlg-req', html: `🪪 Butuh <b>SIM A</b> dulu: ujian teori rambu + praktik parkir. Biaya ${rp(SIM_PR)} (sekali bayar, boleh diulang tiap hari).` }), el('div', { class: 'big-actions' }, button(C.simPaid ? '🪪 Ulangi ujian SIM' : `🪪 Ikut ujian SIM (${rp(SIM_PR)})`, 'green', () => { closeMenu(); setTimeout(simTest, 60); }, !C.simPaid && G.money < SIM_PR))); }
    for (const k in CAR_SHOP) { const [nm, pr, ds] = CAR_SHOP[k], own = C.type === k, sell = C.type ? Math.round(CAR_SHOP[C.type][1] * 0.6 / 1000) * 1000 : 0, cost = pr - sell;
      body.append(el('div', { class: 'row' }, el('img', { src: `assets/kawi/v_${k}.webp`, style: 'width:96px;height:56px;object-fit:cover;object-position:0 50%' }), el('div', { class: 'grow', html: `<b>${nm}</b>${own ? ' ✅ punyamu' : ''}<div class="sub">${ds}<br>${rp(pr)}${C.type && !own ? ` · tukar tambah: bayar ${rp(cost)}` : ''}</div>` }),
        button(own ? 'Punya' : C.type ? 'Tukar' : 'Beli', 'green', () => carBuy(k, cost), own || !C.sim || G.money < cost))); }
    if (C.type) { const late = G.day - (C.serv ?? C.day); body.append(el('h3', {}, '🔧 Bengkel'), el('div', { class: 'row' }, el('div', { class: 'grow', html: `Servis rutin tiap ${SERVIS_DAYS} hari · ${rp(SERVIS_PR)}<div class="sub">Terakhir servis ${late} hari lalu${late > SERVIS_DAYS ? ' · <b>sudah lewat!</b>' : ''}</div>` }),
      button('Servis', 'green', () => { if (!kwPay(SERVIS_PR)) return; C.serv = G.day; closeMenu(); advanceTime(40); sfx('stepwood'); toast('🔧 Mobil diservis. Mesin halus lagi!', 2800); save(); }, G.money < SERVIS_PR || late === 0)),
      el('div', { class: 'row' }, el('div', { class: 'grow', html: 'Cuci mobil · Rp 10.000<div class="sub">Mobil kinclong, hati senang (😌 santai +10).</div>' }), button('Cuci', '', () => { if (!kwPay(10000)) return; C.wash = G.day; closeMenu(); advanceTime(30); santaiAdd(10, '🫧 Mobil kinclong'); save(); }, C.wash === G.day || G.money < 10000))); }
    body.append(el('div', { class: 'big-actions' }, button('Tutup', 'orange', closeMenu)));
  });
  if (!C.bayu) { C.bayu = true; return narrate('🚗 KAWI MOTOR', [['by', 2, 'Monggo, Mas! Bayu, Kawi Motor. Lho, sampeyan Mas Bambi yang buka rumah makan di sebelah sana, to?'], ['b', 0, 'Iya, Mas. Saya bolak-balik naik bus terus, kepikiran punya mobil sendiri.'], ['by', 1, 'Pas! Mobil itu bukan gaya-gayaan, Mas, tapi kebebasan. Mau mancing subuh, kemah dadakan, pulang ke Malang tengah malam: langsung berangkat!'], ['by', 0, 'Syaratnya cuma satu: SIM A. Saya bantu daftarkan ujiannya. Teori rambu sama praktik parkir, gampang.']], menu); }
  menu();
}
function carBuy(k, cost) {
  const C = carState(), old = C.type; if (!kwPay(cost)) return; closeMenu(); C.type = k; C.day = G.day; C.serv = G.day; C.at = 'kawi'; C.pick = k; gainXp(old ? 30 : 80, 'membeli mobil');
  narrate('🚗 KAWI MOTOR', [['by', 1, `Ini kuncinya, Mas! ${CAR_SHOP[k][0].slice(2)}, sudah full tank. Selamat jalan-jalan!`], ['b', 1, old ? 'Wah, ganti suasana. Makasih, Mas Bayu!' : 'Mobil pertamaku… Ibu pasti kaget lihat ini.']],
    () => { jingle('level'); toast(`🚗 <b>${CAR_SHOP[k][0].slice(2)}</b> milikmu! Di halte mana pun (atau titik angkot di Malang) ada tombol <b>🚗 Pakai mobil sendiri</b>.`, 6000); save(); });
}
// mobil Bambi parkir di Jalan Kawi / Sigura-gura (tampak di jalan)
function carParked(sc, items, cf, cam) { const C = G.car; if (!C || !C.type || C.at !== sc) return; const o = sc === 'kawi' ? { x: 2985, y: 752 } : { x: 1300, y: 752 }; kwVehicle({ k: C.type, dir: 1, x: o.x, y: o.y, ph: 0, v: 0 }, items, cf, cam); }
function driveBtn() { return carType() ? el('div', { class: 'big-actions' }, button('🚗 Pakai mobil sendiri (bebas jadwal)', 'green', () => { closeMenu(); setTimeout(menuDrive, 50); })) : null; }

// =====================================================================
//  TITIK AKSI (27 Des 2026, permintaan pemilik): benda yang bisa dipencet diberi animasi sprite.
//  - kilau aksi `fx_aksi` (4 frame) muncul di atas tempat yang bisa di-E saat Bambi mendekat, makin terang kalau sudah dekat
//  - papan gantung `papan_buka` (BUKA bergoyang / TUTUP) di pintu toko & warung jajan
// =====================================================================
const hourIn = (a, b) => G.minute >= a * 60 && G.minute < b * 60;
const sgShopOpen = k => k === 'uduk' ? hourIn(5.5, 10) || hourIn(17, 21.5) : k === 'contong' ? hourIn(16, 23) : k === 'rujak' ? hourIn(10, 17) : hourIn(6, 22);
// [x, y kaki (gambar), tinggi tanda di atas tanah, syarat tampil]
const ACT = {
  kawi: () => [[150, 700, 150], [3430, 700, 150], [KW_SHOWROOM.cx, 705, 170, () => hourIn(8, 17)], ...Object.values(KW_SHOP).map(p => [p[0], p[1], 160, () => hourIn(7, 22)]),
    [KW_RUKO.cx, 705, 200, () => (kawiState().st || 0) >= 1]],
  sigura: () => [[115, 690, 150], [SG_RUMAH.cx, 690, 220], ...Object.keys(SG_SHOP).map(k => [SG_SHOP[k][0], SG_SHOP[k][1], 150, () => sgShopOpen(k)])],
  rumah: () => ['dapur', 'meja', 'kasur', 'lemari'].map(k => [RM_PT[k][0], RM_PT[k][1], 150]).concat([[RM_PT.pintu[0], 905, 90]]),
};
// papan BUKA/TUTUP: [x braket, y braket (gambar), syarat buka]
const SIGNS = {
  kawi: () => [[981, 486, () => hourIn(7, 22)], [1436, 466, () => hourIn(7, 22)], [2655, 470, () => hourIn(7, 22)], [3078, 452, () => hourIn(8, 17)]],
  // Sigura: lapak kaki lima sudah punya spanduk sendiri, papan gantung malah menutupi tulisan
};
function actMark(x, my, gy, items) { // x, tinggi tanda my, titik tanah gy (untuk jarak & cahaya kaki)
  const im = IMG.fx_aksi; if (!im || menuOpen) return; if (gy == null) gy = my + 70;
  const who = inResto() ? R : P, d = dist(who.x, who.y, x, gy); if (d > 320) return;
  const near = d < 90, a = near ? 1 : clamp((320 - d) / 220, 0.25, 0.75), z = near ? 34 : 24, f = Math.floor(now * (near ? 6 : 3) + x * 0.01) % 4;
  const draw = () => { ctx.save();
    if (near) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.16 + 0.08 * Math.sin(now * 5); ctx.fillStyle = '#ffe9a0'; ctx.beginPath(); ctx.ellipse(x, gy, 30, 9, 0, 0, 7); ctx.fill(); ctx.globalCompositeOperation = 'source-over'; }
    ctx.globalAlpha = a; ctx.drawImage(im, f * 64, 0, 64, 64, x - z / 2, my - z / 2, z, z); ctx.restore(); };
  if (items) items.push({ y: 1e6, d: draw }); else draw();
}
function campMarks(items) { // api unggun, tenda Bambi, jalur & tempat khusus di lokasi kemah
  if (camp.sit || camp.pitch) return; const M = (x, y, up = 80) => actMark(x * SS, (y - up) * SS, y * SS, items);
  M(CAMP_PT.seatB[0], CAMP_PT.seatB[1], 95);
  const C = campState(); if (C.tent && (C.tent.site || 'camp') === campSite()) { const sp = CAMP_PT.spots.find(o => o.id === C.tent.spot); if (sp) M(sp.x, sp.y + 10, 150); }
  if (scene === 'camp') M(950, 1600, 70);
  if (scene === 'hutan') { M(LEUWI_PT[0], LEUWI_PT[1], 70); M(HUTAN_EXIT.puncak[0], HUTAN_EXIT.puncak[1] + 40, 60); }
  if (scene === 'bedul') { M(BEDUL_PT.kayak[0], BEDUL_PT.kayak[1], 70); M(BEDUL_PT.halte[0], 880, 80); if (ancoOk()) M(BEDUL_PT.anco[0], BEDUL_PT.anco[1], 70); }
}
function actDraw(sc, items, ws = SS) {
  const im = IMG.fx_aksi, L = ACT[sc] ? ACT[sc]() : [];
  if (im && !menuOpen) for (const [ix, iy, up, ok] of L) {
    if (ok && !ok()) continue; const x = ix * ws, y = iy * ws, d = dist(P.x, P.y, x, y); if (d > 300) continue;
    const near = d < 90, a = near ? 1 : clamp((300 - d) / 200, 0, 0.75), z = near ? 42 : 28, f = Math.floor(now * (near ? 6 : 3) + ix) % 4, my = y - up * ws - (near ? 4 : 0);
    items.push({ y: 1e6, d: () => { ctx.save(); ctx.globalAlpha = a;
      if (near) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.18 + 0.1 * Math.sin(now * 5); ctx.fillStyle = '#ffe9a0'; ctx.beginPath(); ctx.ellipse(x, y, 34, 10, 0, 0, 7); ctx.fill(); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; }
      ctx.drawImage(im, f * 64, 0, 64, 64, x - z / 2, my - z / 2, z, z); ctx.restore(); } });
  }
  const pb = IMG.papan_buka; if (!pb || !SIGNS[sc]) return;
  for (const [ix, iy, ok] of SIGNS[sc]()) {
    const open = ok(), x = ix * ws, y = iy * ws, w = 92 * ws, h = 77 * ws;
    const f = open ? [0, 1, 2, 1][Math.floor(now * 1.6 + ix) % 4] : 3;
    items.push({ y: y + 400 * ws, d: () => { ctx.drawImage(pb, f * 120, 0, 120, 100, x, y, w, h);
      if (open && tod().malam > 0.4) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.25 * tod().malam; ctx.fillStyle = '#ffd36a'; ctx.beginPath(); ctx.ellipse(x + w * 0.5, y + h * 0.7, w * 0.6, h * 0.45, 0, 0, 7); ctx.fill(); ctx.restore(); } } });
  }
}

// =====================================================================
//  PENYETAN AREK BAMBI — Kawi Tahap B (27 Des 2026)
//  Rumah makan ke-3 di mesin `resto` yang sama (VENUE 'kawi', scene 'penyetan'): pelanggan, kesabaran, combo, ⚡ Cepat, 🏆 Semua terlayani.
//  Bedanya: tidak ada koki, BAMBI sendiri memasak di kompor (mini-game goreng → ulek → penyet, `PG`). Buka malam 17:00–22:00.
// =====================================================================
SHIFTS.kawi = [{ id: 'malam', ic: '🌶️', name: 'Penyetan Malam', from: 17 * 60, to: 22 * 60, len: 160, span: 300, spawn: 1, price: 1, tip: 1, who: 'mahasiswa, ojol, pekerja & keluarga Malang' }];
LAYOUTS.kawi = Object.assign({}, LAYOUTS.warung, { bg: 'kawi_rm', fg: 'warung_fg', exit: 'kawi', name: 'Penyetan Arek Bambi', menuTitle: 'Menu Penyetan', noChef: true, noKasir: true, payAtSeat: true,
  fires: [[188, 296], [262, 296]], stove: { x: 236, y: 404 }, chef: { x: 236, y: 404 } }); // kompor gas di kiri (latar `kawi_rm` = warung_bg diedit OpenAI, tata letak sama)
const KW_RM_LOOKS = [48, 49, 51, 52, 53, 54, 55, 56, 17, 19, 21, 23]; // warga Jatim, mahasiswa, keluarga
const kwRm = () => { const K = kawiState(); return K.rm || (K.rm = { served: 0, rep: 0, perfect: 0, nights: 0, ibu: false }); };
const kwRmStars = () => clamp(1 + Math.floor(kwRm().rep / 40), 1, 5);
const kwRmOpen = () => (kawiState().st || 0) >= 5;
function kwRmFix() { for (const d of KAWI_DISHES) { G.recipes[d] = true; G.dishes[d] = G.dishes[d] || 0; G.dishPrices[d] = G.dishPrices[d] || []; } }
function kwRmHead(body) {
  const M = kwRm(), st = kwRmStars();
  body.append(el('div', { class: 'dlg-req', html: `🌶️ <b>Penyetan Arek Bambi</b> · ${'★'.repeat(st)}${'☆'.repeat(5 - st)} · pelanggan <b>${M.served}</b>/100 · ulek sempurna ${M.perfect}<div class="sub">Di sini <b>Bambi sendiri yang memasak</b>: isi panci di bawah (masuk antrean), lalu masak di <b>kompor kiri</b> (tekan E): goreng → ulek → penyet. Target: 100 pelanggan & ★4.</div>` }));
  const F = frz(); body.append(el('div', { class: 'big-actions' }, button(`🧊 Freezer (${F.frz.length}/${frzMax()})`, 'green', () => menuFreezer(false)), button('⬆️ Ikan freezer → cooler', '', () => { while (F.frz.length && G.cooler.length < coolerMax()) G.cooler.push(F.frz.shift()); menuRefresh(); }, !F.frz.length)));
}
function kwRmServe(c) { const M = kwRm(); M.served++; M.rep += c.q >= 3 ? 2 : 1;
  if (c.ibu) { M.ibu = true; G.money += 50000; toast('👩 Ibu: <i>"Enak, Le! Sambelmu kayak buatan Ibu. Ibu bangga!"</i> · +Rp 50.000 angpau syukuran', 5000); setTimeout(kwOpeningCG, 700); }
  if (c.guest) { G.money += 10000; toast(`⭐ <b>${c.guest[0]}</b>: <i>"${c.guest[2]}"</i> · tip istimewa +Rp 10.000`, 4500); M.rep += 2; }
  if (M.served === 100) toast('🏆 <b>100 pelanggan</b> Penyetan Arek Bambi terlayani!', 5000); }
function kwRmEnd(S) { const M = kwRm(); M.nights++; let sp = '';
  if (S.spouse) { const b = Math.round(S.income * 0.1 / 500) * 500; G.money += b; sp = `💞 ${S.spouse} membantu di kasir · bonus <b>${rp(b)}</b><br>`; }
  S.kawiTxt = sp + kwReviews(S) + `🌶️ Penyetan: pelanggan total <b>${M.served}</b>/100 · ${'★'.repeat(kwRmStars())}${M.served >= 100 && kwRmStars() >= 4 ? ' · 🎉 <b>Target Tahap B tercapai!</b> Tema baru menyusul.' : ''}<br>`; }
function kwRmEnter() { goto('penyetan', () => { kwRmFix(); R.x = WR.door.x; R.y = WR.door.y - 10; R.dir = 'u'; R.carry = [];
  const M = kwRm(); if (!M.seen) { M.seen = true; toast('🌶️ <b>Penyetan Arek Bambi</b>! Isi panci di meja tengah, masak sendiri di <b>kompor kiri</b>, buka jam 17:00–22:00 lewat papan menu.', 7000); } }); }
// ---- MINI-GAME MASAK: goreng (tahan) → ulek (kiri-kanan) → penyet (tepat waktu)
let PG = null;
const kwQ = () => (G.cookQ || []).filter(o => dishVenue(o.dish) === 'kawi');
function pgStart() { const q = kwQ(); if (!q.length) { menuPapan(); return; } PG = { dish: q[0].dish, step: 0, t: 0, fill: 0, held: false, n: 0, last: null, score: 0, msg: '', msgT: 0, swing: 0, fr: 0 }; sfx('pop'); }
function pgNext(ok, msg) { PG.score += ok ? 1 : 0; PG.msg = msg; PG.msgT = 0.9; PG.step++; PG.t = 0; PG.n = 0; PG.last = null; if (ok) sfx('coin'); }
function pgUpdate(dt) {
  const P0 = PG; P0.t += dt; P0.msgT -= dt; const press = hit(' ', 'e', 'enter');
  if (P0.step === 0) { const hold = down(' ', 'e', 'enter');
    if (hold) { P0.held = true; P0.fill += dt * 0.5; P0.fr = Math.floor(now * 6) % 2; }
    if (P0.fill >= 1) pgNext(false, '🔥 Gosong! Kelamaan…');
    else if (P0.held && !hold) pgNext(P0.fill >= 0.6 && P0.fill <= 0.84, P0.fill < 0.6 ? '🐟 Kurang garing' : '✨ Goreng pas, emas!');
    else if (P0.t > 6) pgNext(false, '⌛ Kelamaan nunggu');
  } else if (P0.step === 1) { const k = hit('a', 'arrowleft') ? 'l' : hit('d', 'arrowright') ? 'r' : null;
    if (k && k !== P0.last) { P0.n++; P0.last = k; P0.fr = 2 + (P0.n % 2); sfx('stepwood', 0.4); }
    if (P0.n >= 10) pgNext(true, '🌶️ Sambal halus!'); else if (P0.t > 3.2) pgNext(P0.n >= 10, '🌶️ Sambal masih kasar');
  } else if (P0.step === 2) { P0.swing = 0.5 + 0.5 * Math.sin(P0.t * 4.4); P0.fr = 2;
    if (press && P0.t > 0.25) { P0.fr = 3; pgNext(Math.abs(P0.swing - 0.5) < 0.12, Math.abs(P0.swing - 0.5) < 0.12 ? '💥 Penyet mantap!' : '😅 Meleset sedikit'); }
    else if (P0.t > 4) pgNext(false, '⌛ Lupa dipenyet');
  } else if (P0.step === 3 && P0.t > 0.7) pgDone();
}
function pgDone() {
  const sc = PG.score, q = sc >= 3 ? 1.2 : sc === 2 ? 1.05 : 0.95, nm = sc >= 3 ? 'SEMPURNA ✨' : sc === 2 ? 'Enak 😋' : 'Pas-pasan 🙂';
  let n = 0; for (let i = 0; i < G.cookQ.length && n < 3;) { const o = G.cookQ[i]; if (o.dish === PG.dish) { G.cookQ.splice(i, 1); cook.flies.push({ dish: o.dish, price: Math.round(o.price * q / 500) * 500, t: 0 }); n++; } else i++; }
  if (sc >= 3) kwRm().perfect++; toast(`🍳 ${n}× <b>${DISH[PG.dish].name}</b> matang · ${nm}${sc >= 3 ? ' · harga +20%' : sc === 2 ? ' · harga +5%' : ''}`, 2600);
  sfx(sc >= 3 ? 'levelup' : 'pop'); PG = null;
}
function pgDraw() { // panel mini-game di atas kompor
  const P0 = PG, x = 640, y = 112, w = 420; roundRect(x - w / 2, y, w, 128, 12, 'rgba(30,18,10,.88)', '#ffd76a');
  const T = ['1. GORENG — tahan SPASI/E, lepas saat bar emas', '2. ULEK — tekan ← → bergantian cepat', '3. PENYET — tekan SPASI/E saat palu di tengah'];
  label(`🍳 ${DISH[P0.dish].name}`, x, y + 18, 14, '#ffe9b8'); label(P0.step < 3 ? T[P0.step] : (P0.score >= 3 ? '✨ Sempurna!' : 'Selesai!'), x, y + 40, 12, '#fff');
  const bx = x - 170, by = y + 60, bw = 340, bh = 18; roundRect(bx, by, bw, bh, 6, '#2a1a10', '#7a5a3a');
  if (P0.step === 0) { ctx.fillStyle = 'rgba(255,215,90,.35)'; ctx.fillRect(bx + bw * 0.6, by, bw * 0.24, bh);
    ctx.fillStyle = P0.fill > 0.84 ? '#5a2a10' : P0.fill >= 0.6 ? '#ffc43a' : '#e8d9a0'; ctx.fillRect(bx + 2, by + 2, (bw - 4) * Math.min(1, P0.fill), bh - 4); }
  else if (P0.step === 1) { ctx.fillStyle = '#e74c3c'; ctx.fillRect(bx + 2, by + 2, (bw - 4) * Math.min(1, P0.n / 10), bh - 4); label(`${P0.n}/10`, x, by + 13, 11, '#fff'); }
  else if (P0.step === 2) { ctx.fillStyle = 'rgba(255,215,90,.35)'; ctx.fillRect(bx + bw * 0.38, by, bw * 0.24, bh); ctx.fillStyle = '#ffd76a'; ctx.fillRect(bx + bw * P0.swing - 4, by - 4, 8, bh + 8); }
  label('●'.repeat(P0.score) + '○'.repeat(Math.max(0, Math.min(3, P0.step) - P0.score)) + (P0.msgT > 0 ? '  ' + P0.msg : ''), x, y + 104, 13, '#ffd76a');
}
function pgBambi() { // Bambi tampak belakang di depan kompor + api & asap wajan
  const im = IMG.bambi_masak, s = STOVE, h = 108 * (LY.walkK || 1) / 1.22 * 1.18; if (!im) return false;
  if (IMG.fx_api && PG && PG.step === 0) { const [fx, fy] = LY.fires[0]; ctx.drawImage(IMG.fx_api, (Math.floor(now * 10) % 4) * 128, 0, 128, 128, fx - 16, fy - 18, 32, 32); }
  if (IMG.fx_asap) { const [fx, fy] = LY.fires[0]; ctx.save(); ctx.globalAlpha = 0.55; ctx.drawImage(IMG.fx_asap, (Math.floor(now * 4) % 4) * 128, 0, 128, 128, fx - 22 + Math.sin(now * 1.3) * 3, fy - 62, 44, 44); ctx.restore(); }
  const fw = im.width / 4, w = fw * h / im.height; shadow(s.x, s.y, 20); ctx.drawImage(im, PG.fr * fw, 0, fw, im.height, s.x - w / 2, s.y - h, w, h); return true;
}

// ---- KAWI TAHAP B2: freezer & titip kirim, ulasan Rasa-Rasa, tamu istimewa, pelamar Malang, badge, CG pembukaan
const KW_FISH = [...new Set(KAWI_DISHES.flatMap(d => DISH[d].fish))];   // lele, mujair, nila, wader, sidat
const FRZ_UP = [[20, 0], [35, 150000], [50, 300000]];
const frz = () => { const M = kwRm(); M.frz = M.frz || []; M.frzLv = M.frzLv || 0; M.rev = M.rev || []; return M; };
const frzMax = () => FRZ_UP[frz().frzLv][0];
function frzStore(fromRemote) { // simpan ikan penyetan dari cooler ke freezer
  const M = frz(); let n = 0;
  for (let i = G.cooler.length - 1; i >= 0 && M.frz.length < frzMax(); i--) if (KW_FISH.includes(G.cooler[i].type)) { M.frz.push(G.cooler[i]); removeFish([i]); n++; }
  return n;
}
function menuFreezer(remote) {
  const M = frz();
  openMenu(remote ? '📦 Titip Kirim ke Penyetan' : '🧊 Freezer Penyetan', body => {
    const inCool = G.cooler.filter(f => KW_FISH.includes(f.type)).length, cnt = {}; M.frz.forEach(f => cnt[f.type] = (cnt[f.type] || 0) + 1);
    body.append(el('div', { class: 'dlg-req', html: `🧊 Isi freezer: <b>${M.frz.length}/${frzMax()}</b> · ikan penyetan di cooler: <b>${inCool}</b><div class="sub">Ikan untuk menu penyetan: ${KW_FISH.map(t => FISH[t].name.replace('Ikan ', '')).join(', ')}.${remote ? ' Kurir bus <b>Sugeng Rawuh</b> mengantar ke Jalan Kawi sebelum warung buka malam ini.' : ''}</div>` }));
    for (const t in cnt) body.append(el('div', { class: 'row' }, el('img', { src: toLoad['f_' + t] }), el('div', { class: 'grow', html: `<b>${FISH[t].name}</b> ×${cnt[t]}` }),
      remote ? el('span') : button('Ambil 1 ke cooler', '', () => { if (G.cooler.length >= coolerMax()) { toast('Cooler penuh'); return; } const i = M.frz.findIndex(f => f.type === t); G.cooler.push(M.frz.splice(i, 1)[0]); menuRefresh(); })));
    if (!M.frz.length) body.append(el('div', { class: 'empty' }, 'Freezer masih kosong.'));
    const btns = [];
    if (remote) btns.push(button(`📦 Kirim ${Math.min(inCool, frzMax() - M.frz.length)} ikan · Rp 5.000`, 'green', () => { if (G.money < 5000) { toast('Uang kurang'); return; } const n = frzStore(); if (n) { G.money -= 5000; sfx('coin'); toast(`📦 ${n} ikan dititipkan ke kurir Sugeng Rawuh. Sampai di Penyetan malam ini!`, 3500); } menuRefresh(); }, !inCool || M.frz.length >= frzMax()));
    else { btns.push(button('🐟 Simpan semua ikan penyetan', 'green', () => { const n = frzStore(); toast(n ? `🧊 ${n} ikan masuk freezer` : 'Tidak ada ikan penyetan di cooler'); menuRefresh(); }, !inCool || M.frz.length >= frzMax()));
      btns.push(button('⬆️ Ambil semua ke cooler', '', () => { while (M.frz.length && G.cooler.length < coolerMax()) G.cooler.push(M.frz.shift()); menuRefresh(); }, !M.frz.length));
      const nx = FRZ_UP[M.frzLv + 1]; if (nx) btns.push(button(`🔧 Freezer ${nx[0]} ekor · ${rp(nx[1])}`, 'orange', () => { G.money -= nx[1]; M.frzLv++; toast(`🧊 Freezer sekarang muat ${nx[0]} ekor`); menuRefresh(); }, G.money < nx[1])); }
    body.append(el('div', { class: 'big-actions' }, ...btns));
  });
}
// ulasan pelanggan, app HP "Rasa-Rasa" (plesetan aplikasi ulasan)
const RV_NAMES = ['Nanda (mhs UB)', 'Cak Rudi', 'Mbak Ojol Hijau', 'Arek Sawojajar', 'Bu Yuli', 'Ferry_driver', 'Anak Kos Dinoyo', 'Pak Bambang', 'Kiki & keluarga', 'Dek Salsa', 'Mas Gilang', 'Bu RT Kawi'];
const RV_TXT = { 5: ['Sambelnya juara, lele garing pol! Wajib balik.', 'Penyetan terenak di Kawi, pelayanannya cepet!', 'Ikannya seger banget, katanya dipancing sendiri sama yang punya. Mantul!'],
  4: ['Enak, porsi pas buat anak kos.', 'Sambel mantap, cuma agak antre dikit.', 'Wedang jahenya anget, cocok malem-malem.'],
  3: ['Lumayan, tapi nunggunya lama.', 'Rasa oke, mejanya belum dibersihin pas aku dateng.'],
  2: ['Kelamaan, temenku sampai pulang duluan.', 'Pesenan lama nggak dateng-dateng.'], 1: ['Nunggu lama banget, akhirnya pergi.'] };
function kwReviews(S) {
  const M = frz(), base = 5 - Math.min(3, S.lost) - (S.served < 3 ? 1 : 0) + (S.allBonus ? 0 : 0), n = Math.min(3, Math.max(1, Math.round(S.served / 3)));
  for (let i = 0; i < n; i++) { const s = clamp(Math.round(base + rand(-0.6, 0.6)), 1, 5), L = RV_TXT[s];
    M.rev.unshift({ d: G.day, n: RV_NAMES[Math.floor(Math.random() * RV_NAMES.length)], s, t: L[Math.floor(Math.random() * L.length)] }); M.rep = Math.max(0, M.rep + (s - 3)); }
  M.rev = M.rev.slice(0, 24);
  const avg = M.rev.reduce((a, r) => a + r.s, 0) / M.rev.length; return `📱 Rasa-Rasa: ${n} ulasan baru · rata-rata <b>${avg.toFixed(1)} ★</b><br>`;
}
// tamu istimewa
const KW_GUESTS = [['Mas Tejo', 53, 'Wah, iki warung sing tak bangun! Enak, Bam!'], ['Pak Harto', 55, 'Ruko yang dulu saya jual, sekarang ramai. Bangga saya!'], ['Mas Bayu', 51, 'Sambelnya pedes mantap! Nanti mobilnya mampir servis ya, hehe.'], ['Mbok Kawi', 52, 'Lho, saingan baru! Hehe, sambelmu enak, Le.']];
// pelamar khas Malang
const KW_CANDS = [{ name: 'Cak Mat', st: { cepat: 2, ramah: 3, masak: 4 }, skill: 'jago', role: 'minuman', look: 18, from: 'Lamongan, jago racik' },
  { name: 'Mbak Sri', st: { cepat: 4, ramah: 3, masak: 2 }, skill: 'sigap', role: 'pelayan', look: 21, from: 'Malang, pelayan cekatan' },
  { name: 'Pak Kumis', st: { cepat: 2, ramah: 2, masak: 3 }, skill: 'hemat', role: 'pemasok', look: 20, from: 'kenal juragan Pasar Oro-Oro Ombo' }];
STAFF_FEM.add('Mbak Sri');
BADGES.push(['penyetan', 'Juragan Penyetan', 'Layani 100 pelanggan di Penyetan Arek Bambi', () => ((kawiState().rm || {}).served) || 0, 100, 100000],
  ['sambal', 'Sambal Sempurna', 'Masak sempurna 50 kali di Penyetan', () => ((kawiState().rm || {}).perfect) || 0, 50, 50000]);
function kwOpeningCG() {
  openMenu('🌶️ Malam Pembukaan', body => {
    body.append(el('img', { src: 'assets/kawi/buka.webp', style: 'width:100%;border-radius:8px;border:3px solid #b8894a' }));
    body.append(el('div', { html: '<i>Ibu duduk di meja pertama, mencicipi pecel lele buatan Bambi. Matanya berkaca-kaca.</i><br><b>Ibu:</b> "Le… dulu kamu cuma ikut mancing sama Mang Ujang. Sekarang punya warung sendiri. Ibu bangga, Le."<br><b>Bambi:</b> "Hehe… sambelnya resep Ibu, kok, Bu."' }));
    body.append(el('div', { class: 'big-actions' }, button('❤️ Lanjut melayani', 'green', closeMenu)));
  });
}

// =====================================================================
//  MENU BAMBI (Tab / tombol 📖) — buku catatan gaya Story of Seasons: Status · Teman · Peta Tokoh · Pencapaian · Koleksi
// =====================================================================
const MAP_LOC = { // posisi di gambar peta (persen) + nama + kunci lokasi
  dermaga: [19.5, 31, '⛵ Dermaga Saguling'], hub: [32.5, 27, '🏪 Pasar & Warung'], lembur: [11.5, 42, '🌾 Lembur Saguling'], camp: [26.7, 49, '🏕️ Situ Datar Buana'], hutan: [34.5, 39, '🌲 Hutan Pinus'],
  pantai: [30, 69, '🏖️ Pantai Ciletuh', 'pantai'], susur: [17.5, 62, '🪸 Susur Pantai', 'pantai'], sarangan: [56.6, 37, '🏔️ Telaga Sarangan', 'sarangan'], kawi: [76.8, 41, '🏠 Jalan Kawi, Malang', 'kawi'], bedul: [88.5, 61, '🐊 Bedul, Alas Purwo', 'bedul'],
};
MAP_LOC.camp[3] = 'situ'; MAP_LOC.hutan[3] = 'situ';
MAP_LOC.sigura = [79.6, 46.5, '🏡 Jl. Sigura-gura', 'kawi'];
function friendNow(id) { // [lokasi, kegiatan, aktif?] — mengikuti jam & hari
  if (PASANGAN.includes(id)) return pasNow(id);
  const m = G.minute, w = dow(G.day), H = (a, b) => m >= a * 60 && m < b * 60;
  if (id === 'ujang') { for (const s of ujSchedule()) if (m >= s.from && m < s.to) return s.scene === 'hub' ? ['hub', s.act === 'jual' ? 'Jualan ikan hasil pancingan di Pasar' : 'Makan & ngopi di Warung Sambelan', true] : [s.scene === 'situ' ? 'camp' : 'dermaga', s.scene === 'situ' ? 'Mancing di Situ Datar Buana' : 'Mancing di titian Dermaga', true];
    return ['dermaga', m < 6 * 60 ? 'Masih tidur di rumah dekat dermaga' : 'Istirahat di rumah dekat dermaga', false]; }
  if (id === 'dadang') return H(6, 21.5) ? ['hub', 'Memasak di dapur Warung Sambelan', true] : ['hub', 'Sudah pulang, istirahat', false];
  if (id === 'euis') return H(7, 21) ? ['hub', 'Di meja kasir Warung Sambelan', true] : ['hub', 'Sudah pulang ke rumah', false];
  if (id === 'odo') return H(6, 21) ? ['pantai', 'Membakar ikan di Saung Seafood', true] : ['pantai', 'Tidur, besok subuh melaut', false];
  if (id === 'asep') return H(7.5, 15.5) ? ['camp', 'Jualan ikan keliling di Area Camping', true] : H(5, 7.5) ? ['hub', 'Kulakan ikan di Pasar', true] : ['hub', 'Istirahat di rumah', false];
  if (id === 'slamet') return H(5, 21) ? ['bedul', H(17, 19) ? 'Patroli sore di tepi bakau' : 'Berjaga di pondok ranger Dermaga Bedul', true] : ['bedul', 'Tidur di pondok ranger', false];
  if (id === 'dimas' || id === 'sari') {
    if (inviteNow(id)) { const hut = G.invite && G.invite.site === 'hutan'; return [hut ? 'hutan' : 'camp', `Berkemah bareng Bambi di ${hut ? 'Hutan Pinus' : 'Situ Datar Buana'}`, true]; }
    if ((w === 6 || w === 7) && H(9, 22.5)) return ['camp', id === 'dimas' ? 'Berkemah & memotret di Area Camping' : 'Kemah pramuka di Area Camping', true];
    return [null, id === 'dimas' ? 'Kerja di kota · biasanya datang akhir pekan' : 'Sekolah · biasanya datang akhir pekan', false];
  }
  return [null, '', false];
}
const BM = { tab: 'status', open: false };
function bmCss() { if ($('bm-css')) return; document.head.append(el('style', { id: 'bm-css' }, `
#bm{position:absolute;inset:0;z-index:70;background:rgba(10,8,4,.55);display:flex;align-items:center;justify-content:center;font-family:inherit}
#bm .bm-book{width:min(94%,1100px);height:min(92%,660px);background:#fbf1d6;border:6px solid #7a4a22;border-radius:14px;box-shadow:0 8px 0 #4a2a10,0 0 0 3px #c99a5b inset;display:flex;flex-direction:column;overflow:hidden;color:#3b2a1a}
#bm .bm-tabs{display:flex;gap:6px;padding:10px 12px 0;background:#c99a5b;border-bottom:4px solid #7a4a22}
#bm .bm-tab{padding:8px 14px;border-radius:10px 10px 0 0;background:#e8c98f;border:3px solid #7a4a22;border-bottom:none;cursor:pointer;font-weight:700;color:#5a3412;font-size:15px}
#bm .bm-tab.on{background:#fbf1d6;transform:translateY(4px)}
#bm .bm-x{margin-left:auto;padding:6px 12px;border-radius:8px;background:#c0392b;color:#fff;border:3px solid #7a1f14;cursor:pointer;font-weight:700;align-self:center;margin-bottom:6px}
#bm .bm-body{flex:1;overflow:auto;padding:14px 18px}
#bm .bm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:10px}
#bm .bm-card{background:#fff8e7;border:3px solid #d8b47a;border-radius:10px;padding:9px 11px;display:flex;gap:10px;align-items:flex-start}
#bm .bm-face{width:64px;height:64px;flex:none;border-radius:10px;border:3px solid #c99a5b;background:#f3dfb4 0 0/300% auto no-repeat;display:flex;align-items:center;justify-content:center;font-size:34px}
#bm .sub{font-size:12.5px;color:#6b5236;margin-top:2px}
#bm .bm-stat{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px;margin-top:10px}
#bm .bm-stat div{background:#fff8e7;border:3px solid #d8b47a;border-radius:10px;padding:8px 10px;font-size:14px}
#bm .bm-stat b{display:block;font-size:20px;color:#7a4a22}
#bm .bm-map{position:relative;width:100%;max-width:min(960px,calc((92vh - 230px)*1.5));margin:0 auto;aspect-ratio:3/2;border-radius:10px;overflow:hidden;border:4px solid #7a4a22;background:#bfe0f0 center/100% 100% no-repeat}
#bm .bm-pin{position:absolute;transform:translate(-50%,-100%);display:flex;flex-direction:column;align-items:center;pointer-events:auto;cursor:pointer}
#bm .bm-pin .nm{background:rgba(59,42,26,.86);color:#ffe9b8;font-size:11.5px;padding:2px 6px;border-radius:6px;white-space:nowrap;font-weight:700}
#bm .bm-pin.lock .nm{background:rgba(70,70,70,.8);color:#ddd}
#bm .bm-pin.here .nm{background:#e67e22;color:#fff}
#bm .bm-faces{display:flex;gap:2px;margin-bottom:2px}
#bm .bm-mini{width:30px;height:30px;border-radius:50%;border:2px solid #fff;box-shadow:0 2px 0 rgba(0,0,0,.35);background:#f3dfb4 0 0/300% auto no-repeat;display:flex;align-items:center;justify-content:center;font-size:17px}
#bm .bm-mini.off{filter:grayscale(.8) brightness(.8)}
#bm .bm-info{margin-top:8px;min-height:40px;background:#fff8e7;border:3px solid #d8b47a;border-radius:10px;padding:8px 12px;font-size:14px}
#bm .bm-badges{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px}
#bm .bm-cand{font-size:11px;background:#ffe0ea;color:#b03a5b;border:1px solid #f3a6bd;border-radius:8px;padding:1px 6px;font-weight:700}
#bm .bar{height:7px;background:#e8d5ad;border-radius:4px;overflow:hidden;margin-top:4px} #bm .bar i{display:block;height:100%;background:#e67e22}
`)); }
const faceStyle = F => F.face ? `background-image:url(${F.face})${F.fs === 2 ? ';background-size:200% auto;background-position:0 8%' : ''}` : '';
function bmOpen(tab) { if (scene === 'title' || !G) return; if (phone.open) phoneClose(); bmCss(); BM.open = true; menuOpen = true; hint(null); if (tab) BM.tab = tab; sfx('bite'); bmRender(); }
function bmClose() { BM.open = false; const d = $('bm'); if (d) d.remove(); menuOpen = false; save(); }
function bmRender() {
  let d = $('bm'); if (!d) { d = el('div', { id: 'bm' }); $('wrap').append(d); d.onclick = e => { if (e.target === d) bmClose(); }; }
  d.innerHTML = ''; const book = el('div', { class: 'bm-book' }), tabs = el('div', { class: 'bm-tabs' }), body = el('div', { class: 'bm-body' });
  for (const [k, t] of [['status', '👤 Status'], ['teman', '💞 Teman'], ['peta', '🗺️ Peta Tokoh'], ['badge', '🏅 Pencapaian'], ['koleksi', '📚 Koleksi']]) { const b = el('div', { class: 'bm-tab' + (BM.tab === k ? ' on' : '') }, t); b.onclick = () => { BM.tab = k; sfx('pop'); bmRender(); }; tabs.append(b); }
  const x = el('div', { class: 'bm-x' }, '✕ Tutup (Tab)'); x.onclick = bmClose; tabs.append(x);
  book.append(tabs, body); d.append(book);
  ({ status: bmStatus, teman: bmTeman, peta: bmPeta, badge: bmBadge, koleksi: bmKoleksi })[BM.tab](body);
}
function bmStatus(B) {
  const S = statOf(), l = G.lv || 1, a = lvTotal(l), b = lvTotal(l + 1), pct = l >= LV_MAX ? 100 : ((G.xp || 0) - a) / (b - a) * 100, fr = Object.keys(FRIENDS), best = fr.reduce((p, q) => fHearts(q) > fHearts(p) ? q : p, fr[0]);
  B.append(el('div', { class: 'bm-card', html: `<div class="bm-face" style="background-image:url(assets/bambi_hd/bambi_potret.webp?v=3);width:96px;height:96px"></div><div style="flex:1"><div style="font-size:22px;font-weight:700">Bambi <span class="sub" style="font-size:14px">· arek Malang, cuti besar dari kantor</span></div>
    <div>🎣 <b>Level ${l}</b> · <i>${lvTitle()}</i> <span class="sub">${G.xp || 0}${l < LV_MAX ? ' / ' + b : ''} XP</span></div><div class="bar"><i style="width:${pct}%"></i></div>
    <div class="sub" style="margin-top:6px">📅 Hari ke-${G.day} (${HARI[dow(G.day)]}) · ${clock(G.minute)} · ${musimOf(G.day).ic} ${musimOf(G.day).name}${G.cuti && !G.cuti.end ? ' · sisa cuti ' + Math.max(0, cutiLeft()) + ' hari' : ''}</div>
    <div class="sub">📍 ${PLACE_NAME[G.scene] || G.scene} · 💰 ${rp(G.money)} · ⚡ ${Math.round(G.energy ?? 100)}/100 · ⭐ Warung bintang ${G.stars || 1}</div></div>` }));
  const st = [['🐟 Ikan ditangkap', S.any || 0], ['✨ Ikan langka', S.rare || 0], ['📖 Jenis ikan', Object.keys(G.dex || {}).length + ' / ' + Object.keys(FISH).length], ['😋 Pelanggan puas', S.serve || 0], ['🍳 Masakan dibuat', S.cook || 0],
    ['💰 Total penghasilan', rp(S.earn || 0)], ['⛺ Malam berkemah', S.camp || 0], ['🧭 Tempat dikunjungi', (S.visit || []).length], ['🤿 Menyelam', S.selam || 0], ['🏅 Pencapaian', Object.keys(G.badges || {}).length + ' / ' + BADGES.length],
    ['💞 Paling akrab', FRIENDS[best].name + ' ' + fIcS(best) + fHearts(best)], ['🏆 Piala turnamen', (G.trophies || []).length]];
  const g = el('div', { class: 'bm-stat' }); for (const [k, v] of st) g.append(el('div', { html: `${k}<b>${v}</b>` })); B.append(g);
  { const L = G.love || {}; if (L.id) B.append(el('div', { class: 'bm-card', style: 'margin-top:10px', html: L.wed ? `💍 <b>Menikah dengan ${FRIENDS[L.id].name}</b> sejak hari ke-${L.wed}. ${LOVE_PERK[L.id]}<div class="sub">${homeOwn() ? '🏡 Tinggal di rumah Jl. Sigura-gura 21, Malang.' : '🏕️ Belum punya rumah: tinggal di tenda dulu. Nabung untuk rumah di Jalan Sigura-gura, Malang.'}</div>` : L.engaged ? `💍 Bertunangan dengan <b>${FRIENDS[L.id].name}</b> · pernikahan hari ke-${L.wedDay}` : `💕 Pacaran dengan <b>${FRIENDS[L.id].name}</b> sejak hari ke-${L.since} · kencan ${L.dates || 0}×` })); }
  { const HM = G.home; if (HM && HM.own) B.append(el('div', { class: 'bm-card', style: 'margin-top:10px', html: `🏡 <b>Rumah Jl. Sigura-gura 21</b> · ${HM.left > 0 ? `cicilan sisa ${HM.left} hari (${rp(HM.left * HOME_CICIL)})${HM.debt ? ` · tunggakan ${rp(HM.debt)}` : ''}` : 'lunas ✅'}${RENOV.filter(r => renovOk(r[0])).length ? ' · renovasi: ' + RENOV.filter(r => renovOk(r[0])).map(r => r[1].split(' ')[0]).join(' ') : ''}` })); }
  { const CR = G.car; if (CR && (CR.type || CR.sim)) B.append(el('div', { class: 'bm-card', style: 'margin-top:10px', html: CR.type ? `🚗 <b>${CAR_SHOP[CR.type][0].slice(2)}</b> · servis ${G.day - (CR.serv ?? CR.day)} hari lalu${G.day - (CR.serv ?? CR.day) > SERVIS_DAYS ? ' ⚠️' : ''} · pakai lewat tombol 🚗 di halte` : '🪪 Punya SIM A · pilih mobil di Kawi Motor' })); }
  if (G.kawi && G.kawi.st) B.append(el('div', { class: 'bm-card', style: 'margin-top:10px', html: `🏠 <b>Rumah Makan Jalan Kawi:</b> ${G.kawi.st >= 5 ? 'sudah diresmikan 🎉' : `tahap ${G.kawi.st} dari 5`}` }));
}
function bmTeman(B) {
  B.append(el('div', { class: 'sub', style: 'margin-bottom:8px', html: 'Ngobrol tiap hari (+1), beri hadiah kesukaan (+3, 1× sehari), bantu permintaan. ★ = sahabat, ♥ = teman perempuan. Di ★/♥ tertentu muncul <b>adegan khusus</b>.' }));
  const gName = k => { const [kd, key] = k.split(':'); return kd === 'fish' ? (FISH[key] || {}).name || key : DISH[key] ? DISH[key].name : key; }, g = el('div', { class: 'bm-grid' });
  for (const id in FRIENDS) { const F = FRIENDS[id], h = fHearts(id), D = fData(id) || {}, K = (G.giftKnow || {})[id] || {}, [loc, act, on] = friendNow(id);
    const likes = Object.keys(K).filter(k => K[k] >= 2).map(gName), no = Object.keys(K).filter(k => K[k] < 0).map(gName), L = SCENES[id], nx = sceneNext(id);
    const sTxt = !L ? '' : !nx ? '🎬 Semua adegan sudah dilihat' : h >= nx.h ? `❗ <b>${nx.title}</b>: ${nx.hint}` : `🔒 Adegan berikutnya di ${fIcS(id)}${nx.h}`;
    const cd = el('div', { class: 'bm-card', html: `<div class="bm-face" style="${faceStyle(F)}">${F.face ? '' : F.ic}</div><div style="flex:1;min-width:0"><b>${F.name}</b>${F.cand ? ` <span class="bm-cand">${loveIs(id) ? '💍 pasangan hidup' : lovePartner() === id ? '💕 pacar' : '💍 calon pasangan'}</span>` : ''} <span class="sub">${F.role}</span>
      <div>${heartStr(h, id)}</div><div class="sub">${D.lastTalk === G.day ? '✅ Sudah ngobrol hari ini' : '💬 Belum ngobrol hari ini'} · 🎉 hari spesial ${HARI[F.day]}${fSpecial(id) ? ' <b>(hari ini!)</b>' : ''}</div>
      <div class="sub">📍 Sekarang: ${loc ? MAP_LOC[loc][2] + ' · ' : ''}${act}</div>
      <div class="sub">💖 ${likes.length ? 'Suka: ' + likes.join(', ') : 'Kesukaan belum diketahui'}${no.length ? ` · 😖 ${no.join(', ')}` : ''}</div>${sTxt ? `<div class="sub">${sTxt}</div>` : ''}<div class="bm-acts"></div></div>` }); g.append(cd);
    const acts = cd.querySelector('.bm-acts'), ab = (t, fn, dis) => { const b = el('button', { class: 'btn green', style: 'font-size:12px;padding:4px 9px;margin:4px 4px 0 0' }, t); b.disabled = !!dis; b.onclick = () => { fn(); bmRender(); }; acts.append(b); };
    if (CAMP_FRIENDS.includes(id)) { ab(h >= 4 ? (inviteNow(id) ? '🔥 Sudah diajak malam ini' : G.minute >= 17 * 60 ? '🔥 Ajak kemah (besok sebelum 17:00)' : '🔥 Ajak kemah malam ini') : '🔥 Ajak kemah (butuh ♥4)', () => inviteFriend(id), !inviteOk(id));
      if (G.hutanSeen && h >= 4 && !inviteNow(id)) ab('🌲 Ajak ke Hutan Pinus', () => inviteFriend(id, 'hutan'), !inviteOk(id)); } }
  B.append(g);
  { const got = Object.keys(G.hperk || {}).filter(k => PK_TXT[k]); if (got.length) B.append(el('div', { class: 'bm-card', style: 'margin-top:10px;display:block', html: '<b>🎁 Hadiah dari adegan</b>' + got.map(k => `<div class="sub">${PK_TXT[k]}</div>`).join('') })); }
}
function bmPeta(B) {
  const here = scene === 'perahu' ? ({ situ: 'camp', pantai: 'pantai', sarangan: 'sarangan', leuwi: 'hutan', bakau: 'bedul' }[fishing.loc] || 'dermaga') : ({ kayak: 'bedul', selam: 'susur', warung: 'hub', kafe: 'pantai', situ: 'camp', puncak: 'hutan', rumah: 'sigura' }[scene] || scene);
  const map = el('div', { class: 'bm-map', style: 'background-image:url(assets/extra/peta_dunia.webp)' }), info = el('div', { class: 'bm-info', html: `🕐 ${HARI[dow(G.day)]}, ${clock(G.minute)} · Klik wajah atau nama tempat untuk melihat keterangan. Wajah abu-abu = sedang istirahat/tidur.` });
  const at = {}; for (const id in FRIENDS) { const [loc, act, on] = friendNow(id); if (loc) (at[loc] = at[loc] || []).push([id, act, on]); }
  if (G.kawiOk) (at.kawi = at.kawi || []).push(['ibu', G.minute >= 7 * 60 && G.minute < 18 * 60 ? 'Menunggu di depan Pecel Mbok Kawi' : 'Di rumah', G.minute >= 7 * 60 && G.minute < 18 * 60]);
  for (const k in MAP_LOC) { const [px, py, nm, lk] = MAP_LOC[k], lock = lk && !isUnlocked(lk), pin = el('div', { class: 'bm-pin' + (lock ? ' lock' : '') + (here === k ? ' here' : ''), style: `left:${px}%;top:${py}%` });
    const fc = el('div', { class: 'bm-faces' }); for (const [id, act, on] of lock ? [] : at[k] || []) { const F = FRIENDS[id] || { name: 'Ibu', face: 'assets/npc/kawi_ibu_potret.webp', ic: '🧕' }, f = el('div', { class: 'bm-mini' + (on ? '' : ' off'), style: faceStyle(F), title: F.name }, F.face ? '' : F.ic);
      f.onclick = e => { e.stopPropagation(); sfx('pop'); info.innerHTML = `<b>${F.name}</b> ${id !== 'ibu' ? heartStr(fHearts(id), id) : ''}<br>📍 ${nm} · ${act}`; }; fc.append(f); }
    pin.append(fc, el('div', { class: 'nm' }, (lock ? '🔒 ' : '') + nm + (here === k ? ' · kamu di sini' : '')));
    pin.onclick = () => { const list = lock ? [] : at[k] || [], pi = PETA_INFO.find(q => q[0] === (k === 'camp' ? 'situ' : k)); info.innerHTML = lock ? `🔒 <b>${nm}</b> belum terbuka.${pi ? `<div class="sub">${pi[2]}</div>` : ''}` : `<b>${nm}</b>${here === k ? ' (kamu di sini)' : ''}${pi ? `<div class="sub">${pi[2]}</div>` : ''}${list.length ? list.map(([id, act]) => `• ${(FRIENDS[id] || { name: 'Ibu' }).name}: ${act}`).join('<br>') : 'Tidak ada teman di sini sekarang.'}`; };
    map.append(pin); }
  B.append(map, info);
  const away = Object.keys(FRIENDS).filter(id => !friendNow(id)[0]); if (away.length) B.append(el('div', { class: 'sub', style: 'margin-top:6px', html: '🚌 Tidak di peta: ' + away.map(id => `<b>${FRIENDS[id].name}</b> (${friendNow(id)[1]})`).join(' · ') }));
}
function bmBadge(B) {
  const got = G.badges || {}, n = BADGES.filter(b => got[b[0]]).length; B.append(el('div', { style: 'font-weight:700;margin-bottom:8px', html: `🏅 ${n} / ${BADGES.length} pencapaian · tiap pencapaian memberi hadiah uang` }));
  const g = el('div', { class: 'bm-badges' });
  for (const [id, nm, ds, fn, tg, rw] of BADGES) { let v = 0; try { v = fn(); } catch (e) {} const ok = !!got[id], pct = Math.min(100, v / tg * 100), fmt = x => tg >= 100000 ? rp(Math.min(x, tg)) : Math.min(x, tg);
    g.append(el('div', { class: 'bm-card', style: ok ? '' : 'opacity:.85', html: `<img src="assets/badge/${id}.webp" style="width:56px;height:56px;flex:none${ok ? '' : ';filter:grayscale(1) brightness(.75)'}"><div style="flex:1"><b>${nm}</b><div class="sub">${ds}</div>${ok ? `<div class="sub">✅ Hari ${got[id]} · +${rp(rw)}</div>` : `<div class="bar"><i style="width:${pct}%"></i></div><div class="sub">${fmt(v)} / ${fmt(tg)} · hadiah ${rp(rw)}</div>`}</div>` })); }
  B.append(g);
}
function bmKoleksi(B) {
  const dex = G.dex || {}, fk = Object.keys(FISH), K = G.koleksi || {}, R = G.rasi || {}, M = campState().meals || {};
  B.append(el('div', { style: 'font-weight:700', html: `🐟 Galeri Ikan · ${fk.filter(k => dex[k]).length} / ${fk.length}` }));
  const g = el('div', { style: 'display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:6px;margin:6px 0 12px' });
  for (const k of fk) { const ok = dex[k]; const tile = el('div', { title: ok ? `${FISH[k].name} · ${FISH[k].rar} · terbesar ${(dex[k].max || 0).toFixed ? dex[k].max.toFixed(2) : dex[k].max} kg` : '???', style: 'background:#fff8e7;border:2px solid #d8b47a;border-radius:8px;padding:4px;text-align:center;font-size:10.5px', html: `<img src="${toLoad['f_' + k] || 'assets/fish/' + k + '.webp'}" onerror="this.style.visibility='hidden'" style="width:60px;height:34px;object-fit:contain${ok ? '' : ';filter:brightness(0) opacity(.35)'}"><div>${ok ? FISH[k].name : '???'}</div>` }); tile.style.cursor = 'pointer'; tile.onclick = () => { bmClose(); phoneOpen(); phone.fromBm = true; phoneShow('fish', k); }; g.append(tile); }
  B.append(g);
  const kol = ['bintang', 'cangkang', 'mutiara', 'botol', 'kerang', 'teripang', 'koin', 'sampah'].filter(k => SSB[k]);
  B.append(el('div', { class: 'bm-card', html: `<div style="flex:1"><b>🐚 Koleksi Pantai & Laut</b><div class="sub">${kol.map(k => `${SSB[k][1]} ${SSB[k][0]} ×${K[k] || 0}`).join(' · ')}</div></div>` }));
  B.append(el('div', { class: 'bm-card', style: 'margin-top:8px', html: `<div style="flex:1"><b>✨ Rasi Bintang</b> ${Object.keys(R).length}/${RASI.length}<div class="sub">${RASI.map(r => R[r.id] ? '✨ ' + r.name : '❔ ???').join(' · ')}</div></div>` }));
  B.append(el('div', { class: 'bm-card', style: 'margin-top:8px', html: `<div style="flex:1"><b>🍽️ Masakan Kemah</b> ${Object.keys(M).length}/${Object.keys(COOK).length}<div class="sub">${Object.keys(COOK).map(k => M[k] ? COOK[k].name : '???').join(' · ')}</div></div>` }));
}
addEventListener('keydown', e => { if (e.key !== 'Tab' || scene === 'title' || !G) return; if (BM.open) bmClose(); else if (!menuOpen || phone.open) bmOpen(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && BM.open) { e.stopPropagation(); bmClose(); } }, true);

const APPS = [
  { id: 'save', name: 'Simpan', ic: '💾', bg: '#2e86c1' }, { id: 'rasa', name: 'Rasa-Rasa', ic: '⭐', bg: '#e67e22', show: () => kwRmOpen() }, { id: 'kirim', name: 'Titip Kirim', ic: '📦', bg: '#2c7a7b', show: () => kwRmOpen() }, { id: 'gallery', name: 'Galeri Ikan', ic: '🐟', bg: '#16a085' },
  { id: 'tas', name: 'Tas', ic: '🎒', bg: '#d35400' }, { id: 'resep', name: 'Resep', ic: '📜', bg: '#8e5a2b' },
  { id: 'cuaca', name: 'Cuaca', ic: '🌦️', bg: '#5d6d7e' }, { id: 'peta', name: 'Peta', ic: '🗺️', bg: '#27ae60' },
  { id: 'misi', name: 'Misi', ic: '📋', bg: '#c0392b' }, { id: 'pesan', name: 'Pesan', ic: '💬', bg: '#1abc9c' }, { id: 'mitra', name: 'Mitra', ic: '🤝', bg: '#b9770e' },
  { id: 'album', name: 'Album', ic: '📷', bg: '#8e44ad' }, { id: 'badge', name: 'Pencapaian', ic: '🏅', bg: '#b7950b' }, { id: 'kenalan', name: 'Kenalan', ic: '💞', bg: '#d9547a' }, { id: 'jurnal', name: 'Jurnal Kemah', ic: '📔', bg: '#a0703c' }, { id: 'pesanan', name: 'Pesanan Ikan', ic: '📦', bg: '#2e86c1' }, { id: 'setting', name: 'Pengaturan', ic: '⚙️', bg: '#7f8c8d' },
];
function phoneOpen() { if (scene === 'title') return; phone.fromBm = false; phone.open = true; menuOpen = true; hint(null); phone.stack = []; phoneShow('home'); $('phone').classList.remove('hidden'); sfx('bite'); }
function phoneClose() { if (!phone.open) return; phone.open = false; menuOpen = false; $('phone').classList.add('hidden'); save(); }
function phoneBack() { if (phone.fromBm && phone.stack.length <= 2) { phone.fromBm = false; phoneClose(); bmOpen('koleksi'); return; } if (phone.stack.length > 1) { phone.stack.pop(); const v = phone.stack.pop(); phoneShow(v.id, v.arg); } else phoneClose(); }
function phoneShow(id, arg) {
  if (BM_OF[id]) { phoneClose(); bmOpen(BM_OF[id]); return; }
  phone.stack.push({ id, arg }); $('ph-time').textContent = clock(G.minute);
  const sc = $('phone-screen'); sc.innerHTML = ''; sc.className = id === 'home' ? '' : 'app'; sc.scrollTop = 0;
  const h = t => sc.append(el('div', { class: 'ph-h' }, t));
  const card = html => { const c = el('div', { class: 'ph-card', html }); sc.append(c); return c; };
  const btn = (label, cls, fn, dis) => { const b = el('button', { class: 'ph-btn ' + (cls || '') }, label); b.onclick = fn; if (dis) b.disabled = true; return b; };
  if (id === 'home') {
    { const l = G.lv || 1, a = lvTotal(l), b = lvTotal(l + 1), pct = l >= LV_MAX ? 100 : ((G.xp || 0) - a) / (b - a) * 100;
      const nextL = LOCKS.find(L => !isUnlocked(L.id)), q = nextL && (G.lq || {})[nextL.id];
      sc.append(el('div', { class: 'ph-lv', html: `<b>🎣 Level Pemancing ${l}</b> · <i>${lvTitle()}</i> <span class="sub">${G.xp || 0}${l < LV_MAX ? ' / ' + b : ''} XP</span><div class="bar"><i style="width:${pct}%"></i></div>${nextL ? `<div class="sub">${q ? `📜 ${nextL.goalTxt} (${q.got}/${nextL.n}) → ${nextL.ic} ${nextL.name}` : `🔒 ${nextL.ic} ${nextL.name}: Lv ${nextL.lv}${nextL.stars ? ' + warung ⭐' + nextL.stars : ''}`}</div>` : '<div class="sub">🔓 Semua lokasi sudah terbuka</div>'}${lvNextPerks(3).length ? '<div class="sub" style="margin-top:4px"><b>🎁 Hadiah level berikutnya</b>' + lvNextPerks(3).map(([lv, P]) => `<div>Lv ${lv}: ${P.t}</div>`).join('') + '</div>' : ''}` })); }
    if (G.cuti && G.cuti.end !== 'resign') { sc.append(el('div', { html: usahaHTML() }));
      if (G.cuti.end === 'kantor' && storyScore() >= USAHA_TARGET) sc.append(button('🎣 Ajukan resign — jadi pengusaha', 'green', resignNow)); }
    if (G.cuti) sc.append(el('div', { class: 'ph-cuti', html: G.cuti.end ? (G.cuti.end === 'resign' ? '🎣 <b>Pengusaha perikanan & kuliner</b>' : '🏢 Kerja kantoran · akhir pekan di Saguling') : `🏖️ Sisa cuti besar: <b>${Math.max(0, cutiLeft())} hari</b>${unreadMsgs() ? ` · 💬 <b>${unreadMsgs()}</b> pesan baru` : ''}` }));
    sc.append(el('div', { class: 'ph-hello', html: `<b>Halo, Bambi!</b><div>Hari ${G.day} · ${clock(G.minute)} · ${isRaining() ? '🌧️ hujan' : '☀️ cerah'}</div><div>💰 ${rp(G.money)} · 🧊 ${G.cooler.length}/${coolerMax()} ikan · 💡 ${G.ilham || 0}</div>` }));
    const g = el('div', { class: 'ph-grid' });
    for (const a of APPS) { if (a.show && !a.show()) continue; const d = el('div', { class: 'ph-app', html: `<div class="ic" style="background:${a.bg}">${a.ic}</div>${a.name}` }); d.onclick = () => { sfx('cast'); phoneShow(a.id); }; g.append(d); }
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
  } else if (id === 'album') {
    h('📷 Album Foto');
    const A = albumGet();
    if (!A.length) card('<div class="sub">Belum ada foto. Tekan <b>C</b> di mana saja untuk memotret — paling indah saat bersantai di api unggun: duduk diam sebentar, lalu Bambi menengadah ke langit.</div>');
    else {
      card(`<div class="sub">${A.length}/${ALBUM_MAX} foto · ketuk foto untuk memperbesar. Foto tersimpan di browser ini (terpisah dari save).</div>`);
      const g = el('div', { class: 'ph-album' }); sc.append(g);
      A.forEach((p, i) => { const im = el('img', { src: p.d, title: `Hari ${p.day} · ${p.t}` }); im.onclick = () => phoneShow('foto', i); g.append(im); });
    }
  } else if (id === 'foto') {
    const A = albumGet(), p = A[arg]; if (!p) { phoneBack(); return; }
    h('📷 Foto');
    sc.append(el('img', { src: p.d, class: 'ph-foto' }));
    { const sent = p.sent || [], c = card(`📤 <b>Kirim ke teman</b><div class="sub">Teman akan membalas sebentar lagi lewat HP › Pesan.</div>`);
      for (const to of ['rani', 'ibu', 'dimas']) c.append(btn(sent.includes(to) ? `✅ ${CONTACTS[to].ic} terkirim` : `${CONTACTS[to].ic} ${CONTACTS[to].name.split(' (')[0]}`, sent.includes(to) ? '' : 'green', () => { photoSend(p, arg, to); phoneShow('foto', arg); }, sent.includes(to))); }
    card(`<b>${p.at}</b><div class="sub">Hari ${p.day} · ${p.t}</div>`).append(btn('🗑️ Hapus foto', 'red', () => { if (!confirm('Hapus foto ini?')) return; const B = albumGet(); B.splice(arg, 1); localStorage.setItem(ALBUM_KEY, JSON.stringify(B)); phoneBack(); }));
  } else if (id === 'gallery') {
    const all = Object.keys(FISH), got = all.filter(k => G.dex[k]);
    h('🐟 Galeri Ikan'); card(`Tertangkap <b>${got.length}/${all.length}</b> jenis${got.length === all.length ? ' 🏆 Lengkap!' : ''}`);
    const g = el('div', { class: 'ph-fish' });
    for (const k of all) {
      const d = G.dex[k], c = el('div', { class: d ? '' : 'unk', html: `<img src="${toLoad['f_' + k]}"><b>${d ? FISH[k].name.replace('Ikan ', '') : '???'}</b><br><span class="tag t-${FISH[k].rar}">${FISH[k].rar}</span><div style="color:#d4ac0d;font-size:10px">${difTxt(k)}</div>` });
      c.onclick = () => phoneShow('fish', k); g.append(c);
    }
    sc.append(g);
  } else if (id === 'fish') {
    const k = arg, F = FISH[k], d = G.dex[k];
    const lok = F.rain ? (F.rain === 'situ' ? 'Situ Datar Buana' : 'Waduk Saguling') + ' · <b>hanya saat hujan</b> 🌧️' : [F.w ? 'Waduk Saguling' : '', SITU_FISH[k] || F.situW ? 'Situ Datar Buana' : '', SAR_FISH[k] || F.sar ? 'Telaga Sarangan' : '', LEUWI_FISH[k] ? 'Leuwi Hutan Pinus 🌲' : '', F.bakau ? 'Hutan Bakau Alas Purwo 🐊' : '', F.laut ? 'Laut Pantai Ciletuh 🌊' : ''].filter(Boolean).join(' & ') + (F.season ? ` · <b>musiman</b>: ${musimTxt(F.season)}` : '');
    const dalam = F.zone[0] < 500 ? 'Dangkal' : F.zone[0] < 800 ? 'Sedang' : 'Dalam';
    h(d ? F.name : '??? (belum tertangkap)');
    sc.append(el('div', { class: 'ph-card ph-big' + (d ? '' : ' ph-fish'), html: `<div class="${d ? '' : 'unk'}"><img src="${toLoad['f_' + k]}"></div>
      <div class="ph-stat"><div>⭐ ${F.rar}</div><div>📍 ${dalam}</div><div>💰 ±${rp(F.price)}</div><div>⚖️ ${F.kg[0]}–${F.kg[1]} kg</div>
      <div>🎣 Tertangkap: ${d ? d.n : 0}</div><div>🏅 Terberat: ${d ? d.max.toFixed(2) + ' kg' : '-'}</div>
      <div>💪 <span style="color:#d4ac0d">${difTxt(k)}</span></div><div>${d ? patOf(k).ic + ' ' + patOf(k).name : '🌀 ???'}</div></div>
      <div class="sub" style="margin-top:8px">Pola: ${d ? patOf(k).desc : 'Tangkap dulu untuk tahu cara ikan ini melawan.'}</div>
      <div class="sub" style="margin-top:8px">Lokasi: ${lok || '-'}</div>
      <div class="sub">Bisa dimasak: ${Object.keys(DISH).filter(x => DISH[x].fish.includes(k)).map(x => DISH[x].name).join(', ') || 'tidak — jual mentah'}</div>` }));
  } else if (id === 'tas') { phoneClose(); menuTas(); }
  else if (id === 'resep') {
    h('📜 Resep Warung');
    { const A = campState().album, done = Object.keys(COOK).filter(k => A[k]);
      card(`<b>🏕️ Masakan Camping</b> <span class="sub">(${done.length}/${Object.keys(COOK).length} pernah matang sempurna)</span><div class="sub">${Object.keys(COOK).map(k => (A[k] ? '✅ ' : '▫️ ') + COOK[k].name + (A[k] ? ` ×${A[k]}` : '')).join(' · ')}</div>`); }
    card(`<div class="ph-row"><span style="font-size:26px">💡</span><div><b>${G.ilham || 0} Ilham Koki</b><div class="sub">Dapat dari ikan jenis baru, misi selesai, warung naik bintang & malam warung ramai.</div></div></div>`);
    const order = Object.keys(DISH).sort((a, b) => (!!G.recipes[b] - !!G.recipes[a]) || (!risetReq(a) - !risetReq(b)) * -1);
    for (const d of order) {
      const own = G.recipes[d], n = own ? canMake(d) : 0, fishTxt = DISH[d].fish.length ? 'Ikan: ' + DISH[d].fish.map(t => (G.dex[t] ? FISH[t].name.replace('Ikan ', '') : `<span style="opacity:.45" title="belum pernah ditangkap">${FISH[t].name.replace('Ikan ', '')}?</span>`)).join('/') + ' · ' : 'Tanpa ikan · ';
      const c = card(`<div class="ph-row"><img src="${DISH_ICON[d].src}" style="width:56px;height:26px;object-fit:contain;${own ? '' : 'filter:grayscale(1);opacity:.5'}"><b>${DISH[d].name}</b> ${own ? `<span style="color:#d4ac0d">${rStars(d)}</span>` + (n ? ` <span class="tag" style="background:#27ae60">bisa ${n}</span>` : '') : '🔒'}</div>
        <div class="sub">${fishTxt}${RESEP[d].bahan.map(b => BAHAN[b].name).join(', ')}</div>
        <div class="sub">${own ? `Harga dasar ${rp(dishPrice(d))}${rLv(d) > 1 ? ` (+${Math.round((rMult(d) - 1) * 100)}%)` : ''}` : `Riset: 💡${risetIlham(d)} + ${rp(RESEP[d].price)}`}</div>`);
      const r = el('div', { class: 'ph-row', style: 'margin-top:6px' }), back = () => { phone.stack.pop(); phoneShow('resep'); };
      if (!own) { const why = risetReq(d); r.append(btn(why ? `🔒 ${why}` : '🧪 Riset resep', 'green', () => { if (risetResep(d)) back(); }, !!why)); }
      else if (rLv(d) < RLV_MAX) { const u = upCost(d), why = upgReq(d);
        r.append(btn(`⬆️ Upgrade ★${rLv(d) + 1}: ${rp(u.money)} + ${u.fish ? u.fish + ' ikan' : u.bahan + '× bahan'}`, '', () => { if (upgResep(d)) back(); }, !!why));
        if (why) r.append(el('span', { class: 'sub', style: 'color:#c0392b;margin-left:6px' }, why)); }
      else r.append(el('b', { style: 'color:#d4ac0d' }, '🏅 Resep sempurna!'));
      c.append(r);
    }
  } else if (id === 'rasa') {
    h('⭐ Rasa-Rasa · Penyetan Arek Bambi'); const M = frz();
    const avg = M.rev.length ? M.rev.reduce((a, r) => a + r.s, 0) / M.rev.length : 0;
    card(`<b>Penyetan Arek Bambi</b> · Jl. Kawi Atas, Malang<div class="sub">${M.rev.length ? `rata-rata <b>${avg.toFixed(1)} ★</b> dari ${M.rev.length} ulasan · ` : ''}${M.served} pelanggan · ${'★'.repeat(kwRmStars())}</div>`);
    if (!M.rev.length) card('<div class="sub">Belum ada ulasan. Buka Penyetan malam hari (17:00–22:00)!</div>');
    for (const r of M.rev) card(`<b>${r.n}</b> <span style="color:#e6a400">${'★'.repeat(r.s)}${'☆'.repeat(5 - r.s)}</span> <span class="sub">hari ${r.d}</span><div>${r.t}</div>`);
  } else if (id === 'kirim') { phoneClose(); menuFreezer(true); return;
  } else if (id === 'cuaca') {
    h('🌦️ Cuaca');
    const w = G.weather || {};
    card(`<div style="font-size:42px;text-align:center">${isRaining() ? '🌧️' : w.rain ? '⛅' : '☀️'}</div><div style="text-align:center"><b>${isRaining() ? 'Sedang hujan' : 'Hari ini'}</b></div>
      <div class="sub" style="text-align:center">${w.rain ? `Hujan jam ${clock(w.start)}–${clock(w.end)}` : 'Cerah sepanjang hari'}</div>`);
    card(`<b>Tips hujan</b><div class="sub">Saat hujan ikan lebih cepat menyambar & ikan langka lebih sering. Ikan khusus: <b>Betutu Emas</b> (Saguling) dan <b>Ikan Mas Merah</b> (Situ).</div>`);
  } else if (id === 'peta') {
    h('🗺️ Peta');
    const here = scene === 'perahu' ? (fishing.loc === 'situ' ? 'situ' : fishing.loc === 'pantai' ? 'pantai' : fishing.loc === 'sarangan' ? 'sarangan' : fishing.loc === 'leuwi' ? 'hutan' : fishing.loc === 'bakau' ? 'bedul' : 'dermaga') : scene === 'kayak' ? 'bedul' : scene;
    const L = PETA_INFO;
    for (const [k, t, d] of L) card(`<b>${t}</b> ${here === k || (k === 'hub' && here === 'warung') ? '<span class="tag" style="background:#e67e22">kamu di sini</span>' : ''}<div class="sub">${d}</div>`);
  } else if (id === 'pesanan') {
    h('📦 Pesanan Ikan');
    card(`<div class="sub">Teman-teman Bambi memesan ikan hari ini. Kirim dari cooler lewat kurir desa → uang + ❤️ +2. Pesanan berganti tiap hari.</div>`);
    for (const o of ordersToday().list) { const F = FRIENDS[o.who], ok = orderFishIdx(o) !== undefined;
      const c = card(`${fFace(o.who, 30)} <b>${F.name}</b>${o.done ? ' ✅' : ''}<div class="sub">Minta: <b>${FISH[o.type].name}</b> minimal <b>${o.kg.toFixed(1)} kg</b> · imbalan <b>${rp(o.reward)}</b></div>`);
      if (!o.done) c.append(btn(ok ? '📦 Kirim' : 'Belum punya ikannya', ok ? 'green' : '', () => { orderDeliver(o); phoneShow('pesanan'); }, !ok)); }
    const T = G.tour, sat = dow(G.day) === 6;
    card(`🏆 <b>Turnamen Sabtu</b><div class="sub">${T && T.day === G.day ? (T.active ? 'Sedang berlangsung di Waduk Saguling!' : `Hari ini selesai — peringkat ${T.rank}.`) : sat && G.minute < 10 * 60 ? 'HARI INI 07:00–10:00 di Waduk Saguling — naik perahu untuk mendaftar!' : `Setiap Sabtu 07:00–10:00 di Waduk Saguling. ${sat ? 'Pendaftaran sudah tutup.' : `Sabtu berikutnya: hari ke-${G.day + ((6 - dow(G.day) + 7) % 7 || 7)}.`}`}</div>`);

  } else if (id === 'badge') {
    const got = G.badges || {}, nG = BADGES.filter(b => got[b[0]]).length; h(`🏅 Pencapaian · ${nG}/${BADGES.length}`);
    sc.append(el('div', { class: 'sub', style: 'margin:0 4px 6px' }, 'Setiap pencapaian memberi hadiah uang. Terus mancing, masak, berkemah & menjelajah!'));
    for (const [id, nm, ds, fn, tg, rw] of BADGES) { let v = 0; try { v = fn(); } catch (e) {} const ok = !!got[id], pct = Math.min(100, v / tg * 100), fmt = x => tg >= 100000 ? rp(Math.min(x, tg)) : Math.min(x, tg);
      sc.append(el('div', { class: 'ph-card', style: `display:flex;gap:8px;align-items:center${ok ? '' : ';opacity:.85'}`, html: `<img src="assets/badge/${id}.webp" style="width:52px;height:52px;flex:none${ok ? '' : ';filter:grayscale(1) brightness(.75)'}"><div style="flex:1"><b>${ok ? '' : '🔒 '}${nm}</b><div class="sub">${ds}${ok ? ` · ✅ Hari ${got[id]}` : ` · hadiah ${rp(rw)}`}</div>${ok ? '' : `<div style="height:7px;background:#ddd;border-radius:4px;margin-top:3px"><i style="display:block;height:100%;width:${pct}%;background:#d4ac0d;border-radius:4px"></i></div><div class="sub">${fmt(v)} / ${fmt(tg)}</div>`}</div>` })); }
  } else if (id === 'jurnal') {
    h('📔 Jurnal Kemah');
    const L = (G.campLog || { list: [] }).list, R = G.rasi || {}, gear = campState().gear || [];
    card(`<b>Rasi bintang</b> ${Object.keys(R).length}/${RASI.length}<div class="sub">${RASI.map(r => R[r.id] ? '✨ ' + r.name : '❔ ???').join(' · ')}</div><div class="sub" style="margin-top:4px">🎒 Perlengkapan: ${gear.length ? gear.map(k => CAMP_GEAR[k].ic + ' ' + CAMP_GEAR[k].name).join(', ') : 'belum ada (beli di Pos Jaga)'}</div>`);
    { const M = campState().meals || {}, ks = Object.keys(COOK); card(`🍽️ <b>Masakan Kemah</b> ${Object.keys(M).length}/${ks.length}<div class="sub">${ks.map(k => M[k] ? (MEAL_CG[k] ? `<img src="assets/makan/${MEAL_CG[k]}.webp" style="width:54px;height:36px;object-fit:cover;border-radius:4px;vertical-align:middle" title="${COOK[k].name}">` : '✅') + ' ' + COOK[k].name : '❔ ???').join('<br>')}</div>`); }
    if ((G.trophies || []).length) card(`🏆 <b>Lemari Piala</b><div class="sub">${G.trophies.map(t => `🏆 Hari ${t.day}: ${FISH[t.type].name} ${t.kg.toFixed(2)} kg`).join('<br>')}</div>`);
    if (!L.length) card('<div class="sub">Belum ada catatan. Tidur di tenda semalam, nanti Bambi menulis jurnal di sini.</div>');
    for (const e of L) card(`<b>Hari ${e.day}</b> · ${e.site} · ${e.w}<div class="sub">⛺ ${e.tent}${e.fr.length ? ' · 👥 bareng ' + e.fr.join(' & ') : ' · sendirian, tenang'}</div><div class="sub">🍽️ ${e.dishes.length ? e.dishes.join(', ') : 'tidak masak'}${e.rasi ? ' · 🔭 ' + e.rasi : ''}</div>`);
  } else if (id === 'kenalan') {
    h('💞 Kenalan');
    card('<div class="sub">Ngobrol tiap hari (+1), beri hadiah kesukaan (+3, 1× sehari), bantu permintaan. Tiap 3 poin = 1 ♥. Di ♥ tertentu muncul <b>adegan khusus</b>.</div>');
    const gName = k => { const [kd, key] = k.split(':'); return kd === 'fish' ? FISH[key].name : DISH[key] ? DISH[key].name : key; };
    for (const fid in FRIENDS) {
      const F = FRIENDS[fid], hh = fHearts(fid), K = (G.giftKnow || {})[fid] || {};
      const likes = Object.keys(K).filter(k => K[k] >= 2).map(gName), no = Object.keys(K).filter(k => K[k] < 0).map(gName);
      const L = SCENES[fid], nx = sceneNext(fid), seen = L ? L.filter(s => G.scenes && G.scenes[s.id]).length : 0;
      const sTxt = !L ? '🎬 Adegan khusus menyusul' : !nx ? `🎬 Semua adegan sudah dilihat (${seen}/${L.length})` : hh >= nx.h ? `✨ <b>${nx.title}</b> — ${nx.hint}` : `🔒 Adegan berikutnya di ♥${nx.h} · dilihat ${seen}/${L.length}`;
      const face = F.face ? `<div class="kn-face" style="background-image:url(${F.face})${F.fs === 2 ? ';background-size:200% auto;background-position:0 8%' : ''}"></div>` : `<div class="kn-face emo">${F.ic}</div>`;
      const cd = card(`<div class="kn-row">${face}<div class="kn-info"><b>${F.name}</b> <span class="sub">${F.role}</span><div>${heartStr(hh, fid)}${hh < HEART_MAX ? ` <span class="sub">${fPts(fid) % HEART_PTS}/${HEART_PTS}</span>` : ' <span class="sub">sahabat!</span>'}</div>`
        + `<div class="sub">📍 ${F.where} · 🎉 hari spesial: ${HARI[F.day]}${fSpecial(fid) ? ' <b>(hari ini!)</b>' : ''}</div>`
        + `<div class="sub">💖 ${likes.length ? 'Suka: ' + likes.join(', ') : 'Kesukaan belum diketahui — coba beri hadiah'}</div>${no.length ? `<div class="sub">😖 Tidak suka: ${no.join(', ')}</div>` : ''}<div class="sub">${sTxt}</div>${inviteNow(fid) ? (invSite() === 'hutan' ? '<div class="sub">🌲 <b>Menginap di Hutan Pinus malam ini</b> (datang 17:00)</div>' : '<div class="sub">🔥 <b>Datang ke api unggun Area Camping malam ini</b> (17:00–21:30)</div>') : ''}</div></div>`);
      if (CAMP_FRIENDS.includes(fid)) cd.append(btn(hh >= 4 ? (inviteNow(fid) ? '🔥 Sudah diajak malam ini' : G.minute >= 17 * 60 ? '🔥 Ajak kemah (besok sebelum 17:00)' : '🔥 Ajak kemah malam ini') : '🔥 Ajak kemah (butuh ♥4)', 'green', () => { inviteFriend(fid); phoneShow('kenalan'); phone.stack.pop(); }, !inviteOk(fid)));
      if (CAMP_FRIENDS.includes(fid) && G.hutanSeen && hh >= 4 && !inviteNow(fid)) cd.append(btn('🌲 Ajak ke Hutan Pinus (menginap)', 'green', () => { inviteFriend(fid, 'hutan'); phoneShow('kenalan'); phone.stack.pop(); }, !inviteOk(fid)));
    }
    const PK = PK_TXT;
    const got = Object.keys(G.hperk || {}).filter(k => PK[k]);
    if (got.length) card('<b>🎁 Hadiah dari adegan</b>' + got.map(k => `<div class="sub">${PK[k]}</div>`).join(''));
  } else if (id === 'misi') {
    h('📋 Misi & Warung');
    card(`<b>Warung Sambelan Sunda</b><div style="font-size:20px;color:#d4ac0d">${starTxt(G.stars || 1)}</div><div class="sub">Reputasi ${G.rep}${(G.stars || 1) < 5 ? ` · bintang berikutnya di ${STAR_REP[(G.stars || 1) + 1]}` : ' · Warung Terkenal Saguling 🏆'}</div>`);
    if (G.tut >= 0) card(`<b>🎓 Tutorial ${G.tut + 1}/${TUT.length}</b><div class="sub">${tutText(G.tut)}</div>`);
    const allDone = (G.missions || []).length && G.missions.every(m => m.done), stk = mStreakNow();
    card(`<b>🎁 Bonus harian</b><div class="sub">${allDone ? 'Sudah diambil hari ini ✅' : `Selesaikan ketiga misi → <b>${rp(missionBonus())}</b> + 💡2`}${stk ? ` · 🔥 beruntun ${stk} hari` : ''}<br>Tiap hari beruntun bonus +10% (maks +50%).</div>`);
    (G.missions || []).forEach((m, i) => { const pct = Math.round(m.got / m.n * 100);
      const c = card(`${m.done ? '✅' : '▫️'} <b>${missionText(m)}</b><div class="sub">${m.type === 'earn' ? rp(m.got) + ' / ' + rp(m.n) : m.got + ' / ' + m.n} · hadiah ${rp(m.reward)} + 💡1</div><div class="g-bar"><i style="width:${pct}%"></i></div>`);
      if (!m.done && G.mReroll !== G.day) c.append(btn('🔄 Ganti misi ini (1× sehari)', '', () => { rerollMission(i); phone.stack.pop(); phoneShow('misi'); })); });
    if (G.mReroll === G.day) card('<div class="sub">🔄 Jatah ganti misi hari ini sudah dipakai.</div>');
    todayInfo().forEach(t => card(`<div class="sub">${t}</div>`));
  } else if (id === 'mitra') {
    h('🤝 Kemitraan Restoran');
    card('<div class="sub">Ajak koki ngobrol untuk memulai kerja sama, selesaikan misi perkenalannya, lalu pasok ikan sesuai pesanan mingguan. Makin tinggi kemitraan, makin besar keuntungan — kalian tumbuh bersama. Kirim pesanan lewat koki atau <b>papan menu</b>.</div>');
    for (const k in MITRA) { const c = card(mitraCard(k)); c.classList.add('ph-lv'); }
  } else if (id === 'pesan') {
    h('💬 Pesan');
    const msgs = G.msgs || [];
    if (!msgs.length) card('<div class="sub">Belum ada pesan.</div>');
    if (arg) { // isi percakapan
      const c = CONTACTS[arg]; h(`${c.ic} ${c.name}`);
      for (const m of msgs.filter(m => m.from === arg)) { m.read = true; sc.append(el('div', { class: 'ph-bubble', html: `${m.text}<div class="t">Hari ${m.day} · ${clock(m.time)}</div>` })); }
      storyTick(); updateHUD();
    } else for (const k of Object.keys(CONTACTS)) {
      const list = msgs.filter(m => m.from === k); if (!list.length) continue;
      const last = list[list.length - 1], un = list.filter(m => !m.read).length, c = CONTACTS[k];
      const d = card(`<b>${cFace(k, 30)} ${c.name}</b>${un ? ` <span class="ph-badge">${un}</span>` : ''}<div class="sub">${last.text.slice(0, 60)}${last.text.length > 60 ? '…' : ''}</div>`);
      d.style.cursor = 'pointer'; d.onclick = () => { sfx('cast'); phoneShow('pesan', k); };
    }
  } else if (id === 'setting') {
    h('⚙️ Pengaturan');
    const on = localStorage.getItem('bambi_sound') !== 'off';
    const c1 = card(`<b>Suara efek</b><div class="sub">${on ? 'Menyala' : 'Mati'}</div>`);
    c1.append(btn(on ? '🔇 Matikan' : '🔊 Nyalakan', '', () => { localStorage.setItem('bambi_sound', on ? 'off' : 'on'); phone.stack.pop(); phoneShow('setting'); }));
    const mon = musicOn();
    const mst = !AC ? 'audio belum aktif (klik layar)' : AC.state !== 'running' ? 'audio tertahan browser (' + AC.state + ') — klik layar' : Object.keys(trk.src).length ? '▶ memutar: ' + Object.keys(trk.src).join(', ') : 'musik kode (lagu: ' + (Object.entries(trk.st).map(([k, v]) => k + '=' + v).join(', ') || 'belum dimuat') + ')';
    const cm = card(`<b>Musik latar</b><div class="sub">${mon ? 'Menyala' : 'Mati'} · ${mst}</div>`);
    cm.append(btn(mon ? '🔇 Matikan musik' : '🎵 Nyalakan musik', '', () => { localStorage.setItem('bambi_music', mon ? 'off' : 'on'); phone.stack.pop(); phoneShow('setting'); }));
    const cv = card('<b>🎚️ Volume</b><div class="sub">Geser untuk mengatur keras-pelan suara</div>');
    for (const [k, lab] of [['music', '🎵 Musik'], ['sfx', '🔊 Efek suara']]) {
      const row = document.createElement('label'); row.style.cssText = 'display:flex;align-items:center;gap:8px;margin-top:6px';
      const val = document.createElement('span'); val.style.cssText = 'width:38px;text-align:right'; val.textContent = Math.round(volPref(k) * 100) + '%';
      const r = document.createElement('input'); r.type = 'range'; r.min = 0; r.max = 100; r.step = 5; r.value = Math.round(volPref(k) * 100); r.style.flex = '1';
      r.oninput = () => { localStorage.setItem('bambi_vol_' + k, r.value / 100); val.textContent = r.value + '%'; };
      r.onchange = () => { if (k === 'sfx') sfx('coin'); };
      r.onkeydown = e => e.stopPropagation(); // panah kiri/kanan untuk slider, bukan menggerakkan Bambi
      const nm = document.createElement('span'); nm.style.width = '96px'; nm.textContent = lab;
      row.append(nm, r, val); cv.append(row);
    }
    const tj = document.createElement('div'); tj.style.cssText = 'display:flex;gap:6px;margin-top:8px';
    tj.append(btn('🎉 Coba jingle level', '', () => jingle('level')), btn('🐉 Coba jingle legenda', '', () => jingle('legend'))); cv.append(tj);
    const fk = musicStyle() === 'funky';
    const cs = card(`<b>Gaya musik</b><div class="sub">${fk ? '🎋 Funky Angklung — energik: bass slap, piano elektrik, drum & angklung' : '🎶 Riang Sunda — kacapi, suling & kendang'}</div>`);
    cs.append(btn(fk ? '🎶 Ganti ke Riang Sunda' : '🎋 Ganti ke Funky Angklung', '', () => { localStorage.setItem('bambi_music_style', fk ? 'riang' : 'funky'); phone.stack.pop(); phoneShow('setting'); }));
    const dv = devOn();
    const cd = card(`<b>🛠️ Mode Developer</b><div class="sub">${dv ? 'AKTIF — memakai simpanan khusus developer (save asli kamu aman). Semua lokasi terbuka & alat uji di bawah.' : 'Mati. Untuk uji coba: simpanan terpisah, uang banyak, semua lokasi & ikan terbuka + alat cheat.'}</div>`);
    cd.append(btn(dv ? '⛔ Matikan mode developer' : '🛠️ Aktifkan mode developer', dv ? 'red' : '', () => { if (!confirm(dv ? 'Matikan mode developer? Game dimuat ulang dan kembali ke simpanan asli kamu.' : 'Aktifkan mode developer? Game dimuat ulang dengan simpanan KHUSUS developer (uang & semua terbuka). Simpanan asli kamu tetap aman.')) return; save(); if (dv) localStorage.removeItem('bambi_dev'); else localStorage.setItem('bambi_dev', 'on'); location.reload(); }));
    if (dv) {
      const re = () => { updateHUD(); save(); phone.stack.pop(); phoneShow('setting'); };
      const ca = card(`<b>🚀 Buka Semua</b><div class="sub">Satu tombol: semua lokasi terbuka permanen, uang Rp10 juta, semua ikan di buku ikan + cooler terisi semua jenis ikan, semua resep ★ maksimal, semua upgrade maksimal, Level 25, Warung ⭐5, bahan masak melimpah, semua tenda, kucing, & 30 Ilham.</div>`);
      ca.append(btn('🚀 Buka semua sekarang', 'green', () => { devAll(); toast('🚀 Semua sudah terbuka! Selamat mencoba 😎', 3500); re(); }));
      const ct = card(`<b>Alat uji</b><div class="sub">Lv ${G.lv || 1} · ${rp(G.money)} · Warung ⭐${G.stars || 1} · jam ${clock(G.minute)}</div>`);
      const row = (...b) => { const r = el('div', { class: 'ph-row', style: 'margin-top:6px;flex-wrap:wrap;gap:6px' }, ...b); ct.append(r); };
      row(btn('💰 +Rp100rb', '', () => { G.money += 100000; re(); }), btn('⬆️ +1 Level', '', () => { gainXp(Math.max(1, lvTotal((G.lv || 1) + 1) - (G.xp || 0)), 'dev'); re(); }), btn('⭐ +1 Bintang', '', () => { G.stars = Math.min(5, (G.stars || 1) + 1); G.rep = Math.max(G.rep || 0, STAR_REP[G.stars]); lockCheck(); re(); }));
      row(btn('🍲 Isi panci (+5 semua menu)', '', () => { for (const d in DISH) G.dishes[d] = (G.dishes[d] || 0) + 5; re(); }), btn('📜 Semua resep', '', () => { for (const d in DISH) { G.recipes[d] = true; G.recipeLv[d] = G.recipeLv[d] || 1; } re(); }), btn('💡 +5 Ilham', '', () => { G.ilham = (G.ilham || 0) + 5; re(); }));
      row(...[6, 11, 17].map(h => btn(`🕐 ${String(h).padStart(2, '0')}:00`, '', () => { G.minute = h * 60; re(); })), btn('⏩ +1 jam', '', () => { G.minute = Math.min(23 * 60 + 59, G.minute + 60); re(); }), btn('🔁 Reset shift hari ini', '', () => { G.shiftLog = {}; G.servedToday = false; G.kafeDay = 0; re(); }));
      row(btn('🔓 Buka permanen di save ini', '', () => { G.unlocked = {}; for (const L of LOCKS) G.unlocked[L.id] = true; re(); }), btn('🐟 Isi cooler: semua jenis ikan', '', () => { devFish(); toast(`🐟 Cooler berisi ${G.cooler.length} ikan`, 2500); re(); }), btn('💰 +Rp10 juta', '', () => { G.money += 10000000; re(); }));
    }
    const cb = card(`<b>💾 Cadangan simpanan (file)</b><div class="sub">Simpan progres ke file di komputer, supaya aman kalau data browser terhapus. File juga bisa dibawa ke komputer lain.</div>`);
    cb.append(btn('⬇️ Ekspor ke file', '', saveExport), btn('⬆️ Impor dari file', '', saveImport));
    const c2 = card(`<b>Kembali ke layar judul</b><div class="sub">Progres tersimpan otomatis.</div>`);
    c2.append(btn('🏠 Layar judul', '', () => { save(); location.reload(); }));
    const c3 = card(`<b>Mulai ulang dari awal</b><div class="sub">Simpan otomatis dihapus. Slot simpanan tidak ikut terhapus.</div>`);
    c3.append(btn('🗑️ Mulai baru', 'red', () => { if (confirm('Yakin mulai dari awal? Progres simpan otomatis akan hilang.')) { localStorage.removeItem(SAVE_KEY); location.reload(); } }));
    card(`<div class="sub">Kontrol: WASD jalan · E interaksi · K kucing (kasih makan/elus) · SPASI mancing · I tas · N istirahat · F buku ikan · P HP</div>`);
  }
}
$('ph-back').onclick = phoneBack; $('ph-home').onclick = () => { phone.stack = []; phoneShow('home'); }; $('ph-close').onclick = phoneClose;
$('phone').onclick = e => { if (e.target.id === 'phone') phoneClose(); };
$('hud-phone').onclick = e => { e.stopPropagation(); if (!menuOpen) phoneOpen(); };
$('hud-book') && ($('hud-book').onclick = e => { e.stopPropagation(); if (!menuOpen) bmOpen(); });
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
{ const wake = () => { if (audioInit() && AC.state !== 'running') AC.resume().catch(() => {}); }; addEventListener('pointerdown', wake, true); addEventListener('keydown', wake, true); } // browser mengizinkan suara setelah klik/tombol; kalau suara sempat tertahan, klik berikutnya menyalakannya lagi // browser baru mengizinkan suara setelah klik/tombol pertama
$('btn-new').onclick = () => { if (loaded !== total) return; audioInit(); $('title').classList.add('hidden'); if (devOn()) start(newGame()); else storyPlay(INTRO, () => start(newGame()), { noSkip: true }); /* cerita awal wajib ditonton (developer: langsung main) */ };
$('btn-continue').onclick = () => { if (loaded === total) { const s = load(); s.servedToday = s.servedToday || false; start(s); } };
requestAnimationFrame(loop);
