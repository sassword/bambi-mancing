// NASKAH PERCAKAPAN (v597). Mesinnya di game.js, blok "PERCAKAPAN WARGA".
// "# kunci | syarat, syarat | h3-5 | u3 | x" : syarat = OBR_OK, h = rentang hati, u = urutan penting (3 kejadian, 2 festival, 1 keadaan, 0 biasa), x = sekali saja.
// Baris: kode tokoh (SPK) + nomor wajah, spasi, kalimat. {ikan} {kucing} {pangkat} {lokasi} diisi otomatis. Kunci tidak boleh diganti (dicatat di simpanan).
const OBR_TXT = {};
OBR_TXT.ujang = `
# sandal | pagi, air
u1 Pagi, Nak! Lihat itu, kabutnya masih duduk di atas air. Kalau begini Mamang suka malas buru-buru.
b0 Mamang sudah dari subuh di sini?
u0 Dari sebelum subuh. Tapi yang didapat baru dua: ikan nila kecil, sama sandal sebelah kiri.
b2 Sandalnya punya siapa, Mang?
u2 Nah, itu dia. Kemarin Dadang pulang mancing nyeker. Jangan bilang-bilang, biar dia cari sendiri dulu. Hehehe!
# sarapan | pagi
u0 Sudah sarapan, Nak? Jangan jawab "kopi". Kopi itu minuman, bukan sarapan.
b1 Hehe… baru mau bilang kopi, Mang.
u1 Tuh, kan. Mamang dulu juga begitu. Sampai suatu pagi, tangan Mamang gemetar, ikan di ujung kail ikut gemetar. Dua-duanya bingung.
b0 Terus ikannya dapat?
u2 Lepas! Sejak itu Mamang selalu bawa nasi timbel. Makan dulu, baru menantang ikan.
# kuburu | pagi, h0-3
u0 Kamu jalannya masih jalan orang kota, Nak. Cepat sekali. Mau mengejar apa?
b0 Nggak tahu, Mang. Kebiasaan saja.
u1 Di kota mungkin yang cepat yang dapat. Di sini yang cepat malah bikin ikannya kabur.
b1 Berarti aku harus belajar lambat?
u1 Belajar pas. Lambat waktu menunggu, cepat waktu menyentak. Sisanya, nikmati saja.
# capung | siang, air
u0 Sst. Jangan gerak dulu, Nak. Ada capung hinggap di ujung joran Mamang.
b0 Kenapa memangnya, Mang?
u1 Kata Bapak dulu, kalau capung betah, berarti jorannya tenang. Kalau jorannya tenang, orangnya juga tenang.
b1 Berarti Mamang lagi tenang, dong.
u2 Iya. Padahal dari tadi perut Mamang bunyi terus. Capungnya saja yang baik hati tidak mau cerita.
# tidursiang | siang, cerah
u0 Panas begini, ikan pada turun ke bawah. Mereka tidur siang, kita yang kepanasan.
b0 Terus kita ngapain, Mang?
u1 Ada dua pilihan. Umpan diturunkan lebih dalam, atau kita ikut tidur siang.
b1 Yang mana lebih bagus?
u2 Tergantung siapa yang bertanya. Kalau pembeli, jawab yang pertama. Kalau Mamang, yang kedua!
# langitsore | sore, air
u1 Nah, datang juga. Duduk sini, Nak. Sebentar lagi airnya jadi warna emas.
b1 Tiap sore begini, Mang?
u0 Tiap sore, tapi tidak pernah sama. Hari ini agak merah di ujung sana. Kemarin lebih kuning, kayak kunyit.
b0 Mamang nggak pernah bosan?
u1 Yang bosan itu biasanya orang yang cuma melihat sekali. Kalau tiap hari, malah jadi kenal.
# tanganbau | sore
u0 Coba cium tanganmu, Nak. Masih bau ikan?
b2 Masih, Mang. Sudah dicuci tiga kali padahal.
u1 Pakai jeruk limau, digosok. Atau biarkan saja. Di Saguling, tangan bau ikan itu kartu nama.
b1 Berarti aku sudah resmi warga sini?
u2 Belum. Syarat satu lagi: harus pernah jatuh ke air di depan orang banyak. Mamang sudah tujuh kali!
# hujan1 | hujan | u1
u2 Nah, ini dia hujan yang Mamang tunggu! Orang lain lari, kita malah datang. Hahaha!
b0 Nggak takut masuk angin, Mang?
u0 Takut. Makanya baju kering Mamang simpan di plastik, dobel. Nelayan itu boleh basah, asal pulangnya kering.
b1 Oke, nanti aku siapkan juga.
u1 Bagus. Satu lagi: kalau ada petir, turunkan jorannya. Ikan bisa ditunggu besok. Kamu nggak ada gantinya.
# hujan2 | hujan | u1
u0 Dengar, Nak. Hujan di air bunyinya lain sama hujan di genteng.
b0 Iya… lebih lembut, ya.
u1 Waktu kecil Mamang kira itu suara ikan tepuk tangan. Mamang sampai membungkuk ke air, bilang terima kasih.
b1 Terus ketahuan orang?
u2 Ketahuan Bapak. Dia nggak ketawa. Dia ikut membungkuk. Baru di rumah dia cerita ke semua orang!
# ngijih | ngijih | u1
u0 Usum ngijih begini airnya naik, Nak. Tepian yang kemarin kering, sekarang jadi tempat makan ikan.
b0 Berarti lebih gampang dapat?
u1 Lebih gampang dapat ikan, lebih gampang juga terpeleset. Lihat lutut Mamang. Ini hasil panen kemarin.
b2 Waduh, sampai biru begitu!
u2 Ikannya dapat tiga. Jadi satu lutut dibagi tiga ikan. Masih murah!
# halodo | halodo | u1
u0 Airnya surut, Nak. Kalau surut sekali, kadang kelihatan batu pondasi kampung yang dulu.
b0 Kampung Mamang?
u1 Iya. Tahun kemarau panjang, Mamang pernah jalan sampai ke tangga masjid. Tinggal tiga anak tangga.
b0 Mamang sedih?
u1 Sedikit. Terus ada anak kecil duduk di situ sambil mancing. Mamang pikir, ya sudah. Tangganya masih berguna.
# pancaroba | pancaroba | u1
u0 Cuaca begini bikin pusing. Pagi panas, siang mendung, sore Mamang dimarahi jemuran.
b1 Jemuran bisa marah, Mang?
u2 Bisa! Tiga kali dijemur, tiga kali kehujanan. Sarung Mamang sampai bau, ikan saja menjauh.
b0 Pantas hari ini sepi sambaran.
u1 Nah, akhirnya ada yang mengerti. Bukan salah Mamang. Salah sarungnya.
# dadangdiam | h0-4
u0 Kamu sering ketemu Dadang di warung, kan? Coba perhatikan. Kalau diam, berarti masakannya gosong.
b1 Hahaha. Masa iya, Mang?
u0 Dari muda begitu. Kalau enak, satu pasar dengar. Kalau gosong, mendadak dia rajin mengelap meja.
b0 Mamang sama Mang Dadang sudah kenal lama?
u1 Dari zaman dia dorong gerobak. Pelanggan pertamanya Mamang. Dibayar pakai ikan, karena dua-duanya nggak punya uang.
# utangdadang | h2-7
u2 Nak, Mamang mau mengaku. Mamang masih punya utang ke Dadang.
b2 Utang apa, Mang? Banyak?
u0 Satu porsi pepes. Dari delapan belas tahun yang lalu. Mamang pura-pura lupa, dia juga pura-pura lupa.
b1 Kenapa nggak dibayar saja?
u1 Kalau dibayar, nanti nggak ada lagi yang bisa dipakai buat saling ledek. Persahabatan itu butuh bahan bakar, Nak.
# euiscatat | h1-6
u0 Kalau ke warung, jangan coba-coba menawar ke Euis, ya.
b0 Galak, Mang?
u1 Justru nggak. Dia senyum, dia iyakan, terus ditulis di buku. Dua tahun kemudian dibacakan di depan orang banyak.
b1 Mamang pernah kena?
u2 Pernah. Di hajatan Pak RW. Pakai pengeras suara!
# iwan
u0 Kemarin Mamang lihat Kang Iwan membetulkan joran orang sampai malam. Padahal cuma dibayar pisang goreng.
b1 Kang Iwan memang baik, ya.
u1 Baik, tapi jangan diajak ngobrol soal kail. Mamang pernah tanya satu, dijawabnya sampai magrib.
b0 Memang Mamang tanya apa?
u2 "Ini berapa harganya?" Cuma itu, Nak. Cuma itu!
# engkos | lebak
u1 Mang Engkos bilang kamu mulai jago menangkap belut. Benar?
b1 Lumayan, Mang. Masih sering lepas.
u0 Belut itu kayak janji orang. Dipegang terlalu keras, lepas. Dipegang terlalu longgar, ya lepas juga.
b0 Terus yang benar gimana?
u2 Mana Mamang tahu! Mamang kan tukang ikan. Kalau Mamang pegang belut, yang lari malah Mamang duluan!
# karta | h1-10
u0 Kamu sudah kenalan sama Abah Karta di Lembur? Dulu sawah kami bersebelahan, sebelum airnya naik.
b0 Oh, Abah Karta juga dari kampung itu?
u1 Iya. Waktu pindah, orang lain bawa lemari. Dia bawa sekarung padi buat bibit. Semua orang menertawakan.
b1 Terus sekarang?
u1 Sekarang satu lembur makan dari turunan bibit itu. Yang dulu tertawa, tiap panen antre paling depan. Termasuk Mamang.
# sulingjumat | h1-10
u0 Nak, telingamu masih bagus? Mamang mau latihan lagu baru pakai suling.
b1 Mau dengar, dong!
u0 Jangan sekarang. Masih banyak fals-nya. Kemarin Mamang coba di rumah, ayam tetangga pindah tidur.
b1 Hahaha! Terus kapan boleh dengar?
u2 Jumat sore, di Lembur. Di sana yang dengar cuma kodok. Mereka nggak pernah protes.
# sulingbapak | h4-10
u0 Suling Mamang itu punya Bapak. Lubang ketiganya agak retak, jadi nadanya sedikit serak.
b0 Nggak mau diganti yang baru, Mang?
u1 Pernah mau. Terus Mamang tiup sekali lagi sebelum disimpan. Seraknya itu… mirip suara Bapak memanggil pulang.
b0 …
u1 Jadi ya sudah. Biar serak. Yang mulus banyak di toko.
# umpanrasa
u2 Nak, tahu nggak? Mamang pernah mencicipi pelet.
b2 Umpan ikan? Dimakan, Mang?!
u0 Penasaran. Ikan kok lahap sekali. Mamang pikir, jangan-jangan enak.
b1 Terus rasanya gimana?
u2 Kayak kerupuk yang putus asa. Pantas ikan gampang marah!
# kotacapek | h0-4
u0 Dulu waktu di kota, kamu kerjanya apa, sih, Nak? Mamang sudah dijelaskan tiga kali, masih belum paham.
b0 Di depan komputer, Mang. Bikin laporan, rapat, bikin laporan soal rapatnya.
u0 Oh. Terus laporannya dimakan?
b1 Nggak, Mang. Disimpan. Kadang nggak dibaca juga.
u1 Hmm. Pantas kamu capek. Capek tapi nggak ada yang bisa dibawa pulang. Sini, hari ini bawa pulang ikan.
# wajahbeda | h3-6
u1 Coba Mamang lihat mukamu, Nak. …Nah. Sudah beda.
b0 Beda gimana, Mang?
u0 Waktu pertama datang, alismu rapat terus, kayak orang lupa menaruh kunci. Sekarang sudah renggang.
b1 Kuncinya sudah ketemu, kali.
u1 Atau kamu sudah sadar, pintunya memang tidak pernah dikunci.
# kecil1 | h2-10
u2 Nak, kamu ingat dulu pernah memberi nama semua ikan di ember?
b2 Serius? Aku?
u1 Serius! Ada Si Budi, Si Ani, sama Pak Guru. Waktu mau digoreng Budhe-mu, kamu menangis sambil memeluk ember.
b1 Aduh, malu. Terus jadinya gimana?
u2 Malam itu kita semua makan telur dadar. Besoknya Pak Guru kita lepas di tengah waduk. Siapa tahu sekarang sudah pensiun.
# kecil2 | h5-10
u0 Waktu liburanmu habis dulu, kamu selalu sembunyi di perahu Mamang. Kamu pikir Mamang nggak tahu.
b1 Lho, Mamang tahu?
u1 Tahu. Kakimu kelihatan. Tapi Mamang pura-pura mencari ke mana-mana. Biar kamu dapat tambahan setengah jam.
b0 Makasih, Mang. Setengah jam itu berharga sekali, ternyata.
u1 Sekarang nggak usah sembunyi lagi. Kamu boleh di sini selama yang kamu mau.
# sepi | h5-8
u0 Dulu Mamang pikir, hidup sendirian itu enak. Mau makan jam berapa, terserah. Mau diam seharian, terserah.
b0 Sekarang nggak enak?
u1 Masih enak. Tapi sejak kamu datang, Mamang jadi suka melihat jalan. "Lho, jam segini kok belum lewat?"
b1 Besok aku lewat lebih pagi, deh.
u2 Nggak usah! Nanti Mamang harus bangun lebih pagi lagi supaya kelihatan sudah lama di sini!
# wasiatumpan | h7-10
u0 Nak, kalau suatu hari Mamang sudah nggak kuat mendayung, kamu yang dayung, ya.
b0 Jangan ngomong begitu, Mang.
u2 Lho, bukan sedih-sedihan! Mamang cuma mau duduk di depan sambil menunjuk. "Kiri! Kanan! Kelebihan!" Dari dulu cita-cita Mamang itu.
b1 Hahaha. Siap, Kapten.
u1 Nah. Kapten. Mamang suka itu. Besok bilang begitu lagi di depan Dadang.
# anaksendiri | h8-10
u1 Tadi ada orang baru di dermaga. Dia tanya, "Itu anaknya, Pak?" Maksudnya kamu.
b1 Terus Mamang jawab apa?
u0 Mamang mau bilang bukan. Tapi mulut Mamang lebih cepat. "Iya. Bandel, tapi rajin."
b2 Bandelnya kok disebut juga, Mang?
u2 Biar meyakinkan! Bapak mana yang cuma memuji?
# langka | langka | u3
u2 Nak! Sini! Benar kamu dapat {ikan}?!
b1 Kok Mamang sudah tahu?
u2 Sudah satu dermaga yang tahu! Yang di ujung sana bilang besarnya sepaha. Yang di pasar bilang sepanjang perahu.
b1 Nggak sebesar itu, Mang…
u1 Biarkan. Cerita ikan memang harus tumbuh. Tapi Mamang yang paling duluan bilang ke semua orang: itu anak didik Mamang!
# bos | bos | u3
u2 Ya Allah, Nak… {ikan}. Kamu benar-benar mendapatkannya.
b1 Tanganku masih gemetar, Mang.
u0 Mamang dengar cerita ikan itu dari kecil. Bapak pernah melihat bayangannya sekali. Cuma bayangannya.
b0 Kalau Bapak Mamang ada di sini, kira-kira bilang apa?
u1 Dia nggak akan bilang apa-apa. Dia akan pinjam jorannya, dipegang lama, terus dikembalikan sambil senyum. Kayak Mamang sekarang.
# pingsan | pingsan | u3
u0 Nak! Kata orang kamu kemarin pingsan. Sudah baikan? Duduk, duduk dulu.
b0 Sudah, Mang. Cuma lupa makan.
u0 "Cuma." Mamang semalam bolak-balik dermaga tiga kali, tahu nggak? Ikannya sampai pusing melihat Mamang.
b0 Maaf, Mang, bikin khawatir.
u1 Jangan minta maaf ke Mamang. Minta maaf ke perutmu. Terus makan. Waduk ini nggak akan ke mana-mana.
# joran3 | joran3 | u3 | x
u2 Wah, wah. Joran Karbon! Coba Mamang pegang sebentar. …Enteng sekali. Kayak memegang angin.
b1 Mamang mau coba?
u0 Nanti saja. Takut ketagihan, terus bambu Mamang cemburu.
b0 Joran bambu dari Mamang masih kusimpan, kok.
u1 Nah, itu yang mau Mamang dengar. Joran mahal buat ikan besar. Joran bambu buat ingat dari mana kamu mulai.
# joran5 | joran5 | u3 | x
u1 Joran Legenda… Seumur hidup Mamang cuma dengar namanya, Nak.
b1 Nabungnya lama, Mang. Sampai hafal harga semua ikan.
u2 Hahaha! Itu namanya sekolah. Sekarang kamu sudah lulus.
b0 Masih banyak yang belum aku tahu.
u1 Nah, jawaban orang lulus memang begitu. Yang bilang sudah tahu semua, biasanya baru dapat ikan dua.
# situ | L_situ, h0-10 | u1 | x
u0 Jadi, sudah ke Situ Datar Buana? Gimana menurutmu?
b1 Tenang banget, Mang. Airnya kayak kaca.
u1 Mamang suka ke sana kalau kepala lagi penuh. Airnya diam, jadi pikiran ikut malu kalau masih ribut.
b0 Mamang juga bisa pusing?
u2 Bisa! Kemarin Mamang pusing seharian memikirkan kenapa ikan nggak punya alis.
# laut | L_laut | u3 | x
u0 Kata orang kamu sudah melaut, Nak. Ke laut lepas. Mamang seumur-umur belum pernah.
b0 Serius, Mang? Kenapa?
u0 Takut. Di waduk, mau ke mana pun Mamang menengok, ada daratan. Di laut, katanya air semua.
b1 Memang air semua. Tapi bintangnya banyak sekali, Mang.
u1 …Ceritakan lagi yang soal bintang. Pelan-pelan. Biar Mamang ikut melihat.
# pulangjauh | L_sarangan | u1 | x
u1 Eh, anak jalan-jalan sudah pulang! Mamang kira sudah lupa sama Saguling.
b1 Mana bisa lupa, Mang.
u0 Gimana Jawa Timur? Ikannya ramah?
b0 Ramah. Tapi penjual satenya lebih ramah lagi.
u2 Hahaha! Itu karena kamu bawa uang. Ikan mah nggak bisa disuap. Makanya Mamang lebih percaya ikan.
# besokS | besokS, L_situ | u2
u0 Besok ada Festival Situ. Mamang sudah menyiapkan umpan dari kemarin. Jangan bilang siapa-siapa.
b0 Umpan apa, Mang?
u0 Cacing. Tapi cacing pilihan. Sudah Mamang wawancara satu-satu.
b1 Hahaha. Ikut lombanya berarti?
u1 Menonton saja. Kalau Mamang ikut, nanti yang muda patah semangat. Kamu yang ikut, Nak. Mulai jam sepuluh pagi.
# habisS | habisS, L_situ | u2
u1 Kaki Mamang masih pegal gara-gara festival kemarin. Padahal cuma berdiri.
b1 Mamang berdiri dari pagi sampai lampion, sih.
u0 Habis, mana bisa duduk? Waktu lampionnya naik semua, Mamang lupa kalau punya lutut.
b0 Mamang berdoa apa waktu itu?
u2 Rahasia! …Ya sudah. Mamang minta tahun depan lihat lagi, sama orang-orang yang sama. Sudah, jangan dibahas.
# besokM | besokM | u2
u0 Besok Mapag Sri di Lembur, Nak. Syukuran panen. Pakai baju yang boleh kotor.
b0 Kenapa harus yang boleh kotor?
u2 Karena ada lomba ngurek belut! Tahun lalu Engkos masuk lumpur sampai dagu. Keluar-keluar bawa belut di saku.
b1 Mamang ikut?
u1 Mamang jaga di dekat makanan. Itu tugas berat juga. Malamnya ada wayang golek, jangan pulang dulu, ya.
# habisM | habisM | u2
u0 Semalam wayang goleknya lucu, ya? Mamang sampai sakit perut.
b1 Yang Cepot jatuh itu, Mang?
u2 Iya! Padahal ceritanya sama dengan tahun lalu. Dan tahun sebelumnya.
b0 Kok masih ketawa?
u1 Kalau ketawa bareng-bareng, cerita lama jadi baru lagi. Coba saja nonton sendirian. Pasti beda.
# besokD | besokD | u2
u2 Nak! Besok festival di dermaga kita sendiri! Layangan, dayung, malamnya kembang api!
b1 Mamang semangat sekali.
u0 Mamang dulu juara dayung, lho. Tiga kali. Yang keempat, perahunya bocor.
b0 Terus kalah?
u1 Sampai di garis akhir, Mamang berenang sambil mendorong perahunya. Nomor dua. Sampai sekarang orang masih tepuk tangan kalau ingat.
# habisD | habisD | u2
u1 Sepi lagi dermaganya. Kemarin ramai betul, sampai ikan pun minggir.
b0 Kangen ramainya, Mang?
u0 Sedikit. Tadi pagi Mamang menemukan satu layangan tersangkut di tiang. Ekornya sobek.
b0 Dibuang?
u1 Mamang tambal. Di dekat sini ada anak yang kemarin menangis karena talinya putus. Nanti sore Mamang pura-pura menemukannya lagi.
# jumat | jumat, h1-10
u0 Hari Jumat Mamang pulang agak cepat. Habis itu ke Lembur, main suling.
b1 Jadwal tetap, ya, Mang.
u1 Orang yang hidupnya santai justru harus punya jadwal. Kalau nggak, santainya jadi bingung.
b0 Wah, dalam juga.
u2 Itu kata bungkus kopi, Nak. Mamang cuma membacakan.
# sabtu | sabtu | u1
u2 Sabtu! Turnamen di dermaga. Dari tadi banyak orang bawa joran mengilap.
b0 Kelihatannya jago-jago, Mang.
u0 Yang mengilap itu jorannya, bukan orangnya. Tadi ada yang melempar kail, kena topinya sendiri.
b1 Hahaha. Kasihan.
u1 Mamang bantu lepaskan, terus Mamang ajari sedikit. Dulu Mamang juga begitu. Bedanya, yang kena topi Pak Lurah.
# pegawai | staf, h2-10 | u1 | x
u1 Kata Dadang, sekarang kamu sudah punya pegawai. Jadi bos, dong?
b1 Bukan bos, Mang. Teman kerja.
u0 Bagus. Dulu di kampung Mamang ada juragan. Tiap panen, dia makan paling akhir, sesudah semua pekerjanya kenyang.
b0 Orangnya baik, ya.
u1 Waktu air naik dan rumahnya ikut tenggelam, semua orang berebut mengangkat barangnya. Nah, itu baru namanya kaya.
`;
OBR_TXT.dadang = `
# sendok
d2 Nak! Kamu lihat sendok kayu Mamang? Yang gagangnya ada bekas gigitan?
b2 Bekas gigitan siapa, Mang?
d0 Mamang. Waktu menunggu pengulas makanan datang. Tegang sekali waktu itu.
b1 Itu yang di belakang telinga Mamang bukan?
d2 …Oh. Iya. Jangan bilang Euis, ya. Kemarin Mamang menuduh kucing.
# garam
d0 Coba tebak, Nak. Bumbu apa yang paling susah?
b0 Terasi? Kencur?
d1 Garam! Yang lain salah sedikit masih bisa dimaafkan. Garam salah sedikit, satu meja minta es teh.
b1 Tapi es tehnya jadi laku, kan?
d2 Hahaha! Euis juga pernah bilang begitu. Mamang sampai curiga dia yang menambah garamnya.
# gerobak | h1-10
d1 Dulu waktu masih gerobak, Mamang punya lonceng. Kalau bunyi, orang satu gang keluar bawa piring.
b1 Loncengnya masih ada?
d0 Ada, di gudang. Kadang Mamang bunyikan pelan-pelan kalau kangen.
b0 Ada yang datang?
d2 Ada. Kucing. Sama Ujang. Dua-duanya nggak pernah bawa piring!
# mancingsandal | h0-6
d0 Nak, kalau kamu ke dermaga, tolong perhatikan sandal sebelah kiri, ya. Warna cokelat.
b1 Punya Mamang?
d0 Mamang cuma meletakkannya sebentar waktu mancing. Waktu mau pulang, tinggal satu.
b0 Mungkin Mang Ujang lihat?
d2 Sudah Mamang tanya! Dia jawab "nggak tahu" sambil ketawa sampai batuk. Mencurigakan, kan?
# kenapamasak | h2-10
b0 Mang, kenapa dulu pilih jadi koki?
d0 Sebetulnya Mamang mau jadi pemain bola. Badan Mamang dulu kurus, lho. Jangan ketawa.
b1 Nggak, Mang. Cuma… senyum.
d1 Suatu hari tim kami kalah dua belas kosong. Semua lesu. Mamang masak nasi goreng dari sisa nasi, dan mereka tertawa lagi.
d1 Di situ Mamang sadar. Di lapangan Mamang nggak berguna, tapi di dapur Mamang bisa membalikkan keadaan.
# cicip
d2 Pas sekali! Buka mulut. Eh, jangan, tanganmu saja. Ini, cicipi.
b0 Hmm… ada manisnya. Terus pedas. Terus… kok hangat di dada?
d1 Kencur! Mamang tambah sedikit. Jadi, enak atau enak sekali?
b1 Pilihannya cuma itu, Mang?
d2 Cuma itu. Ini dapur Mamang, pertanyaannya juga punya Mamang!
# euisulang | h3-10
d0 Nak, tolong. Euis dari pagi bilang "terserah". Itu artinya apa?
b2 Waduh. Nadanya gimana, Mang?
d0 Pendek. Tanpa lihat Mamang. Sambil melipat serbet keras-keras.
b1 Hari ini tanggal penting, nggak?
d2 Tanggal… YA ALLAH. Nak, jaga panci! Mamang ke pasar cari bunga! …Atau ikan asin! Dulu dia suka ikan asin!
# apikecil | h1-10
d0 Lihat apinya, Nak. Kecil. Orang sering mengira masak enak itu apinya harus besar.
b0 Bukannya lebih cepat?
d1 Cepat matang di luar, mentah di dalam. Ikan tahu kalau diburu-buru.
b1 Mang Ujang juga bilang begitu soal mancing.
d2 Ujang dapat kata-kata itu dari Mamang! …Atau Mamang yang dapat dari dia. Sudahlah, yang penting benar.
# pelanggandiam
d0 Semalam ada bapak-bapak makan sendirian. Nggak bicara sama sekali. Mamang sampai gelisah di dapur.
b0 Nggak enak, mungkin?
d0 Mamang pikir begitu. Terus dia ke kasir, tanya ke Euis: "Boleh bungkus satu? Buat istri saya di rumah sakit. Dia kangen pepes."
b0 …Terus?
d1 Mamang bungkuskan dua. Sama sambal yang nggak pedas. Nak, kadang orang diam itu bukan karena nggak suka.
# panas | siang, halodo | u1
d0 Di luar panas, di dapur lebih panas lagi. Mamang sudah kayak pepes, tinggal dibungkus daun.
b1 Mau kuambilkan es teh, Mang?
d2 Boleh! Yang besar. Bilang Euis, ini untuk keselamatan kerja.
b0 Kalau ditagih?
d1 Bilang dicatat saja. Utang Mamang di buku itu sudah cukup buat beli warung ini.
# hujan1 | hujan | u1
d1 Hujan-hujan begini enaknya yang berkuah. Dengar, itu perut siapa yang bunyi?
b1 Perutku, Mang.
d2 Hahaha! Dulu Ema Mamang bilang, kalau hujan dan ada perut bunyi, koki dilarang duduk.
b0 Terus Mamang masak apa?
d0 Apa saja yang mengepul. Orang yang kehujanan itu makannya pakai mata dulu. Lihat uapnya saja sudah setengah kenyang.
# hujan2 | hujan | u1
d0 Atap sebelah sana bocor lagi. Tenang, sudah Mamang taruh panci.
b1 Panci yang buat masak?
d2 Bukan! …Nak, tunggu. Panci yang mana tadi yang Mamang taruh?
b2 Mang… kuahnya kok jadi banyak?
d2 EUIIIS! Jangan ada yang pesan sayur asem dulu!
# pagi1 | pagi
d1 Pagi, Nak! Cium dulu. Bawang baru ditumis. Ini jam kesukaan Mamang.
b1 Warungnya masih sepi, ya.
d0 Nah, itu. Kursi masih rapi, lantai masih kering. Semua masih mungkin.
b0 Mungkin apa, Mang?
d2 Mungkin hari ini nggak ada piring pecah! Harapan boleh, kan?
# malam1 | malam
d0 Duduk sebentar, Nak. Kakimu pasti pegal. Kaki Mamang juga, cuma dia sudah menyerah protes.
b1 Hari ini ramai, ya.
d1 Mamang suka jam-jam begini. Piring sudah mulai kosong, orang mulai cerita panjang.
b0 Mamang suka mendengarkan?
d2 Bukan mendengarkan. Kebetulan telinga Mamang ada di dekat situ.
# duluh0 | h0-2
d0 Gimana, Nak? Masih kaget sama dapur Mamang?
b1 Sedikit. Ternyata berisik juga, ya.
d2 Dapur yang sepi itu dapur yang nggak ada tamunya! Kalau bunyi begini, artinya rezeki lagi lewat.
b0 Kalau aku salah, Mamang marah nggak?
d1 Kalau salah, kita makan sendiri. Makanya badan Mamang begini. Ini kumpulan kesalahan dua puluh tahun.
# catatan | h3-7
d0 Nak, Mamang lihat kamu suka mencatat waktu Mamang masak.
b1 Ketahuan, ya? Takut lupa takarannya.
d0 Terus yang ditulis apa? "Garam secukupnya"?
b1 …Iya. "Secukupnya", tiga kali. Terus "sampai wangi".
d2 Hahaha! Itu resep paling jujur sedunia! Tangan nggak bisa dicatat, Nak. Tangan harus diulang-ulang.
# ragu | h4-8
d0 Mamang pernah mau tutup warung, tahu nggak? Tahun ketiga.
b2 Kenapa, Mang?
d0 Tiga hari nggak ada pembeli. Mamang sudah menulis "dijual" di kardus. Tinggal digantung.
b0 Terus nggak jadi?
d1 Euis membalik kardusnya. Dia tulis "buka". Terus dia duduk di meja depan, pesan makan, bayar. Jadi hari itu ada satu pembeli.
# anakdapur | h7-10
d1 Tadi Mamang hampir salah panggil ke pembeli. "Tunggu ya, anak saya yang antar."
b1 Maksudnya aku?
d0 Ya siapa lagi? Kang Dede itu keponakan. Ujang itu beban.
b1 Hahaha. Jangan begitu, Mang.
d1 Mamang sama Euis nggak bilang-bilang, tapi piring di rak itu ada tiga yang selalu dipisah. Yang satu punyamu.
# resepibu | h5-10
d0 Ibu kamu di Malang pintar masak, ya? Cara kamu memegang pisau itu bukan dari Mamang.
b0 Waktu kecil aku sering disuruh mengupas bawang.
d1 Nah. Kelihatan. Kamu mengupasnya tipis, nggak ada yang terbuang. Itu tangan orang yang diajari sayang.
b1 Nanti kusampaikan ke Ibu.
d2 Sampaikan juga, Mamang siap bertukar resep! Tapi jangan bilang Mamang takut kalah.
# ujangmakan
d2 Ujang semalam ke sini. Makan tiga piring. Bayar satu. Katanya dua lagi "cicipan".
b1 Terus Mamang biarkan?
d0 Mamang bilang, cicipan itu satu sendok. Dia jawab, "Sendok saya besar."
b1 Hahaha! Mamang kalah, dong.
d1 Biarlah. Tadi pagi di depan pintu ada seember ikan. Nggak ada namanya. Tapi embernya bau sarung dia.
# asep | L_situ
d0 Asep si gerobak biru itu kalau datang, pasti minta sambal Mamang satu botol.
b0 Buat dijual lagi?
d0 Bukan. Buat bekal. Katanya di jalan, nasi dingin pun jadi hangat kalau ada sambal Mamang.
b1 Wah, pujian tinggi itu.
d2 Mamang sampai lupa menagih botolnya. Sudah sebelas, Nak. Sebelas botol!
# odo | L_pantai | u1 | x
d0 Kamu sekarang sering ke saung Abah Odo, ya? Hmm.
b1 Mamang cemburu?
d2 Siapa yang cemburu! Mamang cuma tanya. …Ikan bakarnya lebih enak dari punya Mamang?
b1 Beda, Mang. Yang di sana enak dimakan sambil lihat laut. Yang di sini enak dimakan sambil dengar Mamang.
d1 …Euis! Dengar itu, Euis! Kasih anak ini tambahan kerupuk!
# kawi | L_kawi | u1 | x
d1 Jadi, kamu mau punya rumah makan sendiri di Malang?
b0 Masih belajar, Mang. Aku nggak akan meninggalkan warung ini, kok.
d0 Kalaupun iya, Mamang nggak marah. Burung diajari terbang, masa dimarahi waktu terbang?
b1 Mang…
d2 Tapi kalau sambalnya lebih laris dari punya Mamang, baru Mamang marah! Hahaha!
# senin | senin, h1-10 | u1
d2 Ssst. Hari ini Senin. Jam tiga sore Mamang mau ke dermaga.
b1 Mancing lagi, Mang?
d0 Kali ini pasti dapat. Mamang sudah mimpi. Ikannya besar, warnanya emas, dan bisa bicara.
b0 Bicara apa?
d2 "Pulanglah, Dadang, warungmu ramai." Nah, di situ Mamang terbangun. Ikan saja satu pihak sama Euis!
# langka | langka | u3
d2 Nak! Sini, sini! Benar kamu dapat {ikan}?
b1 Kok Mamang sudah tahu?
d1 Ujang cerita ke tukang sayur, tukang sayur cerita ke Euis. Sampai di dapur ini, ikannya sudah sepanjang perahu!
b1 Nggak sebesar itu, Mang…
d0 Biarkan saja. Kalau belum kamu jual, bawa ke sini. Ikan bagus itu sayang kalau pergi tanpa pamit ke sambal Mamang.
# bos | bos | u3
d2 {ikan}! Nak, orang-orang mengantre di depan cuma untuk bertanya itu benar atau bohong!
b1 Benar, kok. Gambarnya kupajang di dinding.
d0 Mamang sudah lihat. Mamang berdiri di depannya lama sekali. Sampai nasinya gosong.
b2 Waduh, maaf, Mang!
d1 Nggak apa-apa. Nasi bisa dimasak lagi. Cerita begini belum tentu datang dua kali.
# pingsan | pingsan | u3
d0 Duduk. Jangan bicara. Makan dulu.
b0 Aku sudah nggak apa-apa, Mang…
d0 Orang yang tinggal di sebelah warung bisa pingsan karena lapar. Mau ditaruh di mana muka Mamang?
b1 Maaf, Mang. Lain kali aku makan dulu.
d1 Lain kali, sebelum pergi, bilang "Mang, lapar". Dua kata. Gratis. Mamang yang repot, kamu yang kenyang. Selesai.
# pk1 | pk1 | u3 | x
d2 {pangkat}! Nak, warung kita sekarang {pangkat}! Dua puluh tahun Mamang masak, baru kali ini ada juri yang mengangguk!
b1 Kita rayakan, Mang?
d0 Sudah. Mamang tadi joget di dapur. Sendirian. Jangan ditanya ke Euis.
b1 Hahaha! Pantas pancinya bunyi terus.
d1 Mulai sekarang tamunya tambah ramai. Kalau tanganmu kurang, cari orang. Jangan semuanya dipikul sendiri, ya.
# pk2 | pk2 | u3 | x
d1 Tadi ada anak kecil menunjuk papan kita. "Bu, itu yang peraknya!" Mamang sampai berdiri tegak.
b1 Mamang jadi terkenal.
d0 Bukan Mamang. Warung ini. Mamang cuma yang keringatnya paling banyak.
b0 Juri berikutnya pasti lebih galak, ya.
d2 Biar! Kita juga lebih galak sambalnya!
# pk3 | pk3 | u3 | x
d0 Nak… Emas. Mamang semalam nggak bisa tidur. Mamang duduk saja di dapur, lampunya dimatikan.
b0 Mamang nggak senang?
d1 Senang. Terlalu senang. Mamang ingat hari pertama, cuma laku tiga bungkus. Yang satu dibeli Euis sendiri.
b1 Sekarang orang antre sampai pintu.
d1 Ema pasti lihat dari sana. Pasti komentarnya: "Kurang garam sedikit, Dang." Hehe… Mamang kangen dikritik begitu.
# staf1 | staf | u3 | x
d1 Gimana rasanya ada yang membantu, Nak?
b1 Lega, Mang. Kemarin-kemarin aku lari terus.
d0 Dulu Mamang juga nggak mau dibantu. Merasa bisa sendiri. Sampai suatu malam, Mamang salah antar: sup ke meja yang pesan jus.
b2 Terus tamunya?
d2 Diminum pakai sedotan! Katanya jusnya gurih. Besoknya Mamang langsung mengajak Dede.
# belut | belut | u1 | x
d2 Nak, itu di embermu belut? Hidup? Jangan dekat-dekat dulu!
b1 Mang Dadang takut belut?
d0 Bukan takut. Menghormati. Dari jauh.
b1 Padahal kalau digoreng kering enak, lho.
d2 Kalau sudah digoreng, Mamang paling depan! Yang masih bisa menatap balik, kamu yang urus.
# besokS | besokS, L_situ | u2
d0 Besok Festival Situ. Mamang mau ikut hias rakit lagi.
b1 Yang tahun lalu bentuk cobek itu?
d2 Tenggelamnya bukan salah Mamang! Cobek aslinya memang berat!
b2 Mamang pakai cobek betulan?!
d1 Namanya juga menghayati. Tahun ini Mamang buat bentuk kerupuk. Pasti mengapung. Secara ilmu, pasti.
# habisS | habisS, L_situ | u2
d0 Kerupuk Mamang kemarin… lembek.
b1 Kena air, sih, Mang.
d0 Euis sudah bilang. "Kang, kerupuk kalau kena air lembek." Mamang jawab, "Ini beda."
b0 Terus beda?
d2 Beda! Lembeknya lebih cepat! Tahun depan Mamang jadi penonton saja. Atau bentuk pelampung.
# besokM | besokM | u2
d1 Besok Mapag Sri! Mamang kebagian bikin sambal buat orang satu lembur.
b0 Berapa kilo cabainya, Mang?
d0 Dua belas. Mata Mamang sudah menangis dari sekarang, padahal cabainya belum dipetik.
b1 Mau kubantu mengulek?
d2 Datang saja, main lisung, cari belut! Kamu itu tamunya. Besok tugas kamu cuma kenyang.
# habisM | habisM | u2
d0 Sambal kemarin habis dalam satu jam, Nak. Satu jam!
b1 Hebat, Mang!
d0 Abah Karta mencicipi sedikit, diam, terus masuk sawah. Mamang kira marah.
b0 Ternyata?
d2 Cari air! Sambil teriak, "Ngeunah, tapi seuneu!" Itu pujian tertinggi, Nak.
# besokD | besokD | u2
d1 Besok ada lomba layangan di dermaga. Mamang dulu jagoan, lho.
b0 Serius, Mang?
d0 Serius. Jagoan menonton. Mamang selalu tahu siapa yang bakal putus.
b1 Terus sorenya pasar malam, ya?
d2 Nah! Itu bidang Mamang! Kembang gula, jagung bakar, sate. Jangan bilang Euis Mamang sudah menabung dari bulan lalu.
# habisD | habisD | u2
d0 Telinga Mamang masih berdenging gara-gara kembang api.
b1 Mamang duduk paling dekat, sih.
d1 Euis suka yang warna merah. Jadi Mamang cari tempat yang paling kelihatan merahnya.
b1 Romantis juga, ya.
d2 Habis itu dia tanya, "Kang, kompornya sudah dimatikan?" Kami lari pulang berdua, Nak. Lari!
# minggu | minggu
d0 Euis libur menghitung hari ini. Jadi kalau ada yang bayar, Mamang yang terima. Doakan saja.
b1 Mamang nggak suka berhitung?
d0 Mamang suka. Hitungannya yang nggak suka Mamang. Minggu lalu kembaliannya lebih besar dari uangnya.
b2 Terus tamunya mengembalikan?
d1 Mengembalikan. Plus beli dua porsi lagi, karena kasihan. Jadi sebenarnya Mamang untung!
`;
OBR_TXT.euis = `
# makan
e0 Nak Dambi, sudah makan? Jangan jawab "sudah" kalau maksudnya kemarin.
b1 Hehe… kemarin siang, Ceu.
e2 Ya ampun! Kang! Ada yang belum makan dari kemarin!
b2 Ssst, Ceu, jangan keras-keras…
e1 Harus keras. Di warung ini, orang lapar itu keadaan darurat. Sudah, duduk. Ceu Euis nggak catat di buku, kok.
# bukukas | h0-5
e0 Sebentar, ya… tujuh puluh, delapan puluh, delapan puluh lima. Nah, pas.
b1 Ceu Euis nggak pakai kalkulator?
e0 Punya, tapi dipakai Kang Dadang buat ganjal meja. Katanya lebih berguna di situ.
b1 Hahaha! Terus Ceu Euis nggak marah?
e1 Mejanya memang jadi nggak goyang, sih. Jadi ya… ditulis saja. "Ganjal meja, satu, hilang."
# dadangbunga | h2-10
e1 Nak, kemarin Kang Dadang tiba-tiba kasih Ceu Euis bunga.
b1 Wah, romantis!
e0 Kembang kol.
b0 …
e1 Katanya, "Sama-sama kembang, tapi yang ini bisa ditumis." Ceu Euis mau marah, tapi tumisannya enak sekali. Kesal, kan?
# kursi | h1-10
e0 Lihat kursi di pojok itu? Yang sandarannya agak miring.
b0 Kok nggak diperbaiki, Ceu?
e0 Ada kakek yang tiap bulan datang dan selalu duduk di situ. Katanya miringnya pas di punggung.
b1 Jadi sengaja dibiarkan?
e1 Kang Dadang pernah membetulkannya. Kakeknya duduk, terus bilang, "Kok asing?" Besoknya Kang Dadang miringkan lagi.
# syal | h2-10
e0 Menurutmu warna ini cocok buat Kang Dadang, nggak?
b0 Syal, ya? Cocok. Tapi… itu lebarnya kok berubah-ubah?
e0 Yang lebar waktu Ceu Euis lagi senang. Yang sempit waktu Kang Dadang lupa mematikan kompor.
b1 Berarti bagian sini…
e1 Iya. Itu minggu yang berat. Tapi lihat ujungnya, lebar lagi, kan?
# tebakpesanan
e0 Ceu Euis bisa menebak pesanan orang dari cara dia masuk pintu, lho.
b0 Masa, Ceu? Gimana caranya?
e0 Kalau matanya ke dapur, dia lapar. Kalau matanya ke kursi, dia capek. Kalau matanya ke kucing, dia mau lama-lama.
b1 Kalau aku?
e1 Kamu? Matamu ke semua meja, mencari yang belum dilayani. Itu bukan tamu. Itu orang rumah.
# ujangutang | h1-8
e0 Mang Ujang pikir Ceu Euis lupa soal pepes delapan belas tahun lalu.
b1 Lho, Ceu Euis tahu juga?
e0 Halaman tiga, baris keempat. Masih ada. Sama minyak lele yang dia pinjam buat lampu.
b0 Mau ditagih, Ceu?
e1 Nggak. Tapi tiap dia menyombong, Ceu Euis bukakan halamannya. Langsung sopan.
# pagi1 | pagi
e1 Pagi, Nak. Sini, bantu Ceu Euis. Ambil napas dulu.
b0 Sudah. Terus?
e0 Nah, sudah. Itu saja.
b1 Itu bantuannya?
e1 Iya. Orang yang datang pagi biasanya lupa bernapas. Ceu Euis nggak mau ada yang pingsan di depan kasir.
# malam1 | malam
e0 Kalau sudah malam begini, Ceu Euis suka memperhatikan lampu di seberang pasar. Mati satu-satu.
b0 Jadi sepi, ya.
e1 Bukan sepi. Itu tandanya semua orang sudah sampai rumah.
b1 Ceu Euis selalu jadi yang terakhir?
e0 Warung ini lampunya sengaja dimatikan paling akhir. Siapa tahu masih ada yang di jalan dan butuh penanda.
# hujan1 | hujan | u1
e0 Aduh, rambutmu basah! Ini, pakai serbet dulu. Yang bersih, kok.
b1 Makasih, Ceu. Payungku ketinggalan.
e0 Di belakang pintu ada sebelas payung orang yang ketinggalan. Pinjam saja satu.
b2 Sebelas?
e1 Orang datang waktu hujan, pulang waktu terang. Payungnya dilupakan. Kadang Ceu Euis merasa membuka toko payung.
# hujan2 | hujan | u1
e1 Hujan begini tamu suka duduk lama. Ceu Euis senang.
b0 Bukannya jadi nggak gantian, Ceu?
e0 Memang. Tapi tadi ada dua orang yang nggak saling kenal, satu meja. Sekarang sudah tukar resep.
b1 Gara-gara hujan.
e1 Gara-gara mejanya kurang! Kang Dadang mau menambah meja, Ceu Euis bilang nanti dulu.
# halodo | halodo | u1
e0 Panas begini es teh laku keras. Tapi es batunya juga cepat hilang.
b0 Meleleh, Ceu?
e0 Sebagian meleleh. Sebagian masuk ke topi Kang Dadang.
b2 Ke topinya?
e1 Katanya pendingin kepala. Terus dia membungkuk waktu mengantar sup. Kamu bayangkan sendiri, ya.
# ngijih | ngijih | u1
e0 Musim hujan begini Ceu Euis simpan bandrek di termos. Khusus buat orang dermaga.
b1 Mang Ujang pasti senang.
e0 Dia pura-pura nggak mau. "Mamang kuat." Terus gelasnya disodorkan dua kali.
b1 Hahaha. Gengsi.
e1 Kalau kamu lewat sana, bilang bandreknya kebanyakan. Nanti dia datang "membantu menghabiskan".
# kenalan | h0-2
e1 Ceu Euis sudah dengar tentang kamu dari Kang Dadang. Panjang sekali ceritanya.
b0 Cerita apa saja, Ceu?
e0 Katanya kamu anak kota yang kalau kaget teriaknya "waduh", bukan "aduh".
b2 Waduh, masa? …Eh.
e1 Hihihi! Tuh, kan! Betah-betah di sini, ya, Nak.
# senyum | h3-6
e0 Ceu Euis perhatikan, kamu kalau mengantar pesanan selalu bilang "selamat makan".
b0 Kebiasaan dari rumah, Ceu. Ibu selalu begitu.
e0 Semalam ada tamu yang makan sendirian. Waktu kamu bilang begitu, dia sampai meletakkan HP-nya.
b0 Aku nggak sadar.
e1 Memang begitu. Hal yang paling bagus dari orang, biasanya dia sendiri yang nggak sadar.
# lelah | h4-9
e0 Nak. Hari ini kamu senyumnya telat setengah detik.
b1 Kelihatan, ya? Agak capek, Ceu.
e0 Kasir itu kerjaannya melihat muka orang seharian. Ceu Euis hafal.
b0 Aku takut kalau istirahat, nanti ketinggalan.
e1 Ketinggalan apa? Warungnya di sini, waduknya di sana. Dari dulu nggak pernah pindah. Istirahatlah sebentar.
# mudadulu | h5-10
e0 Waktu muda, Ceu Euis mau jadi penjahit, lho. Sudah beli mesinnya.
b0 Terus kenapa jadi buka warung?
e0 Ada laki-laki datang minta celemeknya dijahitkan. Besoknya datang lagi, celemeknya sobek lagi. Tiap hari.
b1 Mang Dadang?
e1 Iya! Ternyata dia sobek sendiri di belakang rumah. Ya sudah, Ceu Euis nikahi saja. Biar hemat benang.
# piringtiga | h7-10
e1 Nak, Ceu Euis mau minta tolong. Pilih satu gelas. Yang mana saja.
b0 Yang ini? Yang ada gambar ikannya.
e0 Bagus. Mulai hari ini itu punyamu. Nggak boleh dipakai tamu.
b0 Serius, Ceu?
e1 Kang Dadang punya gelas. Ceu Euis punya gelas. Masa orang rumah yang satu lagi minumnya pakai gelas warung?
# surat | h8-10
e0 Semalam Ceu Euis mimpi kamu pulang ke Jakarta. Ceu Euis bungkuskan bekal banyak sekali.
b1 Berapa banyak?
e0 Sampai kamu nggak bisa jalan. Terus busnya berangkat, kamu masih di halte, dikelilingi rantang.
b1 Hahaha! Jadi aku nggak jadi pergi?
e1 Nah, sekarang Ceu Euis jadi curiga, jangan-jangan memang itu rencana Ceu Euis.
# kucing | kucing
e0 {kucing} tadi tidur di atas buku kas. Ceu Euis nggak bisa menghitung.
b1 Nggak dipindahkan, Ceu?
e0 Sudah. Dia pindah ke laci uang.
b1 Hahaha. Terus?
e1 Jadi tiap memberi kembalian, Ceu Euis harus bilang permisi dulu. Tamunya malah antre mau bayar.
# langka | langka | u3
e2 Nak Dambi! Benar dapat {ikan}? Kang Dadang dari tadi mondar-mandir, kayak dia yang dapat!
b1 Kabarnya cepat sekali, ya, Ceu.
e0 Di pasar ini nggak perlu koran. Cukup Mang Ujang dan satu tukang sayur.
b1 Nanti ada yang bilang ikannya bisa bicara.
e1 Sudah ada! Tadi pagi! Katanya dia titip salam ke warung ini.
# bos | bos | u3
e0 {ikan}… Ceu Euis sampai menulisnya di buku kas. Padahal itu bukan uang.
b1 Ditulis di kolom apa, Ceu?
e0 Nggak ada kolomnya. Jadi Ceu Euis buat kolom baru. "Hal yang membuat bangga."
b0 Sudah ada isinya yang lain?
e1 Ada. Baris pertama: "Nak Dambi datang." Sudah, jangan lihat Ceu Euis begitu, nanti salah hitung.
# pingsan | pingsan | u3
e0 Kemarin waktu dengar kamu pingsan, Ceu Euis menjatuhkan tiga gelas.
b0 Aduh. Maaf, Ceu. Aku ganti, ya.
e0 Yang diganti itu kebiasaanmu. Makan pagi, makan siang, makan malam. Tiga. Sama dengan gelasnya.
b1 Siap, Ceu.
e1 Di tasmu sekarang harus ada bekal. Kalau nggak ada, Ceu Euis suruh Kang Dadang mengikutimu sambil bawa panci.
# pk1 | pk1 | u3 | x
e1 Lihat, Nak! Lencana {pangkat}! Sudah Ceu Euis lap empat kali.
b1 Mengilap sekali, Ceu.
e0 Kang Dadang mau memasangnya di dapur. Ceu Euis bilang di depan. Dia bilang dapur. Ceu Euis bilang depan.
b0 Terus akhirnya?
e1 Di depan. Tapi dia melubangi sedikit gordennya, biar kelihatan dari dapur.
# pk3 | pk3 | u3 | x
e0 Emas, Nak. Waktu juri itu pergi, Kang Dadang diam saja. Ceu Euis kira dia kecewa.
b0 Ternyata?
e0 Ternyata dia di belakang, memeluk cobek. Bahunya naik turun.
b0 Mang Dadang menangis?
e1 Dia bilang kena bawang. Padahal hari itu kita nggak pakai bawang. Ceu Euis pura-pura percaya saja.
# staf1 | staf | u3 | x
e0 Pegawai barunya sopan, ya. Tadi dia tanya, "Ibu galak nggak?"
b1 Ceu Euis jawab apa?
e0 "Tanya saja ke Nak Dambi."
b1 Waduh. Kubilang baik, kok!
e1 Bagus. Karena dia tanyanya sambil memegang buku kas Ceu Euis. Semua jawaban dicatat, Nak.
# rumah | rumah | u3 | x
e1 Jadi sekarang kamu sudah punya rumah, Nak! Ceu Euis ikut senang. Dapurnya gimana?
b1 Ada jendelanya, Ceu. Paginya kena matahari.
e0 Nah, itu yang penting. Rumah tanpa jendela dapur, yang masak cepat cemberut.
b0 Kapan-kapan mampir, ya, sama Mang Dadang.
e1 Jauh, tapi pasti. Nanti Ceu Euis bawakan serbet. Rumah baru itu selalu kurang serbet. Percaya saja.
# besokS | besokS, L_situ | u2
e0 Nak Dambi, besok Festival Situ. Kamu ikut hias rakit, kan?
b0 Belum kepikiran mau dihias apa, Ceu.
e0 Tahun lalu Kang Dadang bikin rakit bentuk cobek. Bagus, sih. Cuma tenggelam sebelum dinilai.
b2 Terus Mang Dadang gimana?
e1 Berenang ke tepi sambil tetap senyum ke juri. Makanya kamu datang pagi, ya. Ceu Euis mau lihat ada yang selamat sampai sore.
# habisS | habisS, L_situ | u2
e0 Kemarin waktu lampion naik, Kang Dadang tanya Ceu Euis minta apa.
b0 Ceu Euis minta apa?
e0 Ceu Euis jawab, "Minta Akang jangan ikut lomba rakit lagi."
b1 Hahaha! Terus?
e1 Dia bilang sudah telanjur minta yang sama. Dua puluh tahun menikah, akhirnya sepakat juga.
# besokM | besokM | u2
e1 Besok Mapag Sri! Ceu Euis sudah menyetrika kebaya. Kamu datang pagi, ya, lisungnya seru.
b0 Lisung itu yang dipukul-pukul itu, Ceu?
e0 Iya, berirama. Dulu Ceu Euis satu kelompok sama ibu-ibu Lembur. Kompak sekali.
b0 Mang Dadang ikut?
e1 Sekali. Alunya kena kaki sendiri. Sejak itu dia ditugaskan di sambal. Jauh dari semua yang berat.
# habisM | habisM | u2
e0 Nak, di sepatumu masih ada lumpur dari Lembur, lho.
b1 Aduh, maaf, lantainya jadi kotor.
e0 Biar. Kata orang tua, lumpur sawah yang terbawa pulang itu tandanya panen ikut mampir.
b0 Jadi nggak usah dipel?
e1 Tetap dipel. Mampirnya sudah cukup.
# besokD | besokD | u2
e1 Besok malam ada kembang api di waduk. Ceu Euis suka yang merah.
b1 Mang Dadang tahu?
e0 Nggak pernah Ceu Euis bilang. Tapi tiap tahun dia selalu mencari tempat duduk yang paling kelihatan merahnya.
b1 Berarti dia tahu.
e1 Ssst. Jangan bilang Ceu Euis tahu kalau dia tahu.
# habisD | habisD | u2
e0 Semalam kami lari pulang dari dermaga. Ceu Euis pikir kompornya belum dimatikan.
b2 Terus? Aman?
e0 Aman. Sudah mati dari sore. Tapi sudah telanjur sampai rumah, ngos-ngosan berdua.
b1 Terus ngapain?
e1 Duduk di tangga, ketawa. Suara kembang apinya masih kedengaran dari situ. Malah lebih enak. Nggak berdesakan.
# sabtu | sabtu | u1
e0 Hari Sabtu begini banyak orang turnamen yang mampir. Ceu Euis gampang tahu siapa yang menang.
b0 Yang mukanya senang?
e0 Bukan. Yang menang makannya pelan, ceritanya panjang. Yang kalah makannya cepat, tambahnya dua kali.
b1 Jadi lebih untung yang kalah?
e1 Ceu Euis selalu mendoakan semuanya menang. Tapi nasinya tetap Ceu Euis lebihkan.
# iyah | L_situ
e0 Ceu Iyah dari kebun teh kemarin mengirim sebungkus daun teh. Wanginya sampai ke laci uang.
b1 Uangnya jadi wangi, dong.
e0 Iya! Tamu yang menerima kembalian sampai mencium uangnya. Ceu Euis jadi nggak enak hati.
b1 Hahaha. Jadi ciri khas warung, Ceu.
e1 Kang Dadang malah mau menjual "kembalian wangi teh". Untung Ceu Euis yang pegang buku.
`;
// ---- awal permainan: "@rod" dan "@warung" = hadiah di baris itu (jangan dihapus)
OBR_TXT.awal = `
# prolog
u1 Selamat datang, Nak Dambi! Ya Allah, sudah besar sekarang. Masih ingat Mang Ujang?
b1 Mang Ujang! Ingat, dong! Yang dulu sering kurecoki tiap liburan sekolah.
u2 Hahaha! Merecoki apanya. Kamu itu asisten. Tugasnya memegang ember dan bertanya "sudah dapat belum" tiap dua menit.
b1 Sekarang aku lagi cuti, Mang. Cuti besar. Kantor bikin kepala penuh, jadi aku mau duduk saja, lihat danau.
u0 Duduk boleh. Lihat danau juga boleh. Tapi kalau cuma bengong, nanti pikiran kantor ikut duduk di sebelahmu.
b0 …Iya juga, ya. Tapi aku sudah lupa caranya mancing. Pancingannya juga nggak punya.
u2 Nah, ini! Joran bambu lama punya Mamang. Pakai saja, gratis. Mamang simpan dari dulu, siapa tahu asistennya balik. @rod
b2 Ya ampun… ini kan yang dulu nggak boleh kusentuh!
u1 Dulu tanganmu masih penuh es krim. Sekarang sudah boleh. Dapat ikan, bawa ke pasar. Siapa tahu jadi rezeki.
b1 Makasih, Mang. Ya sudah. Sekalian santai, sekalian mancing!
# dadang
d2 Nah, datang juga! Nak Dambi yang dulu suka ikut Ujang mancing, kan? Sini, sini, masuk!
b1 Iya, Mang! Kok masih ingat?
d1 Mana bisa lupa! Dulu kamu makan di sini, minta sambal, kepedasan, terus menyalahkan nasinya.
b1 Hehehe… Nasinya memang agak pedas waktu itu.
d0 Terus, itu ikan dari waduk? Mau dikemanakan?
b0 Rencananya kujual ke lapak pasar, Mang.
d0 Boleh. Tapi sayang, Nak. Ikan mentah dibayar sekali. Kalau sudah kena bumbu, harganya bisa dua kali lipat, orangnya balik lagi besok.
b2 Tapi aku nggak jago masak, Mang. Masak mi saja kadang kelembekan.
d2 Tenang! Mamang yang ajari. Pakai saja dapur ini: masak di panci, buka warung waktu jam buka, antarkan ke tamu. Untungnya buat kamu! @warung
b0 Serius, Mang? Kok baik sekali?
d1 Dua puluh tahun lalu ada yang meminjamkan Mamang wajan. Wajannya sudah Mamang kembalikan. Baiknya belum. Nah, ini gilirannya.
b1 Siap, Mang Dadang! Mulai hari ini aku bantu di sini.
d1 Bagus! Isi panci dulu pakai ikanmu. Kalau sudah waktunya, buka lewat papan menu. Ayo, cuci tangan dulu!
`;
// ---- obrolan setelah tiap langkah tutorial selesai (nomor = langkah di TUT)
OBR_TXT.tut = `
# 0
u1 Nah, sudah di atas perahu! Mamang lihat dari dermaga sini. Duduknya yang tenang, biar perahunya ikut tenang.
b0 Oke, Mang. Terus, lemparnya gimana?
u0 Tahan dulu, rasakan tenaganya, baru dilepas. Jangan dilempar sama jorannya, ya. Dulu kamu begitu.
b1 Itu umur tujuh tahun, Mang!
u2 Makanya Mamang masih ingat! Nanti kalau muncul tanda seru, langsung sentak. Itu ikannya lagi bilang halo.
u0 Kalau dia melawan, gulung pelan-pelan. Lihat batang TEGANG. Sudah merah, lepaskan dulu. Senar itu kayak orang, ada batas sabarnya.
# 1
u2 Dapat! Tuh, kan, tanganmu masih ingat!
b1 Jantungku deg-degan, Mang. Padahal ikannya nggak seberapa.
u1 Dari tadi kamu senyum terus, tahu? Mamang yakin sudah sepuluh menit kamu lupa sama kantor.
b0 …Iya. Benar juga.
u0 Ikan yang ini enak dibakar. Jangan dijual semua, sisakan satu. Bawa ke Dadang, warungnya di pasar, jalan ke kanan dari dermaga.
# 2
b1 Wah, pasarnya ramai juga. Wangi bawang goreng, ikan, sama kue… Perutku langsung bangun.
b0 Di kiri lapak ikan segar, di kanan Toko Bumbu. Yang atapnya ijuk itu pasti warungnya Mang Dadang.
b0 Ikannya kusisakan satu. Masuk, ah. Semoga Mang Dadang masih ingat aku.
# 4
d2 Nah! Itu dia masakan pertamamu! Cium wanginya!
b1 Baunya… kayak masakan betulan, Mang!
d1 Memang masakan betulan! Lihat, pinggirnya sedikit gosong. Itu tanda tangan kamu.
b2 Tanda tangan atau kesalahan, Mang?
d2 Kalau enak, tanda tangan. Kalau nggak, kita bilang resep rahasia. Sekarang tunggu jam buka. Boleh istirahat dulu, nanti tenagamu dipakai.
# 5
d1 Nak, sudah waktunya. Dengar? Di luar sudah ada yang tanya, "Sudah buka belum?"
b2 Tanganku kok dingin, ya, Mang.
d0 Mamang dulu juga. Sampai sekarang malah. Bedanya, sekarang Mamang sembunyikan di balik celemek.
d1 Gampang kok. Tamu duduk, lihat pesanannya, ambil dari panci, antarkan. Kalau sudah pulang, mejanya dibersihkan. Jangan lupa senyum.
b1 Duduk, lihat, ambil, antar, bersihkan, senyum. Siap!
# 6
d1 Selesai juga! Gimana rasanya melayani orang, Nak?
b1 Capek. Tapi tadi ada yang bilang "enak" sambil mengangkat jempol. Capeknya hilang setengah.
d1 Nah, itu. Mamang dua puluh tahun hidup dari setengah itu.
d0 Sekarang pulang, istirahat. Dari dermaga, terus saja ke kiri sampai Lahan Tenda. Tendamu sudah berdiri di sana.
b0 Besok aku ke sini lagi, ya, Mang.
d2 Harus! Panci Mamang sudah telanjur suka sama kamu!
# 7
b0 Haaah… akhirnya rebahan. Tendanya kecil, tapi bau rumputnya enak.
b1 Hari ini aku mancing, masak, melayani orang. Nggak ada satu pun rapat.
b0 Terakhir kali aku secapek ini tapi senang… kapan, ya?
b1 Ya sudah. Tidur dulu. Besok mau lihat ada ikan apa lagi.
`;
// ---- keliling bersama Mang Ujang (nomor = perhentian di TUR_L)
OBR_TXT.tur = `
# 0
u1 Nah, ini perahunya. Catnya baru, orangnya lama. Kamu boleh pakai kapan saja selama masih terang.
b0 Kalau malam nggak boleh, Mang?
u0 Malam perahunya istirahat. Mamang juga. Yang melek tinggal nyamuk. Caranya nanti Mamang ajari, sekarang kita keliling dulu.
# 1
iw1 Wah, ini Dambi yang diceritakan Mang Ujang? Saya Iwan. Dari tadi pagi beliau menyebut namamu terus.
b1 Salam kenal, Kang Iwan. Yang bagus-bagus, kan, ceritanya?
iw0 Sebagian. Di sini jualan joran, senar, umpan, sama cooler. Kalau alatnya kurang kuat buat ikan besar, mampir ke saya.
iw0 Joran yang paling bagus nanti ada di Bandung. Tapi pelan-pelan saja. Bambu pun bisa, asal orangnya sabar.
# 2
u1 Dan ini… tendamu, Nak! Mamang yang pasang semalam. Tiangnya sempat kebalik, tapi sekarang sudah benar.
b2 Wah, makasih, Mang! Menghadap danau pula.
u0 Masuk buat tidur dan menyimpan permainan. Ada kotak juga buat menaruh barang kalau tasmu penuh.
b0 Kalau malam dingin nggak, Mang?
u1 Dingin sedikit. Tapi ada api unggun di depan. Nyala sendiri tiap malam, jangan tanya kenapa. Mamang juga heran.
# 3
eg2 Eh, Ujang bawa tamu! Jangan injak pinggir situ, Jang, baru Mang Engkos rapikan!
b0 Maaf, Mang! Ini tempat apa, ya?
eg1 Sawah Lebak! Istana belut. Saya Engkos, rajanya. Ratunya masih sembunyi di lumpur.
eg0 Jalannya lewat Lembur, di sebelah kiri tendamu. Kalau mau belajar menangkap belut, datang saja. Bawa baju ganti.
u2 Bawa dua, Nak. Engkos kalau mengajar suka menyiprat.
# 4
d1 Ujang! Nah, ini pasti Nak Dambi! Saya Dadang, ini warung saya. Sudah makan belum?
b1 Belum, Mang. Baru keliling.
d0 Nanti ke sini lagi, ya. Ikan hasil pancingmu bisa kita masak, terus dijual ke tamu. Hasilnya lumayan, lho.
u0 Hati-hati, Nak. Kalau sudah masuk warung Dadang, keluarnya susah. Mamang masuk delapan belas tahun lalu, sampai sekarang belum selesai.
# 5
u0 Di kiri itu lapak. Ikan mentah bisa langsung dijual di situ, cepat jadi uang.
b0 Yang di kanan?
u1 Toko Bumbu. Kecap, cabai, resep, semuanya ada. Dimasak dulu biasanya lebih untung daripada dijual mentah.
b1 Jadi lapak kalau buru-buru, masak kalau sabar.
u2 Nah! Baru sebentar di sini, sudah bicara kayak orang tua!
# 6
u0 Yang terakhir, halte. Bus dari sini bisa ke tempat kemah, pantai, sampai Jawa Timur.
b1 Sampai Malang juga? Itu kampung Ibu!
u1 Sampai Malang. Tapi jangan hari ini. Satu-satu. Kenali dulu waduk ini, nanti jalannya terbuka sendiri.
b0 Mamang pernah naik busnya?
u2 Pernah! Ketiduran, bangun-bangun sudah balik lagi di halte ini. Hemat, kan?
# 7
u1 Nah, selesai kelilingnya. Pusing, nggak?
b0 Sedikit. Tenda, belut, pasar, warung, halte. Banyak juga, ya.
u0 Nggak usah dihafal sekarang. Tempatnya nggak akan lari. Sekarang coba naik perahu, tangkap ikan pertamamu.
u2 Mamang mancing di titian sini. Siapa yang dapat duluan, boleh menyombong sampai magrib!
`;
// ---- warga setempat menjelaskan daerahnya. Baris pertama = sapaan, lalu pemain memilih mau dijelaskan atau tidak
OBR_TXT.pandu = `
# kavling
iw1 Halo, Kang! Akhirnya ada tetangga. Saya Iwan, yang punya lapak pancing di sebelah sini.
b1 Dambi, Kang. Berarti tenda ini tendaku, ya?
iw0 Betul. Masuk saja buat tidur dan simpan permainan. Kotak di dalamnya bisa buat menaruh barang.
iw0 Kalau butuh joran, senar, umpan, atau cooler, tinggal jalan sepuluh langkah. Joran yang paling bagus nanti ada di Bandung.
b0 Kalau malam, Kang Iwan masih buka?
iw1 Sampai jam delapan. Habis itu saya memancing sendiri. Penjual pancing juga manusia, Kang.
# hub
d1 Wilujeng sumping, Nak! Saya Dadang. Itu, warung yang wanginya sampai ke jalan, punya saya.
b1 Pantas dari tadi perutku bunyi, Mang.
d0 Ikan pancinganmu bisa dimasak di sini, terus dijual ke tamu. Bahan dan resepnya beli di Toko Bumbu, sebelah kanan.
d0 Kalau mau cepat, lapak di kiri mau membeli ikan mentah. Nggak sebesar hasil masak, tapi langsung jadi uang.
b0 Kalau yang banyak busnya itu?
d1 Halte. Nanti kalau sudah waktunya, kamu pergi jauh dari situ. Tapi pulangnya ke sini lagi, ya.
# camp
rn1 Halo, Kak! Selamat datang di Area Camping Situ Datar Buana. Aku Rina, jaga SerbaMart di sebelah halte.
b1 Dambi. Wah, luas juga tempatnya.
rn0 Luas dan ramai! Beli tenda di pos jaga, terus pasang di kavling yang ada tulisan nama Kakak. Sudah dipesankan Mang Ujang.
b2 Mang Ujang sampai memesankan?
rn1 Iya, teleponnya lama sekali. Katanya cari yang paling dekat api unggun. Malam-malam semua orang kumpul di situ.
rn0 Mancing bisa dari dermaga sini, ikannya lebih mahal dari Saguling. Kalau mau ke Hutan Pinus, ada jalan kecil di ujung bawah.
b0 Kalau lapar tengah malam?
rn1 Aku tutup jam sepuluh. Jadi belanja camilannya sebelum itu, ya. Jangan ketok-ketok kayak pekemah minggu lalu.
# hutan
rt1 Wilujeng sumping di Hutan Pinus! Saya Teh Ratna. Jangan kaget kalau ada yang berisik di semak, itu cuma rusa.
b2 Rusa? Di sini ada rusa?
rt0 Ada, tapi pemalu. Jalannya pelan-pelan saja kalau mau mendekat. Kalau lari, mereka lari lebih dulu.
rt0 Jamur sama pakis boleh dipetik. Kalau mau mancing, ada Leuwi, sungai di tepi hutan. Ikannya lain sama yang di danau.
b0 Kalau menginap di sini, ada yang harus kutahu?
rt2 Bangun jam lima, terus naik ke Puncak Bukit. Lautan awannya bagus pisan. Teteh sudah tujuh tahun di sini, masih suka lupa berkedip.
# lembur
kr1 Eh, ada Jang Dambi! Sini, sini. Ini Lembur Saguling. Panggil saja Abah Karta.
b1 Sawahnya hijau sekali, Bah.
kr0 Hijau karena dirawat. Yang berkilau di pinggir jalan boleh diambil: rebung, kangkung, genjer, keong. Besok tumbuh lagi.
b0 Nggak apa-apa diambil begitu saja?
kr2 Alam itu kayak tetangga, Jang. Ambil secukupnya, jangan dihabiskan, nanti dikasih lagi.
kr0 Di dekat sawah ada jalan turun ke Sawah Lebak, tempatnya belut. Di sebelahnya Kolam Barokah. Kalau hari Minggu ramai, ada lomba.
# lebak
eg1 Nah, datang juga! Selamat datang di Sawah Lebak. Lihat lumpur itu? Di dalamnya banyak yang sedang menertawakan kita.
b1 Belut, Mang?
eg0 Belut! Ada empat cara menangkapnya. Siang, turun ke lumpur, rogoh yang beriak. Pagi dan sore, pancing lubang di pematang. Dua itu tidak perlu alat.
eg0 Sore pasang bubu, ambil besok paginya. Malam pakai senter, itu yang paling ramai. Alatnya Mamang yang jual.
b0 Yang paling susah yang mana?
eg2 Yang rogoh! Licinnya kayak sabun punya dendam. Mamang saja masih sering dikalahkan.
eg0 Satu lagi, hati-hati ular. Yang belang hitam putih jangan dipegang. Diam saja, nanti dia pergi sendiri.
# pantai
o1 Selamat datang di Ciletuh, Nak! Abah Odo. Akhirnya sampai juga, sudah Abah lihat-lihat dari tadi.
b1 Abah menunggu dari tadi pagi?
o0 Dari kemarin. Abah salah hari. Hehehe. Nah, itu Saung Seafood. Bisa kamu kelola seperti warung di Saguling.
o0 Ikan lautnya dipancing dari perahu di dermaga. Ombaknya jangan dilawan, diikuti saja. Di sana ada padang buat kemah dan rak penjemur ikan asin.
b0 Kalau ke arah sana ada apa, Bah?
o2 Jalan terus ke kanan, sampai Susur Pantai. Kolam karang, tebing, curug. Dulu Abah mengajak istri ke situ tiap sore.
# susur
j1 Halo! Saya Rahmat, penjaga pantai. Tenang, saya belum meniup peluit. Kamu belum salah apa-apa.
b1 Belum, ya. Aku jadi waspada, nih, Kang.
j0 Waktu air surut, kolam karang banyak isinya. Kerang, siput, kadang mutiara. Mang Oyo di sana mau membelinya.
b0 Kalau mau lihat ikannya dari dekat?
j0 Cari papan SNORKEL. Perhatikan oksigennya, dan naik sebelum habis. Jangan menunggu sampai tinggal sedikit.
j2 Saya kuat berenang, kok. Tapi menolong orang yang bilang "sebentar lagi" itu capeknya lain.
# sarangan
dr1 Sugeng rawuh ing Sarangan, Mas! Saya Darmo, kusir kuda. Yang cokelat ini Si Coklat. Namanya memang tidak kreatif.
b1 Halo, Coklat. Dingin sekali di sini, ya, Pak.
dr0 Makanya orang sini pipinya merah semua. Mancing di telaga bisa sewa perahu. Ikannya lebih mahal dibanding Saguling, Situ, dan pantai.
dr0 Kalau capek, ada sate kelinci, speedboat, sama naik kuda. Toko oleh-oleh juga jual resep Jawa Timur yang tidak ada di Jawa Barat.
b0 Bapak rekomendasikan yang mana dulu?
dr2 Jelas naik kuda! Bukan karena saya kusirnya, lho. Coklat yang minta. Lihat, dia mengangguk.
# kawi
ibu1 Le! Sudah sampai! Ibu lihat busnya lewat, langsung Ibu tinggal cucian.
b1 Bu! Kok tambah ramai kampung kita?
ibu0 Kamu saja yang kelamaan pergi. Dari terminal ini ada bus ke Sarangan dan Banyuwangi. Stasiun juga dekat, angkot ke Sigura-gura ada.
b0 Warung pecel yang dulu masih buka?
ibu2 Masih! Bu-nya masih tanya, "Mana anakmu yang dulu makan peyeknya saja?" Ibu sampai malu.
ibu0 Jalan-jalan dulu menyusuri ruko. Habis itu cari Ibu, ya. Ada yang mau Ibu bicarakan, sambil ngeteh.
# sigura
dt1 Selamat datang di Sigura-gura, Mas. Saya Darto, satpam di sini. Dua puluh tahun jaga, yang hilang baru satu: sandal saya.
b1 Kok di mana-mana sandal yang hilang, ya.
dt0 Kalau cari rumah, nomor 21 itu sedang dijual. Temui Bu Endah di depannya. Orangnya baik, tehnya manis.
dt0 Lapar? Nasi uduk, sego contong, sama rujak ada di kiri jalan. Warung kelontong jual bibit tanaman dan perabot.
b0 Kalau malam di sini aman, Pak?
dt1 Aman. Kalau dengar bunyi kentongan jam sebelas, itu saya. Kalau bunyinya pelan, berarti saya sambil makan.
# kawung
ah1 Selamat datang di Kebon Kawung! Saya Ahong, yang punya toko Kail Juara. Matamu dari tadi ke etalase saya, ya?
b1 Ketahuan. Jorannya bagus-bagus, Koh.
ah0 Di sini ada yang tidak dijual di Saguling: joran dan senar terbaik, kail anti lepas, rompi. Mahal sedikit, tapi dipakai lama.
b0 Selain toko Koh Ahong, di jalan ini ada apa lagi?
ah0 Klinik, toko buku resep, distro baju, dan kos Bu Haji. Ngekos lebih nyaman dari tenda, lho.
ah2 Kalau pagi, cari kupat tahu Mang Oman. Saya sudah janji diet sejak tahun lalu. Gara-gara dia, janjinya masih tahun depan.
# teh
iy1 Mangga, mangga! Ini Kebun Teh Datar Buana. Panggil saja Ceu Iyah. Hati-hati, kabutnya suka menyembunyikan orang.
b1 Wanginya segar sekali, Ceu.
iy0 Itu pucuk yang baru dipetik. Kalau mau coba, pinjam keranjang ke Euceu. Petik yang muda, yang warnanya paling terang.
iy0 Bisa disetor, bisa juga diolah di pabrik Abah Wira jadi teh hijau atau teh merah. Khasiatnya beda.
b0 Yang lebih enak yang mana?
iy2 Jangan tanya di depan Abah Wira, nanti jawabannya dua jam! Di ujung ada gardu pandang. Seduh dua-duanya di sana, terus putuskan sendiri.
# bedul
s1 Sugeng rawuh di Bedul, Mas. Saya Slamet, ranger Alas Purwo. Jangan kaget kalau ada yang memperhatikan dari pohon. Itu monyet.
b2 Mereka galak, Pak?
s0 Tidak. Cuma suka mengambil camilan. Kita masuk hutan bakau naik gondang-gandung saya. Sampeyan tinggal tunjuk arahnya.
s0 Udang dan kepiting di sini mahal. Makin ke dalam, makin besar. Tapi di dalam juga ada yang punya rumah: buaya.
b2 B-buaya betulan?
s1 Betulan. Kalau burung terbang semua dan air berbuih, diam dulu. Dua puluh tahun saya di sini, kuncinya cuma itu: permisi, dan jangan serakah.
s0 Hasil tangkapan baru aman setelah berlabuh. Jadi jangan pulang kesorean, nggih.
# sendangbiru
dn1 Selamat datang di Sendang Biru, Le. Aku Darsono, nakhoda kapal sekoci. Kamu mabuk laut, nggak?
b0 Belum tahu, Pak. Belum pernah coba.
dn2 Hahaha! Jawaban jujur. Yang bilang "nggak pernah" biasanya paling duluan pegangan tiang.
dn0 Mau melaut, ikut kapalku antara jam empat pagi sampai jam dua siang. Tuna ada di rumpon. Makin jauh, makin besar.
b0 Hasilnya dijual ke mana?
dn0 Ke Bu Tini di pelelangan. Kalau pagi bisa dilelang, harganya sering lebih bagus. Di ujung kanan ada homestay dan jalan ke Pantai Gatra.
# gatra
aj1 Halo, Mas! Ajik, pemandu Pantai Gatra. Pelan-pelan jalannya, nanti menginjak kepiting. Mereka suka menuntut.
b1 Siap. Airnya jernih sekali, ya!
aj0 Karena dijaga. Ini kawasan konservasi. Lapor dulu ke saya sebelum pasang tenda atau masuk Pantai Tiga Warna.
b0 Kenapa harus dicatat, Mas?
aj0 Biar karangnya tidak kewalahan. Karang itu tumbuhnya sejari setahun, Mas. Sekali injak, hilang sepuluh tahun.
aj2 Sampah yang Mas temukan bisa disetor ke saya, ada uangnya. Lautnya senang, kantong Mas juga.
# galatama
hd1 Assalamualaikum, Jang! Selamat datang di Kolam Barokah. Saya Haji Darsa. Kolam ini dulu cuma tempat minum kambing, sekarang malah terkenal.
b1 Waalaikumsalam, Pak Haji. Ramai kalau hari apa?
hd0 Minggu! Lombanya jam tujuh pagi dan jam tiga sore. Daftar ke saya, pilih lapak, terus tangkap yang paling berat.
b0 Lapak yang bagus yang mana, Pak Haji?
hd2 Kalau saya kasih tahu, yang lain marah. Tapi coba perhatikan, ikan suka berkumpul di dekat air yang mengalir. Saya tidak bilang apa-apa, lho.
hd0 Di luar lomba juga boleh mancing. Cukup beli tiket harian.
# akbar
gt1 Selamat datang di Kolam Sumber Rejeki, Mas! Saya Gatot, panitia Galatama Akbar. Suara saya memang begini, bukan marah.
b1 Kukira tadi dimarahi, Pak.
gt0 Hahaha! Kebiasaan pegang pengeras suara. Liganya tiap Sabtu, main berdua dengan Kang Ade. Penyisihan, semifinal, final.
b0 Yang dihitung beratnya?
gt0 Berat total kalian berdua. Ada ikan target yang nilainya lebih tinggi, jadi dengarkan pengumuman saya.
gt2 Hadiah juaranya motor. Istri saya sudah tanya, boleh tidak panitia ikut. Tidak boleh. Sayang sekali.
# stasiun
cs1 Selamat datang di stasiun, Kak. Ada yang bisa saya bantu?
b0 Aku baru pertama naik kereta dari sini. Harus ke mana dulu, ya?
cs0 Beli tiket di loket, lalu masuk lewat pintu utama ke peron. Kereta masuk tiga puluh menit sebelum berangkat.
b0 Kalau ketinggalan, gimana?
cs0 Temui saya. Jadwalnya bisa diganti. Setiap hari ada saja yang lari-lari sambil bawa kardus oleh-oleh, jadi tenang saja, Kak.
cs2 Di kereta malam Kakak bisa tidur, jadi tiba besok pagi dengan segar. Selamat menikmati perjalanannya!
`;
// ---- tamu pagi. Kunci = id di TMU. Baris pertama = sapaan, lalu pemain memilih mendengarkan atau tidak
OBR_TXT.tamu = `
# tokokue
ow1 Punten, kasep! Oma Wiwi, dari <b>Toko Kue Kenanga</b>. Ini klepon, buat ganjal perut. Awas, gulanya muncrat.
b2 Oma jauh-jauh ke sini cuma antar klepon?
ow0 Oma antar pesanan hajatan, sekalian lewat. Tokonya di <b>Kebon Kawung</b>, sebelah toko buku, dekat Stasiun Bandung.
ow0 Buka jam <b>08.00 sampai 20.00</b>. Tiap hari ada satu kue yang Oma murahkan. Yang mana, rahasia.
b1 Dari mana Oma tahu namaku?
ow1 Dari langganan Oma, si geulis Rani. Tiap <b>Minggu siang</b> duduk di pojok, pesan empat, ceritanya selalu tentang teman kantornya.
b2 T-teman kantor yang mana?
ow1 Nah, mukanya merah. Berarti Oma nggak salah orang.
# f_situ
rn1 Kak Dambi! Bangun! Eh, sudah bangun, ya. Aku kelewat semangat. Hari ini <b>Festival Situ</b>!
b1 Pantas dari subuh sudah ada yang bunyi-bunyi.
rn0 Itu panitia. Panggungnya miring, dibetulkan, miring lagi. Semua warga kumpul di Area Camping sampai malam.
rn0 Lomba mancing mulai jam <b>10.00</b>, daftarnya dari jam 08.00 di Pak Haji Darsa. Ada lomba hias rakit juga, dinilai jam 14.00.
b0 Malamnya ada acara?
rn1 Jam <b>19.00</b> kita lepas lampion bareng. Tahun lalu aku menulis harapan kepanjangan, lampionnya nggak kuat naik. Tahun ini satu kata saja!
b1 Oke, aku datang. Harapanku juga kusingkat.
# f_mapag
kr1 Sampurasun, Jang! Hari ini <b>Mapag Sri</b>, syukuran panen satu lembur. Abah jemput sendiri, biar kamu tidak ada alasan.
b1 Rampes, Bah! Abah rapi sekali.
kr0 Baju ini cuma keluar setahun sekali. Agak sempit. Kata Ambu bajunya yang mengecil, bukan Abah.
kr0 Pagi sampai siang ada main lisung dan lomba <b>ngurek belut</b>. Jajanan Sunda lengkap di saung.
b0 Terus malamnya?
kr2 Jam <b>19.30</b> wayang golek! Tempatnya di sawah Lembur. Anak-anak duduk depan, yang tua duduk belakang, Ujang duduk dekat makanan.
b1 Hahaha. Siap, Bah. Aku menyusul.
# f_dayung
u2 Nak! Lihat ke langit! Sudah ada layangan, padahal belum jam berapa! Hari ini <b>Festival Layangan & Lomba Dayung</b>!
b1 Mamang dari tadi berdiri di sini cuma buat lihat itu?
u0 Dari subuh. Adu layangan mulai jam <b>08.00</b>, dayung jukung jam <b>10.00</b>. Daftarnya ke Pak Haji Darsa di meja panitia.
b0 Aku belum pernah dayung jukung, Mang.
u1 Kiri, kanan, kiri, kanan. Jangan dua kiri berturut-turut, nanti cuma berputar. Mamang pernah, sampai penontonnya ikut pusing.
u2 Sore ada pasar malam, terus jam <b>19.00</b> kembang api di atas waduk. Mamang mau duduk paling depan!
# f_kawi
tj1 Mas Dambi! Umbul-umbul sudah saya pasang di depan rumah makan sampean. Malam ini <b>Festival Kuliner Kawi</b>!
b1 Wah, cepat sekali, Mas Tejo.
tj0 Dari jam empat pagi. Tangga saya sampai dipinjam tiga ruko lain. Semua mau kelihatan paling tinggi.
b0 Apa yang harus kusiapkan?
tj0 Buka jam <b>17.00</b>. Jurinya menghitung masakan <b>sempurna</b>. Lima piring saja sudah juara satu.
tj2 Saya juga datang, Mas. Bukan sebagai tukang. Sebagai orang lapar.
# akbar
ad2 Dam! Dam! Kabar besar! Duduk dulu. Eh, jangan duduk, nanti kaget terus jatuh. <b>Galatama Akbar Malang Raya</b> sudah buka!
b2 Yang Kang Ade ceritakan waktu itu?
ad0 Iya! Undangannya dua. Aku sudah memikirkan siapa yang satunya selama… dua detik. Kamu, lah!
ad0 Lombanya tiap <b>Sabtu</b> di Kolam Sumber Rejeki: penyisihan, semifinal, final. Naik angkot dari halte Jalan Kawi.
b0 Lawannya kuat-kuat?
ad1 Jago se-Malang. Aku juga deg-degan. Tapi pendaftaran pertama aku yang bayar, jadi kamu nggak bisa mundur.
ad2 Hadiah juaranya <b>motor bebek</b>, Dam. Motor! Aku sudah beli helmnya duluan!
# turnamen
u1 Nak, ini Sabtu. Kamu dengar ramai-ramai di dermaga? Tiap <b>Sabtu pagi</b> ada turnamen mancing.
b0 Turnamen? Aku boleh ikut, Mang?
u0 Boleh! Jam 07.00 sampai 10.00, daftarnya Rp 10.000. Ikan paling berat yang menang, hadiahnya Rp 150.000.
b0 Tapi aku kan masih baru di sini.
u1 Ikan nggak pernah tanya kamu sudah berapa lama. Datang saja ke papan info dermaga.
u2 Mamang dukung dari pinggir. Kalau dengar teriakan paling keras dan paling salah sarannya, itu Mamang.
# galatama
ad1 Permisi. Dambi, ya? Saya Ade. Katanya di Saguling ada anak baru yang jago mancing. Saya penasaran, jadi saya datang.
b1 Jago apanya, Kang. Baru belajar.
ad0 Nah, yang jago memang biasanya bilang begitu. Saya ini cinta mati sama <b>galatama</b>. Lomba mancing di kolam, ikan terberat yang menang.
ad2 Tiga tahun saya belum pernah terkalahkan, hehe. Enak, sih. Tapi lama-lama sepi juga menang sendirian.
b1 Jadi Kang Ade cari lawan?
ad1 Lawan. Atau teman. Syukur-syukur dua-duanya. Lombanya <b>tiap hari Minggu</b>, jam 07.00 dan 15.00, daftarnya Rp 25.000.
ad0 Tempatnya Kolam Barokah. Dari Lembur, ikuti jalan sawah ke papan Galatama. Tiap minggu saya kasih satu <b>tantangan</b>. Berani?
b1 Berani, Kang. Jangan nangis kalau kalah, ya.
# situ
rn1 Kak Dambi? Benar, kan? Aku Rina, kasir SerbaMart Situ. Mang Ujang bilang rumah Kakak yang ada jemuran kaus birunya.
b1 Itu petunjuk arahnya? Hahaha.
rn0 Dan ternyata akurat! Aku mau bilang, jalan ke <b>Situ Datar Buana</b> sudah bisa dilewati. Ikannya lebih mahal dari Saguling.
b0 Selain mancing, ada apa di sana?
rn0 Ada tempat kemah di tepi air, api unggun, Hutan Pinus, sama sungai di belakangnya. Kalau malam bintangnya banyak sekali.
rn1 Naik bus <b>BARAYA</b> dari halte pasar, cuma Rp 5.000. Mampir ke toko, ya! Aku bosan ngobrol sama mesin kasir.
# pantai
j1 Selamat pagi. Saya Rahmat, penjaga pantai di <b>Ciletuh</b>. Maaf datang pagi sekali, kebiasaan kerja.
b0 Pagi, Kang. Ada yang bisa kubantu?
j0 Abah Odo titip pesan, kamu sudah ditunggu. Beliau tiap sore duduk menghadap jalan. Katanya melihat ombak, tapi ombaknya kan di sebelah sana.
b1 Hahaha. Di sana ada apa saja, Kang?
j0 Ikan laut, susur pantai, dan snorkeling melihat terumbu karang. Saung Seafood Abah juga bisa kamu kelola.
j1 Naik bus <b>Doa Ema</b> dari halte pasar. Kalau mau menyelam, perhatikan napasmu. Saya jaga dari menara.
# sarangan
dr1 Kulo nuwun! Mas Dambi, nggih? Saya Darmo, kusir kuda di <b>Telaga Sarangan</b>. Kudanya tidak ikut, mabuk bus.
b1 Kuda bisa mabuk bus, Pak?
dr2 Belum pernah dicoba, Mas. Saya yang tidak berani membelikan tiketnya.
dr0 Di Sarangan hawanya adem. Ada sate kelinci, naik kuda, speedboat. Ikannya laku hampir dua kali harga Saguling.
b0 Jauh, ya, Pak?
dr0 Dua jam naik bus <b>Sugeng Rawuh</b> dari halte pasar. Bawa bekal dan jaket. Pulangnya nanti malah bawa oleh-oleh lebih banyak dari bekalnya.
# kawi
ibu1 Le, wis tangi? Suaramu kok masih serak. Habis begadang, ya?
b1 Nggak, Bu. Baru bangun. Ibu sehat?
ibu0 Sehat. Cuma kangen. Kamarmu Ibu bersihkan tiap minggu, padahal yang menempati cuma debu.
b0 …Aku juga kangen, Bu.
ibu1 Nah. Sekarang bus ke <b>Malang</b> sudah ada dari halte pasar. Di Jalan Kawi ada ruko kosong. Ibu kepikiran, siapa tahu kamu mau punya rumah makan sendiri.
b2 Rumah makan sendiri? Aku?
ibu0 Lho, di sana kamu sudah memberi makan orang satu pasar. Masa orang Malang cuma dengar ceritanya? Pulang dulu, kita ngobrol sambil ngeteh.
# sendangbiru
tj1 Mas Dambi! Sampean kan suka mancing. Saya baru ingat, kok belum pernah saya ceritakan soal <b>Sendang Biru</b>.
b0 Di mana itu, Mas?
tj0 Pelabuhan nelayan di Malang selatan. Saya pernah memperbaiki atap di sana. Pulangnya dibayar pakai tuna. Sebesar ini!
b2 Sebesar itu dibawa pulang naik apa?
tj2 Naik elf. Tunanya dapat tempat duduk, saya yang berdiri.
tj0 Di sana bisa ikut melaut sama Pak Darsono. Tuna, cakalang, sampai ikan raksasa ada semua. Elfnya dari halte Jalan Kawi, jam 05.00 sampai 15.00.
# bedul
s1 Kulo nuwun. Mas Dambi, nggih? Saya Slamet, ranger <b>Alas Purwo</b>. Kang Dimas sering bercerita soal sampeyan.
b1 Cerita apa, Pak?
s0 Katanya sampeyan kalau melihat hewan tidak langsung mengejar, tapi diam dulu. Orang begitu cocok di tempat saya.
b0 Di sana ada hewan apa saja?
s0 Di Bedul kita susur bakau naik gondang-gandung. Ada udang galah, kepiting, monyet, burung. Dan buaya.
b2 Buayanya disebut paling belakang, ya, Pak.
s2 Hehehe. Biar sampeyan dengar yang enak dulu. Busnya dari halte pasar atau Terminal Kawi. Sampai sana, cari saya dulu di dermaga, nggih.
# sawah
eg1 Punten, Jang! Mang Engkos. Tukang belut dari <b>Sawah Lebak</b>. Maaf kakinya berlumpur, ini sudah dicuci.
b1 Itu sudah dicuci, Mang?
eg2 Yang sebelah kiri sudah! Begini, Jang. Belut lagi banyak, tapi tangan Mamang cuma dua. Kamu mau coba?
b0 Caranya gimana, Mang?
eg0 Bisa diubek di lumpur, diurek dari lubangnya, atau dipasangi bubu semalaman. Nanti Mamang ajari satu-satu.
eg1 Jalannya lewat Lembur Saguling, turun di papan Sawah Lebak. Pakai baju yang sudah kamu ikhlaskan, ya.
# pegawai
e0 Punten! Sudah bangun? Ceu Euis bawa serabi, tapi aslinya mau mengomel sedikit.
b2 Waduh. Salah apa aku, Ceu?
e0 Semalam kamu mengantar pesanan sambil bawa lap di pundak dan piring kotor di tangan. Bapak meja tiga sampai nggak enak hati mau minta sambal.
b1 Hehe, habisnya ramai banget.
e0 Makanya, cari <b>pegawai</b>. Warung ini sudah sanggup. Ada pelayan, peracik minuman, sama pemasok ikan.
e1 Pasang lowongannya di <b>Papan Menu</b>. Besok pagi pelamarnya datang, kamu tinggal pilih.
b1 Siap, Ceu. Nanti kupasang.
e1 Bagus. Sekarang makan dulu serabinya, keburu dingin.
# kemah
m2 Woy, Dam! Sudah melek? Aku kepikiran sesuatu dari semalam: <b>kemah bareng</b>!
b1 Dari semalam? Kamu nggak tidur, Kang?
m0 Tidur, sambil kepikiran. Kita sering ketemu, tapi belum pernah benar-benar duduk lama. Sayang, kan, bintangnya.
b0 Aku bawa apa?
m0 Bawa diri saja. Aku yang bawa bahan liwet sama teropong. Ajak lewat obrolan atau HP, di menu Kenalan.
m1 Ketemu di api unggun jam lima sore. Masak, cerita, lihat bintang. Besoknya kamu bakal jalan kayak orang baru diservis.
# teh
iy1 Punten, Jang Dambi! Ini Ceu Iyah, pemetik teh. Kebunnya di atas Situ Datar Buana. Ini, Euceu bawakan segelas, masih hangat.
b1 Wah, makasih, Ceu! …Enak. Agak pahit, terus manis belakangan.
iy2 Nah, lidahmu bagus! Kebanyakan orang berhenti di pahitnya, terus minta gula.
iy0 Kalau mau, ikut <b>metik pucuk teh</b>. Bisa diolah sendiri jadi teh hijau atau teh merah. Tamu warungmu pasti suka.
b0 Jalannya lewat mana, Ceu?
iy1 Dari Situ, ikuti jalan kecil di tepi air ke arah kanan atas. Datangnya pagi, ya. Kabutnya cantik pisan, sayang kalau cuma Euceu yang lihat.
# kawung
u0 Nak, sini. Mamang mau tanya. Punggungmu gimana, tidur di tenda terus?
b1 Kadang pegal, Mang. Kadang ada semut ikut tidur.
u1 Nah. Sudah pernah ke <b>Jalan Kebon Kawung</b>? Pertokoan di samping Stasiun Bandung. Di sana ada <b>kos-kosan</b>, kasurnya betulan.
b0 Selain kos ada apa, Mang?
u0 Toko pancing Kail Juara, klinik, toko buku, distro. Mamang pernah masuk distro itu. Keluar-keluar pakai kacamata hitam, ikannya nggak kenal.
u1 Dari halte pasar naik travel ke Stasiun Bandung, terus jalan ke kanan. Tapi kalau sudah punya kasur, jangan lupa sama danau, ya.
# liong
kl0 Selamat pagi. Saya Liong, pemasok ikan untuk hotel dan restoran. Saya tidak suka basa-basi. …Tehnya ada?
b1 Eh, ada, Koh. Sebentar.
kl0 Terima kasih. Nama Dambi belakangan ini sering saya dengar. Tiga orang berbeda, ceritanya sama. Biasanya itu berarti benar.
b0 Cerita soal apa, Koh?
kl0 Ikannya segar, timbangannya jujur. Yang kedua lebih langka. Ikan langka, ikan besar, dan olahan yang rapi saya beli di atas harga pasar.
kl1 Saya datang tiap <b>Selasa dan Jumat</b>, jam 09.00 sampai 15.00. Tempatnya bergilir, cek Kalender di HP. Tehnya enak. Sampai jumpa.
# koperasi
sr1 Kulo nuwun, Le. Aku Mbok Sarni, dari koperasi Sendang Biru. Mbok mau cerita sedikit, boleh?
b1 Boleh, Mbok. Duduk dulu.
sr0 Dulu jemuran ikan sama rumah asap kami ramai. Ibu-ibu kerja sambil nyanyi. Terus badai datang, atapnya ambruk. Sudah lama tidak ada suaranya lagi.
b0 Masih bisa diperbaiki?
sr0 Bisa. Bersihkan puingnya, kumpulkan bahannya, nanti Mas Tejo yang mengerjakan. Kalau jadi, kamu bisa bikin ikan asin dan ikan asap sendiri.
sr2 Harganya jauh lebih bagus dari ikan mentah. Dan Mbok kangen dengar ibu-ibu nyanyi fals. Mbok tunggu di pelabuhan, yo.
# gudang
sr1 Le, Mbok bawa kabar baik. Semalam Mbok hitung olahanmu. Jarinya Mbok sampai habis, pinjam jari tetangga.
b1 Sebanyak itu, Mbok?
sr0 Iya! Jemuran sudah tidak muat. Nah, gudang tua di ujung pelabuhan itu sekarang bisa diperbaiki.
b0 Gudang yang atapnya bolong itu?
sr0 Itu. Kalau jadi, kamu punya <b>rumah produksi</b>: freezer besar, oven, sampai mesin sarden.
sr2 Ibu-ibu koperasi siap membantu. Bu Wati malah sudah beli sepatu bot. Padahal gudangnya belum ada lantainya!
# patroli
s0 Mas Dambi, maaf mengganggu pagi-pagi. Ada yang perlu saya sampaikan. Duduk dulu, nggih.
b0 Kok serius sekali, Pak? Ada apa?
s0 Ada buaya besar yang mulai mendekati jalur perahu di Bedul. Dia tidak salah. Air naik, rumahnya jadi sempit.
b2 Terus mau diapakan, Pak?
s1 Dipindahkan ke muara yang sepi. Tidak disakiti. Tapi saya butuh satu orang lagi yang tangannya tenang. Saya langsung ingat sampeyan.
s0 Kapan pun siap, ikut <b>patroli</b>. Temui saya di dermaga Bedul jam <b>18.00 sampai 20.30</b>, asal tidak hujan.
b0 Aku takut, Pak. Tapi aku ikut.
s2 Bagus. Yang tidak takut buaya justru tidak saya ajak.
# rumah
ibu1 Le, Ibu kemarin lewat depan rumah makanmu. Antre sampai trotoar. Ibu ikut antre, lho.
b1 Ibu kan bisa langsung masuk!
ibu0 Nggak enak sama yang lain. Lagian Ibu suka dengar orang-orang memuji masakanmu dari belakang.
ibu0 Tapi Ibu kepikiran. Rumah makanmu sudah jalan, kok kamu masih tidur di tenda?
b1 Tendanya enak kok, Bu.
ibu1 Enak buat liburan. Buat pulang, orang butuh pintu. Di <b>Jalan Sigura-gura</b> ada rumah dijual, nomor 21. Ada kebun di belakangnya, bisa dicicil juga.
ibu0 Naik angkot dari halte Jalan Kawi, lalu cari Bu Endah. Lihat-lihat dulu saja. Ibu nggak memaksa. …Dapurnya luas, Le.
`;
// ---- tambahan supaya obrolan awal tidak cepat berulang
OBR_TXT.euis += `
# receh
e0 Nak, kamu punya uang receh? Ceu Euis kehabisan lima ratusan.
b0 Ada tiga, Ceu. Cukup?
e1 Cukup! Ini, Ceu Euis tukar sama permen.
b2 Lho, kok permen?
e1 Hihi, bercanda. Ceu Euis paling nggak suka kembalian permen. Orang datang bawa uang, masa pulang bawa batuk?
# tamukecil
e1 Tadi ada anak kecil bayar sendiri, lho. Uangnya dikeluarkan dari kaus kaki.
b1 Hahaha! Cukup uangnya?
e0 Kurang dua ribu. Tapi mukanya serius sekali. Dia bilang, "Sisanya saya cuci piring."
b0 Terus?
e1 Ceu Euis kasih satu sendok buat dicuci. Dia cuci sampai mengilap, terus pulang dengan dada membusung.
# daunpisang
e0 Coba lihat daun pisang ini, Nak. Lebar, mulus, nggak ada sobeknya.
b0 Memang ada bedanya, Ceu?
e0 Kata Kang Dadang nggak ada. Tapi Ceu Euis pernah sengaja pakai yang sobek buat makan siangnya.
b1 Terus dia sadar?
e1 Langsung! "Ceu, kok hari ini rasanya sedih?" Nah. Jadi ada bedanya.
# radio
e0 Radio di dapur itu cuma bisa satu saluran. Dangdut lama, dari pagi sampai malam.
b0 Nggak bisa diganti?
e0 Bisa, tapi Kang Dadang mengulek ikut iramanya. Kalau lagunya sedih, sambalnya jadi halus sekali.
b1 Kalau lagunya cepat?
e1 Awas, jangan berdiri dekat-dekat. Cabainya bisa sampai ke langit-langit.
# tetangga
e0 Nak Dambi, kalau lewat Toko Bumbu, tolong bilang terima kasih, ya. Kemarin mereka menambah kencur segenggam.
b0 Kenapa nggak ditimbang saja, Ceu?
e0 Ditimbang, kok. Segenggamnya itu di luar timbangan.
b1 Oh… bonus.
e1 Bukan bonus. Dulu waktu mereka sakit, kita antarkan bubur. Di pasar ini yang seperti itu nggak ada yang mencatat, tapi semua orang ingat.
# tulisan
e0 Menurutmu tulisan di papan menu itu miring, nggak?
b0 Sedikit, Ceu. Ke kanan.
e0 Kang Dadang yang menulis. Waktu Ceu Euis bilang miring, dia miringkan kepalanya. "Sekarang lurus."
b1 Hahaha. Jadi dibiarkan?
e1 Tamu-tamu malah ikut memiringkan kepala waktu baca. Lucu dilihat dari kasir. Jangan dibetulkan, ya.
# sepatu | h0-5
e0 Sepatumu itu kuat juga, ya. Dipakai ke perahu, ke sawah, ke dapur.
b1 Sepatu kantor, Ceu. Dulu cuma jalan dari lift ke meja.
e1 Kasihan. Baru sekarang dia tahu dunia.
b1 Solnya mulai lepas, sih.
e0 Itu namanya tertawa, Nak. Biarkan dulu.
# kenyang | h1-7
e0 Tadi ada yang memuji, katanya warung ini bikin kenyang sampai sore.
b1 Nasinya banyak, sih, Ceu.
e0 Nasinya sama saja. Yang banyak itu obrolannya. Orang kalau makan sambil ngobrol, kenyangnya lama.
b0 Kalau makan sendirian?
e1 Makanya Ceu Euis suka pura-pura mengelap meja di sebelahnya.
`;
OBR_TXT.dadang += `
# nasi
d0 Nak, aturan pertama di dapur ini apa?
b0 Cuci tangan?
d2 Itu aturan kedua! Yang pertama: nasi jangan sampai habis duluan!
b1 Pernah kejadian, Mang?
d0 Sekali. Malam Minggu. Dua puluh orang menatap Mamang. Nak, Mamang lebih memilih ditatap buaya.
# namasambal
d1 Mamang lagi mencari nama buat sambal baru. Ada usul?
b0 Sambal… Dadang?
d0 Terlalu biasa. Mamang mau yang bikin orang penasaran. "Sambal Menyesal".
b1 Siapa yang mau beli sambal menyesal?
d2 Semua orang! Kemarin ditulis di kertas kecil, langsung tiga meja pesan. Dua di antaranya betul-betul menyesal.
# tomat
d0 Lihat tomat ini. Jelek, kan? Penyok, belang.
b0 Mau dibuang, Mang?
d1 Jangan! Yang jelek begini biasanya paling manis. Yang mulus itu cantik di meja, tapi di wajan nggak ada ceritanya.
b1 Wah, bisa jadi kata mutiara itu.
d2 Mamang bilang begitu ke Euis waktu melamar. Ternyata salah pilih contoh.
# pisau
d1 Pisau ini umurnya lebih tua dari warung, lho. Dulu lebarnya dua kali lipat.
b2 Habis diasah?
d0 Tiap malam, sedikit-sedikit. Sebelum tidur. Mamang nggak bisa tidur kalau pisaunya belum tajam.
b0 Kalau sudah terlalu kecil nanti?
d1 Jadi pisau buah. Kalau mengecil lagi, jadi tusuk gigi. Barang setia itu nggak dipensiunkan, Nak. Dipindahtugaskan.
# tebakikan
d2 Tutup mata! Mamang mau tes hidungmu. Ini ikan apa?
b0 Hmm… nila?
d1 Salah. Itu lap dapur.
b2 Mang!
d2 Hahaha! Ujang juga dulu jawab nila! Berarti bukan kalian yang salah. Lapnya yang harus dicuci.
# tangan | h0-5
d0 Coba Mamang lihat tanganmu. …Nah, sudah ada bekas kena minyak satu.
b1 Kemarin, Mang. Kaget waktu ikannya masuk.
d1 Masukkan dari pinggir, pelan, menjauh dari badan. Ikan itu bukan dilempar. Dia diantar.
b0 Diantar. Oke, kuingat.
d2 Bekasnya jangan disembunyikan. Di dapur, itu lencana pertama!
# kasur | malam
d0 Kalau sudah begini, Mamang sering menghitung. Hari ini berapa orang yang piringnya licin.
b0 Berapa, Mang?
d1 Semua. Kecuali satu anak kecil, tapi wortelnya disembunyikan di bawah piring.
b1 Mamang tahu?
d2 Mamang ahlinya! Mamang dulu menyembunyikan wortel selama enam tahun!
`;
OBR_TXT.ujang += `
# topi | h0-5
u0 Topimu itu, Nak, kenapa dibalik begitu? Mataharinya kan di depan.
b1 Gaya, Mang.
u0 Oh. Mamang kira lupa. Dari kemarin mau bilang, takut menyinggung.
b1 Hahaha! Nggak apa-apa, Mang.
u2 Kalau caping dibalik, jadinya apa? …Jadi mangkuk! Pernah Mamang pakai buat makan bubur!
# batu
u0 Lihat batu besar di pinggir itu. Mamang beri nama Haji Batu.
b1 Kok dikasih nama?
u0 Dari Mamang kecil dia di situ. Nggak pernah pindah, nggak pernah mengeluh, nggak pernah pinjam uang.
b1 Tetangga idaman, ya.
u2 Satu saja kekurangannya. Kalau diajak ngobrol, Mamang terus yang bicara.
`;
// =====================================================================
// TAHAP 2 (v598): 16 tokoh. Calon pasangan memakai syarat tahap: t1 kenalan/teman, t2 mulai dekat, t3 saling suka, pacar, nikah.
// Aturan pemilik: romantis = perhatian, salah tingkah, bercanda. Tanpa sentuhan.
// =====================================================================
OBR_TXT.rani = `
# r_senyum | h0-6
ra1 Dam, hari ini kamu senyumnya sampai ke mata.
b2 H-hah? Memangnya biasanya nggak?
ra0 Di kantor, senyummu berhenti di pipi. Sopan, tapi capek.
b0 …Aku nggak pernah sadar.
ra1 Yang ini jauh lebih bagus. Aku suka lihatnya.
# r_enam
ra0 Ini kue balok. Aku beli enam, tiga untukmu.
b2 Kok di kotaknya tinggal dua, Ran?
ra2 …Jalannya jauh, Dam.
b1 Berarti kita satu-satu.
ra1 Kamu baik sekali. Aku sudah siap dimarahi, lho.
# r_printer | raniJkt
ra0 Printer lantai tiga rusak lagi. Aku tepuk sebelah kirinya, seperti caramu dulu.
b1 Nyala?
ra1 Nyala. Lalu aku bilang ke semua orang, "Ini ilmu dari Dambi."
b0 Nggak usah disebut namaku, Ran.
ra0 Kenapa? Orang baik harus disebut namanya. Supaya nggak dikira kebetulan.
# r_sepatu | h0-5
ra2 Dam, aku salah. Aku kira "jalan setapak" itu ada paving-nya.
b2 Itu sepatu kantor, ya? Sudah cokelat semua.
ra0 Iya. Tapi pemandangannya bagus sekali, jadi aku terus jalan.
b0 Di kios ada sandal. Kutemani pilih, yuk.
ra1 Terima kasih. Kamu nggak menertawakan aku. Aku catat itu baik-baik.
# r_pagi | pagi
ra1 Selamat pagi! Aku bangun jam lima, lalu lihat kabut naik dari danau.
b0 Nggak dingin?
ra0 Dingin. Tapi rasanya seperti diajak ngobrol pelan-pelan.
b1 Sudah sarapan?
ra2 Sudah. …Dua kali. Nasi goreng, lalu surabi. Surabinya memanggil, Dam.
# r_kecil
b0 Ran, kamu sekecil ini, makannya ke mana semua?
ra0 Mama juga sering tanya begitu. Kata dokter aku sehat.
b1 Jadi jawabannya?
ra1 Ke semangat, mungkin. Kalau aku lapar, aku jadi diam. Kamu belum pernah lihat, kan?
b2 Belum… dan kayaknya jangan sampai.
# r_hafal_kue
ra1 Kue sus dimakan dari atas. Lapis legit dibuka satu-satu. Klepon sekali suap, jangan digigit.
b0 Ada aturannya?
ra0 Bukan aturan. Cara menghormati yang membuat.
b1 Kalau ikan bakar?
ra2 Ikan bakar buatanmu? …Dihabiskan. Sampai kepalanya. Itu yang paling hormat.
# r_rapat | h1-7, raniJkt
ra0 Kemarin di rapat ada yang bilang idemu dulu "biasa saja".
b0 Ya sudah, Ran. Aku sudah nggak di sana.
ra0 Aku angkat tangan. Aku bilang, "Ide itu yang dipakai sampai sekarang, Pak."
b2 Kamu bilang begitu ke Pak Hendra?
ra1 Pelan-pelan, kok. Sambil senyum. Beliau mengangguk.
# r_uduk
ra1 Dam, tutup mata. Aku bawa sesuatu dari dekat kantor.
b2 …Sambal kacang. Ini nasi uduk Bu Yati!
ra0 Ibunya masih ingat kamu. "Yang suka lupa kembalian itu, ya?" Ini kembalianmu. Empat ribu.
b1 Hahaha, dari tahun kapan ini?
ra1 Dari tahun lalu. Beliau simpan di kaleng. Bagus ya, orang yang masih ingat kita.
# r_tenda | h0-4
ra1 Aku pasang tenda sendiri! Lihat!
b0 Wah, hebat. Yang mana?
ra0 Yang itu. Yang agak… membungkuk.
b1 Dia kelihatan sopan.
ra1 Nah! Aku juga berpikir begitu. Dia sedang memberi salam.
# r_diam | h2-10, t1
ra0 Dam, boleh aku duduk di sini? Nggak harus ngobrol.
b0 Boleh. Duduk saja.
ra0 …
b0 …
ra1 Terima kasih. Nggak semua orang bisa diam tanpa bikin kita merasa sendirian.
# r_mancing | h1-8
ra2 Aku tadi coba mancing. Ada yang narik! Aku bilang, "Permisi!"
b2 Ke ikannya?
ra0 Dia duluan yang ada di situ.
b1 Terus dapat?
ra1 Dia pamit. Nggak apa-apa. Pertemuan pertama memang jangan dipaksa.
# r_hujan1 | hujan | u1
ra1 Hujan di tenda bunyinya seperti orang menggoreng, ya.
b1 Kamu lapar, Ran?
ra2 …Kok tahu?
b0 Ada bala-bala. Masih hangat.
ra1 Dam, kalau ada lomba jadi orang yang tepat waktu, aku daftarkan kamu.
# r_hujan2 | hujan, t2 | u1
ra0 Hujannya belum reda. Aku jadi belum bisa pulang.
b0 Kayaknya sudah tinggal gerimis, Ran.
ra1 Iya. Aku tahu.
b2 Terus…?
ra0 Aku cuma masih ingin di sini. Aku kira lebih baik bilang yang sebenarnya.
# r_malam | malam
ra0 Kalau di kota, malam itu artinya lampu. Di sini malam itu artinya suara.
b0 Yang itu jangkrik. Yang jauh itu tokek.
ra1 Kalau yang "kruk" barusan?
b2 Itu… kodok?
ra2 Itu perutku, Dam. Maaf.
# r_rapi | h3-10, raniJkt, t1
ra0 Di kantor, aku selalu bilang "bisa, Pak". Padahal kadang aku ingin bilang "sebentar, aku capek".
b0 Di sini boleh bilang, kok.
ra0 Sebentar, Dam. Aku capek.
b1 Oke. Duduk sini. Nggak ada yang buru-buru.
ra1 …Wah. Ternyata gampang, kalau ke orang yang tepat.
# r_mama | h3-8, t1
ra0 Mama tanya, kenapa tiap pulang dari sini aku banyak cerita.
b0 Kamu jawab apa?
ra1 Kubilang, "Di sana ada Dambi." Itu saja.
b2 I-itu saja?
ra0 Mama langsung ketawa. Aku nggak mengerti bagian mana yang lucu.
# r_cuti | h4-10, t1
ra0 Waktu kamu ambil cuti besar, aku ikut lega. Aneh, ya?
b0 Lega?
ra0 Kamu sudah lama kelihatan capek. Aku mau bilang, tapi takut mencampuri.
b1 Seharusnya bilang saja, Ran.
ra1 Sekarang aku sudah belajar. Jadi dengar, ya: kamu hebat. Sudah. Lega.
# r_toko | di_tokokue
ra1 Oma Wiwi bilang, orang kelihatan aslinya waktu pilih kue.
b0 Kalau yang pilih klepon?
ra0 Suka kejutan. Kalau lapis legit, orangnya sabar.
b1 Kalau yang pesan empat sekaligus?
ra2 …Oma bilang, "Itu namanya Rani."
# r_toko2 | di_tokokue, h3-10
ra0 Aku ke toko ini pertama kali sendirian. Habis rapat yang berat sekali.
b0 Terus?
ra0 Oma nggak tanya apa-apa. Cuma menaruh bolu susu, lalu bilang, "Pelan-pelan saja."
ra1 Sejak itu, kalau aku senang atau sedih, aku ke sini. Hari ini yang senang.
b1 Karena kuenya?
ra1 Karena kursi depannya ada orangnya.
# r_karena | t2
ra0 Dam, boleh aku bilang sesuatu? Cara kamu mendengarkan orang itu baik sekali. Aku suka.
b2 H-hah? Tiba-tiba banget, Ran.
ra0 Habisnya baru terpikir sekarang.
b2 …
ra2 …Eh. Tadi aku bilang "suka", ya?
# r_biru | t2
ra0 Dam, menurutmu aku cocok pakai warna apa?
b0 Biru. Hari ini juga cocok.
ra1 Terima kasih. Aku pilih jaket ini karena kamu pernah bilang birunya seperti waduk.
b2 Itu sudah lama sekali, Ran. Kamu masih ingat?
ra2 Aku ingat semua yang kamu bilang. …Ah, panas ya, sore ini.
# r_gelas | t2
ra0 Habis minum, kamu selalu taruh gelas di kanan, lalu lupa.
b2 Kok hafal?
ra1 Empat tahun aku duduk di seberang mejamu. Yang kulihat bukan cuma komputer.
b2 …
ra0 Mukamu merah, Dam. Kamu demam? Sini, aku ambilkan air.
# r_nomor | t3
ra0 Aku punya daftar hal yang membuat hari jadi bagus. Ada sepuluh.
b0 Nomor satunya pasti kue.
ra1 Kue nomor dua.
b2 Lho. Terus nomor satunya?
ra2 …Aku baru sadar jawabannya sedang bertanya.
# r_bus | t3
ra0 Busnya tadi telat empat puluh menit.
b0 Aduh. Kesal, dong?
ra1 Nggak. Aku jadi punya empat puluh menit lagi buat menunggu sesuatu yang menyenangkan.
b1 Menunggu apa?
ra2 Ini. Yang sekarang. Masa harus kujelaskan, Dam.
# r_pacar1 | pacar
ra1 Dambi sayang. Selamat siang.
b2 Kamu bilangnya lancar sekali, Ran.
ra0 Kenapa harus tersendat? Memang sayang.
b2 …
ra1 Nah, sekarang kamu yang tersendat. Lucu.
# r_pacar2 | pacar
ra0 Anak-anak kantor bertanya, siapa yang duluan suka.
b1 Kamu jawab siapa?
ra0 Aku. Karena itu benar. Hari ketiga kamu masuk kerja, kamu membetulkan kursi orang lain diam-diam.
b2 Ada yang lihat?!
ra1 Ada. Aku.
# r_pacar3 | pacar
ra1 Aku mau kencan keliling toko kue. Delapan toko, satu hari.
b2 Delapan?!
ra0 Kalau kamu kenyang di toko ketiga, kamu boleh memegang tasku saja.
b1 Terus sisanya siapa yang makan?
ra1 Serahkan padaku.
# r_nikah1 | nikah
ra1 Tadi pagi aku bangun lebih dulu. Topimu tergantung di dekat pintu.
b0 Bau ikan, ya?
ra0 Sedikit. Tapi aku jadi tahu kamu masih di rumah. Aku senang sekali, sampai mengaduk teh dua kali lebih lama.
b1 Pantas dingin.
ra1 Diminum saja, ya. Itu teh yang bahagia.
# r_nikah2 | nikah
ra0 Aku coba buat bolu sendiri. Mengembang… lalu duduk lagi.
b1 Rasanya enak, kok.
ra2 Kamu sungguh-sungguh, atau karena suami?
b0 Dua-duanya.
ra1 Besok kucoba lagi. Kata Oma, bolu yang gagal itu sedang belajar berdiri.
# r_nikah3 | nikah, malam
ra0 Ceritakan satu hal kecil hari ini. Yang kecil sekali.
b0 Tadi ada semut bawa remah lebih besar dari badannya. Jatuh tiga kali.
ra0 Lalu?
b1 Keempatnya berhasil.
ra1 Syukurlah. Aku ikut bangga sama dia. Sama kamu juga, karena berhenti untuk melihat.
# r_nikah4 | nikah, rumah
ra0 Di kulkas ada kue. Yang kiri untukmu, yang kanan untukku.
b2 Yang kanan kok lebih besar?
ra2 …Kelihatan, ya.
b1 Kelihatan banget.
ra1 Baik. Tukar. Ini bukti cinta yang sangat serius, Dam.
# r_nikah5 | nikah
ra0 Dulu aku makan siang sambil lihat kursimu yang kosong.
b0 Waktu aku cuti?
ra0 Iya. Aku bilang ke diri sendiri, "Nanti kalau ketemu, jangan lupa bilang kangen."
b1 Terus kamu bilang?
ra1 Setiap hari, sekarang. Aku kejar yang tertinggal.
# r_nikah6 | nikah, hujan
ra1 Hujan. Hari ini boleh nggak ke mana-mana?
b0 Boleh. Mau apa?
ra0 Teh dua gelas. Kue satu piring. Kamu cerita, aku dengar.
b1 Kalau ceritanya habis?
ra1 Kita dengar hujannya. Dia juga nggak pernah kehabisan.
# r_langka | langka | u3
ra2 Kamu dapat {ikan}? Yang jarang sekali itu?
b1 Iya. Tanganku masih pegal.
ra1 Hebat sekali. Aku sungguh-sungguh, Dam. Kamu hebat.
b2 Ah, cuma beruntung…
ra0 Jangan begitu. Orang yang berangkat setiap subuh itu bukan beruntung namanya.
# r_bos | bos | u3
ra2 {ikan}? Sebesar itu? Kamu nggak luka, kan?
b0 Nggak. Cuma lemas.
ra0 Syukurlah. Itu dulu yang mau kudengar. Sekarang boleh yang kedua.
b0 Yang kedua apa?
ra1 KEREN SEKALI! Ceritakan dari awal! Jangan ada yang dilewat!
# r_pingsan | pingsan | u3
ra0 Aku dengar kamu pingsan.
b0 Maaf, Ran. Aku kira masih kuat.
ra0 Aku nggak marah. Tapi aku sedih, karena kamu sendirian waktu itu.
b0 …
ra1 Ini, bolu susu. Kalau capek, bilang. Aku datang bawa kue, bukan bawa omelan.
# r_resto | pk1, t1 | u3 | x
ra1 Rumah makan tempatmu kerja naik peringkat! Aku baca ulasannya sampai habis.
b1 Yang mana favoritmu?
ra0 "Pelayannya ramah, seperti disambut pulang." Itu kamu, kan?
b2 Bisa jadi orang lain…
ra1 Bukan. Aku kenal sambutan itu.
# r_pindah | raniBdg, t1 | u1 | x
ra1 Aku sekarang orang Bandung, Dam. Kamarku kecil, jendelanya besar.
b0 Betah?
ra0 Dari jendela kelihatan gunung. Dan dari pintu, lima menit ke toko kue.
b1 Jadi kamu pilih kamarnya karena…
ra2 Karena gunungnya! …Separuhnya.
# r_teh | L_teh | u1
ra1 Dam, kebun teh di atas itu harum sekali. Aku sampai memejamkan mata.
b0 Nggak jadi foto?
ra0 Lupa. Aku cuma berdiri, lalu lapar.
b1 Lapar lagi?
ra2 Itu salah tehnya. Teh kan pasangannya kue.
# r_besokS | besokS | u2
ra1 Besok festival di Situ! Kita datang pagi-pagi, ya. Sebelum jajanannya habis.
b1 Kukira kamu mau lihat rakit hias.
ra0 Mau. Aku juga sudah siapkan suara untuk menyemangati rakitmu.
b2 Kalau rakitku jelek?
ra1 Nggak ada rakit jelek yang dibuat sungguh-sungguh. Aku paling depan, nanti.
# r_habisS | habisS | u2
ra1 Semalam lampionnya banyak sekali. Aku membuat permohonan yang panjang.
b0 Minta apa?
ra0 Semoga semua orang yang kukenal makan enak dan tidur nyenyak.
b1 Buat kamu sendiri?
ra2 Itu… sudah terkabul duluan. Jadi nggak kuminta.
`;
OBR_TXT.nirmala = `
# n_sapa | h0-4
ni2 A-A Dambi… eh… anu… cuacanya… cuaca, nya?
b1 Iya, Teh. Cuaca.
ni2 …
ni2 Maaf. Di rumah Teteh sudah latihan kalimatnya. Tadi panjang, padahal.
b0 Nggak apa-apa. Kudengarkan, kok. Pelan-pelan saja.
# n_pohon | di_dermaga, h0-7
b0 Teh, kenapa berdirinya di belakang pohon?
ni2 T-tidak! Teteh cuma… memeriksa pohonnya.
b1 Pohonnya sehat?
ni1 Sehat. Sudah Teteh periksa dari jam tiga.
# n_bekal
ni0 A… ini… ada nasi kelebihan sedikit di rumah.
b2 Sedikit? Ini tiga susun, Teh. Ada hiasan wortelnya.
ni2 W-wortelnya juga kelebihan.
b1 Bentuknya bunga semua.
ni2 …Wortelnya tumbuh begitu, A.
# n_suara | h0-6
ni0 …
b0 Tadi Teteh ngomong sesuatu?
ni0 …ik… nya…
b0 Apa, Teh?
ni2 Ikannya bagus! …Aduh, terlalu keras. Burungnya sampai terbang semua.
# n_murid
ni0 Di depan murid-murid, suara Teteh lancar, A. Aneh, nya.
b0 Mungkin karena mereka menunggu Teteh bicara.
ni1 Iya. Tiga puluh pasang mata, Teteh tidak takut.
b1 Kalau sepasang mata?
ni2 …Tergantung matanya punya siapa.
# n_jempol | h1-7
b0 Teteh kalau gugup, telunjuknya ketemu, ya.
ni2 Eh? Oh! I-ini… sedang berhitung, A.
b1 Hasilnya berapa?
ni2 …Dua.
# n_bunga
ni0 Melati di kerudung Teteh ini dari halaman rumah. Ditanam waktu Teteh kelas dua.
b0 Sudah lama sekali. Masih berbunga?
ni1 Masih. Kata Nenek, kalau dirawat setiap hari, yang kecil pun bisa menunggu lama.
b0 Yang menunggu bunganya?
ni2 …Iya. Bunganya.
# n_dulu | h2-7
ni0 A Dambi… dulu waktu kecil, sering main di dermaga ini, nya?
b1 Tiap liburan! Kok Teteh tahu?
ni2 K-kata orang! Kata… Mang Ujang.
b0 Mang Ujang cerita apa saja?
ni2 Banyak. Kaos merah. Ember kuning. Topi kebesaran. …Mang Ujang ingatannya bagus pisan.
# n_kucing | h1-10
ni0 Ada kucing kecil di bawah bangku. Teteh sudah menunggu dari tadi, supaya dia tidak takut.
b0 Nggak dipanggil?
ni1 Tidak, A. Yang pemalu kalau dipanggil malah lari. Ditemani saja.
b1 Teteh paham sekali soal itu.
ni2 …Kelihatan, nya?
# n_latihan | h1-8, t1
ni0 Teteh membuat daftar bahan obrolan, A. Supaya tidak diam terus.
b0 Nomor satunya apa?
ni0 "Menanyakan kabar." Sudah. Nomor dua, "tersenyum".
b1 Nomor tiga?
ni2 Nomor tiga "jangan kabur". Yang itu… sedang Teteh kerjakan sekarang.
# n_berani | h3-10
ni0 Murid Teteh ada yang takut maju ke depan kelas.
b0 Terus Teteh bilang apa?
ni0 Teteh bilang, berani itu bukan tidak gemetar. Gemetar boleh, asal kakinya tetap melangkah.
b1 Dia maju?
ni1 Maju, A. Sambil menggandeng Teteh. Sebenarnya waktu itu Teteh juga gemetar.
# n_rajut | h3-10, t1
ni0 Teteh merajut syal. Dari musim hujan tahun lalu.
b0 Wah, panjang sekali. Buat siapa?
ni2 B-belum tahu orangnya mau atau tidak. Jadi Teteh teruskan saja merajutnya.
b1 Kalau diteruskan, nanti sampai Bandung, Teh.
ni1 Hihi. Berarti Teteh harus segera berani, nya.
# n_hujan | hujan, h2-10 | u1
ni0 A, payungnya… dipakai saja. Rumah Teteh dekat.
b0 Nanti Teteh kehujanan.
ni2 T-tidak apa-apa! Teteh suka hujan! Dari dulu!
b1 Teteh menggigil, lho.
ni1 …Kalau begitu, kita tunggu di sini sampai reda, nya? Lama juga… tidak apa-apa.
# n_lihat | t2
ni2 A-Aa dari tadi di situ?
b0 Baru saja. Teteh lagi bicara sama siapa?
ni2 Tidak ada! Teteh sedang… latihan drama. Untuk murid.
b1 Dramanya ada nama Dambi-nya?
ni2 …Itu nama tukang perahunya. Kebetulan. Kebetulan pisan.
# n_pipi | t2
b0 Teh, mukanya merah. Demam?
ni2 T-tidak… ini… matahari.
b1 Mendung, Teh.
ni2 …Matahari kemarin. Baru terasa sekarang.
# n_nama | t2
ni0 Teteh pernah menulis satu nama di halaman belakang buku. Dulu sekali.
b0 Nama siapa?
ni0 Hurufnya masih miring, A. Teteh baru bisa menulis waktu itu. Tapi namanya Teteh eja benar.
b0 Masih ada bukunya?
ni2 Ada. Ada pisan. …T-tidak boleh lihat, A!
# n_pingsan | t3
ni2 Tadi waktu Aa bilang "sampai besok", Teteh senang. Lalu Teteh jalan pulang… menabrak tiang.
b2 Teteh nggak apa-apa?!
ni1 Tidak apa-apa. Teteh minta maaf ke tiangnya.
b1 Besok hati-hati, ya. Sampai besok, Teh.
ni2 …J-jangan diulang dulu, A. Tiangnya masih dekat.
# n_tunggu | t3
ni0 Menunggu itu tidak berat, A, kalau yang ditunggu orangnya baik.
b0 Teteh pernah menunggu lama?
ni0 Pernah. Delapan belas kali musim hujan.
b2 Lama sekali! Terus orangnya datang?
ni1 …Datang. Bawa joran. Topinya sekarang sudah pas.
# n_pacar1 | pacar
ni2 Aa… bo-boleh Teteh bilang sesuatu?
b0 Boleh. Apa?
ni2 Teteh… sayang Aa. Sudah. Itu saja. Selamat sore!
b2 Teh! Teh, jangan lari! Aku belum jawab!
ni1 …Besok saja jawabnya, A! Hari ini Teteh sudah penuh!
# n_pacar2 | pacar
ni0 Dulu Teteh cuma berani melihat punggung Aa dari balik pohon.
b0 Sekarang?
ni1 Sekarang duduk di sebelah. Teteh jadi tahu, ternyata dari samping Aa lebih bagus.
b2 …Teh.
ni2 T-Teteh bilang keras, nya? Aduh.
# n_pacar3 | pacar, sore
ni0 Aa, kalau Teteh diam, bukan berarti tidak ada yang mau dikatakan.
b0 Aku tahu. Biasanya justru banyak.
ni1 Iya. Terlalu banyak, jadi antre di pintunya.
b1 Nggak apa-apa. Aku tunggu sampai antreannya habis.
ni1 …Yang paling depan bilang: terima kasih.
# n_nikah1 | nikah, pagi
ni1 Aa… selamat pagi… suamiku.
b2 …
ni2 K-kenapa Aa yang merah?
b1 Teteh bilangnya lancar.
ni1 Teteh latihan dari jam empat. Di depan panci.
# n_nikah2 | nikah
ni0 Syal yang dulu itu akhirnya selesai, A. Ini.
b0 Wah. Hangat. Kok panjang sekali?
ni1 Karena Teteh merajutnya sambil menunggu berani. Ternyata lama.
b1 Cukup buat kita berdua.
ni2 …Teteh memang berharap Aa bilang begitu.
# n_nikah3 | nikah, malam
ni0 Aa sudah tidur?
b0 Belum.
ni0 …Kalau sudah tidur, Teteh mau bilang terima kasih karena Aa kembali ke Saguling.
b1 Kalau belum tidur?
ni2 K-kalau belum… tolong pura-pura, A.
# n_nikah4 | nikah, hujan
ni0 Dulu kalau hujan, Teteh berdiri di jendela, bertanya-tanya Aa di Malang kehujanan tidak.
b0 Dari kecil?
ni1 Dari kecil. Sekarang tinggal menengok ke samping.
b1 Nggak kehujanan, kok.
ni1 Alhamdulillah. Doa Teteh yang itu selesai juga.
# pr | h0-6
ni1 Tadi Teteh menanyakan murid, "Siapa yang tidak mengerjakan PR?" Semua diam.
b0 Semua mengerjakan, dong?
ni0 Lalu si Ujang Kecil mengangkat tangan. "Bu, saya sebenarnya mengerjakan. Tapi jawabannya belum datang."
b1 Hahaha! Terus Teteh bilang apa?
ni1 Teteh bilang, ditunggu sampai hari Rabu. Kalau belum datang juga, dijemput.
# ikankelas
ni0 Di kelas Teteh ada akuarium kecil. Isinya satu ikan, namanya Pak Lurah.
b1 Kenapa Pak Lurah?
ni0 Anak-anak yang memilih. Katanya karena dia suka keliling dan perutnya maju.
b0 Pak Lurah yang asli tahu?
ni2 Minggu lalu beliau berkunjung ke kelas. Teteh belum pernah berkeringat sebanyak itu, A.
# surat | h1-8
ni1 Teteh dapat surat dari murid kelas satu. Isinya cuma tiga kata.
b0 Apa, Teh?
ni0 "Bu guru lapar."
b2 Lho, dia lapar atau dia bilang Teteh lapar?
ni1 Teteh juga bingung. Akhirnya kami makan bekal bersama. Ternyata dua-duanya benar.
# hujan1 | hujan | u1
ni0 Kalau hujan, Teteh suka menghitung jarak kilat dan gunturnya.
b0 Takut, Teh?
ni1 Dulu. Waktu kecil, Nenek bilang itu langit sedang menggeser lemari.
b1 Lemarinya besar juga.
ni1 Sampai sekarang kalau ada guntur, Teteh jadi pengin beres-beres rumah.
# ngijih | ngijih | u1
ni0 Musim hujan begini, sepatu murid-murid dijemur berjejer di depan kelas.
b0 Jadi belajarnya nyeker?
ni1 Iya. Lucunya, A, kalau nyeker mereka jadi lebih tenang. Jempolnya saja yang ramai.
b1 Gurunya ikut nyeker juga?
ni2 …Cuma sekali. Dua kali. Jangan ditanya lagi, A.
# halodo | halodo | u1
ni0 Airnya surut, nya. Di sebelah sana mulai kelihatan batu-batu fondasi.
b0 Bekas kampung lama?
ni0 Iya. Nenek Teteh dulu suka menunjuk, "Itu dapurnya Bi Encum. Kalau masak, wanginya sampai ke rumah."
b0 Nenek masih ingat semuanya.
ni1 Teteh catat semua. Kampungnya boleh terendam, wangi masakannya jangan.
# sebut | t2
ni0 Kemarin murid Teteh bertanya, "Bu, tokoh utamanya kok mirip Aa yang di dermaga?"
b0 Cerita apa, Teh?
ni2 Cerita yang… Teteh karang sendiri.
b1 Mirip aku?
ni2 Topinya saja, A! Topinya. Banyak kok orang bertopi. Hampir semua orang punya kepala.
# tulisan | t2
ni0 Tadi Teteh menulis di papan tulis: "Hari ini cuaca Dambi."
b2 Hah?
ni2 Maksudnya "cerah"! Anak-anak ribut, Teteh buru-buru hapus.
b1 Mereka sempat baca?
ni2 Sempat mencatat, A. Di buku tulis. Dengan pulpen.
# telat | t2, sore
ni1 A Dambi telat dua belas menit.
b0 Lho, kita janjian, Teh?
ni2 …Tidak. Teteh cuma kebetulan melihat jam. Beberapa kali.
b1 Besok aku usahakan nggak telat.
ni1 Tidak usah buru-buru, A. Maksud Teteh, sebelas menit juga boleh.
# pembatas | t3
ni1 Teteh membuat pembatas buku. Ada gambar perahunya.
b0 Bagus. Yang di perahu itu siapa?
ni0 Ada satu orang mancing. Di dermaganya ada satu orang membaca.
b1 Mereka saling kenal?
ni2 Sudah, A. Sekarang sedang menunggu siapa yang duluan pindah tempat duduk.
# ibu | t3
ni0 Ibu menanyakan kenapa Teteh menyetrika baju yang ini dua kali.
b0 Mau ada acara?
ni2 Tidak. Cuma mau ke dermaga.
b1 …Rapi, kok. Cocok.
ni2 Hatur nuhun. Sudah, A, lihat pelampungnya saja. Pelampungnya kasihan tidak ada yang lihat.
# nikah3 | nikah
ni0 Murid Teteh bertanya, "Bu, menikah itu seperti apa?"
b0 Teteh jawab apa?
ni1 Seperti punya teman sebangku yang tidak pindah waktu kenaikan kelas.
b1 Aku suka itu.
ni1 Lalu mereka bertanya apakah Aa suka menyontek. Teteh bilang, resep masakan iya.
# nikah5 | nikah
ni0 Teteh menemukan kertas di saku jaket Aa. Tulisannya "beli bunga, jangan lupa".
b2 Aduh. Kapan itu?
ni1 Dari tanggalnya, tiga minggu lalu.
b0 Maaf, aku lupa…
ni1 Kertasnya Teteh simpan di dalam buku. Niatnya saja sudah harum, Aa.
# langka | langka | u3
ni2 A Dambi dapat {ikan}? Yang di buku ajar cuma ada gambarnya kecil itu?
b1 Yang itu, Teh.
ni1 Boleh Teteh pinjam ceritanya untuk pelajaran besok? Anak-anak pasti duduk tegak.
b0 Boleh. Perlu kutambah-tambahi?
ni1 Tidak usah. Yang benar saja sudah seperti dongeng.
# bos | bos | u3
ni2 {ikan}… Teteh kira itu cuma cerita supaya anak-anak tidak main di tepi air.
b0 Aku juga sempat ragu waktu melihatnya.
ni0 Takut, A?
b0 Takut. Tapi lebih penasaran.
ni1 Nah. Itu kalimat yang ingin Teteh tulis di papan tulis besok. Tanpa salah tulis.
# pingsan | pingsan | u3
ni2 A Dambi… Teteh dengar Aa pingsan. Sudah makan hari ini?
b0 Sudah, Teh. Aku kemarin lupa waktu.
ni0 Murid Teteh kalau lupa makan, Teteh suruh menulis "saya harus makan siang" lima puluh kali.
b1 Aku juga?
ni1 Untuk Aa cukup sekali. Asal benar-benar dilakukan.
# mapag | besokM | u2
ni1 Besok Mapag Sri di Lembur, A. Anak-anak kelas Teteh ikut menabuh lesung.
b0 Sudah latihan?
ni0 Sudah. Iramanya… semangat.
b1 Semangat itu artinya nggak kompak, ya?
ni1 Artinya setiap anak punya lagunya sendiri, A. Datang, nya. Mereka pasti makin semangat.
# habisM | habisM | u2
ni1 Kemarin murid-murid Teteh tertidur semua waktu wayang golek. Berjejer, seperti ikan asin.
b1 Tetehnya kuat sampai habis?
ni0 Teteh kuat. Sebelah bahu Teteh yang tidak. Ada tiga kepala di situ.
b0 Nggak dibangunkan?
ni1 Tidak tega, A. Dalangnya saja sampai mengecilkan suara.
# besokD | besokD | u2
ni0 Besok festival layangan, A. Murid Teteh membuat satu, bentuknya ikan.
b0 Bisa terbang?
ni1 Kemarin terbang sebentar, lalu menyelam ke kolam. Katanya sesuai kodratnya.
b1 Mau kubantu perbaiki?
ni1 Mau, A. Tapi jangan terlalu bagus. Nanti bukan punya mereka lagi.
# tamu | L_kawi | u1
ni0 Katanya A Dambi sering ke Malang sekarang. Jauh, nya?
b0 Lumayan, Teh. Semalam naik kereta.
ni1 Teteh belum pernah naik kereta malam. Kalau membaca di sana, lampunya cukup terang?
b1 Cukup. Yang susah, jendelanya lebih menarik dari bukunya.
ni1 Oh… berarti Teteh harus bawa buku tipis.
`;
OBR_TXT.wulan = `
# k_nama
wu1 Kang, nama lengkap Teteh itu Kirana Wulandari. Bapak maunya Wulan, Ibu maunya Kirana.
b0 Terus siapa yang menang?
wu0 Di rumah dipanggil Wulan. Di tenda, Teteh pilih sendiri: Kirana!
b1 Artinya apa?
wu1 Cahaya! Cocok, kan? Soalnya Teteh yang selalu lupa matikan lentera.
# k_mi
wu2 Kang, Teteh mau kasih tahu rahasia besar. Siap?
b0 Siap.
wu1 Mi rebus di rumah: enak. Mi rebus di depan tenda: ENAK PISAN. Padahal mi-nya sama!
b1 Mungkin karena dingin?
wu0 Teteh sudah coba makan di depan kulkas. Nggak sama, Kang.
# k_senin
wu1 Senin Teteh libur! Dan Akang tahu Teteh ke mana?
b0 Tidur seharian?
wu0 Betul! Tapi di tenda. Di Area Camping Situ. Tiap minggu, dari pagi sampai malam.
b0 Sendirian?
wu1 Berangkatnya sendirian. Pulangnya selalu nambah kenalan empat orang dan resep dua.
# k_sepeda
wu1 Teteh ke Situ naik sepeda, Kang!
b2 Dari Ciletuh?! Itu jauh sekali, Teh!
wu0 Tanjakannya dua puluh tujuh. Teteh hitung. Yang ke dua puluh delapan ternyata polisi tidur.
b1 Nggak capek?
wu1 Capek! Makanya pas sampai, nasi liwetnya jadi tiga kali lebih enak. Itu ilmu, Kang.
# k_selimut | pagi | u1
wu0 Kang… selamat pagi… Teteh belum bangun. Ini yang ngomong selimutnya.
b1 Selimutnya sudah sarapan?
wu2 Sarapan?! Mana?
b0 Nah, bangun.
wu1 Hahaha! Curang! Tapi beneran ada sarapannya, kan, Kang? Kan?
# k_kenalan
wu1 Tadi Teteh kenalan sama bapak-bapak di tenda sebelah. Namanya Pak Yayat, anaknya tiga, kucingnya dua.
b0 Sejak kapan kenalnya?
wu0 Sejak Teteh pinjam garam. Sepuluh menit.
b1 Aku dua hari di sebelahnya, cuma tahu dia mendengkur.
wu1 Oh, itu kucingnya, Kang!
# k_beban | h1-10
wu0 Ransel Teteh isinya: tenda, selimut, panci, panci kecil, sama panci yang lebih kecil lagi.
b0 Bajunya?
wu2 …
b0 Teh?
wu1 Pancinya lengkap, Kang! Lengkap!
# k_lapar | h1-10
wu0 Kang, dengar suara itu nggak? Kayak beruang.
b2 Di sini nggak ada beruang, Teh.
wu0 Terus barusan apa?
b1 Perut Teteh.
wu1 Oh! Syukurlah. Yang ini gampang dijinakkan. Ada jagung nggak?
# k_bintang | malam | u1
wu2 Kang, lihat ke atas. Jangan ngomong dulu.
b0 …
wu0 …
b0 Bagus, ya.
wu1 Iya. Teteh sudah ratusan kali lihat, tapi tiap kali rasanya kayak langitnya baru selesai dibuat.
# k_hujan | hujan | u1
wu1 Hujan, Kang! Bunyi di tenda itu kayak ditepuki orang banyak!
b1 Teteh selalu senang, ya, cuaca apa saja.
wu0 Kalau panas, jemur selimut. Kalau hujan, rebus mi. Kalau angin, pegang tenda.
b0 Kalau badai?
wu1 Pegang tendanya sambil makan mi!
# k_dingin | ngijih | u1
wu0 Dingin gini paling enak jadi kepompong. Lihat, selimut Teteh dililit tiga kali.
b1 Jalannya gimana?
wu1 Lompat. Begini. Hup, hup…
b2 Teh, awas batunya!
wu1 Aman! Kepompong kan empuk, Kang!
# k_halodo | halodo | u1
wu1 Musim panas, rumputnya kering, tendanya nggak basah. Merdeka!
b0 Hati-hati apinya, Teh.
wu0 Siap. Sebelum tidur Teteh siram, Teteh aduk, Teteh pegang abunya. Kalau sudah dingin, baru Teteh bilang selamat malam.
b1 Ke apinya?
wu1 Ke apinya. Dia sudah kerja keras, Kang.
# k_gosong | h1-10
wu0 Ini nasi liwet buatan Teteh. Bawahnya agak… tegas.
b1 Gosong, maksudnya.
wu0 Kerak, Kang! Kerak! Bagian terbaik dari liwet, yang cuma muncul kalau tukang masaknya melamun.
b0 Melamun apa?
wu1 Melamun nambah.
# k_murah | h2-10
wu0 Ada yang bilang, kemah itu harus alatnya mahal.
b0 Teteh setuju?
wu1 Tenda pertama Teteh itu layar perahu bekas. Bau ikan. Yang datang kucing semua.
b1 Hahaha! Jadi ramai, dong.
wu0 Ramai dan hangat, Kang. Sampai sekarang belum ada tenda yang ngalahin itu.
# k_sepi | h3-10
wu0 Kang, Teteh ini kan ramai, ya, orangnya.
b1 Sedikit.
wu1 Hahaha. Tapi pas kemah sendirian, Teteh suka diam sejam. Lihat api saja.
b0 Nggak kesepian?
wu0 Nggak. Soalnya Teteh tahu besok ada yang bisa diceritakan. Dan sekarang Teteh tahu ceritanya ke siapa.
# k_gratis | h2-10
wu1 Kalau ada anak kecil lewat tenda Teteh, pasti Teteh kasih makan.
b0 Kenapa?
wu0 Dulu waktu Teteh kecil dan kedinginan, ada yang begitu ke Teteh.
b0 Teteh ingat orangnya?
wu1 Mukanya lupa. Rasa supnya ingat. Jadi Teteh pikir, biar nanti ada yang ingat sup Teteh.
# k_mimpi | h4-10
wu1 Kang, Teteh punya mimpi. Mau bikin bumi perkemahan di atas tebing!
b0 Yang bisa lihat laut?
wu0 Laut di depan, curug di samping, batu purba jadi tempat duduk. Anak kampung gratis, tendanya Teteh pinjamkan.
b1 Dapurnya pasti besar.
wu1 Nah! Akang satu-satunya orang yang langsung tanya dapurnya!
# k_ikan | h1-8
wu1 Kang, kita ini pasangan kerja yang sempurna.
b2 P-pasangan?
wu0 Akang tahu cara dapat ikannya. Teteh tahu cara menghabiskannya.
b1 Oh. Itu maksudnya.
wu1 Memang Akang kira apa? …Kang? Kok mukanya merah?
# k_dua | t2
wu0 Kang, Teteh salah beli. Kursi lipatnya dua.
b0 Dikembalikan saja, Teh.
wu2 Nggak bisa! Maksudnya… sudah terlanjur dibuka. Sudah dipajang. Di sebelah kursi Teteh.
b1 Jadi sekarang kosong satu?
wu1 Sekarang sih nggak. Kan Akang lagi duduk di situ.
# k_resep | t2
wu0 Teteh coba resep baru. Porsinya selalu kelebihan satu.
b1 Kebiasaan masak buat rombongan, ya?
wu0 Bukan. Teteh hitungnya benar kok. Teteh, satu. Terus…
b0 Terus?
wu2 Terus… terus supnya mendidih! Permisi, Kang!
# k_ngantuk | t3
wu0 Kang, kalau Teteh sudah kenyang, Teteh ngantuk. Itu hukum alam.
b1 Tidur saja. Aku jaga apinya.
wu0 Biasanya Teteh nggak pernah tidur duluan kalau ada orang.
b0 Kenapa sekarang mau?
wu1 Soalnya orangnya Akang… zzz… Eh! Tadi Teteh ngomong apa?!
# k_matahari | t3
wu1 Kang, besok Teteh mau bangun jam empat buat lihat matahari terbit.
b0 Teteh bisa bangun jam empat?
wu0 Nggak bisa. Makanya Teteh kasih tahu Akang, biar dibangunkan.
b1 Kalau aku juga ketiduran?
wu2 Ya… berarti kita lihat matahari terbenam. Yang penting yang di sebelahnya sama.
# k_pacar | pacar
wu1 Akang! Mulai sekarang kalau kemah, kita bawa panci satu saja.
b0 Biar ranselnya ringan?
wu0 Biar makannya dari panci yang sama!
b1 Kalau rebutan?
wu1 Teteh kalah terus, sengaja. Dua suapan pertama. Habis itu perang, Kang.
# k_pacar2 | pacar, malam
wu0 Kang, tadi ada bintang jatuh. Teteh langsung minta sesuatu.
b0 Minta apa?
wu1 Kalau dibilang nggak kejadian. …Ayam bakar.
b1 Teh. Sudah dibilang, itu.
wu2 Aduh! Ya sudah, yang satunya nggak Teteh bilang. Tapi orangnya lagi ketawa di depan Teteh.
# k_nikah1 | nikah, rumah
wu1 Akang, barang Teteh sudah masuk rumah semua! Tiga kardus: baju satu, panci dua.
b2 Dua kardus panci?
wu0 Iya! Tendanya belum dihitung. Tendanya Teteh pasang di kebun, ya, Kang?
b1 Kita kan sudah punya rumah.
wu1 Justru! Sekarang kita bisa kemah dan kamar mandinya dekat!
# k_nikah2 | nikah, pagi
wu1 Bangun, Kang! Sarapan! Cepat, sebelum Teteh habiskan!
b0 Hmm… Teteh sudah makan berapa?
wu0 Teteh cuma cicip. Cicip kiri, cicip kanan, cicip tengah.
b1 Itu sudah semua sisi, Teh.
wu1 Makanya Teteh bangunkan! Tinggal bagian Akang, dan dia menatap Teteh terus!
# k_nikah4 | nikah, malam
wu0 Kang, lampunya dimatikan, terus lentera Teteh dinyalakan. Coba lihat langit-langitnya.
b0 …Kayak di dalam tenda.
wu1 Nah! Rumah paling enak itu yang rasanya kayak tenda.
b1 Terus selimutnya ditarik semua ke Teteh.
wu1 Itu juga kayak di tenda, Kang.
# toilet | di_susur
wu1 Kang, tebak pertanyaan turis paling sering selama Teteh jadi pemandu.
b0 Umur batunya berapa?
wu0 "Teh, toiletnya di mana?"
b1 Hahaha! Jutaan tahun sejarah bumi, kalah sama toilet.
wu1 Makanya sekarang Teteh mulai dari toilet. "Di sebelah kiri, toilet. Di sebelah kanan, sisa dasar laut purba." Semua senang.
# kepiting
wu2 Kang, sandal Teteh dibawa kepiting.
b2 Dibawa? Sandal sebesar itu?
wu0 Diseret, lebih tepatnya. Pelan-pelan, dua ekor. Kerja sama mereka bagus pisan.
b0 Nggak Teteh ambil lagi?
wu1 Teteh tonton dulu. Sayang, tim sekompak itu jarang ada. Turis saja nggak begitu.
# batu1
wu0 Pegang batu ini, Kang. Rasakan. Ada apanya?
b0 Hmm… kasar. Ada sejarahnya?
wu1 Ada teritipnya. Awas, tajam.
b2 Aduh. Telat bilangnya, Teh.
wu1 Hahaha! Pelajaran satu: bumi itu indah, tapi pakai sandal.
# suara
wu0 Ehem. Ehem. Suara Teteh serak, ya?
b0 Sedikit. Habis teriak-teriak?
wu1 Habis memandu rombongan nenek-nenek. Empat puluh orang. Yang dengar cuma tiga.
b1 Terus sisanya?
wu1 Karaokean di ujung tebing. Bagus-bagus pula. Turis lain malah ikut ke sana.
# bapak1 | h1-10
wu0 Bapak tadi membetulkan perahu. Teteh bantu pegang palu.
b0 Terus?
wu1 Dua jam, Bapak cuma ngomong empat kata. "Palu." "Paku." "Palu." "Lapar."
b1 Hemat, ya.
wu1 Tapi pas pulang, Teteh lihat kursi Teteh yang goyang sudah dibetulkan. Itu kalimat panjangnya Bapak.
# bapak2 | h4-10
wu0 Waktu Teteh bilang mau jadi pemandu, Bapak diam tiga hari.
b0 Marah?
wu0 Teteh kira begitu. Hari keempat, Bapak menaruh sepatu di depan kamar. Sepatu gunung. Bekas, tapi solnya baru.
b0 …Bapak yang mengesol?
wu1 Jahitannya jahitan jaring, Kang. Siapa lagi.
# surut | surut | u1
wu1 Airnya surut, Kang! Kolam karangnya kelihatan semua. Ini jam kerja favorit Teteh.
b0 Biasanya ada apa saja?
wu0 Bintang laut, bulu babi, ikan kecil yang pura-pura jadi batu.
b0 Yang pura-pura jadi batu itu susah ketemunya?
wu1 Gampang. Teteh hafal semua batu di sini. Kalau ada yang baru, berarti ikan.
# sekolah | h3-10
wu0 Teman-teman Teteh banyak yang ke kota. Kalau Lebaran pulang, bajunya bagus-bagus.
b0 Teteh pernah menyesal?
wu0 Pernah. Sehari. Terus mereka semua minta diantar ke tebing, dan bilang, "Enak ya kamu, tiap hari di sini."
b1 Terus Teteh jawab apa?
wu1 "Bayar, ya. Tarif teman."
# lupanaskah | t2
wu2 Kang, jangan berdiri di situ waktu Teteh memandu.
b0 Mengganggu, ya?
wu2 Teteh tadi mau bilang "batuan berumur enam puluh juta tahun". Yang keluar "batuan berumur enam puluh… halo, Kang".
b1 Hahaha! Turisnya gimana?
wu1 Ikut melambaikan tangan ke Akang. Semuanya. Empat puluh orang.
# tebakan | t3
wu1 Kang! Tebak-tebakan. Apa yang makin lama makin dekat, tapi nggak sampai-sampai?
b0 Ombak?
wu0 Salah.
b0 Kapal di kejauhan?
wu2 Akang. …Sudah, ya, Teteh ada rombongan. Rombongannya belum datang, tapi ada.
# perahu | t3
wu0 Bapak tanya lagi. "Si Dambi itu orangnya bagaimana?"
b0 Teteh jawab apa?
wu1 Teteh jawab, panjang. Dua puluh menit. Bapak mendengarkan sambil membetulkan jaring.
b0 Terus Bapak bilang apa?
wu2 "Oh." …Satu kata, Kang! Tapi jaringnya sampai salah ikat.
# pacar1 | pacar
wu1 Akang! Teteh sudah umumkan ke kampung. Semua orang tahu.
b2 Diumumkan gimana?
wu0 Nggak sengaja. Teteh cerita ke Mang Oyo. Itu sama saja pakai pengeras suara masjid.
b1 Pantas tadi aku disalami nelayan.
wu1 Itu bukan salaman, Kang. Itu pemeriksaan. Akang lulus.
# pacar2 | pacar
wu0 Kang, Teteh mau mengaku. Teteh sebenarnya takut kepiting.
b2 Teteh? Yang tiap hari bercanda sama kepiting?
wu1 Itu akting! Lima tahun! Kalau pemandunya lari, rombongannya ikut lari.
b1 Jadi cuma aku yang tahu?
wu1 Akang sama kepitingnya. Jaga baik-baik rahasia ini.
# pacar3 | pacar, sore
wu1 Kang, sore ini kita balapan. Dari batu ini sampai pohon kelapa.
b0 Hadiahnya apa?
wu0 Yang kalah harus memuji yang menang. Tiga kali. Yang tulus.
b1 Siap. Satu, dua…
wu1 Wah, Akang larinya pelan pisan! …Sengaja, ya? KANG! Sengaja, ya?!
# nikah3 | nikah
wu0 Bapak kirim ikan asin sekarung. Nggak ada suratnya.
b0 Mungkin lupa.
wu1 Bukan lupa. Lihat ikatan karungnya: simpul mati dua kali. Itu artinya "jaga kesehatan".
b0 Bapak punya bahasa simpul?
wu1 Ada kamusnya, Kang. Di kepala Ibu.
# nikah5 | nikah, rumah
wu1 Tadi Teteh memandu tetangga keliling rumah kita.
b2 Keliling rumah kita?
wu0 "Ini dapur, terbentuk kemarin. Ini ember Akang, jangan disentuh, habitat cacing."
b0 Mereka suka?
wu1 Ada yang tanya toiletnya di mana. Teteh langsung terharu.
# nikah6 | nikah
wu0 Kang, kalau nanti kita tua, Akang masih mau diajak lari-lari?
b0 Lari ke mana?
wu1 Ke mana saja. Ngejar kambing, misalnya.
b1 Mau. Tapi kambingnya yang tua juga.
wu1 Hahaha! Deal. Teteh carikan kambing seumuran.
# langka | langka | u3
wu2 {ikan}?! Kang, itu beneran? Yang sebesar apa? Segini? Segini?!
b1 Kurang ke kanan sedikit. Nah, segitu.
wu1 Gila! Teteh mau ceritakan di tur besok. Boleh Teteh tambahi sedikit?
b0 Sedikitnya seberapa?
wu1 Nanti di cerita Teteh, Akang ditarik sampai tiga kampung.
# bos | bos | u3
wu2 Akang mengalahkan {ikan}?! Bapak sampai menaruh gelas kopinya, Kang!
b0 Itu besar, ya, buat Bapak?
wu1 Bapak nggak pernah menaruh gelas kopi sebelum habis. Waktu gempa saja masih dipegang!
b1 Hahaha. Salam buat Bapak.
wu1 Nanti Teteh sampaikan. Siap-siap dijawab "hm".
# pingsan | pingsan | u3
wu2 Kang! Kata orang, Akang pingsan! Duduk! DUDUK!
b0 Aku sudah sehat, Teh…
wu0 Aturan jalur: haus, minum. Capek, duduk. Pusing, bilang pemandu. Akang melanggar tiga-tiganya.
b0 Hukumannya apa?
wu1 Makan kelapa muda di depan Teteh sampai habis. Teteh tungguin.
# selam | L_susur | u1 | x
wu1 Akang sudah coba lihat bawah lautnya? Pakai snorkel?
b1 Sudah. Aku sempat lupa bernapas.
wu2 Jangan lupa yang itu, Kang! Yang lain boleh!
b0 Di bawah sepi sekali. Tapi ramai.
wu1 Nah! Itu, itu! Teteh sudah lima tahun cari kalimatnya. Teteh pinjam buat tur, ya.
# besokS | besokS, L_situ | u2
wu1 Kang, besok di Situ ada festival rakit, ya? Kata Mang Oyo ada yang bentuknya naga.
b0 Teteh mau datang?
wu0 Mau, tapi ada rombongan tiga bus. Tolong lihatkan naganya buat Teteh.
b0 Nanti kufotokan.
wu1 Jangan difoto. Diperagakan. Teteh tunggu lusa.
# habisS | habisS, L_situ | u2
wu1 Mana? Naganya! Peragakan, Kang, sudah janji!
b0 Di sini? Banyak orang, Teh.
wu1 Justru itu.
b2 …Ehm. Graaaw.
wu1 HAHAHA! Itu naga atau kucing lapar? Terima kasih, Kang. Capek Teteh hilang semua.
`;
OBR_TXT.sekar = `
# jarum
bs0 Jarum itu kecil, Le. Tapi kalau hilang satu, seisi toko jalannya jinjit.
b2 Ada yang hilang sekarang, Bu?
bs1 Ada. Makanya Ibu dari tadi berdiri saja.
# ukur
bs0 Orang kalau diukur pinggangnya, semua tahan napas.
b1 Ketahuan, Bu?
bs1 Ketahuan. Bajunya jadi, sesak. Terus yang disalahkan penjahitnya.
# dewi
bs0 Nduk Dewi itu kalau masuk toko, kain-kain Ibu rasanya ikut bangun.
b1 Ramai, ya, Bu?
bs1 Ramai. Tapi dia selalu melipat kembali yang sudah dibuka. Yang begitu jarang, Le.
# mesin
bs0 Mesin jahit ini lebih tua dari Ibu. Sudah menjahit baju pengantin tiga turunan.
b0 Masih kuat?
bs1 Masih. Cuma kalau dipakai cepat, bunyinya kayak orang mengomel.
# sisa | h2-10
bs0 Kain sisa jangan dibuang. Sisa baju bapak jadi baju anaknya. Sisanya lagi jadi baju boneka.
b0 Kalau masih sisa?
bs1 Jadi lap. Lapnya disayang-sayang, soalnya semua ingat asalnya.
# topeng | h2-10
bs0 Topeng putih di dinding itu Sekartaji. Yang merah Klana. Dulu suami Ibu yang menari.
b0 Sekarang nggak lagi, Bu?
bs1 Sekarang tugasnya menjaga toko dari dinding. Nggak pernah bolos dia, Le.
`;
OBR_TXT.dewi = `
# c_suka
de1 Mas! Aku mau pamer! Siap-siap, ya!
b1 Pamer apa?
de1 Kostum! Aku bikin sendiri! Putri Sekartaji, Penyihir Kopi, sama Ksatria Apel!
b2 Ksatria… Apel?
de1 Ini Malang, Mas! Kalau bukan apel, mau ksatria apa? Ksatria Cilok?
# c_mancing | h1-10
de0 Kalau mancing, kamu bisa diam berapa jam, Mas?
b0 Tiga jam. Kadang ada yang bilang buang waktu.
de2 Siapa yang bilang? Suruh ngopi di sini, tak ajak ngobrol.
de1 Matamu itu lho, Mas, kalau cerita soal ikan. Menyala. Yang bikin mata menyala nggak mungkin buang waktu.
# c_lem | h1-8
de2 Mas, tolong. Jariku nempel.
b2 Nempel di mana?
de0 Di cangkir pelanggan. Lem kostumnya belum kering tadi.
b1 Pelanggannya tahu?
de1 Tahu. Dia sabar, kok. Katanya belum pernah disuapi kopi sama barista.
# c_topikopi
de0 Topi Penyihir Kopiku ini ada gagangnya. Beneran bisa dipegang.
b1 Buat apa gagangnya?
de1 Buat salam! Begini. "Selamat pagi, Tuan." Terus topinya kuangkat dari samping.
b0 Keren.
de2 Kemarin ada yang nyeruput, Mas. Pak RT. Dia kira sungguhan.
# c_anak
de0 Tadi ada anak laki-laki, diam-diam lihat kostumku dari balik tiang. Katanya suka nari, tapi takut diejek.
b0 Kamu bilang apa?
de1 Nggak bilang apa-apa. Aku pinjami selendangku. Terus kami nari di trotoar, berdua.
b1 Ada yang ngetawain?
de1 Ada. Tukang parkir. Tapi habis itu dia ikut nari juga, Mas.
# c_aneh | h2-10
b0 Kamu pernah diejek karena kostumnya, Dew?
de0 Pernah. "Sudah besar masih main begituan."
b0 Terus?
de1 Kujawab, "Iya! Enaknya jadi besar, bisa beli kain sendiri!"
b1 Hahaha! Dia diam?
de1 Dia tanya kainnya beli di mana, Mas.
# c_jahit | h1-10
de0 Semalam aku jahit sampai jam dua. Lengan bajunya akhirnya jadi!
b1 Bagus, dong.
de2 Lengannya tiga, Mas.
b2 Kok bisa?
de1 Nggak tahu! Tapi kusimpan. Siapa tahu nanti mau jadi gurita.
# c_busekar | h1-10
de1 Bu Sekar itu penyelamat hidupku. Kain sisa selalu disimpan buat aku.
b0 Kamu sering ke tokonya?
de0 Selasa, Jumat, sama Sabtu. Kopi Pojok kutitipkan sebentar.
b1 Ditipkan ke siapa?
de1 Ke Pak RT. Menunya jadi cuma satu, Mas: air panas.
# c_pilih | di_sekar | u1
de1 Nah, ini! Coba pegang. Warna ini bikin mukamu cerah, Mas!
b0 Apa nggak terlalu ramai buatku?
de0 Yang menentukan terlalu ramai itu siapa? Kamu suka nggak?
b1 …Suka.
de1 Selesai! Itu satu-satunya aturan soal baju, Mas.
# c_cermin | di_sekar, h3-10 | u1
de0 Kamu kalau di depan cermin kok buru-buru, Mas?
b0 Nggak biasa lihat diri sendiri lama-lama.
de0 Coba sebentar. Lihat. Itu orang yang sabar, baik, dan jago masak.
b2 …Dew.
de1 Lho, aku cuma membacakan labelnya, Mas!
# c_topeng | h2-10
de0 Topeng Malangan itu unik, Mas. Waktu dipakai, yang ikut bicara cuma badannya.
b0 Susah?
de0 Awalnya. Aku biasa pakai mulut terus. Guruku bilang, "Nduk, topengnya sampai capek dengar kamu."
b1 Hahaha! Sekarang sudah bisa diam?
de1 Bisa. Sepuluh menit. Rekorku!
# c_suport | h3-10
de0 Mas, kalau lagi capek, cerita saja. Aku dengar.
b0 Nanti kamu ikut capek.
de1 Nggak. Aku jadi suporter dari pinggir lapangan. AYO MAS DAMBI! Begitu.
b1 Di depan pelanggan?
de1 Pelanggannya tak suruh ikut. Lihat, Pak RT sudah siap-siap.
# c_ibukostum | h4-10
de0 Ibuku dulu penjahit. Mesin jahitnya kupakai sampai sekarang.
b0 Beliau suka lihat kostummu?
de0 Waktu pertama lihat Ksatria Apel, beliau diam lama. Terus tanya, "Ini tangkainya kok lemas?"
b1 Cuma itu?
de1 Besoknya tangkainya sudah tegak, Mas. Diisi kawat. Ibu juara.
# c_puji | t2
b1 Kostumnya bagus. Kamu cantik pakai itu, Dew.
de1 Hehe, suwun! Kainnya memang… cantik? Siapa? Aku?
b0 Iya. Kamu.
de2 …Mas. Yang begitu itu harus ada aba-abanya! Satu, dua, tiga, baru puji!
# c_pasangan | t2
de0 Aku lagi bikin kostum baru. Pasangan. Panji sama Sekartaji.
b0 Yang jadi Panji siapa?
de2 Belum tahu! Ukurannya kebetulan… tinggi segini, bahu segini.
b1 Itu ukuranku, Dew.
de2 Kebetulan banget, ya?! Malang memang sempit, Mas!
# c_deg | t3
de0 Aku ini gampang ngobrol sama siapa saja. Sopir angkot, pak camat, kucing.
b1 Aku lihat sendiri yang kucing.
de2 Tapi tadi, waktu kamu senyum dari seberang, aku lupa kata "halo".
b0 Jadi tadi kamu teriak "KOPI!" itu…
de2 Itu "halo", Mas! Bahasa barista!
# c_lihatmuka | t3
de0 Banyak yang foto sama kostumku, Mas. Yang diingat kostumnya.
b0 Kalau aku ingatnya yang di dalam.
de2 …
de1 Mas, pegang topiku sebentar. Aku mau jongkok di balik meja. Mukaku panas, bukan karena uap.
# c_pacar1 | pacar
de1 Mas-ku! Aku boleh umumkan sesuatu?
b2 Ke siapa?
de1 KE SATU JALAN! INI PACARKU! YANG PAKAI TOPI IKAN! ORANGNYA BAIK!
b2 Dew, angkotnya sampai berhenti.
de1 Biar! Kalau suka, ya bilang suka! Yang ngajari kan kamu, Mas!
# c_pacar2 | pacar
de0 Mas, jujur, ya. Kostum pasangan kita… kamu nggak malu pakainya?
b0 Awalnya iya.
de0 Terus?
b1 Terus kulihat kamu ketawa dari ujung jalan. Malunya kalah.
de2 …Aku tiap hari kena jarum, Mas. Tapi yang barusan itu paling tembus.
# c_nikah1 | nikah, rumah
de1 Mas-ku, lemarinya sudah kubagi! Bajumu di sini, bajuku di sana!
b0 Bagianku yang mana?
de0 Yang satu gantungan itu.
b2 Sisanya?
de1 Sekartaji, penyihir, apel, gurita. Mereka kan keluarga juga, Mas!
# c_nikah2 | nikah
de0 Mas, kalau kita tua, aku masih mau bikin kostum.
b1 Kostum apa?
de1 Panji Sepuh sama Sekartaji Sepuh. Narinya sambil duduk!
b1 Hahaha. Mahkotanya aku yang cat.
de2 …Janji, ya? Tak catat. Di buku utang kopi, halaman satu.
# gelas
de0 Mas, lihat gelas ini. Retak sedikit di pinggirnya.
b0 Mau dibuang?
de1 Lho, ojok! Ini dipakai Pak RT tiap pagi. Retaknya pas di tempat jempolnya.
b1 Jadi sudah pas?
de1 Kalau kuganti gelas baru, dia bilang kopinya beda. Padahal kopine podo.
# gula | h0-6
de0 Kemarin ada bapak-bapak pesan kopi pahit. "Tanpa gula, Mbak. Saya ini laki-laki."
b0 Terus?
de1 Sekali teguk, mukanya kisut. Dia lihat kiri, lihat kanan, terus bisik-bisik.
b1 Minta gula?
de1 Empat sendok, Mas. Rahasianya aman sama aku. …Lho, kok aku cerita?
# lukisan
de0 Mas, menurutmu lukisan gunungku ini kurang apa?
b0 Hmm. Ini gunung?
de2 …
b2 Maksudku, bagus! Gunungnya… lembut!
de1 Hahaha! Iku wedhus, Mas. Yang gunung sebelahnya.
# pagi1 | pagi
de1 Wah, pelanggan pertama! Aturannya, yang pertama boleh pilih lagu.
b0 Apa saja?
de0 Apa saja, asal keroncong. Kasetnya cuma satu.
b1 Kalau gitu aku pilih keroncong.
de1 Pilihan bagus, Mas. Kamu orang kesekian ratus yang milih itu.
# hujan1 | hujan | u1
de1 Udan, Mas. Kursinya mendadak penuh. Padahal yang pesan kopi cuma dua.
b0 Yang lain berteduh saja?
de0 Iyo. Tak kasih air putih. Kadang habis hujan, mereka balik besoknya, beli beneran.
b0 Baik juga cara promosinya.
de1 Dudu promosi. Ibuku bilang, atap itu buat siapa saja yang di bawahnya.
# hujan2 | hujan, t2 | u1
de0 Aku seneng lek udan. Orang yang mau pergi jadi nggak jadi pergi.
b0 Pelangganmu?
de2 …Iyo. Pelanggan. Salah satunya lagi pegang gelas, tanya-tanya terus.
b1 Aku memang belum mau pergi, kok.
de1 Yo wis. Hujane tak suruh istirahat dulu lek ngono.
# cupang | h2-8, t1
de0 Mas, aku mau tanya soal ikan cupang waktu SD itu.
b2 Yang mati besoknya? Aku sudah minta maaf, kan?
de1 Sudah. Tapi aku baru ingat, toplesnya kukasih gula. Biar airnya enak.
b2 …Jadi bukan salahku?
de1 Hahaha! Dua puluh tahun kamu kutuduh, Mas. Sepurane, yo!
# pakdhe
de0 Pakdhe di Dampit telepon. Panen kopinya bagus tahun ini.
b0 Syukurlah. Pakdhe senang, dong?
de1 Seneng, tapi ngomongnya begini: "Yah, lumayan. Nggak jelek-jelek amat."
b1 Itu senang?
de1 Itu setara pesta kembang api buat Pakdhe, Mas.
# ibumu | h1-10
de1 Mas, Ibumu tadi lewat. Beli kopi bubuk setengah kilo.
b0 Ibu kan nggak minum kopi?
de0 Lha iya. Aku tanya, "Buat siapa, Bu?" Jawabnya, "Buat alasan mampir, Nduk."
b1 Aduh, Ibu.
de1 Terus cerita soal kamu waktu kecil nyemplung got. Dua kali. Di got yang sama.
# kesepian | h4-10, t1
de0 Orang kira penjual kopi itu nggak pernah kesepian. Kan ramai terus.
b0 Ternyata?
de0 Aku tahu semua cerita mereka. Tapi jarang ada yang tanya ceritaku.
b0 Kalau begitu, hari ini kamu gimana?
de1 …Lho. Aku malah bingung jawabnya. Tunggu, tak pikir sik.
# salahpesan | t2
de2 Mas, ini pesananmu. …Lho, ini kok teh?
b0 Aku tadi pesan kopi.
de2 Iya, aku tahu! Tujuh tahun aku nggak pernah salah! Pakdhe bisa ketawa sampai bulan depan!
b1 Nggak apa-apa, tehnya kuminum.
de2 Ojok senyum ngono, Mas. Nanti yang berikutnya jadi air cucian.
# gambarkopi | t2
de0 Ini, Mas. Kopi susunya. Gambarnya jangan dilihat.
b0 Kenapa? …Ini ikan?
de1 Iyo! Ikan! Aku latihan tiga hari. Yang kemarin jadinya sandal.
b1 Bagus banget. Sayang diminum.
de2 Diombe ae. Besok tak gambarno maneh. Maksudku, kalau kamu datang.
# kursi | t2, di_kawi
de0 Mas, kursi pojok itu kakinya kuganjal kertas.
b0 Goyang, ya?
de0 Nggak. Cuma biar kalau ada yang mau duduk, aku bisa bilang "maaf, itu rusak".
b1 Terus aku boleh duduk?
de2 Kamu kan… teknisinya. Wis, duduk. Ojok akeh takon.
# lagu | t3, malam
de1 Kasetnya kuganti, Mas. Bosan keroncong terus.
b0 Lagu apa ini?
de2 Lagu lama. Ceritanya orang nunggu di stasiun. Nggak ada hubungannya sama siapa-siapa.
b1 Yang ditunggu datang, nggak?
de2 …Datang. Dari Saguling. EH. Dari mana saja, Mas! Dari mana saja!
# pacar2 | pacar
de0 Menu baruku sudah jadi. Kopi, gula aren, garam laut sedikit.
b0 "Kopi Dambi" yang itu?
de1 Yang itu laris, Mas. Tiap hari ada yang teriak, "Mbak, Dambi-nya satu, yang panas!"
b2 Waduh.
de1 Aku jawab, "Yang itu sudah ada yang punya. Kopinya saja, ya."
# pacar3 | pacar
de0 Aku nglukis lagi. Kali ini bukan gunung, bukan wedhus.
b0 Apa? …Ini aku?
de2 Lagi mancing. Dari belakang. Soalnya mukamu susah, Mas, gerak terus.
b1 Bagus, Dew. Kok ada kopinya di sebelah?
de1 Itu aku. Lek nglukis awakku dewe isin, jadi kuwakilkan gelas.
# nikah1 | nikah, pagi
de1 Mas-ku, kopine wis siap. Hari ini gratis.
b1 Kemarin juga gratis.
de0 Lha, kemarin belum kuhitung. Ada bonnya, lho. Tuh, di pintu lemari.
b2 "Utang: dua ratus enam gelas"?!
de1 Dibayar nyicil. Sehari satu cerita. Nggak ada bunganya.
# nikah2 | nikah
de0 Mas, tadi aku nyeduh kopi di rumah. Terus kepencet kebiasaan.
b0 Kebiasaan apa?
de1 Aku teriak, "Kopi satu, atas nama Mas Dambi!" Padahal cuma ada kamu.
b1 Terus aku jawab, "Saya, Mbak!"
de1 Iya! Nah itu. Aku ketawa sendiri di dapur sampai nangis.
# nikah3 | nikah
de0 Ibu kirim sambal setoples. Ada tulisannya: "Buat Dewi. Dambi jangan dikasih tahu."
b2 Lho, aku anaknya!
de1 Nggak ada yang bisa kulakukan, Mas. Ini urusan perempuan.
b0 Cicip sedikit saja?
de1 …Sedikit. Kalau Ibu tanya, kamu cuma cium baunya.
# nikah4 | nikah, malam
de0 Dulu kalau kedai tutup, aku balik kursi satu-satu. Sepi. Bunyinya sampai bergema.
b0 Sekarang?
de1 Sekarang pulang, ada yang tanya, "Capek, Dew?" Padahal yang tanya bau amis.
b1 Maaf. Aku mandi dulu.
de1 Engkok ae. Tanya sekali lagi dulu.
# nikah6 | nikah, rumah, hujan
de1 Udan, Mas-ku. Atape wis ono. Kopine wis ono.
b0 Yang kurang apa?
de0 Kursinya. Mesti dua, hadap jendela.
b1 Sudah kugeser dari tadi.
de1 …Wah. Lek ngene aku gak perlu ngomong maneh seumur hidup.
# langka | langka | u3
de2 Mas! Dapat {ikan}? Satu Jalan Kawi sudah dengar!
b0 Cepat banget beritanya.
de1 Pak RT yang bawa. Di versi dia, kamu nyemplung, gelut, terus ikannya minta ampun.
b1 Aslinya aku cuma duduk, Dew.
de1 Ojok dibenerno. Pak RT wis seneng pol.
# bos | bos | u3
de2 {ikan}?! Iku lak sing diceritakno wong-wong tuwek!
b0 Iya. Ternyata beneran ada.
de0 Tanganmu gemetar, Mas?
b0 Waktu itu iya. Sekarang… masih sedikit.
de1 Sini, kopi kemenangan. Pegang gelasnya, biar tangannya ada kerjaan.
# pingsan | pingsan | u3
de2 Mas, kata Ibumu kamu pingsan? Duduk. Nggak ada kopi buat kamu hari ini.
b0 Kok gitu?
de0 Kopi itu nggak nambah tenaga, Mas. Cuma nyilih dari besok. Kamu utangnya sudah banyak.
b0 …Kalau begitu minum apa?
de1 Wedang jahe, sama nasi. Habiskan. Aku lihatin dari sini.
# rumahmakan | resmi | u3 | x
de1 Mas, tetangga baruku! Rumah makanmu akhirnya buka!
b1 Kita sekarang satu jalan, Dew.
de0 Perjanjian dulu. Orang habis makan pedas di tempatmu, arahkan ke sini.
b0 Kalau orang habis ngopi?
de1 Tak bilang, "Lapar? Lurus, Mas, yang sambelnya jahat."
# malang | h0-4
de0 Logatmu sudah agak luntur, Mas. Kelamaan di Jakarta sama Bandung, ya?
b0 Masa? Masih, kok, rek.
de1 Hahaha! "Rek"-nya ketinggalan di belakang, kayak gerbong lepas.
b1 Ajari lagi, dong.
de1 Gampang. Tiap hari mampir. Seminggu balik maneh logatmu.
# ngijih | ngijih | u1
de0 Musim begini Malang dingin, ya. Pelanggan pegang gelas lama-lama, nggak diminum.
b0 Buat menghangatkan tangan?
de1 Iyo. Ada yang dua jam megang gelas kosong. Kukira melamun, ternyata tidur.
b1 Dibangunkan?
de1 Nggak. Gelasnya tak isi lagi pelan-pelan. Pas bangun, dikira mukjizat.
`;
OBR_TXT.dimas = `
# ktp
m0 Minggu ini aku motret KTP seratus dua belas orang. Semuanya kusuruh jangan senyum.
b0 Capek, ya, Kang?
m1 Yang susah bapak-bapak nomor tujuh puluh. Makin dilarang, makin ketawa. Aku ikut ketawa. Satu studio ketawa.
b1 Fotonya jadi?
m1 Jadi. Di KTP-nya dia kelihatan kayak orang paling bahagia se-kecamatan.
# bangauingkar
m0 Aku sudah dua jam nunggu bangau itu menoleh.
b0 Belum juga?
m0 Tadi sempat. Pas aku bersin.
b1 Aduh.
m1 Nggak apa-apa. Aku jadi punya foto bagus. Judulnya "Punggung Bangau, Bagian Sembilan".
# tutuplensa
m2 Dambi, aku mau mengaku dosa.
b0 Dosa apa, Kang?
m0 Matahari terbit tadi luar biasa. Awannya pecah, airnya emas. Aku motret lima puluh kali.
b1 Wah, mana hasilnya?
m1 Tutup lensanya belum dibuka.
# kopi1 | pagi
m1 Kopi pertama di tempat kemah itu nggak ada lawannya. Padahal kopinya sama dengan di rumah.
b0 Airnya beda?
m0 Airnya dari galon juga.
b1 Terus bedanya apa?
m1 Di rumah aku minumnya sambil mencari kunci motor.
# malam1 | malam
m0 Kalau mau motret bintang, kameranya dibiarkan terbuka setengah menit. Nggak boleh goyang.
b0 Terus kita ngapain selama setengah menit?
m1 Diam. Lihat ke atas. Itu bagian terbaiknya.
b1 Jadi kameranya cuma alasan?
m1 Jangan bilang siapa-siapa. Kamera ini mahal, istriku kalau tahu bisa… eh, aku belum punya istri. Kebiasaan latihan.
# lensajatuh | h1-10
m0 Lensa ini pernah jatuh ke sungai. Kucari sampai magrib.
b0 Ketemu?
m0 Ketemu anak kecil yang bawa lensa, terus tanya, "Om, ini kaca pembesar semut?"
b1 Syukurlah. Kasih hadiah?
m1 Kuajari motret semut. Sekarang dia yang kirim foto tiap minggu. Lebih bagus dari punyaku.
# mie
m1 Pertanyaan penting. Mi rebus di gunung itu pakai telur atau tidak?
b0 Pakai, dong.
m0 Telurnya selamat sampai atas?
b1 …Nggak pernah.
m1 Nah. Makanya di foto-fotoku mi rebus selalu ditemani senyum pahit.
# orang | h2-10
m0 Dulu aku cuma motret pemandangan. Orang itu merepotkan. Ada yang merem, ada yang minta ulang.
b0 Sekarang?
m0 Sekarang kalau kulihat lagi foto lama, gunungnya masih ada. Orangnya yang sudah nggak bisa kufoto lagi.
b0 …
m1 Makanya sini, Dambi. Berdiri dekat pohon itu. Merem juga nggak apa-apa.
# ayah | h4-10
m0 Kamera pertamaku punya Ayah. Isinya foto rapat kelurahan semua.
b1 Beliau fotografer?
m0 Juru tulis. Tapi di ujung tiap rol selalu ada satu foto Ibu. Lagi jemur baju, lagi kupas bawang.
b0 Diam-diam, ya.
m1 Iya. Aku belajar dari situ. Sisakan satu foto buat yang paling penting.
# telat | h1-10
m0 Tadi bus Sabtu penuh. Aku duduk di tangga, di sebelah karung bawang.
b0 Dari Bandung sampai sini?
m1 Karungnya enak buat bersandar. Yang punya bawang malah kasih aku bekal.
b1 Kok bisa?
m1 Kufoto bawangnya. Katanya belum pernah ada yang memotret bawangnya serius begitu.
# hujan1 | hujan | u1
m1 Orang kalau hujan menutup kamera. Aku malah keluarkan.
b0 Nggak takut rusak?
m0 Takut. Makanya kubungkus plastik es. Kelihatan jelek, hasilnya cantik.
b1 Seperti apa hasilnya?
m1 Buram semua. Tapi buram yang puitis.
# hujan2 | hujan | u1
m0 Dengar. Hujannya dari arah bukit. Sebentar lagi sampai sini.
b0 Kelihatan, ya, tirainya jalan di atas air.
m1 Itu momen favoritku. Semua orang lari, padahal pertunjukannya baru mulai.
b1 Kita lari atau nonton?
m1 Nonton sambil lari. Kompromi.
# ngijih | ngijih | u1
m0 Musim hujan kabutnya tebal. Kemarin aku motret tenda, hasilnya putih polos.
b1 Kertas kosong, dong.
m1 Kukirim ke lomba foto. Judulnya "Tenda di Dalam Kabut".
b2 Jangan bilang menang.
m1 Juara harapan dua, Dambi. HARAPAN DUA.
# halodo | halodo | u1
m0 Kemarau begini langit malamnya bersih. Semalam kuhitung, sembilan bintang jatuh.
b0 Semua dibikin permohonan?
m0 Yang pertama serius. Yang kelima mulai bingung.
b1 Yang kesembilan?
m1 "Semoga memori kartuku cukup."
# regu | h6-10
m0 Dulu tiap Sabtu aku kemas ranselnya asal. Yang penting cepat pergi dari kota.
b0 Sekarang beda?
m1 Sekarang kubawa gelas lebih. Kadang dua, kadang tiga.
b1 Buat siapa?
m1 Buat kamu, Sari, siapa saja yang duduk. Ransel lebih berat, tapi rasanya lebih ringan.
# pameran | h5-10
m2 Dambi, ada galeri kecil yang mau memajang fotoku. Sepuluh lembar.
b1 Wah! Selamat, Kang!
m0 Aku takut. Motret itu gampang, dilihat orang itu yang susah.
b0 Sama kayak menghidangkan masakan pertama.
m1 …Iya, ya. Yang penting jujur rasanya. Oke. Yang punggung bangau kupasang paling depan.
# langka | langka | u3
m2 {ikan}?! Dambi, tolong bilang kamu sempat motret!
b0 Tanganku dua-duanya pegang ikan, Kang.
m0 …Ini alasan kenapa setiap nelayan butuh fotografer.
b1 Lain kali kuajak.
m1 Janji! Aku nggak akan bersin. Mungkin.
# bos | bos | u3
m2 Kamu mengalahkan {ikan}? Yang orang-orang bilang cuma cerita itu?
b1 Ceritanya ternyata punya sirip.
m1 Hahaha! Kalimat itu boleh kupakai buat judul foto?
b0 Fotonya kan nggak ada.
m1 Nanti kupotret danaunya saja. Orang bakal menatap lama, cari siripnya.
# pingsan | pingsan | u3
m0 Kudengar kamu pingsan. Aku pernah juga, di pos tiga. Gara-gara lupa makan, sibuk motret.
b0 Terus bagaimana?
m0 Bangun-bangun dikerubungi pendaki. Yang pertama kutanya, "Kameraku mana?"
b1 Bukan "aku di mana"?
m1 Makanya sekarang kutempel tulisan di kamera: MAKAN DULU. Nih, kubuatkan satu buat jorannya.
# besokS | besokS | u2
m1 Besok Festival Situ! Aku sudah cari posisi. Dari sini, lampionnya bakal dobel: di langit dan di air.
b1 Serius sekali persiapannya.
m0 Tahun lalu aku salah posisi. Sepanjang malam yang kufoto punggung bapak-bapak.
b1 Punggung lagi, Kang?
m1 Sudah takdir, kayaknya.
# habisS | habisS | u2
m1 Lihat, Dambi. Foto semalam. Lampionnya naik semua, airnya ikut menyala.
b2 Bagus sekali, Kang… ini yang di pojok siapa?
m0 Kamu. Lagi menengadah, mulutnya terbuka sedikit.
b0 Aku jelek banget di situ.
m1 Justru itu yang paling bagus. Semua orang lihat lampion. Aku dapat orang yang lupa dirinya sendiri.
`;
OBR_TXT.sari = `
# simpul
sa1 Kak, tebak berapa simpul yang sudah kuhafal?
b0 Lima?
sa1 Dua puluh tiga! Yang ke dua puluh empat belum bisa dibuka.
b0 Yang mana?
sa0 Yang di tali sepatuku sekarang, Kak. Tolong.
# semut
sa0 Kak, minggir sedikit. Ada yang mau lewat.
b0 Siapa?
sa1 Semut. Rombongan. Mereka lagi pindahan, bawa telur semua.
b1 Kita tunggu sampai lewat?
sa0 Iya. Kalau mobil pemadam lewat juga kita minggir, kan?
# kompas
sa1 Kompas itu nggak pernah bohong, Kak. Utara ya utara.
b1 Hebat, ya.
sa0 Kemarin aku ikut kompas sejam. Sampainya di kandang ayam Pak RT.
b0 Kompasnya salah?
sa1 Petanya kebalik. Tapi aku dikasih telur dua.
# sandi
sa0 Aku kirim pesan pakai sandi ke Kang Dimas. Pakai peluit.
b0 Isinya apa?
sa1 "Makan siang siap." Panjang, pendek, panjang, panjang…
b1 Terus Kang Dimas datang?
sa0 Yang datang wasit voli, Kak. Katanya siapa yang pelanggaran.
# burung | pagi
sa1 Pagi, Kak! Aku sudah catat enam burung hari ini. Yang ketujuh masih diperdebatkan.
b0 Diperdebatkan sama siapa?
sa0 Sama diriku sendiri. Bisa jadi kutilang, bisa jadi daun.
b1 Kalau dia terbang, berarti kutilang.
sa1 Tadi jatuh, Kak.
# malam1 | malam
sa0 Kalau malam, aku suka dengar suara paling jauh. Coba, Kak. Merem.
b0 …Ada kodok. Ada air.
sa0 Lebih jauh lagi.
b0 …Kereta?
sa1 Iya! Nah, sekarang Kakak dengarnya sudah seluas tempat ini. Enak, kan?
# ujian | h1-8
sa0 Minggu depan ulangan, Kak. Biologi aku siap. Matematika… aku siap pasrah.
b1 Mau kubantu belajar?
sa0 Kakak bisa matematika?
b0 Bisa hitung kembalian ikan.
sa1 Itu sudah lebih dari aku! Oke, kalau empat nila dibagi tiga orang…
# adik
sa0 Adikku ikut pramuka juga sekarang. Masih siaga. Semangatnya kelebihan.
b1 Bagus, dong?
sa0 Semalam dia mendirikan tenda. Di ruang tamu. Pakai sprei Ibu.
b0 Ibumu marah?
sa1 Ibu tidur di dalamnya, Kak. Katanya lebih adem.
# sampah
sa0 Kak, lihat. Aku kumpulkan bungkus permen dari jalan setapak. Tiga puluh satu.
b0 Banyak juga.
sa0 Kubuat grafik. Paling banyak rasa mangga.
b1 Buat apa grafiknya?
sa1 Kutempel di pos jaga: "Terima kasih, pencinta mangga. Tempat sampah di kanan." Besoknya tinggal empat!
# masak
sa1 Aku sudah bisa masak nasi pakai kastrol, Kak! Cuma gosong di bawah.
b1 Itu wajar, kok. Keraknya enak.
sa0 Gosong di atas juga.
b2 Di atas juga? Bagaimana caranya?
sa1 Itu yang ditanyakan pembinaku. Beliau sampai memanggil pembina lain.
# hujan1 | hujan | u1
sa1 Hujan! Saatnya uji parit tenda! Kemarin aku gali sendiri, lho.
b0 Airnya lewat mana?
sa0 Lewat sini, belok sini, terus keluar ke… tenda Kang Dimas.
b2 Sari!
sa2 Aku lari ambil cangkul, Kak! Jangan bilang Kang Dimas dulu!
# hujan2 | hujan | u1
sa0 Kata Nenek, kalau hujan kita nggak boleh menggerutu. Nanti awannya tersinggung.
b0 Terus harus bilang apa?
sa1 "Silakan, hati-hati di jalan." Airnya kan mau pulang ke sungai.
b1 Sopan sekali.
sa1 Coba, Kak. Ke yang sebelah sana. Dia kelihatan buru-buru.
# ngijih | ngijih | u1
sa1 Kak! Jamurnya keluar semua! Ada yang kayak payung, ada yang kayak telinga!
b0 Yang boleh dimakan yang mana?
sa0 Aku cuma berani yang dijual di pasar. Yang lain aku gambar saja.
b1 Aman sekali.
sa1 Kata pembinaku, penjelajah hebat itu yang pulang dengan perut baik-baik saja.
# halodo | halodo | u1
sa0 Kering, ya, Kak. Aku jadi petugas api hari ini. Tugasnya memastikan nggak ada api.
b1 Petugas api yang nggak boleh bikin api?
sa0 Iya. Sedih, tapi penting. Satu bara kecil saja bisa jalan jauh.
b0 Kalau begitu malam ini apinya kecil saja.
sa1 Siap! Aku siapkan dua ember air, satu pasir, dan satu omelan.
# takut | h3-10
sa0 Kakak pernah takut sama hal yang Kakak suka?
b0 Maksudnya?
sa0 Aku mau jadi penjaga hutan. Tapi aku takut gelap. Aneh, ya?
b0 Nggak. Mang Ujang nelayan, tapi dia tetap takut petir.
sa1 …Oh. Berarti boleh dua-duanya. Takut, sama tetap jalan.
# nenek | h4-10
sa0 Nenekku dulu hafal nama semua tanaman. Kalau jalan sama beliau, lima ratus meter bisa dua jam.
b1 Lama sekali.
sa0 Dulu aku kesal. Pengin cepat sampai. Sekarang Nenek sudah nggak bisa jalan jauh.
b0 …
sa1 Jadi aku yang jalan, Kak. Terus kuceritakan satu-satu. Lima ratus meter, dua jam.
# tkk | h1-10
sa1 Tanda kecakapanku tinggal dua lagi! Berenang, sama… ehm… menjahit.
b0 Menjahitnya susah?
sa0 Aku menjahit kancing. Kuat sekali. Nggak bisa lepas.
b1 Bagus, kan?
sa0 Terjahit ke celanaku juga, Kak. Aku ikut upacara sambil pegang baju.
# regu | h6-10
sa1 Aku bikin yel-yel Regu Saguling! Kakak siap?
b2 Sekarang? Ada orang lewat, lho.
sa1 "Regu Saguling, nggak bisa diam! Mancing siang, kemah malam!"
b1 Terus bagianku apa?
sa0 Kakak tepuk tangan, Kang Dimas pura-pura nggak kenal. Sudah dibagi adil.
# langka | langka | u3
sa2 Kak Dambi dapat {ikan}?! Di buku pengamatanku, kolomnya masih kosong dari dulu!
b1 Mau kuceritakan ciri-cirinya?
sa1 Tunggu, tunggu, pensilku! Warnanya? Siripnya? Mukanya gimana? Ramah?
b0 Mukanya… agak tersinggung.
sa1 Aku catat. "Ekspresi: tersinggung."
# bos | bos | u3
sa2 Kakak ketemu {ikan}?! Aku kira itu cuma cerita api unggun!
b0 Besar sekali, Sari. Waktu dia lewat, airnya ikut minggir.
sa0 Kakak nggak lari?
b1 Mau lari, tapi kan di perahu.
sa1 Malam ini ceritakan lagi dari awal, ya! Aku pegang senternya dari bawah dagu Kakak.
# pingsan | pingsan | u3
sa0 Kak, duduk. Ini pertanyaan pertolongan pertama. Ini jari berapa?
b0 Dua.
sa0 Kakak sudah makan?
b0 …Sudah. Roti.
sa0 Roti itu camilan, Kak. Kata buku P3K, orang dewasa paling sering pingsan karena merasa "nggak apa-apa".
# besokS | besokS | u2
sa1 Besok Festival Situ! Reguku bertugas jaga lampion. Kami sudah latihan pakai balon.
b1 Lancar?
sa0 Balonnya meletus tiga. Pak RT yang lewat tiarap.
b2 Waduh.
sa1 Lampion kan nggak meletus, Kak. Jadi besok pasti lebih aman!
# habisS | habisS | u2
sa1 Kak! Semalam aku lihat lampionku sampai kecil sekali. Kayak bintang yang lagi belajar.
b0 Kamu bikin permohonan apa?
sa0 Ulangan matematika.
b1 Cuma itu?
sa1 Yang lain mau kukerjakan sendiri. Matematika ini butuh bantuan langit.
`;
OBR_TXT.asep = `
# tawar
a0 Mas, tadi ada ibu-ibu menawar nila. Dari tiga puluh ribu, minta lima ribu.
b2 Jauh sekali!
a1 Saya jawab, "Bu, kalau lima ribu, saya beli lagi dari Ibu." Eh, dia tertawa.
b1 Jadi berapa akhirnya?
a1 Dua puluh tujuh, tapi saya dikasih rengginang setoples. Dihitung-hitung, saya yang untung.
# roda
a0 Roda gerobak ini punya kebiasaan, Mas. Kalau lewat tanjakan, bunyinya "ngiiik". Kalau turunan, diam.
b0 Kenapa nggak diberi minyak?
a0 Pernah. Jadi sepi. Pelanggan di kampung atas komplain semua.
b1 Komplain kenapa?
a1 Mereka bangun tidurnya dari bunyi itu, Mas. Sehari saya kasih minyak, sekampung kesiangan.
# kucing1
a0 Ada kucing belang ikut gerobak saya dari subuh. Tiga kampung, Mas.
b1 Minta ikan?
a0 Saya kira begitu. Saya kasih satu, dia nggak makan. Dia duduk saja di depan roda.
b0 Terus maunya apa?
a1 Ternyata numpang. Sampai kampung keempat dia turun. Nggak bilang terima kasih.
# timbangan
a0 Timbangan ini warisan Bapak, Mas. Kalau ada yang bilang kurang pas, saya suruh pegang sendiri.
b0 Masih akurat?
a0 Saya lebihkan sedikit tiap menimbang. Bapak yang ajarkan.
b0 Nggak rugi?
a1 Kata Bapak, yang sedikit itu bukan ikan. Itu ongkos supaya orang tenang tidurnya. Saya juga.
# kota | h1-10
a0 Dulu di kota, saya jualan di depan gedung tinggi. Orangnya jalan cepat semua, kayak dikejar.
b1 Aku mungkin salah satunya, Kang.
a1 Hahaha! Mungkin! Ada satu yang tiap hari beli, tapi nggak pernah lihat muka saya.
b0 Maaf, ya, Kang. Kalau itu aku.
a1 Ah, sekarang kan Mas lihat terus. Lunas!
# harmonika
a1 Semalam saya belajar lagu baru, Mas. Harmonikanya sudah mau nurut.
b1 Lagu apa?
a0 Maunya "Bubuy Bulan". Yang keluar baru "bubuy"-nya.
b0 Bulannya belum?
a1 Bulannya kehabisan napas.
# es
a0 Es batu itu teman paling setia sekaligus paling cepat pergi, Mas.
b1 Puitis sekali, Kang.
a0 Tiga jam hilang. Uang saya ikut hilang bersamanya.
b0 Jadi harus cepat laku, ya.
a1 Nah. Makanya saya jualan sambil setengah lari. Betis saya ini hasil didikan es batu.
# utang
a0 Buku utang saya tebal, Mas. Tapi saya jarang buka.
b0 Kenapa?
a0 Yang mau bayar, bayar sendiri. Yang belum bayar, biasanya sudah pusing duluan.
b0 Nggak pernah menagih?
a1 Saya lewat saja depan rumahnya. Roda saya yang menagih. "Ngiiik."
# pagi1 | pagi
a1 Pagi, Mas! Ikan subuh ini matanya masih bening. Lebih segar dari mata saya.
b1 Kang Asep bangun jam berapa?
a0 Jam dua. Ikan nggak kenal libur, pembeli nggak kenal telat.
b0 Nggak ngantuk?
a1 Ngantuk. Tadi saya teriak "ikaaan" di depan kuburan. Nggak ada yang beli.
# hujan1 | hujan | u1
a0 Hujan, Mas. Orang malas keluar, ikan saya malah senang, dapat air gratis.
b1 Jualannya gimana?
a0 Saya ketuk pintu satu-satu. "Bu, ikannya datang sendiri, sudah cuci kaki."
b1 Laku?
a1 Laku! Plus disuruh masuk, minum teh. Hujan itu sepi pembeli, tapi ramai teh.
# hujan2 | hujan | u1
a0 Terpal gerobak ini bolong satu, Mas. Pas di atas kepala saya.
b0 Kenapa nggak ditambal?
a0 Tiap hujan saya ingat mau menambal. Tiap panas saya lupa.
b1 Sekarang kan lagi hujan.
a1 Iya. Sekarang ingat. Tapi lemnya nggak kering kalau basah. Begitulah hidup saya, Mas.
# ngijih | ngijih | u1
a0 Jalan ke kampung atas becek, Mas. Gerobak saya kemarin terbenam setengah roda.
b2 Terus bagaimana?
a1 Datang sepuluh orang bantu dorong. Selesai didorong, sembilan orang beli ikan.
b0 Yang satu lagi?
a1 Yang satu tukang ikan juga. Kami saling lihat, terus tertawa.
# halodo | halodo | u1
a0 Panas begini es saya tinggal kenangan, Mas.
b0 Mau kubantu cari tempat teduh?
a1 Nggak usah. Saya punya cara. Ikannya saya tutup daun pisang, saya ceritakan hal-hal yang dingin.
b1 Berhasil?
a1 Ikannya nggak komentar. Pembelinya yang jadi betah.
# anaksekolah | h1-10
a0 Ada anak SD tiap pagi bantu dorong gerobak saya di tanjakan, Mas. Nggak mau dibayar.
b0 Baik sekali.
a0 Saya tanya, maunya apa. Dia bilang, mau pencet bel gerobak.
b1 Cuma itu?
a1 Sepuluh kali. Saya hitung. Itu bayaran paling murah dan paling berisik.
# istirahat | h3-10
a0 Mas, pernah nggak, sudah capek, tapi kalau berhenti malah bingung?
b0 Pernah. Waktu awal cuti.
a0 Jumat kemarin saya libur. Saya duduk di rumah, tangan saya gerak sendiri, kayak dorong sesuatu.
b1 Terus gimana?
a1 Ibu saya kasih sapu. Halaman bersih, hati lega. Rupanya tangan ini cuma butuh pegangan.
# gerobaktua | h4-10
a0 Gerobak ini pernah mau saya jual, Mas. Waktu lagi susah-susahnya.
b0 Nggak jadi?
a0 Sudah ada yang nawar. Terus saya lap buat terakhir kali. Ketemu tulisan Bapak di bawah papan.
b0 Tulisannya apa?
a1 "Jangan lupa makan." Itu saja. Saya batal jual, terus makan.
# mitra | h6-10
a1 Mas, pembeli di kampung bawah sekarang tanyanya beda. "Ini ikannya Mas Dambi, bukan?"
b1 Kang Asep jawab apa?
a0 Kalau iya, saya bilang iya. Kalau bukan, saya bilang bukan.
b0 Kalau bukan, tetap laku?
a1 Laku. Karena saya jujur waktu bilang iya. Begitu cara namamu tetap mahal, Mas.
# hadiah
a0 Tadi ada bapak-bapak beli ikan satu, minta dibungkus kertas kado.
b0 Ikan? Kertas kado?
a1 Istrinya ulang tahun. Katanya istrinya lebih suka gurame daripada bunga.
b1 Cocok, sih.
a1 Saya tambahkan pita. Dari tali rafia. Dia terharu, saya juga.
# langka | langka | u3
a2 Mas dapat {ikan}?! Aduh, kenapa nggak teriak? Saya kan cuma tiga kampung dari sini!
b1 Hahaha. Kang Asep dengar dari siapa?
a0 Dari tukang sayur, yang dengar dari tukang tahu. Kami punya jaringan, Mas.
b0 Cepat juga.
a1 Lebih cepat dari sinyal. Dan nggak pernah habis kuota.
# bos | bos | u3
a2 {ikan}, Mas! Kalau itu masuk gerobak, gerobaknya yang saya dorong atau dia yang dorong saya?
b1 Kayaknya dia yang dorong.
a1 Saya dulu tertawa waktu Bapak cerita soal ikan itu. Katanya air sampai bergoyang.
b0 Ternyata benar.
a0 Nanti pulang saya mau bilang ke fotonya. "Pak, maaf, ya. Yang tertawa dulu saya."
# pingsan | pingsan | u3
a0 Mas, kata orang-orang Mas pingsan. Sini, duduk di ujung gerobak.
b0 Aku sudah baikan, Kang.
a0 Saya juga pernah. Dorong gerobak nggak sarapan. Yang bangunkan kucing, dikiranya saya ikan.
b1 Hahaha, aduh.
a1 Nah, bisa ketawa berarti sudah sehat. Tapi sarapan tetap wajib, Mas. Jangan sampai dijilat kucing.
# besokS | besokS | u2
a1 Besok Festival Situ, Mas! Gerobak saya mau saya hias. Sudah beli pita.
b1 Ikut lomba juga?
a0 Nggak. Tahun lalu gerobak saya dikira peserta rakit. Didorong orang ke air.
b2 Terus?
a1 Mengapung, Mas! Juri sempat kasih nilai!
# habisS | habisS | u2
a0 Mas, semalam ikan bakar habis semua. Saya sampai pulang cuma bawa arang.
b1 Laris, dong!
a1 Laris. Di jalan ada yang manggil, "Kang, masih ada?" Saya jawab, "Arang, Bu."
b0 Dibeli?
a1 Dibeli! Besok dia mau bakar jagung. Habis total, Mas.
# sarangan | L_sarangan | u1 | x
a0 Mas sudah sampai Sarangan? Kata orang, di sana yang narik gerobaknya kuda.
b1 Kudanya buat wisatawan, Kang.
a0 Kuda… enak, ya. Nggak usah dorong.
b0 Mau ganti pakai kuda?
a1 Saya pikir-pikir dulu. Kuda makannya rumput, saya makannya nasi. Masih murahan saya.
`;
OBR_TXT.odo = `
# bara
o0 Nak, lihat bara ini. Tidak usah ditiup terus. Kalau ditiup terus, dia cepat habis.
b0 Dibiarkan saja, Bah?
o1 Ditunggu. Bara itu seperti tamu. Diladeni boleh, diburu-buru jangan.
b1 Kalau padam?
o1 Ya disapa lagi pelan-pelan. Hehe. Abah sudah sering bertengkar dengan bara, selalu Abah yang minta maaf.
# turis1
o0 Tadi ada turis bule, Nak. Dia tunjuk ikan, lalu tunjuk mulut, lalu mengipas-ngipas.
b0 Maksudnya pedas?
o0 Abah kira kepanasan. Abah kipasi.
b1 Hahaha! Terus?
o1 Dia senang sekali. Bayar dua kali lipat. Pedasnya tetap tidak ada yang mengerti.
# perahu1
o0 Abah mengukir perahu lagi. Yang ini nomor empat puluh satu.
b0 Yang empat puluh ke mana?
o0 Satu untuk tiap tahun Abah melaut. Yang keempat puluh satu ini… untuk tahun Abah berhenti.
b0 Ada namanya, Bah?
o1 Belum. Abah menunggu dia memberi tahu sendiri.
# lumba
o1 Nak, Abah pernah kalah balapan dengan lumba-lumba.
b1 Memangnya balapan?
o0 Dia yang mulai! Dia lihat Abah, dia lompat, dia lihat lagi. Itu tantangan, Nak.
b0 Abah kalah jauh?
o1 Jauh. Tapi dia menunggu di muara. Sopan sekali. Tidak semua juara begitu.
# ombak
o0 Coba hitung ombak itu, Nak. Yang ketujuh biasanya paling besar.
b0 …lima, enam, tujuh. Wah, kecil.
o0 Hmm. Berarti yang kedelapan.
b1 Kecil juga, Bah.
o1 Hehe. Ombak sekarang sudah tidak berhitung. Dulu mereka lebih disiplin.
# garam
o0 Abah tidak pernah menakar garam. Tangan Abah yang tahu.
b0 Nggak pernah keasinan?
o0 Sekali. Waktu Abah masak sambil menangis, habis nonton sinetron.
b1 Jadi asin karena…
o1 Hahaha! Bukan! Karena Abah lupa sudah diberi garam tiga kali!
# lutut
o0 Lutut Abah ngilu. Sebentar lagi angin barat.
b0 Lutut Abah bisa meramal cuaca?
o0 Yang kiri untuk angin. Yang kanan untuk hujan.
b1 Kalau dua-duanya ngilu?
o1 Berarti Abah harus beli balsam.
# istri1 | h2-10
o0 Istri Abah dulu kalau Abah melaut, lampu dapur tidak pernah dimatikan.
b0 Supaya kelihatan dari laut?
o0 Dari laut tidak kelihatan, Nak. Jauh. Abah tahu, dia juga tahu.
b0 …Tapi tetap dinyalakan.
o1 Tetap. Sekarang Abah yang menyalakan. Entah siapa yang melihat.
# istri2 | h5-10
o1 Nak, dulu Abah melamar istri Abah pakai kerapu.
b2 Kerapu? Bukan cincin?
o0 Cincinnya ada. Abah taruh di mulut kerapu, supaya romantis. Lalu kerapunya dimasak ibunya.
b2 Cincinnya ikut dimasak?!
o1 Yang dapat bapaknya. Giginya retak sedikit. Tapi lamaran Abah diterima.
# anaklaut | h3-10
o0 Dulu Abah kira, kalau berhenti melaut, Abah akan hilang. Seperti buih.
b0 Ternyata?
o0 Ternyata pagi tetap datang. Kaki Abah tetap jalan ke sini. Cuma yang Abah pegang, dari jaring jadi penjepit ikan.
b0 Abah kangen?
o1 Setiap hari. Tapi kangen itu tidak berat, Nak. Seperti garam di kulit. Ada saja.
# resepgagal
o2 Nak, Abah coba resep dari televisi. Ikan pakai keju.
b0 Enak?
o0 Abah cicip. Si Oyo cicip. Kucing juga cicip.
b1 Terus?
o1 Kami bertiga diam. Lalu kucingnya yang pertama pergi.
# siang1 | siang
o0 Siang begini Abah tutup mata sebentar di kursi. Lima menit.
b0 Cukup, Bah?
o0 Kemarin lima menitnya sampai sore.
b1 Nggak ada yang membangunkan?
o1 Turis-turis makan sambil bisik-bisik. Mereka tinggalkan uang di saku Abah. Lengkap dengan kembaliannya.
# malam1 | malam
o0 Lihat lampu-lampu di laut itu, Nak. Itu perahu anak-anak muda sini. Dulu Abah yang ajari sebagian.
b0 Abah khawatir?
o0 Abah hitung. Berangkat sebelas, pulang harus sebelas.
b0 Sekarang sudah berapa yang pulang?
o1 Sembilan. Duduklah dulu, Nak. Temani Abah menghitung dua lagi.
# hujan1 | hujan | u1
o0 Hujan di laut itu lain, Nak. Di darat dia berisik. Di tengah laut dia seperti orang berbisik banyak-banyak.
b0 Nggak takut, Bah?
o0 Yang ditakuti itu angin. Hujan cuma teman yang bawa kabar.
b1 Kabarnya apa?
o1 Biasanya: "Odo, jemuranmu belum diangkat."
# hujan2 | hujan | u1
o1 Turis lari semua ke dalam. Saung jadi penuh. Abah senang hujan begini.
b1 Karena banyak yang pesan?
o0 Karena mereka terpaksa duduk bersebelahan. Yang tadi tidak kenal, sekarang berbagi sambal.
b0 Hujan jadi tuan rumahnya.
o1 Nah. Abah cuma tukang bakarnya.
# ngijih | ngijih | u1
o0 Musim begini perahu banyak yang naik ke darat. Nelayan jadi tukang semua. Menambal, mengecat.
b0 Abah ikut?
o0 Abah ikut mengomentari.
b1 Hahaha. Didengar?
o1 Tidak. Tapi kalau Abah tidak datang, mereka tanya, "Mana yang biasa mengomel?"
# halodo | halodo | u1
o0 Laut sedang tenang, Nak. Seperti kaca. Nelayan tua malah curiga kalau begini.
b0 Curiga kenapa?
o0 Laut yang terlalu ramah biasanya ada maunya.
b2 Maunya apa, Bah?
o1 Hehe. Maunya kita ingat dia tetap laut. Pelampung dipakai, doa jangan lupa.
# oyo | L_susur
o0 Si Oyo itu dulu awak perahu Abah. Mabuk laut. Tiga tahun.
b1 Tiga tahun mabuk terus?
o0 Tiap hari. Pagi berangkat gagah, siang hijau.
b0 Kenapa nggak berhenti?
o1 Abah tanya juga. Jawabnya, "Ikannya enak, Bah." Orang seperti itu jangan dilepas, Nak.
# kapten | h4-10
o0 Abah pernah disangka hilang, Nak. Dua malam. Mesin mati, angin salah arah.
b2 Terus bagaimana?
o0 Abah nyanyi. Supaya tidak tidur. Semua lagu yang Abah tahu. Waktu habis, Abah karang sendiri.
b0 Lagu karangan Abah tentang apa?
o1 Tentang nasi hangat. Sembilan bait. Waktu ditolong, Abah masih di bait tujuh, sempat minta tunggu.
# wariskan | h7-10
o0 Nak, tangan Abah mulai gemetar kalau mengukir. Lihat, garisnya miring.
b0 Bagus, kok, Bah. Kayak kena ombak.
o0 …Kena ombak. Hmm.
b1 Kenapa, Bah?
o1 Akhirnya dia bilang juga namanya. Perahu ini namanya "Kena Ombak". Terima kasih, Nak.
# langka | langka | u3
o2 Kata orang-orang, kamu dapat {ikan}. Kemari, ceritakan. Jangan dilebihkan, Abah tahu ukurannya.
b1 Segini, Bah.
o0 Turunkan sedikit tangannya.
b0 …Segini.
o1 Nah. Segitu saja sudah hebat. Nelayan yang jujur ikannya selalu cukup besar.
# bos | bos | u3
o2 {ikan}… Kamu bertemu dia, Nak?
b0 Iya, Bah. Waktu dia menatapku, aku lupa caranya menggulung.
o0 Abah juga pernah ditatap seperti itu. Sekali. Umur Abah tiga puluh.
b0 Abah tangkap?
o1 Abah yang menunduk duluan. Empat puluh tahun Abah penasaran. Hari ini lunas, kamu yang bayarkan.
# pingsan | pingsan | u3
o0 Nak. Duduk. Abah dengar kamu jatuh pingsan.
b0 Cuma kecapekan, Bah.
o0 Dulu kawan Abah bilang begitu juga. "Cuma". Laut tidak kenal kata cuma.
b0 …Iya, Bah. Aku hati-hati.
o1 Bagus. Ini ikan bakar, habiskan. Tulangnya sisakan buat kucing, dia menunggu dari tadi.
# besokS | besokS, L_situ | u2
o0 Besok di danau sana ada festival rakit hias, ya? Abah tertawa. Rakit kok dihias.
b1 Bagus-bagus, lho, Bah.
o0 Dulu Abah menghias perahu juga. Dengan teri. Karena lupa diturunkan.
b1 Juaranya apa?
o1 Juara bau, Nak. Tiga kampung sepakat.
# besokD | besokD | u2
o0 Besok lomba dayung di waduk. Abah dulu jago, Nak.
b1 Ada rahasianya?
o0 Jangan lihat lawan. Dengar suara dayungmu sendiri. Kalau bunyinya ribut, berarti kamu sedang marah pada air.
b0 Kalau bunyinya pelan?
o1 Berarti airnya sedang membantu. Abah menang empat kali, tidak pernah sendirian.
# sendang | L_sendang | u1 | x
o0 Kamu sudah sampai Sendang Biru? Laut selatan sebelah sana ombaknya lain logat.
b1 Ombak punya logat, Bah?
o0 Di sini datangnya panjang-panjang. Di sana pendek, tapi bicaranya tegas.
b0 Nelayannya juga begitu.
o1 Hahaha! Tentu! Siapa yang mengajari siapa, Abah tidak berani jawab.
# staf | staf | u1 | x
o0 Kamu punya orang yang bantu sekarang, ya. Bagus. Abah mau titip satu nasihat.
b0 Apa, Bah?
o0 Di perahu, nakhoda makan paling akhir. Bukan karena baik hati.
b0 Lalu kenapa?
o1 Supaya dia tahu cukup atau tidak. Kalau kurang, besok dia yang harus cari lebih banyak.
`;
OBR_TXT.slamet = `
# nyamuk
s0 Mas, nyamuk di sini itu sudah terlatih. Dia tahu mana pendatang, mana ranger.
b0 Bapak nggak digigit?
s0 Dua puluh tahun lalu digigit terus. Sekarang mungkin sudah bosan rasanya.
b1 Berarti aku menu baru, Pak.
s1 Nah! Menu spesial dari Saguling. Tadi saya lihat mereka antre.
# koran
s1 Koran saya datangnya telat tiga hari, Mas. Naik bus, naik ojek, baru sampai sini.
b0 Beritanya sudah basi, dong?
s0 Malah enak. Pas saya baca harga cabai naik, sebenarnya sudah turun lagi.
b1 Jadi nggak sempat khawatir.
s1 Betul. Saya ini orang paling tenang se-Banyuwangi, Mas. Karena telat tahu.
# lutung
s0 Ada lutung suka mengintip saya mandi, Mas.
b2 Lutung?
s0 Di dahan itu. Duduk, lihat, geleng-geleng.
b1 Geleng-geleng?
s1 Iya. Saya sampai beli handuk baru. Merasa dinilai.
# akar | di_bedul
s0 Mas, coba lihat akar bakau itu. Yang muda baru dua tahun. Yang tebal itu saya tanam waktu rambut saya masih hitam.
b0 Bapak yang tanam?
s0 Bersama anak-anak sekolah. Sekarang mereka sudah bawa anaknya ke sini.
b1 Pohonnya jadi tempat reuni.
s1 Lha iya. Pohonnya tambah kuat, kami yang tambah encok.
# kopi
s1 Monggo, Mas, kopi. Gulanya ambil sendiri. Kalau ketemu semut, itu protein.
b1 Hahaha. Semutnya banyak, Pak.
s0 Berarti gulanya asli. Saya percaya semut daripada label.
b0 Bapak minum berapa gelas sehari?
s1 Satu gelas. Diisi enam kali.
# seragam
s0 Topi ranger ini sudah tiga kali jatuh ke sungai, Mas. Tiga kali juga kembali sendiri.
b2 Kembali sendiri?
s0 Yang pertama hanyut ke dermaga. Yang kedua dibawa anak-anak. Yang ketiga…
b0 Yang ketiga?
s1 Ditaruh di tepi muara. Rapi. Di sebelahnya jejak buaya. Saya bilang terima kasih, lalu lari.
# tamu1
s0 Kemarin ada tamu tanya, "Pak, buayanya jam berapa keluarnya?"
b1 Dikira pertunjukan, ya.
s0 Saya jawab, "Kalau kita sopan, tidak keluar. Kalau tidak sopan, keluar duluan."
b0 Terus dia?
s1 Seharian jalan jinjit, Mas. Sama semut saja bilang permisi.
# sinyal
s0 Di sini sinyal cuma ada di satu titik. Di ujung sana, sambil angkat tangan kiri.
b0 Tangan kanan nggak bisa?
s0 Sudah dicoba semua. Ada pegawai baru menelepon pacarnya sambil berdiri satu kaki.
b1 Lucu banget.
s1 Dikira turis itu senam pagi. Besoknya ada yang ikut.
# pagi1 | pagi
s1 Sugeng enjing, Mas! Dengar, itu suara rangkong. Sayapnya berbunyi seperti kipas besar.
b1 Wah, iya!
s0 Mereka itu setia. Kalau betinanya mengeram di lubang pohon, jantannya yang antar makan. Berminggu-minggu.
b0 Hebat.
s1 Saya ceritakan itu ke orang rumah. Jawabnya, "Terus sampeyan kapan belanja?"
# senja | sore
s0 Jam segini saya selalu hitung perahu, Mas. Yang berangkat sama yang pulang harus sama.
b0 Pernah nggak sama?
s0 Pernah. Kurang satu. Saya cari sampai malam.
b2 Terus ketemu?
s1 Ketemu. Orangnya sudah di rumah. Perahunya ditinggal di warung. Saya tidak marah, cuma numpang makan.
# malam1 | malam
s0 Kalau malam, hutan ini tidak tidur, Mas. Cuma ganti petugas.
b1 Yang sif malam siapa?
s0 Burung hantu, musang, kodok. Yang paling rajin lapor itu kodok.
b0 Lapornya apa?
s1 Sama terus: "Basah, basah, basah."
# hujan1 | hujan | u1
s0 Hujan begini airnya naik cepat, Mas. Perahu harus diikat dua kali.
b0 Kalau diikat satu kali?
s0 Dulu saya begitu. Paginya perahu saya ada di atas akar. Duduk manis seperti burung.
b1 Cara menurunkannya?
s1 Menunggu hujan berikutnya. Seminggu saya jadi ranger jalan kaki.
# hujan2 | hujan | u1
s1 Hutan kalau kehujanan itu wanginya seperti masakan belum jadi, Mas.
b1 Hmm… daun salam?
s0 Salam, tanah, sama sedikit jahe liar.
b0 Jadi lapar, Pak.
s1 Nah. Makanya ranger musim hujan gemuk-gemuk.
# ngijih | ngijih | u1
s0 Musim hujan begini, jalur di hutan hilang ditutup daun. Saya harus ingat-ingat sendiri.
b0 Nggak takut nyasar?
s0 Saya punya tanda. Pohon miring, belok kiri. Batu mirip Pak Camat, lurus.
b1 Pak Camat tahu?
s1 Beliau pernah ikut jalan. Saya bilang, "Di batu berikutnya, kita… lurus saja, Pak."
# halodo | halodo | u1
s0 Kemarau, Mas. Banteng-banteng turun cari air. Hati-hati kalau lewat padang.
b0 Galak?
s0 Tidak, asal dia duluan. Saya pernah ketemu di jalan sempit. Saling lihat lima menit.
b2 Siapa yang mundur?
s1 Saya. Sambil buka topi. Dia mengangguk, Mas. Saya yakin dia mengangguk.
# mbahrawa | h1-10
s0 Mbah Rawa itu sudah ada sebelum saya datang. Waktu saya baru jadi ranger, dia yang mengetes saya.
b0 Mengetes bagaimana, Pak?
s0 Hari pertama, dia muncul di sebelah perahu. Diam. Saya juga diam. Setengah jam.
b0 Terus dia pergi?
s1 Pergi. Sejak itu saya anggap lulus. Ijazahnya ya ini, masih punya dua kaki.
# tukik1 | h2-10
s0 Mas, dulu saya hafal tanggal tiap penyu naik bertelur. Saya tulis di kalender dapur.
b1 Rajin sekali.
s0 Sampai lupa ulang tahun pernikahan. Di tanggal itu tulisannya "penyu, 112 butir".
b2 Waduh, Pak…
s1 Orang rumah tidak marah. Dia tulis di bawahnya: "Selamat untuk penyunya." Saya tidak berani pulang dua jam.
# muda | h3-10
s0 Waktu muda saya ini pencari kayu, Mas. Bukan penjaga hutan.
b2 Serius, Pak?
s0 Serius. Sampai suatu hari saya duduk di bekas pohon yang saya tebang. Panas. Tidak ada suara.
b0 …
s0 Saya pikir, lho, ini saya yang mematikan suaranya. Besoknya saya melamar jadi penjaga. Sampai sekarang masih mencicil.
# pensiun | h6-10
s0 Beberapa tahun lagi saya pensiun, Mas. Orang tanya, mau ke mana.
b0 Bapak mau ke mana?
s0 Ya ke sini. Cuma nanti bayar karcis.
b1 Hahaha! Masa bayar, Pak?
s1 Harus. Yang jaga nanti anak didik saya. Saya yang ajari dia supaya jangan pilih kasih.
# patroli | patroli | u3 | x
s1 Mas, sejak patroli malam itu, nelayan di sini titip salam. Katanya tidur lebih nyenyak.
b1 Syukurlah. Mbah Rawa sehat?
s0 Sehat. Di muara jauh, lebih luas. Kemarin saya lihat dari teropong, sedang berjemur.
b0 Dia ingat kita, nggak, Pak?
s1 Ingat. Dia membelakangi saya, Mas. Itu sudah pasti sengaja.
# langka | langka | u3
s2 Mas Dambi dapat {ikan}? Wah, itu tandanya airnya masih sehat.
b0 Begitu, Pak?
s0 Ikan seperti itu pilih-pilih rumah. Kalau dia masih mau tinggal, berarti kita belum terlalu nakal.
b1 Aku jadi merasa harus minta izin.
s1 Nah, rasa itu jangan hilang, Mas. Itu kailnya ranger.
# bos | bos | u3
s2 {ikan}, Mas? Saya taruh koran saya dulu. Ini berita yang tidak telat.
b1 Baru kemarin-kemarin, Pak.
s0 Bagaimana rasanya?
b0 Kayak ditarik sama… tempatnya. Bukan cuma ikannya.
s1 Hmm. Sampeyan sudah bicara seperti orang hutan, Mas. Itu pujian.
# pingsan | pingsan | u3
s0 Mas, dengar-dengar sampeyan pingsan. Minum dulu. Bukan kopi, air.
b0 Nggih, Pak.
s0 Di hutan ada aturan: yang paling berbahaya itu bukan buaya. Tapi orang yang bilang "sebentar lagi" terus.
b0 …Aku banget.
s1 Saya juga, Mas. Makanya saya hafal aturannya.
# kunang | malam, h2-10
s0 Mas lihat pohon yang berkedip itu? Kunang-kunang. Mereka kedipnya bisa bersamaan.
b1 Siapa yang memimpin?
s0 Tidak ada. Mereka saling lihat, saling menyesuaikan.
b0 Nggak pernah ribut?
s1 Itulah, Mas. Rapat desa perlu diadakan di bawah pohon ini.
# slmonyet
s0 Monyet di sini mencuri topi pegawai baru. Saya suruh tukar dengan pisang.
b0 Berhasil?
s0 Topinya dikembalikan. Besoknya dia mencuri dua topi.
b1 Wah, pintar dagang.
s1 Sekarang kalau ada pegawai baru, kami kasih helm.
`;
OBR_TXT.liong = `
# mata
kl0 Dambi. Coba lihat dua ikan ini. Mana yang segar?
b0 Yang kiri. Matanya lebih bening.
kl1 Betul. Sekarang lihat saya. Segar tidak?
b2 Ehm… Koh Liong kurang tidur, ya?
kl1 Hahaha! Bagus. Jujur pada ikan, jujur pada orang. Itu syarat kerja dengan saya.
# hotel
kl0 Kemarin ada koki hotel menolak ikan saya. Katanya ekornya kurang simetris.
b1 Ekornya?
kl0 Saya bilang, "Pak, dia berenang, bukan ikut upacara."
b1 Terus diterima?
kl1 Diterima. Dia tertawa. Orang yang masih bisa tertawa, masih bisa ditawar.
# sepatu
kl0 Lihat sepatu saya. Mahal, kulit asli. Tahu kenapa saya pakai ke pasar ikan?
b0 Biar kelihatan berwibawa?
kl0 Supaya saya ingat jalan pelan-pelan. Dulu pakai sandal, saya lari terus. Barang jatuh, orang tersinggung.
b1 Jadi sepatunya rem?
kl1 Rem paling mahal yang pernah saya beli.
# sopir
kl0 Sopir saya itu hafal semua tukang gorengan dari Surabaya sampai Sukabumi.
b1 Hebat!
kl0 Jalannya dia tidak hafal. Kalau saya tanya, "Ini di mana?", jawabnya, "Dekat tahu isi, Koh."
b0 Terus Koh Liong mengerti?
kl1 Sekarang iya. Peta saya isinya gorengan semua.
# hitung
kl0 Kamu tahu bedanya pedagang kecil dan pedagang besar?
b0 Modalnya?
kl0 Bukan. Pedagang kecil menghitung uang malam hari. Pedagang besar menghitung siapa yang belum diberi kabar.
b0 Koh Liong menghitung yang mana?
kl1 Dua-duanya. Makanya saya kurang tidur.
# teh
kl0 Saya dilarang minum kopi. Sekarang teh. Istri saya yang seduh, dibawakan termos.
b0 Enak?
kl0 Pahit. Saya bilang enak.
b1 Jujur pada ikan, jujur pada orang, Koh?
kl1 …Kamu ini cepat belajar. Kepada istri ada pasal tersendiri.
# kalah | h1-10
kl0 Waktu muda saya pernah ditipu. Satu truk ikan, dibayar cek kosong.
b2 Satu truk?!
kl0 Saya duduk di trotoar, menangis. Lalu tukang becak duduk di sebelah saya, kasih separuh nasinya.
b0 …
kl1 Sampai sekarang tukang becak itu dapat ikan tiap Lebaran. Yang menipu saya, sudah saya lupakan namanya.
# ibu | h3-10
kl0 Ibu saya jualan ikan asin. Tangannya bau, bajunya bau. Di sekolah saya malu.
b0 Anak-anak meledek?
kl0 Iya. Suatu hari saya jalan di seberang, pura-pura tidak kenal. Ibu lihat. Ibu juga pura-pura tidak kenal.
b0 …Aduh, Koh.
kl0 Sekarang saya bau ikan tiap hari, Dambi. Saya bangga. Sayang, telat bilangnya.
# anak | h5-10
kl0 Anak saya kuliah desain. Tidak mau ikan. Katanya amis.
b0 Koh Liong kecewa?
kl0 Sedikit. Lalu dia bikinkan saya logo. Gambar ikan. Saya tanya kenapa ikannya senyum.
b1 Jawabnya?
kl1 "Itu Papa kalau pulang bawa durian." Saya cetak di semua peti.
# taichi | h2-10
kl1 Dokter menyuruh saya olahraga. Saya pilih tai chi. Lambat, tidak berkeringat.
b1 Cocok?
kl0 Hari pertama saya jatuh. Gerakannya cuma angkat satu kaki.
b2 Nggak apa-apa?
kl1 Gurunya umur delapan puluh. Dia bilang, "Bagus, jatuhmu pelan." Saya langsung bayar setahun.
# pagi1 | pagi
kl0 Jam segini saya sudah menelepon sebelas restoran. Tujuh minta diskon, tiga minta maaf, satu salah sambung.
b0 Yang salah sambung gimana?
kl0 Bapak-bapak. Kami mengobrol dua puluh menit.
b1 Tentang apa?
kl1 Burung perkutut. Itu telepon terbaik pagi ini.
# hujan1 | hujan | u1
kl0 Hujan. Truk saya pasti telat. Dulu saya marah-marah kalau begini.
b0 Sekarang?
kl0 Sekarang saya hitung. Marah lima belas menit, truknya tetap telat. Jadi saya makan bakso.
b1 Lebih masuk akal.
kl1 Baksonya enak. Truknya malah datang terlalu cepat.
# ngijih | ngijih | u1
kl0 Musim begini ikan laut sedikit, harga naik. Semua orang panik, saya tidak.
b0 Kenapa, Koh?
kl0 Karena saya punya ikan asin. Ibu saya bilang, orang pintar itu menjemur waktu orang lain berpesta.
b1 Ibu Koh Liong hebat.
kl1 Beliau tidak sekolah bisnis. Sekolah bisnis yang seharusnya ke beliau.
# halodo | halodo | u1
kl0 Kemarau bagus untuk menjemur. Kalau kamu punya ikan berlebih, jangan dibuang murah.
b0 Diolah dulu, ya?
kl0 Ikan segar itu lari. Ikan olahan itu duduk menunggu harga yang sopan.
b1 Aku catat, Koh.
kl1 Catat yang rapi. Nasihat saya biasanya ada tagihannya.
# olahan | olah | u1 | x
kl1 Saya dengar kamu sudah bikin olahan sendiri. Saya cium dulu. …Hmm.
b0 Kurang, Koh?
kl0 Saya diam karena ingat dapur rumah saya. Jangan ganggu sebentar.
b0 …
kl1 Sudah. Bagus, Dambi. Jangan berubah terlalu cepat.
# langka | langka | u3
kl2 {ikan}. Telepon saya bunyi terus soal ini. Kamu yang tangkap?
b1 Iya, Koh.
kl0 Kamu tahu apa yang pertama saya tanyakan? Bukan beratnya. Tapi bagaimana kamu memegangnya.
b0 Dari bawah, pelan, nggak kutekan.
kl1 Nah. Itu sebabnya saya datang ke sini, bukan ke orang lain.
# bos | bos | u3
kl2 Kamu mengalahkan {ikan}. Ada tiga juragan menawar cerita itu saja, belum ikannya.
b1 Ceritanya bisa dijual?
kl0 Semua bisa dijual. Tapi yang itu jangan.
b0 Kenapa?
kl1 Simpan untuk orang yang duduk bersamamu, bukan yang membayar. Saya telat tahu soal itu.
# pingsan | pingsan | u3
kl0 Kamu pingsan karena kerja. Saya tidak kagum, Dambi.
b0 Maaf, Koh.
kl0 Umur empat puluh saya roboh di gudang. Waktu bangun, orang pertama yang saya telepon pelanggan. Istri saya duduk di sebelah.
b0 …
kl0 Dia tidak marah. Itu yang paling sakit. Pulang, makan, tidur. Ikan saya bisa menunggu.
# pegawai | pegawai | u1 | x
kl0 Kamu sudah punya pegawai. Gajinya dibayar tepat waktu?
b0 Tepat, Koh. Tiap hari.
kl1 Bagus. Dulu saya pernah telat dua hari. Tidak ada yang protes, tapi sambalnya jadi tidak enak.
b1 Hahaha. Itu cara protes yang halus.
kl1 Sejak itu, kalau sambalnya hambar, saya langsung cek rekening.
# duit | h4-10
kl0 Kalau sudah punya banyak uang, kamu mau apa?
b0 Hmm. Tetap mancing, kayaknya.
kl0 Saya dulu jawab, "Beli gudang." Sudah punya tiga.
b0 Terus sekarang maunya apa?
kl1 Pagi yang tidak ada teleponnya. Ternyata itu gratis, tapi tidak dijual di mana-mana.
# nawarikan | h1-8
kl0 Coba jual sesuatu ke saya. Apa saja. Latihan.
b0 Ehm… ini batu, Koh. Batunya bagus.
kl0 Kenapa saya butuh batu?
b1 Buat ganjal pintu gudang. Biar Koh Liong nggak usah bolak-balik buka.
kl1 …Berapa? Serius, pintu gudang saya memang menutup terus.
`;
OBR_TXT.yuni = `
# namaikan
yn1 Mas! Aku kasih nama ikan-ikan di dekat dermaga. Yang belang itu Bu Kepsek.
b1 Kenapa Bu Kepsek?
yn0 Soalnya kalau dia lewat, yang lain langsung rapi.
b0 Kalau yang kecil di belakang?
yn1 Itu aku. Selalu telat.
# gurita
yn2 Mas tahu nggak, gurita punya tiga jantung!
b1 Tiga? Banyak banget.
yn0 Terus kalau dia patah hati gimana, ya? Satu-satu atau bareng?
b2 …Mas belum pernah kepikiran.
yn1 Nah. Makanya dunia butuh ahli biologi laut, Mas.
# pr
yn0 PR-ku disuruh mengarang "Liburan ke Rumah Nenek". Padahal Nenek tinggal di rumahku.
b1 Terus kamu tulis apa?
yn0 "Aku berangkat dari kamar. Perjalanan empat langkah. Nenek sehat."
b1 Hahaha! Dapat nilai berapa?
yn1 Delapan puluh! Kata Bu Guru, jujur dan hemat.
# keong
yn0 Aku balapan keong sama Danu. Keongku namanya Kilat.
b0 Menang?
yn0 Belum selesai, Mas.
b2 Mulainya kapan?
yn1 Kemarin.
# bapak1
yn0 Bapak kalau pulang melaut, yang dicari pertama aku, baru Ibu, baru kopi.
b1 Kamu nomor satu, dong.
yn0 Tapi kalau aku belum mandi, aku jadi nomor empat.
b0 Nomor empatnya setelah apa?
yn1 Setelah ember.
# cita
yn1 Kalau sudah jadi ahli biologi laut, aku mau punya kapal kaca. Lantainya kaca semua!
b1 Wah, biar bisa lihat ikan, ya.
yn0 Iya. Tapi aku baru sadar, ikannya juga bisa lihat aku.
b0 Terus kenapa?
yn2 Aku harus pakai celana yang bagus terus, Mas.
# hiu
yn0 Temanku takut hiu. Kubilang, hiu lebih takut sama kita.
b0 Dia percaya?
yn0 Nggak. Terus kubilang, tiap tahun lebih banyak orang luka karena buah kelapa.
b1 Dia jadi tenang?
yn1 Sekarang dia takut kelapa juga. Pulang sekolah jalannya zig-zag.
# hujan1 | hujan | u1
yn0 Mas, kalau hujan, ikan kehujanan nggak?
b0 Hmm. Mereka kan sudah basah.
yn0 Iya, tapi di atapnya berisik, dong.
b1 Jadi mungkin mereka susah tidur siang.
yn1 Kasihan. Nanti kubilang ke Bu Kepsek, hari ini libur.
# ngijih | ngijih | u1
yn0 Bapak nggak melaut kalau ombaknya tinggi. Jadi di rumah terus.
b1 Kamu senang?
yn1 Senang! Tapi Bapak bingung kalau di darat. Kemarin genteng dibetulkan, terus radio, terus sepedaku.
b0 Sepedamu rusak?
yn0 Nggak. Sekarang iya.
# halodo | halodo | u1
yn1 Airnya bening banget, Mas! Dari dermaga kelihatan sampai bawah!
b0 Kelihatan apa saja?
yn0 Ikan, karang, sandal Pak RT, sama sendok Ibu yang katanya hilang dicuri kucing.
b2 Kamu yang menjatuhkan?
yn2 …Kucingnya baik, Mas. Jangan dimarahi.
# gambar | h1-10
yn0 Aku lagi gambar paus. Tapi kertasnya kurang.
b0 Kurang besar?
yn0 Iya. Kusambung tiga. Baru sampai perut.
b1 Mau kubelikan kertas lagi?
yn1 Nggak usah! Aku gambar paus yang lagi belok.
# ibu | h2-10
yn0 Ibu kalau Bapak telat pulang, nyapu terus. Padahal sudah bersih.
b0 Kamu ikut khawatir?
yn0 Aku pura-pura belajar. Halamannya nggak kubalik-balik.
b0 …Terus kalau Bapak pulang?
yn1 Ibu marah karena kakinya kotor. Aku tahu itu bukan marah, Mas.
# takutgelap | h3-10
yn0 Mas, di laut dalam itu gelap banget. Tapi ada ikan yang punya lampu sendiri.
b1 Ikan lentera, ya?
yn0 Iya. Kupikir, dia nggak nunggu ada yang nyalakan lampu. Dia saja yang nyala.
b0 Kamu suka itu?
yn1 Aku tulis di buku. Buat kalau aku takut ulangan.
# profesor | h4-10
yn1 Perkenalkan, Mas. Ini kartu namaku. "Prof. Yuni. Ahli Ikan dan Sebagian Kepiting."
b1 Kenapa cuma sebagian kepiting?
yn0 Yang kecil aku berani. Yang besar belum kenalan.
b0 Boleh kusimpan kartunya?
yn1 Boleh! Tapi kalau pindah kantor nanti kuganti, ya. Sekarang alamatnya masih "bawah pohon ketapang".
# surat | h5-10
yn0 Aku kirim surat ke kampus yang ada jurusan lautnya. Tanya boleh daftar umur berapa.
b2 Kamu kirim sendiri?
yn0 Pakai perangko Bapak. Kutulis rapi. Kulampirkan gambar cakalang.
b0 Sudah dibalas?
yn1 Sudah! "Kami tunggu sembilan tahun lagi." Aku tempel di atas kasur.
# ajik
yn0 Kata Mas Ajik, karang itu hewan. Kukira batu.
b1 Banyak yang kira begitu.
yn0 Berarti dulu aku pernah minta maaf ke batu yang benar.
b0 Maksudnya?
yn1 Waktu kakiku kesandung. Aku bilang, "Maaf, ya, Tu." Ternyata sudah sopan dari dulu.
# penyu
yn1 Mas, aku bisa menirukan penyu bertelur. Mau lihat?
b1 Boleh.
yn0 …
b0 Kok diam saja?
yn0 Mereka memang begitu, Mas. Dua jam. Ini baru pembukaan.
# teman | h2-9
yn0 Teman sebangkuku pindah ke kota. Katanya di sana lautnya nggak kelihatan.
b0 Kamu sedih?
yn0 Sedikit. Kukirim botol isi pasir sama air laut. Ditutup rapat.
b1 Dia senang?
yn1 Katanya kalau kangen, botolnya digoyang-goyang. Jadi ada ombaknya.
# dambikecil | h1-8
yn0 Mas waktu kecil pintar, nggak?
b0 Biasa saja. Mas sering melamun.
yn1 Aku juga! Kata Bu Guru, badanku di kelas, kepalaku di Sempu.
b1 Kepalamu ngapain di Sempu?
yn0 Lihat-lihat. Nggak ngambil apa-apa kok. Kan cagar alam.
# langka | langka | u3
yn2 MAS DAPAT {ikan}?! Tunggu! Jangan cerita dulu! Bukuku!
b1 Oke, Mas tunggu.
yn0 Sudah. Pertanyaan satu: matanya warna apa?
b0 Ehm… Mas lupa lihat.
yn0 Mas! Lain kali kenalan dulu, baru difoto!
# bos | bos | u3
yn2 Mas ketemu {ikan}?! Besar mana sama rumahku?
b1 Nggak sebesar rumah, Yun.
yn0 Sama kapal Bapak?
b0 Lebih kecil. Tapi waktu dia marah, rasanya lebih besar.
yn1 Aku gambar sesuai rasanya saja, ya. Dua lembar. Eh, empat.
# pingsan | pingsan | u3
yn0 Mas pingsan, ya? Kata Ibu, Mas kurang makan.
b0 Iya. Mas ceroboh.
yn0 Lumba-lumba kalau temannya lemas, diangkat rame-rame ke atas biar bisa napas.
b1 Mas nggak punya lumba-lumba.
yn1 Punya, kok. Aku, Bapak, Ibu, Mas Ajik. Aku yang pegang ekornya.
# habisS | habisS, L_situ | u2
yn0 Mas kemarin lihat festival rakit di danau, ya? Ada yang bentuknya hiu, nggak?
b0 Nggak ada, Yun.
yn0 Hmm. Berarti masih kosong posisinya.
b1 Kamu mau bikin?
yn1 Kalau aku sudah besar. Hiunya harus benar, Mas. Insangnya lima.
# lumba | pagi
yn1 Mas! Tadi pagi ada lumba-lumba! Tujuh!
b1 Wah, Mas ketinggalan.
yn0 Yang satu lompatnya jelek. Jatuhnya nyamping.
b0 Mungkin masih belajar.
yn1 Aku tepuk tangan paling keras buat yang itu.
`;
OBR_TXT.ajik = `
# sandal
aj0 Mas, hari ini sampah paling banyak apa, coba tebak.
b0 Plastik?
aj0 Sandal. Sebelas. Semuanya sebelah kiri.
b2 Yang kanan ke mana?
aj1 Itu misteri terbesar laut selatan, Mas. Kalah Segitiga Bermuda.
# kuota
aj0 Tadi ada rombongan marah karena kuotanya penuh. Katanya sudah jauh-jauh dari kota.
b0 Terus gimana?
aj0 Saya ajak duduk, saya kasih kelapa, saya ceritakan soal karang. Setengah jam.
b0 Jadi tenang?
aj1 Malah minta didaftarkan jadi relawan. Dua orang. Yang paling keras marahnya.
# ukulele
aj1 Saya bikin lagu buat pantai ini, Mas. Liriknya baru satu baris.
b0 Apa barisnya?
aj1 "Jangan buang puntung di pasiiir…"
b1 Itu lagu atau pengumuman?
aj1 Kalau dinyanyikan, orang senyum. Kalau diteriakkan, orang cemberut. Isinya sama, lho.
# nama
aj0 Ada turis tanya, "Mas, kenapa namanya Tiga Warna? Saya lihat cuma dua."
b0 Mas jawab apa?
aj0 Saya suruh tunggu mataharinya keluar. Sepuluh menit. Muncul.
b1 Warna ketiganya?
aj1 Iya. Dia diam lama. Terus bilang, "Saya biasanya nggak nunggu sepuluh menit buat apa pun, Mas."
# dulu | h1-10
aj0 Waktu saya kecil, pantai ini gundul, Mas. Bakaunya habis, karangnya putih, mati.
b2 Serius? Sekarang bagus begini.
aj0 Warga yang tanam. Bapak-bapak, ibu-ibu. Banyak yang bilang percuma.
b0 Terus kenapa diteruskan?
aj1 Pak RT bilang, "Kalau percuma, setidaknya kita sudah piknik bareng." Ternyata nggak percuma.
# ngebom | h3-10
aj0 Mas, saya mau cerita jujur. Dulu waktu remaja, saya pernah ikut orang cari ikan pakai bahan peledak.
b2 Mas Ajik?
aj0 Sekali. Ikannya banyak. Terus airnya jernih lagi, dan saya lihat ke bawah.
b0 …
aj0 Sepi, Mas. Sampai sekarang saya masih mendengar sepinya. Makanya saya di sini tiap hari.
# karang1
aj0 Karang yang itu saya tanam lima tahun lalu. Waktu itu sekecil jempol.
b0 Sekarang?
aj1 Sekarang sekepal. Saya kasih nama Gatot.
b1 Gatotnya lambat juga, ya.
aj1 Lambat, tapi belum pernah bolos. Saya saja pernah.
# nenek
aj0 Kemarin ada nenek umur tujuh puluh tahun ikut snorkeling.
b2 Wah, kuat?
aj0 Saya dampingi, deg-degan. Dia santai. Malah tangan saya yang dia tepuk-tepuk.
b1 Terus bilang apa?
aj1 "Tenang, Le. Mbah dulu anak pantai." Lalu dia menyelam. Saya yang ketinggalan.
# monyet
aj0 Hati-hati sama bekal, Mas. Ada monyet yang sudah bisa buka ritsleting.
b1 Pintar sekali.
aj0 Kemarin dia buka tas, ambil roti, terus tasnya ditutup lagi.
b0 Ditutup lagi?
aj1 Rapi. Sopan. Saya bingung harus marah bagian mananya.
# pagi1 | pagi
aj1 Pagi, Mas! Saya baru keliling. Ada jejak penyu baru semalam!
b1 Bertelur?
aj0 Jejaknya naik, muter dua kali, terus turun lagi.
b0 Nggak jadi?
aj1 Mungkin survei lokasi dulu. Ibu-ibu kan begitu.
# malam1 | malam
aj0 Kalau malam lampu pos saya redupkan, Mas. Penyu bingung kalau ada lampu terang.
b0 Dikira bulan, ya?
aj0 Iya. Tukik jalan ke arah cahaya. Dulu banyak yang malah jalan ke warung.
b2 Kasihan…
aj1 Sekarang warungnya ikut redup. Kopinya sama saja enaknya, malah lebih syahdu.
# hujan1 | hujan | u1
aj0 Hujan begini air laut keruh, Mas. Snorkeling-nya libur.
b0 Mas Ajik ikut libur?
aj0 Saya jaga pos. Menulis laporan. Kalimat pertamanya: "Hari ini hujan."
b1 Kalimat keduanya?
aj1 Masih saya pikirkan dari jam sembilan.
# ngijih | ngijih | u1
aj0 Musim begini sampah datang dari muara, Mas. Kiriman dari kota-kota di atas.
b0 Banyak?
aj0 Kemarin ada kulkas.
b2 KULKAS?
aj1 Isinya kepiting. Betah. Saya sampai sungkan mau mengangkut rumahnya.
# halodo | halodo | u1
aj1 Airnya lagi bening-beningnya! Kelihatan sampai lima belas meter.
b1 Berarti ramai, dong?
aj0 Ramai. Saya sampai hafal kalimat ini: "Karangnya jangan diinjak, Kak, karangnya jangan diinjak."
b0 Capek, ya?
aj1 Semalam saya mengigau begitu. Ibu saya loncat dari lantai.
# gaji | h2-10
aj0 Teman saya kerja di pabrik, gajinya dua kali saya. Dia sering tanya kenapa saya betah.
b0 Mas jawab apa?
aj0 Saya ajak ke sini sekali. Dia duduk di pasir sampai sore, nggak ngomong.
b0 Terus nggak tanya lagi?
aj1 Masih. Tapi sekarang tanyanya sambil bawa sleeping bag.
# yuni | h1-10
aj1 Dik Yuni kemarin mengoreksi papan informasi saya, Mas.
b1 Salah apa?
aj0 Saya tulis "ikan badut". Dia tambahkan pakai pensil: "yang jantan bisa jadi betina".
b2 Itu benar?
aj1 Benar! Saya cek di buku. Sekarang papannya kami tulis berdua, ada tanda tangan "Prof. Yuni".
# sempu | h3-10
aj0 Banyak yang minta diantar ke Sempu, Mas. Dibayar mahal.
b0 Itu cagar alam, kan?
aj0 Iya. Ada yang bilang, "Sekali saja, Mas, nggak ada yang tahu."
b0 Terus?
aj0 Saya bilang, "Saya tahu, Pak." Pendek saja. Susah ngomongnya, tapi habis itu tidur saya nyenyak.
# lelah | h5-10
aj0 Kadang saya capek, Mas. Hari ini dipungut, besok ada lagi.
b0 Pernah mau berhenti?
aj0 Pernah. Terus ada anak kecil lewat, memungut satu bungkus, tanpa disuruh, tanpa lihat siapa-siapa.
b0 Kecil, ya.
aj1 Kecil. Karang juga tumbuhnya segitu.
# langka | langka | u3
aj2 {ikan}? Mas Dambi dapat itu? Saya senang sekaligus mau tanya satu hal.
b0 Apa, Mas?
aj0 Yang kecil-kecilnya dilepas, kan?
b1 Dilepas. Selalu.
aj1 Nah! Kalau begitu saya ikut bangga sepenuhnya. Tadi baru delapan puluh persen.
# bos | bos | u3
aj2 Mas ketemu {ikan}! Saya mau catat. Di mana, jam berapa, airnya bagaimana?
b1 Kayak lapor ke pos, Mas.
aj0 Hewan setua itu saksi sejarah. Dia sudah ada waktu saya belum bisa baca.
b0 Aku merasa kecil waktu melihatnya.
aj1 Itu perasaan yang benar, Mas. Kalau semua orang merasa begitu, pekerjaan saya selesai.
# pingsan | pingsan | u3
aj0 Mas, saya dengar Mas pingsan. Di pantai, aturan saya sederhana: topi, air, teman.
b0 Waktu itu aku nggak punya ketiganya.
aj0 Yang paling penting yang terakhir. Topi sama air bisa dipinjam dari dia.
b1 Oke. Kalau capek, aku ke pos.
aj1 Kursinya sudah saya sediakan. Yang satu kakinya goyang, pilih yang satunya.
# tiga | L_tiga | u1 | x
aj1 Mas sudah menyelam di Tiga Warna, ya? Bagaimana?
b1 Aku nggak bisa menjelaskan. Kayak masuk rumah orang yang bagus banget.
aj1 Nah! Persis! Lepas sandal, jangan pegang-pegang, pamit kalau pulang.
b0 Penghuninya nggak terganggu?
aj1 Ada ikan kakatua yang ikut mengantar Mas ke pintu, saya lihat.
# sbkelapa
aj0 Mas, kelapa muda itu jangan dibuka di bawah pohonnya.
b0 Kenapa?
aj0 Temannya lihat.
b1 …Mas Ajik.
aj1 Hahaha! Tapi serius, jangan. Kemarin jatuh satu, pas di helm saya. Helmnya belum saya pakai, untung kepalanya juga tidak di situ.
`;
OBR_TXT.jaka = `
# intro
jk1 Halo, Sobat Ngaprak, kembali lagi bersama Jaka… Eh, Jang! Masuk frame, dong!
b2 Lagi rekam, Kang?
jk0 Dari tadi. Ini pembukaan yang ke dua belas. Yang kesebelas dirusak bebek.
b1 Bebeknya masuk frame?
jk1 Masuk, duduk, nggak mau keluar. Penonton malah minta bebeknya jadi pembawa acara.
# ransel
jk0 Jang, rahasia ransel ringan: bawa yang perlu, tinggalkan yang "siapa tahu".
b0 Ransel Akang ringan, dong?
jk0 …Angkat saja sendiri.
b2 Berat banget! Isinya apa?
jk1 "Siapa tahu" semua, Jang. Siapa tahu hujan, siapa tahu lapar, siapa tahu ada undangan nikah.
# kaoskaki
jk0 Ilmu penting yang nggak ada di video Akang: kaos kaki kering.
b0 Sepenting itu?
jk0 Peta hilang, masih bisa tanya. Makanan habis, masih bisa minta. Kaos kaki basah, persahabatan bisa putus.
b1 Pernah kejadian?
jk1 Gunung Ciremai, pos lima. Enam orang, kaos kaki kering tinggal satu. Kami gantian, sejam-sejam.
# dengkur | malam
jk0 Jang, Akang minta maaf duluan. Malam ini kemungkinan ada suara dari tenda Akang.
b1 Mendengkur, ya?
jk0 Dulu rombongan sebelah sampai bikin laporan ada babi hutan.
b2 Hahaha! Terus?
jk1 Petugas datang bawa senter. Akang ikut cari. Sejam kami keliling, nggak ketemu-ketemu.
# semut
jk0 Jang, kemarin Akang taruh gula di luar tenda. Paginya ada jalan tol semut.
b0 Diusir?
jk0 Akang rekam. Tiga jam. Pakai narasi kayak film dokumenter.
b1 Banyak yang nonton?
jk1 Lebih banyak dari video gunung Akang. Sakit hati sedikit, tapi ya sudah.
# lagu
jk1 Kalau nanjak, Akang nyanyi. Lagunya harus yang lambat.
b0 Kenapa yang lambat?
jk0 Pernah Akang nyanyi lagu cepat. Kaki ikut cepat. Sampai pos dua, napas Akang masih di pos satu.
b1 Lagu lambatnya apa?
jk1 "Nina Bobo". Seregu hampir tidur sambil jalan.
# nyasar | h1-10
jk0 Akang pernah nyasar dua hari, Jang. Di gunung yang sudah didaki delapan kali.
b2 Kok bisa?
jk0 Karena merasa hafal. Nggak lihat tanda, nggak tanya orang.
b0 Terus ketemu jalannya gimana?
jk1 Ketemu nenek cari kayu bakar. Beliau tanya, "Lagi apa, Jang?" Akang jawab, "Jalan-jalan, Mbah." Gengsi dibawa mati.
# puncak | h2-10
jk0 Dulu Akang kejar puncak terus. Sampai atas, foto, turun. Yang penting sampai.
b0 Sekarang nggak?
jk0 Suatu hari teman Akang kakinya sakit di pos tiga. Kami berhenti, masak mi, cerita sampai sore. Nggak jadi ke puncak.
b0 Kecewa?
jk1 Dari dua puluh pendakian, itu yang paling Akang ingat, Jang.
# bapak | h4-10
jk0 Bapak Akang dulu bilang, "Ngapain naik gunung? Ujung-ujungnya turun lagi."
b1 Masuk akal juga, sih.
jk0 Akang bikin video pertama buat jawab itu. Akang kirim ke Bapak.
b0 Kata Bapak?
jk1 "Suaranya kecil." Terus beliau tonton sampai habis. Tiga kali. Ibu yang cerita.
# penonton | h3-10
jk0 Ada komentar masuk, Jang. "Kang, saya sakit, nggak bisa ke mana-mana. Tapi tiap malam saya ikut Akang kemah."
b0 …
jk0 Akang baca itu di dalam tenda. Lama.
b0 Akang balas apa?
jk1 "Besok kita ke danau, ya. Saya yang bawa kopinya." Terus Akang seduh dua gelas.
# anaklapar
jk1 Jang, ujian kemah. Korek basah, kayu lembap, perut lapar. Apa yang dilakukan?
b0 Cari getah pinus? Serut kayunya?
jk0 Bagus. Kalau masih gagal?
b0 Ehm… tiup lebih sabar?
jk1 Salah. Datangi tenda sebelah, bilang, "Wah, wanginya enak." Seratus persen berhasil.
# pagi1 | pagi
jk1 Bangun pagi di tenda itu ada tiga tahap, Jang. Dengar burung, kedinginan, menyesal nggak bawa selimut dua.
b1 Aku berhenti di tahap dua.
jk0 Tahap empat baru enak. Buka ritsleting, kena matahari.
b0 Tahap lima?
jk1 Masuk lagi. Lima menit. Yang jadi satu jam.
# hujan1 | hujan | u1
jk0 Sssst. Dengar, Jang. Hujan di flysheet. Dulu Akang rekam ini satu jam, Akang unggah.
b0 Videonya cuma hujan?
jk0 Cuma hujan. Sama Akang bersin di menit dua puluh.
b1 Ada yang protes?
jk1 Ada yang bilang, "Saya selalu kebangun pas bersinnya." Ternyata mereka pakai buat tidur!
# hujan2 | hujan | u1
jk1 Hujan begini waktunya cek ilmu, Jang. Parit, pasak, tali.
b0 Punya Akang aman?
jk0 Aman. Yang bocor cuma satu titik.
b0 Di mana?
jk1 Di atas bantal. Jadi bantalnya Akang pindah, kepalanya ikut. Kakinya sekarang di luar.
# ngijih | ngijih | u1
jk0 Musim hujan banyak pendaki libur. Akang malah senang, Jang. Sepi.
b0 Nggak bahaya?
jk0 Yang tinggi Akang tinggalkan dulu. Cari yang rendah, yang dekat danau begini.
b1 Jadi pekemah santai.
jk1 Umur nggak bohong, Jang. Lutut Akang sudah punya pendapat sendiri.
# halodo | halodo | u1
jk0 Kemarau gini apinya jangan ditinggal, Jang. Sebentar pun jangan.
b0 Siap, Kang.
jk0 Akang pernah lihat bukit terbakar. Dari puntung sekecil ini. Kami padamkan pakai ranting, semalaman.
b0 …Bukitnya sekarang?
jk1 Sudah hijau lagi. Tujuh tahun. Akang tengok tiap tahun, kayak nengok anak.
# makan
jk1 Resep andalan Akang: mi rebus, ikan asin, sama rasa lapar.
b1 Rasa lapar masuk resep?
jk0 Itu bumbu utamanya. Di rumah Akang masak resep yang sama, rasanya biasa saja.
b0 Kurang lapar?
jk1 Kurang nanjak. Sekarang kalau mau makan enak, Akang naik-turun tangga dulu.
# alat
jk0 Ada yang tanya, "Kang, tenda yang bagus merek apa?"
b0 Akang jawab apa?
jk0 "Yang kamu pakai." Tenda mahal di gudang kalah sama terpal bolong di tepi danau.
b1 Bagus, Kang. Itu masuk video?
jk1 Masuk. Sponsor tendanya langsung menelepon. Bukan marah. Nangis.
# buddy | h6-10
jk0 Jang, kalau suatu hari Akang nggak kuat naik lagi, Akang mau buka warung kopi di kaki gunung.
b0 Vlognya gimana?
jk0 Tetap. Akang rekam orang-orang yang pulang. Mukanya itu, Jang. Kotor, capek, bahagia.
b1 Aku bakal mampir.
jk1 Harus. Kursi dekat tungku sudah Akang kasih nama kamu. Warungnya saja yang belum ada.
# teh | L_teh | u1
jk1 Kebun teh di atas sudah kamu datangi, Jang? Akang rekam kabutnya kemarin.
b1 Bagus, kan, Kang?
jk0 Bagus. Kabutnya, maksudnya. Kebun tehnya nggak kelihatan sama sekali.
b2 Terus videonya?
jk1 Judulnya "Percayalah, Ada Kebun Teh di Sini".
# langka | langka | u3
jk2 JANG! {ikan}?! Kenapa nggak panggil Akang? Itu bisa jadi episode spesial!
b1 Waktu itu cuma ada aku sama kodok.
jk0 Kodoknya mau diwawancarai, nggak?
b1 Kayaknya sibuk.
jk1 Ya sudah, kamu saja. Ceritakan, tapi tangannya yang lebar. Penonton suka tangan lebar.
# bos | bos | u3
jk2 {ikan}, Jang… Akang sudah dua puluh tahun dengar cerita itu di api unggun.
b0 Sekarang Akang bisa bilang ceritanya benar.
jk0 Hmm. Ada yang sedih juga, ya. Kalau legenda sudah ketemu, kita cerita apa lagi?
b0 Cerita waktu senar hampir putus?
jk1 NAH! Itu lebih bagus! Duduk, Jang, Akang ambil kopi dulu. Jangan mulai tanpa Akang!
# pingsan | pingsan | u3
jk0 Jang, dengar Akang. Akang dengar kamu pingsan.
b0 Aku kurang istirahat, Kang.
jk0 Di gunung, kecepatan rombongan itu kecepatan orang paling lelah. Bukan yang paling kuat.
b0 Kalau jalannya sendirian?
jk0 Sama, Jang. Ikuti bagian dirimu yang paling lelah. Jangan ditinggal.
# besokS | besokS | u2
jk1 Besok Festival Situ! Akang mau siaran langsung. Pertama kalinya, Jang!
b1 Siap, Kang?
jk0 Sudah latihan. Siaran ke Ibu. Kata Ibu, yang kelihatan cuma hidung.
b1 Kameranya kebalik?
jk1 Kebalik. Tapi Ibu senang, katanya hidung Akang sehat.
# habisS | habisS | u2
jk1 Siaran Akang semalam ditonton seribu orang, Jang! SERIBU!
b2 Wah! Selamat, Kang!
jk0 Pas lampion naik, Akang lupa ngomong. Dua menit diam.
b0 Mereka pergi?
jk1 Nggak ada yang pergi. Semuanya ikut diam. Itu siaran terbaik Akang.
# olahkata
jk0 Jang, suara Akang aneh nggak kalau direkam?
b0 Ehm… sedikit lebih tinggi.
jk2 Nah! Akang juga kaget! Selama ini Akang kira suara Akang berat, berwibawa.
b1 Aslinya kayak…?
jk1 Kayak tukang cilok semangat. Ya sudah. Cilok kan disukai semua orang.
`;
OBR_TXT.ade = `
# topi
ad0 Dam, lihat topi saya. Ada yang beda?
b0 Hmm… lebih pudar?
ad1 Ini topi keberuntungan. Belum dicuci sejak juara pertama.
b2 Tiga tahun nggak dicuci?
ad1 Ibu saya pernah mau cuci. Saya tidur sambil pakai.
# umpan1
ad0 Semalam saya bikin adonan umpan di dapur. Wangi pandan, susu, sedikit vanila.
b1 Enak banget kedengarannya.
ad0 Bapak saya juga bilang begitu. Beliau makan dua.
b2 DIMAKAN?
ad1 Katanya kurang manis. Ikan belum pernah protes begitu.
# duduk
ad0 Posisi duduk itu penting, Dam. Punggung lurus, kaki kiri di depan, joran empat puluh lima derajat.
b0 Biar tarikannya pas?
ad0 Biar kelihatan jago.
b1 Ada gunanya?
ad1 Lawan jadi gugup. Ikan nggak lihat, tapi lawan lihat.
# pakhaji
ad1 Pak Haji Darsa itu ingatannya luar biasa, Dam. Beliau hafal semua ikan di kolam.
b0 Semuanya?
ad0 "Yang itu si Buntet, beli tahun lalu." "Yang itu anaknya si Buntet."
b1 Keluarga besar, ya.
ad1 Kalau ada yang dapat si Buntet, Pak Haji menimbangnya sambil bilang, "Sehat, Tet?"
# kesemutan
ad0 Tadi saya duduk tiga jam, nggak bergerak. Fokus total.
b1 Dapat banyak?
ad0 Pas ikannya makan, kaki saya kesemutan. Saya berdiri, langsung jatuh.
b2 Ikannya lepas?
ad1 Ikannya saya peluk, Dam. Di kolam. Basah semua, tapi sah.
# kerja | h1-10
ad0 Orang sering tanya, "Ade, kerjamu apa, sih? Mancing terus."
b0 Kang Ade jawab apa?
ad0 Saya servis pompa air, tiap malam habis dari kolam. Tapi kalau saya bilang begitu, orang kecewa.
b1 Kenapa kecewa?
ad1 Mereka maunya saya jawab "juara". Ya sudah, saya jawab, "Juara. Pompanya juga saya servis."
# ikancurhat
ad0 Dam, pernah ngobrol sama ikan?
b1 Pernah. Kalau lagi sepi.
ad0 Saya sering. Saya bilang, "Ayo dong, sekali saja." Kalau malam Minggu saya bilang, "Tolong, ya, Pak."
b1 Pakai "Pak"?
ad1 Yang besar biasanya lebih tua dari saya, Dam. Harus sopan.
# adik | h1-10
ad0 Adik saya ikut mancing kemarin. Umur delapan. Pertama kali.
b1 Senang dia?
ad0 Lima menit dapat babon. LIMA MENIT. Saya dari pagi baru dapat dua.
b1 Pakai umpan apa?
ad0 Roti. Bekas gigitan.
# kalah1 | h2-10
ad0 Lomba pertama saya dulu, saya dapat nol, Dam. Nol ekor.
b2 Kang Ade? Nol?
ad0 Semua orang pulang bawa ikan. Saya pulang bawa kursi.
b0 Terus kenapa nggak berhenti?
ad1 Kata Pak Haji, "Ikannya belum kenal kamu. Datang lagi." Ya saya datang. Tiap minggu. Kenalan.
# grogi | h3-10
ad0 Saya kasih tahu rahasia. Sebelum lomba, saya selalu sakit perut.
b2 Juara tiga tahun masih grogi?
ad0 Masih. Malah kalau nggak sakit perut, saya khawatir. Kayak ada yang ketinggalan.
b1 Jadi sakit perutnya jimat?
ad1 Iya. Makanya toilet kolam itu, Dam, saya yang paling rajin nyumbang sabun.
# bapak | h5-10
ad0 Bapak saya dulu pemancing juga. Nggak pernah juara. Nggak pernah kesal juga.
b0 Kok bisa santai?
ad0 Saya tanya juga. Kata beliau, "Bapak ke sini buat duduk di sebelah kamu."
b0 …
ad1 Sekarang kursi sebelah saya sengaja saya kosongkan. Kamu boleh duduk di situ, Dam.
# curang | h2-10
ad0 Pernah ada yang nawarin saya curang. Ikannya diberi pemberat.
b2 Terus?
ad0 Saya tanya, "Terus nanti saya cerita ke orang gimana?"
b0 Dia jawab apa?
ad1 Bengong. Menang itu enaknya pas diceritakan, Dam. Kalau nggak bisa diceritakan, buat apa.
# sabtu | sabtu | u1
ad1 Besok lomba, Dam! Malam ini saya nggak bakal tidur.
b0 Harusnya istirahat, Kang.
ad0 Sudah dicoba. Tiap merem, pelampungnya goyang.
b1 Pelampung di mimpi?
ad1 Iya, dan tiap saya sentak, yang ketarik selimut adik saya.
# seninlomba | senin | u1
ad0 Hari setelah lomba itu sepi, ya. Tenda sudah dilipat, orang sudah pulang.
b0 Kang Ade malah masih di sini.
ad0 Saya suka lihat kolamnya tenang lagi. Ikannya juga kelihatan lega.
b1 Mereka libur.
ad1 Enam hari kerja santai, sehari dikejar-kejar. Mirip saya, kebalikannya.
# hujan1 | hujan | u1
ad0 Hujan begini ikan kolam naik ke atas, Dam. Airnya jadi segar.
b0 Berarti bagus buat mancing?
ad0 Bagus buat ikannya. Buat kita, bagus buat masuk angin.
b1 Jadi pulang?
ad1 Siapa yang bilang pulang? Saya bawa minyak kayu putih dua botol!
# ngijih | ngijih | u1
ad0 Pinggir kolam licin. Kemarin Pak Haji terpeleset, tapi nggak jatuh.
b0 Syukurlah.
ad0 Beliau meluncur, Dam. Dari lapak satu sampai lapak empat. Sarungnya berkibar.
b2 Terus?
ad1 Semua tepuk tangan. Beliau bilang, "Kolamnya masih berfungsi," terus jalan lagi.
# halodo | halodo | u1
ad0 Panas begini ikan malas makan. Mereka ngadem di dasar, pura-pura jadi lumpur.
b0 Strateginya apa?
ad0 Umpan taruh di dasar, diam, jangan digoyang. Terus kita juga ngadem.
b1 Jadi dua-duanya pura-pura?
ad1 Yang duluan nggak tahan, kalah.
# belajar | h1-7
ad0 Kamu tahu kenapa saya suka kamu ikut lomba, Dam?
b0 Karena gampang dikalahkan?
ad1 Hahaha! Awalnya iya! Terus saya lihat kamu mencatat. Umpan apa, jam berapa, angin dari mana.
b1 Kebiasaan kantor, Kang.
ad0 Nah, sekarang saya jadi ikut mencatat. Tulisannya jelek, yang penting lawan nggak bisa baca.
# juara | juara | u3 | x
ad2 Dam. Jadi juara di kolam saya. Gimana rasanya?
b1 Tanganku masih gemetar, Kang.
ad0 Simpan rasa itu. Yang kedua nggak akan sama. Yang ketiga sudah ada yang nungguin kamu jatuh.
b0 Siapa yang nungguin?
ad1 Saya. Sambil bawa kopi. Kalau kamu jatuh, saya yang duluan ngakak, duluan bantu juga.
# akbar | akbar | u3 | x
ad1 Juara Malang Raya, Dam! Saya masih suka bangun malam, terus senyum ke tembok.
b1 Kita berdua, Kang.
ad0 Pak Haji memajang fotonya di warung. Paling tengah. Foto cucunya digeser.
b2 Kasihan cucunya.
ad1 Cucunya yang minta. Katanya biar bisa bilang ke teman-teman, "Itu tetangga aku."
# langka | langka | u3
ad2 {ikan}?! Di alam bebas? Dam, di kolam mana ada yang begitu!
b1 Mau ikut kapan-kapan?
ad0 Saya ini pemancing kolam. Kalau airnya nggak ada pagarnya, saya bingung mulai dari mana.
b0 Mulai dari duduk di sebelahku.
ad1 …Boleh. Tapi bawa kursi saya sendiri, ya. Yang ada tempat gelasnya.
# bos | bos | u3
ad2 Jadi kamu yang dapat {ikan}. Pantas Pak Haji dari tadi bengong.
b1 Beliau dengar dari siapa?
ad0 Dari angin, katanya. Terus beliau tanya, "Ikannya muat nggak, ya, di kolam saya?"
b2 Jangan, Kang! Habis semua nanti si Buntet!
ad1 Saya juga bilang begitu. Beliau langsung pucat.
# pingsan | pingsan | u3
ad0 Dam, kata orang kamu pingsan? Kamu itu atlet, lho. Atlet harus jaga badan.
b1 Atlet apa?
ad0 Atlet duduk. Jangan ketawa. Duduk delapan jam itu butuh stamina.
b0 Oke. Latihannya gimana?
ad1 Makan, tidur, terus duduk. Kamu lupa dua yang pertama.
# besokM | besokM | u2
ad1 Besok Mapag Sri di Lembur, Dam! Ada lomba cari belut. Saya nggak ikut.
b0 Kenapa nggak ikut?
ad0 Belut nggak bisa dipancing pakai adonan. Saya coba tahun lalu.
b1 Hasilnya?
ad1 Bebek. Tiga. Ngikutin saya sampai rumah.
# habisD | habisD | u2
ad0 Lomba dayung kemarin… bahu saya belum kembali ke tempatnya.
b1 Kang Ade kan semangat sekali.
ad0 Saya dayung sekuat tenaga. Ternyata tali belakangnya belum dilepas.
b2 Jadi nggak maju?
ad1 Maju! Sama dermaganya sedikit.
`;
OBR_TXT.doel = `
# walikan
dl1 Rek, wis isa boso walikan maneh? Coba jawab: "Sam, nakam?"
b0 Hmm… "Mas, makan?" Uklam-uklam dulu, Sam!
dl1 Wih, sik eling! Arek Ngalam asli iki!
b1 Masih, dong. Lidahnya nggak ikut merantau.
dl0 Kang Ade tak tanya ngono, jawabe "amin". Dikira doa.
# bola
dl0 Ayas biyen kepingin dadi pemain bola, Rek. Kiper.
b0 Terus kok jadi pemancing?
dl0 Tes pertama, bolanya kutangkap terus. Pelatihnya senang. Tes kedua, aku ketiduran di gawang.
b2 Ketiduran?
dl1 Lha bolanya nggak datang-datang! Ya dari situ ayas tahu, bakatku iku ngenteni.
# sandal
dl0 Sandal iki, Rek, sandal juara. Kiri sama kanan beda merek.
b0 Sengaja?
dl0 Dulu ketukar di masjid. Besoknya ayas menang. Yo wis, tak teruske.
b1 Yang punya sandal satunya?
dl1 Kalah terus, jarene. Sepurane, yo, Cak, siapa pun awakmu.
# kacamata
dl1 Kacamata hitam ini ada gunanya, Rek. Lawan nggak tahu ayas lihat ke mana.
b0 Strategi, ya.
dl0 Iyo. Kadang ayas merem.
b1 Tidur pas lomba?
dl1 Ssst. Juara telung taun, separuhnya sambil ngantuk.
# bakso
dl0 Bakso paling enak nang Malang nang endi, Rek? Jawab sing ati-ati.
b0 Yang… dekat rumah masing-masing?
dl1 Hahaha! Jawaban diplomat! Sampeyan lulus.
b1 Kalau kujawab satu nama?
dl0 Bisa nggak selesai sampai magrib. Ayas pernah debat bakso, sampai baksonya dingin.
# ade
dl0 Koncomu, si Ade iku, lucu arek'e. Datang-datang langsung salaman sama semua lapak.
b1 Memang begitu orangnya.
dl0 Ayas kira basa-basi. Ternyata dia tanya nama satu-satu. Minggu berikutnya masih hafal.
b0 Cak Doel gimana?
dl1 Ayas dipanggil "Kang Doel". Telung taun juara, baru iki ayas krungu dadi wong Sunda.
# anak | h1-10
dl0 Anakku umur enam. Tiap ayas berangkat lomba, dia titip, "Pak, jangan menang terus. Kasihan."
b1 Baik hati banget.
dl0 Ayas bingung. Ini doa apa kutukan?
b0 Terus Cak Doel gimana?
dl1 Kalau kalah, ayas bisa bilang, "Iki demi awakmu, Le." Dia bangga. Jadi ayas menang terus.
# kalah | h2-10
dl0 Lek menang terus iku gak enak, Rek. Serius.
b0 Kok bisa?
dl0 Nggak ada yang ngajak ngopi. Semua sungkan, semua takut. Dikira ayas sombong.
b0 Padahal?
dl1 Padahal ayas cuma isin. Kacamata iki, Rek, separuhnya buat ndelik.
# bengkel | h2-10
dl0 Senin sampai Jumat ayas nambal ban. Tangan ireng kabeh.
b0 Jauh, ya, dari panggung juara.
dl0 Ada pelanggan pernah bilang, "Mas, kok mirip juara galatama?" Ayas jawab, "Akeh sing ngomong."
b1 Kenapa nggak mengaku?
dl1 Bannya kurang angin, Rek. Nanti dia minta gratis.
# bapak | h4-10
dl0 Joran iki joran bapakku. Patah dua kali, tak sambung dua kali.
b0 Masih kuat?
dl0 Nggak sekuat yang baru. Tapi lek tak cekel, tanganku eling tangane bapak.
b0 …Aku ngerti, Cak. Joranku dari Mang Ujang.
dl1 Nah. Mulane ayas gak tau ngremehno joran elek.
# hujan1 | hujan | u1
dl0 Malang lek udan ngene, kabeh wong mlebu warung. Ayas tetap di sini.
b0 Nggak dingin, Cak?
dl0 Adem. Tapi ikan nila merah paling seneng udan rintik.
b1 Jadi ini taktik?
dl1 Taktik, karo lali nggowo payung.
# ngijih | ngijih | u1
dl0 Musim udan, kolam iki banyune duwur. Kemarin ikannya ada yang loncat keluar.
b2 Terus?
dl0 Loncatnya ke ember ayas. Sumpah, Rek. Gak tak pancing.
b1 Dihitung, nggak?
dl1 Pak Gatot mikir sepuluh menit. Keputusane: "Ikannya yang daftar sendiri." Sah!
# halodo | halodo | u1
dl0 Panase, Rek. Ayas mau ndelok iwak kipas-kipas nganggo sirip.
b1 Hahaha. Itu memang cara berenangnya, Cak.
dl0 Lha iyo, tapi yang ini kelihatan lebih niat.
b0 Jadi sepi makannya?
dl1 Sepi. Ayas kasih umpan, dia lihat, terus geleng. Podo karo anakku lek dikei sayur.
# sunda | h1-10
dl0 Sampeyan ket kapan nang Sunda? Logatmu wis campur, Rek. "Atuh" karo "rek" dadi siji.
b1 Masa, sih, atuh, rek?
dl1 NAH IKU! Hahahaha! Ojok diubah! Apik!
b0 Kata Ibu juga begitu.
dl1 Gak popo. Sungai lek adoh mlakune, banyune yo campur. Tetep wae banyu.
# latihan | h3-10
dl0 Ayas latihan tiap subuh. Nggak pakai kail.
b2 Nggak pakai kail?
dl0 Cuma lempar, tarik, lempar, tarik. Seratus kali. Biar tangan hafal, pikiran kosong.
b0 Nggak bosan?
dl1 Bosan. Mulane jarang sing juara.
# akbar | akbar | u3 | x
dl2 Rek. Ayas wis mikir telung dino soal final iku.
b0 Marah, Cak?
dl0 Awalnya. Terus anakku bilang, "Akhirnya doaku terkabul."
b1 Hahaha! Waduh!
dl1 Ayas ngguyu sampai nangis. Suwun, yo. Saiki akeh sing ngajak ayas ngopi maneh.
# langka | langka | u3
dl2 Krungu-krungu sampeyan oleh {ikan}. Tenan tah?
b1 Tenan, Cak.
dl0 Nang kolam, ayas jagoan. Lek nang alas ngono… ayas wedi kodok.
b2 Cak Doel takut kodok?
dl1 Ojok banter-banter! Lawan-lawanku iku kabeh duwe kuping!
# bos | bos | u3
dl2 {ikan}, Rek?! Lepas sik kacamataku. Ayas pingin ndelok raimu langsung.
b1 Kenapa, Cak?
dl0 Mau tahu, muka orang yang habis ketemu begituan itu beda apa nggak.
b0 Beda?
dl1 Podo ae. Malah tambah koyok wong luwe. Ayo bakso!
# pingsan | pingsan | u3
dl0 Heh, sampeyan semaput jare? Musuh kok loyo.
b1 Khawatir, ya, Cak?
dl0 Sopo sing khawatir? Ayas cuma… lawan sing apik iku langka. Ojok sampek rusak.
b0 Siap, Cak. Kujaga.
dl1 Iki sego bungkus. Ojok salah paham. Turah.
# parkir
dl0 Tukang parkir depan kolam iku penggemar beratku, Rek.
b1 Wah, fans!
dl0 Tiap ayas datang, dia teriak, "JUARA!" Motorku diparkir paling depan, pakai payung.
b0 Gratis?
dl1 Yo bayar. Juara yo tetep rong ewu.
`;
OBR_TXT.tumi = `
# botol
tm0 Le, coba angkat bakul Mbok. Pelan-pelan.
b2 Berat, Mbok! Ini tiap hari?
tm1 Tiap hari. Tapi makin siang makin enteng. Pelanggan yang bantu, satu gelas satu gelas.
b1 Jadi orang minum itu sebenarnya menolong Mbok?
tm1 Lha iya! Makanya Mbok bilang terima kasih dua kali.
# pahit
tm0 Ada anak kecil menangis lihat jamu. Mbok bilang, "Ini bukan pahitan, ini beras kencur."
b0 Terus dia mau?
tm0 Diminum, diam, terus lari. Mbok kira kabur.
b1 Ternyata?
tm1 Ambil adiknya. Sama kakaknya. Sama bapaknya.
# ramal
tm0 Mbok bisa menebak orang dari pesanannya, Le.
b0 Coba tebak aku.
tm0 Kamu kalau bilang "terserah Mbok", berarti capek. Kalau minta pahitan, berarti habis bikin salah.
b1 Hahaha. Kalau minta yang manis?
tm1 Berarti ada yang mau diceritakan.
# sandal
tm0 Sandal Mbok ini yang kesebelas, Le. Sejak mulai keliling.
b0 Yang sepuluh ke mana?
tm0 Habis dimakan jalan. Yang kelima putus di depan rumah Pak Lurah.
b1 Terus Mbok jalan nyeker?
tm1 Dipinjami sandal Pak Lurah. Kebesaran. Seharian Mbok jalannya seperti bebek kaya.
# solo | h1-10
tm0 Di Solo, kalau sore, orang duduk di depan rumah. Nggak ngapa-ngapain.
b0 Nggak bosan?
tm0 Namanya <i>leyeh-leyeh</i>. Itu pekerjaan, Le. Harus tekun.
b1 Aku baru belajar itu tahun ini.
tm1 Mbok lihat. Dulu dudukmu kaku, seperti orang menunggu dipanggil dokter.
# tembang
tm1 Le, kamu dengar tadi? Mbok nembang sambil jalan.
b1 Dengar. Suaranya bagus, Mbok.
tm0 Itu tembang buat menidurkan anak. Salah pilih. Tukang ojek di belakang Mbok menguap terus.
b2 Waduh.
tm1 Terpaksa Mbok ganti lagu dangdut. Demi keselamatan jalan.
# harga
tm0 Ada yang bilang Mbok jualnya kemurahan.
b0 Memang murah, Mbok.
tm0 Dulu Mbok naikkan lima ratus. Seminggu nggak bisa tidur.
b1 Karena sepi?
tm1 Karena ramai! Semua bayar tanpa protes. Mbok malah merasa bersalah. Mbok turunkan lagi.
# ibumu | h1-10
tm0 Ibumu itu kalau beli jamu, bayarnya selalu lebih. Katanya, "Buat Mbok beli es."
b1 Ibu memang begitu.
tm0 Mbok nggak beli es. Mbok kumpulkan di kaleng. Sudah banyak.
b0 Buat apa, Mbok?
tm1 Nanti kalau kamu menikah, Mbok kembalikan. Jangan bilang Ibumu, nanti dia menambah lagi.
# jalan
tm0 Anak muda sekarang kalau jalan lihatnya HP, Le. Mbok kemarin ditabrak tiga kali.
b2 Mbok nggak apa-apa?
tm0 Yang ketiga malah minta maaf ke tiang listrik.
b1 Hahaha!
tm1 Mbok kasih kunyit asam. Gratis. Supaya matanya ingat jalan pulang.
# pagi1 | pagi
tm1 Sugeng enjing, Le! Sudah minum air putih?
b0 Belum, Mbok. Mau langsung minum jamu.
tm0 Air putih dulu. Itu jamu paling tua sedunia. Gratis, makanya orang nggak percaya.
b1 Mbok nggak rugi bilang begitu?
tm1 Rugi sedikit. Tapi pelanggan Mbok umurnya panjang-panjang. Belinya lebih lama.
# sore1 | sore
tm0 Kaki Mbok kalau sore bicara sendiri, Le. Yang kiri bilang pulang. Yang kanan bilang satu gang lagi.
b0 Yang menang biasanya siapa?
tm0 Yang kanan. Selalu.
b1 Kasihan yang kiri.
tm1 Yang kiri dapat minyak gosok lebih banyak. Adil.
# hujan1 | hujan | u1
tm0 Hujan begini orang cari jahe. Mbok sudah siapkan dua botol.
b1 Mbok bisa meramal hujan?
tm0 Bukan meramal. Mbok lihat jemuran tetangga. Kalau Bu Karti mengangkat jemuran, pasti hujan.
b0 Kalau Bu Karti lupa?
tm1 Nah, hari itu Mbok kehujanan.
# hujan2 | hujan | u1
tm0 Bakul basah nggak apa-apa. Botolnya tertutup. Yang basah cuma Mbok.
b2 Sini, Mbok, berteduh dulu.
tm1 Terima kasih, Le. Dulu waktu muda Mbok lari kalau hujan. Sampai rumah tetap basah, tambah ngos-ngosan.
b0 Sekarang?
tm1 Sekarang jalan saja. Sama basahnya, napasnya utuh.
# ngijih | ngijih | u1
tm0 Musim begini banyak yang batuk. Mbok bawa kencur lebih.
b0 Jadi sembuh, ya, Mbok?
tm0 Mbok nggak bilang sembuh. Kalau tiga hari belum enak, ke dokter. Mbok selalu bilang begitu.
b1 Dokternya senang, tuh.
tm1 Dokternya langganan Mbok. Tiap Jumat, kunir asem. Jangan bilang pasiennya.
# halodo | halodo | u1
tm0 Panas begini, Le, sinom laris. Asam, segar.
b1 Boleh, Mbok.
tm0 Kemarin ada kuli bangunan minum lima gelas. Terus duduk, diam, lihat langit.
b0 Kenapa dia?
tm1 Katanya, "Mbok, saya lupa kalau ada rasa selain semen." Mbok kasih satu lagi.
# simbok | h3-10
tm0 Simbok dulu kalau mengulek kunyit, tangannya kuning sampai siku. Nggak pernah hilang.
b0 Sekarang tangan Mbok juga.
tm0 …Iya, ya. Mbok baru lihat. Kuningnya sama persis.
b0 Mbok kangen?
tm1 Tiap mengulek. Jadi tiap hari. Tapi kalau tiap hari, kan, namanya ketemu, Le.
# anak | h4-10
tm0 Anak Mbok telepon semalam. Tanya, "Mbok sudah makan?"
b1 Perhatian, ya.
tm0 Mbok jawab sudah. Padahal belum. Mbok lagi jalan pulang.
b2 Mbok…
tm1 Habis itu Mbok makan, supaya nggak bohong. Telat sedikit saja bohongnya.
# teman | h5-10
tm0 Kamu tahu, Le, yang paling berat dari keliling itu apa?
b0 Bakulnya?
tm0 Lewat rumah yang dulu ada orangnya. Yang dulu selalu panggil, "Mbok, sini, Mbok."
b0 …Terus Mbok gimana?
tm1 Tetap Mbok sapa. Pelan. Siapa tahu masih langganan.
# kucing | kucing
tm1 Kucingmu itu, {kucing}, kemarin mengendus bakul Mbok.
b0 Maaf, Mbok. Dia ambil sesuatu?
tm0 Dia cium kunyit, bersin, terus menatap Mbok. Lama. Seperti tersinggung.
b1 Hahaha.
tm1 Besok Mbok bawakan ikan asin sedikit. Mbok nggak enak dipandangi begitu.
# langka | langka | u3
tm2 Kata orang-orang kamu dapat {ikan}, Le? Wah! Mbok bangga. Mbok nggak tahu itu apa, tapi Mbok bangga!
b1 Hahaha. Itu ikan yang jarang banget, Mbok.
tm0 Jarang seperti apa?
b0 Seperti pelanggan yang minta pahitan tiga gelas.
tm1 WALAH! Berarti luar biasa sekali!
# bos | bos | u3
tm2 {ikan}! Simbok dulu suka cerita soal itu, supaya Mbok nggak mandi di kali sendirian.
b1 Sekarang sudah kutemui, Mbok.
tm0 Jadi selama ini Simbok nggak bohong?
b0 Nggak, Mbok.
tm1 …Aduh. Mbok dulu diam-diam mandi sendirian. Dua kali. Untung dia sedang kenyang.
# pingsan | pingsan | u3
tm2 Le! Kamu pingsan? Kok Mbok tahunya dari tukang sayur?
b0 Maaf, Mbok. Sekarang sudah sehat.
tm0 Dengar. Jamu itu buat orang yang mau istirahat, bukan buat orang yang mau memaksa.
b0 Iya, Mbok.
tm1 Sini, duduk. Mbok nggak jualan dulu lima menit. Kamu juga nggak kerja lima menit.
# besokM | besokM | u2
tm1 Besok Mapag Sri, Le! Mbok bawa dua bakul. Orang habis menumbuk lesung itu hausnya luar biasa.
b1 Mbok ikut menumbuk?
tm0 Dulu. Sekarang Mbok cuma ikut iramanya. Kepala saja yang goyang.
b0 Besok kuambilkan kursi.
tm1 Yang dekat wayang, ya. Mbok mau mengoreksi sindennya.
# habisS | habisS | u2
tm0 Semalam Mbok lihat lampion dari jauh, Le. Seperti orang-orang mengirim surat ke langit.
b0 Mbok ikut menerbangkan?
tm0 Mbok titip ke anak kecil. Mbok bilang, tuliskan satu kata saja.
b0 Kata apa, Mbok?
tm1 "Cukup."
# rumahmakan | resmi | u3 | x
tm1 Mbok lewat rumah makanmu, Le! Papan namanya besar! Mbok tunjuk-tunjuk ke tukang becak.
b1 Mbok harus mampir makan. Gratis.
tm0 Gratis? Mbok ini pedagang. Tahu rasanya dapat pembeli.
b0 Kalau begitu, bayar pakai jamu?
tm1 Nah! Itu baru dagang yang sopan.
`;
// ===== TAHAP 3 (v599): penjual & warga lain. h2-10 = setelah minimal 2 kali ngobrol =====
OBR_TXT.karta = `
# orangan
kr0 Jang, lihat orang-orangan sawah Abah. Bagus, ya?
b0 Kok burungnya malah hinggap di kepalanya, Bah?
kr1 Nah, itu. Bajunya baju bekas Abah. Burung-burung sudah kenal. Dikira Abah lagi melamun.
# kerbau
kr0 Kerbau Abah kalau dipanggil namanya tidak menoleh. Kalau dipanggil "makan", dari ujung sawah juga datang.
b1 Namanya siapa, Bah?
kr1 Si Neng. Dulu dikira betina. Sekarang sudah telanjur, dia juga tidak keberatan.
# padi
kr0 Padi itu sopan, Jang. Makin berisi, makin menunduk.
b0 Kalau yang masih tegak?
kr0 Itu yang kosong. Atau masih muda.
b1 Aku kayaknya masih tegak, Bah.
kr1 Hahaha! Muda, Jang. Muda. Abah tidak bilang kosong.
# capung
kr0 Kalau capung terbang rendah, sore nanti biasanya hujan.
b0 Selalu benar?
kr0 Tujuh dari sepuluh. Yang tiga lagi, capungnya yang salah.
# hujan | hujan | u1
kr1 Nah, ini baru hujan! Orang kota lari, petani malah keluar.
b0 Abah nggak takut masuk angin?
kr0 Yang masuk angin itu yang berdiri di pinggir, Jang. Yang di tengah sawah, anginnya sungkan.
# halodo | halodo | u1
kr0 Airnya harus digilir kalau kemarau begini. Malam ini jatah petak Abah.
b0 Ditunggu semalaman, Bah?
kr0 Ditunggu. Sambil main catur dengan yang punya petak sebelah.
b1 Siapa yang menang?
kr1 Airnya. Kami ketiduran berdua.
# anak | h2-10
kr0 Anak Abah kerja di kota. Katanya, "Bah, jual saja sawahnya, ikut saya."
b0 Abah mau?
kr0 Abah coba seminggu. Bangun subuh, tidak ada yang dicangkul. Pot bunga tetangga Abah gemburkan semua.
b1 Terus disuruh pulang?
kr1 Diantar pulang, Jang. Sama bunganya.
# warisan | h4-10
kr0 Sawah ini dari bapaknya Abah. Dari bapaknya lagi. Abah ini cuma menjaga.
b0 Nanti yang jaga siapa, Bah?
kr0 Tidak tahu. Makanya Abah senang ada yang tanya-tanya begini.
kr1 Duduk, Jang. Tanya yang banyak. Pertanyaan itu bibit juga.
`;
OBR_TXT.oyo = `
# hijau
oy0 Jang, dulu Mang Oyo mabuk laut tiga tahun. Tiap hari.
b1 Abah Odo pernah cerita!
oy0 Aduh. Abah cerita bagian yang hijau juga?
b1 Itu bagian pertamanya, Mang.
oy1 Ya sudah. Yang penting beliau tidak tahu Mang Oyo naik ayunan anak juga mabuk.
# jaring
oy0 Jaring itu bolong dari sananya. Tapi bolongnya harus rapi.
b0 Kalau tidak rapi?
oy0 Kemarin ada yang sobek besar. Ikannya lewat semua, sambil menoleh.
# botol
oy0 Mang Oyo pernah nemu botol isinya surat cinta. Dari tahun lama sekali.
b1 Wah! Dibaca?
oy0 Dibaca. Terus Mang Oyo balas.
b2 Dibalas ke mana, Mang?
oy1 Ke laut lagi. Dia kan kirimnya juga lewat situ.
# kepiting
oy0 Kepiting di sini jalannya miring, tapi sampai juga ke tujuan.
b0 Filosofi, Mang?
oy0 Bukan. Mang Oyo lagi kesal. Dia sampai duluan ke bekal Mang Oyo.
# camar
oy0 Ada camar yang hafal jam makan siang Mang Oyo.
b0 Terus dikasih?
oy0 Hari pertama dikasih. Hari kedua dia bawa istri. Hari ketiga bawa mertua.
b1 Terus sekarang?
oy1 Sekarang Mang Oyo makannya jam sepuluh. Jangan bilang-bilang, Jang, dia di belakangmu.
# hujan | hujan | u1
oy0 Hujan begini kolam karangnya berisik. Siput-siput pada naik.
b0 Mang Oyo nggak berteduh?
oy0 Topi ini cukup lebar buat satu orang dan satu rokok… eh, sudah berhenti merokok. Satu orang dan satu permen.
# surut | surut | u1
oy0 Airnya surut, Jang! Ini waktunya laut buka lemari.
b1 Isi lemarinya apa saja?
oy1 Bintang laut, siput, sama sandal turis yang tidak pernah ada pasangannya.
# odo | h2-10
oy0 Abah Odo itu dulu kalau marah diam. Diamnya sampai tiga hari.
b0 Mang Oyo pernah bikin marah?
oy0 Mang Oyo pernah menjatuhkan jangkar. Tanpa tali.
b2 Aduh!
oy1 Hari keempat beliau bilang, "Laut dalam, Yo. Jangkarnya dapat rumah baru." Terus kami tertawa sampai perahunya oleng.
`;
OBR_TXT.rahmat = `
# peluit
j0 Peluit ini hadiah dari guru saya, A. Katanya, makin jarang dipakai, makin hebat penjaganya.
b0 Terakhir ditiup kapan?
j0 Tadi pagi. Ada bapak-bapak tidur di atas ban, hanyut pelan-pelan.
b1 Bangun?
j1 Bangun. Terus bilang, "Sebentar lagi, Bu."
# teropong
j0 Dari menara kelihatan semua, A. Yang berenang, yang foto-foto, yang berantem rebutan kelapa.
b0 Yang paling sering apa?
j0 Yang kehilangan kacamata. Padahal di kepala. Saya teriak dari atas pakai pengeras suara.
# renang
j0 A, tahu yang paling sering harus ditolong siapa?
b0 Anak kecil?
j0 Bukan. Orang yang bilang, "Tenang, saya jago berenang."
b1 …Aku nggak pernah bilang begitu, kan?
j1 Belum. Saya catat kalau sudah.
# kopi
j0 Termos ini isinya teh manis. Kalau kopi, saya jadi terlalu waspada.
b0 Memangnya kenapa?
j0 Pernah saya tiup peluit ke arah lumba-lumba. Saya suruh minggir.
b1 Dia minggir?
j1 Minggir, A. Tertib sekali.
# hujan | hujan | u1
j0 Kalau hujan, bendera merah naik. Tetap saja ada yang tanya, "Kang, boleh sebentar?"
b0 Dijawab apa?
j0 Saya kasih lihat jawabannya: saya sendiri nggak masuk air.
# pasang | pasang | u1
j0 Lagi pasang, A. Tanda di tiang itu sudah kena air, lihat?
b0 Berarti hati-hati di karang, ya.
j1 Nah, itu baru murid saya. Sini, minum teh dulu. Karangnya nggak ke mana-mana.
# takut | h2-10
j0 Dulu saya takut air, A. Serius.
b2 Penjaga pantai takut air?
j0 Waktu kecil adik saya hampir tenggelam. Saya cuma bisa berdiri. Habis itu saya belajar berenang, tiap hari, sambil gemetar.
b0 Sekarang masih takut?
j1 Masih. Makanya saya perhatikan terus.
# pensiun | h4-10
j0 Ada anak datang, umur dua puluhan. Katanya, "Kang, dulu Akang yang angkat saya waktu umur enam."
b0 Wah… terus?
j0 Dia daftar jadi penjaga pantai. Hari pertamanya besok.
j1 Peluit dari guru saya ini, kayaknya sudah ketemu leher barunya.
`;
OBR_TXT.engkos = `
# licin
eg0 Jang, belut itu jangan dilawan. Diajak ngobrol dulu sama tangan.
b0 Ngobrol bagaimana, Mang?
eg0 Pelan, lembut. Kalau dia curiga, dia pergi. Mirip mertua Mamang dulu.
# tangan
eg0 Tangan Mamang ini pernah salah pegang. Dikira belut, ternyata akar.
b1 Masih mending.
eg0 Ditarik setengah jam. Akarnya nyambung ke pohon kelapa Pak RT.
b2 Roboh?
eg1 Goyang, Jang. Pak RT keluar, disangka gempa.
# sepatu
eg0 Sepatu bot Mamang hilang sebelah di lumpur. Sudah dua tahun.
b0 Nggak dicari?
eg0 Kemarin ketemu. Isinya belut, sekeluarga.
b1 Terus diambil?
eg1 Nggak tega. Sudah ada yang besar, yang kecil, kayak rumah beneran.
# ular
eg0 Ular weling itu kalau ketemu orang aslinya malu, Jang. Dia cuma mau lewat.
b0 Mamang nggak takut?
eg0 Takut. Yang nggak takut itu biasanya ceritanya pendek.
# kodok | malam | u1
eg0 Dengar, Jang. Kodoknya lagi rapat.
b1 Yang dibahas apa?
eg0 Kayaknya kita. Dari tadi kalau kita maju, mereka diam.
# hujan | hujan | u1
eg1 Hujan rintik begini rezeki, Jang! Belut naik, cari napas!
b0 Kita turun sekarang?
eg0 Turun. Tapi lepas dulu kaus kakinya. Mamang pernah lupa, seminggu kakinya bau sawah.
# halodo | halodo | u1
eg0 Kemarau begini belut masuk dalam. Yang muncul cuma sedikit.
b0 Terus Mamang ngapain?
eg0 Betulkan bubu, tidur siang, betulkan bubu lagi. Kalau sawah istirahat, orangnya jangan sok rajin.
# emas | h2-10
eg0 Jang, belut emas itu betul ada. Mamang pernah lihat waktu umur sepuluh.
b0 Ditangkap?
eg0 Mamang melongo. Dia juga melongo. Terus sama-sama pergi.
b1 Sejak itu dicari?
eg1 Empat puluh tahun, Jang. Kalau suatu hari dapat, Mamang malah bingung mau ngapain besoknya.
`;
OBR_TXT.iyah = `
# gosip
iy0 Kang, di kebun teh itu kabar lebih cepat dari angin.
b0 Masa, Ceu?
iy0 Tadi pagi saya bersin di ujung sana. Sampai ujung sini kabarnya saya sudah dirawat.
b1 Hahaha! Terus?
iy1 Ada yang menjenguk, bawa pisang. Ya saya makan, sayang.
# topi
iy0 Topi caping ini bukan cuma buat panas, Kang.
b0 Buat apa lagi?
iy0 Buat ketiduran. Dari jauh kelihatannya masih metik.
# jari
iy0 Jari pemetik itu punya mata sendiri. Saya bisa metik sambil merem.
b1 Serius?
iy0 Kemarin dicoba. Yang kepetik kancing baju Bi Cucu.
# dacin
iy0 Dacin ini nggak pernah bohong. Yang bohong itu keranjangnya.
b0 Maksudnya?
iy0 Ada yang keranjangnya berat sekali. Dibuka, isinya bekal, payung, sama radio.
b1 Siapa itu, Ceu?
iy1 …Saya, Kang. Waktu masih baru.
# hujan | hujan | u1
iy0 Hujan begini kami berteduh sambil cerita hantu kebun.
b0 Ceu Iyah takut?
iy0 Saya yang cerita, Kang. Terus saya sendiri yang minta diantar pulang.
# ngijih | ngijih | u1
iy0 Musim hujan pucuknya cepat sekali tumbuh. Kemarin dipetik, hari ini sudah melambai lagi.
b0 Capek, dong.
iy1 Capek, tapi senang. Daripada nunggu pucuk, mending dikejar pucuk.
# ibu | h2-10
iy0 Saya metik dari umur dua belas, ikut Ema. Barisannya itu, yang dekat pohon besar.
b0 Masih barisan yang sama?
iy0 Masih. Kadang saya ngomong sendiri di situ. "Ma, tahun ini pucuknya bagus."
iy1 Nggak dijawab. Tapi besoknya pucuknya lebih bagus. Mungkin itu jawabannya, Kang.
# teh | h3-10
iy0 Lucu, ya, Kang. Empat puluh tahun metik teh, saya jarang minum yang bagusnya.
b0 Kenapa, Ceu?
iy0 Yang bagus dijual. Yang di rumah remukannya.
b0 Nanti kuolahkan satu bungkus. Yang paling bagus, buat Ceu Iyah.
iy1 Aduh, Kang… nanti saya seduhnya pakai cangkir tamu, deh.
`;
OBR_TXT.wira = `
# mesin
wr0 Mesin gulung itu lebih tua dari Abah, Jang. Namanya Nyonya Mina.
b1 Mesinnya punya nama?
wr0 Kalau pagi harus disapa dulu. Kalau tidak, macet.
b0 Abah pernah lupa?
wr1 Sekali. Seharian mogok. Abah minta maaf, pakai minyak oli, langsung jalan.
# cicip
wr0 Abah mencicipi empat puluh cangkir sehari.
b2 Semuanya diminum?
wr0 Diseruput, dibuang. Kalau ditelan semua, malamnya Abah bisa menghitung bintang satu-satu.
# jam
wr0 Jam di pabrik itu telat sepuluh menit. Sejak dulu.
b0 Nggak dibetulkan?
wr0 Pernah. Semua orang jadi bingung, datangnya kecepatan. Ya sudah, dibuat telat lagi.
# wangi
wr0 Istri Abah bilang, baju Abah dicuci tiga kali juga tetap wangi teh.
b1 Enak, dong.
wr0 Yang repot lebah, Jang. Pulang kerja Abah diantar sampai rumah.
# hujan | hujan | u1
wr0 Hujan begini daun masuk pabrik basah semua. Layunya lama.
b0 Jadi harus sabar, ya, Bah.
wr0 Teh itu memang pekerjaan menunggu. Yang tidak sabar, kerja di pabrik petasan saja.
# halodo | halodo | u1
wr0 Kemarau pucuknya sedikit, tapi rasanya paling pekat.
b0 Kok bisa?
wr0 Dia susah payah hidupnya. Orang juga begitu. Yang pernah kering, obrolannya lebih berisi.
# merah | h2-10
wr0 Teh hijau sama teh merah itu dari pohon yang sama. Bedanya cuma cara ditunggu.
b0 Yang merah lebih lama, ya.
wr0 Dulu Abah kira teh merah itu teh hijau yang gagal. Ternyata dia cuma butuh waktu.
wr1 Kamu dulu dari kota datang ke sini, hijau atau merah?
b1 Kayaknya lagi proses, Bah.
# murid | h3-10
wr0 Anak muda sekarang jarang mau kerja di pabrik teh. Katanya sepi.
b0 Abah sedih?
wr0 Abah juga bilang begitu waktu umur dua puluh. Terus Abah coba kerja di kota. Tiga bulan.
b0 Terus pulang?
wr1 Karena kangen suara Nyonya Mina. Jangan bilang istri Abah, dia tahunya karena kangen dia.
`;
OBR_TXT.rahman = `
# daeng
rh1 Tahu kau, di kampungku perahu dibuat dulu lambungnya, baru rangkanya.
b2 Terbalik, Daeng?
rh0 Orang luar bilang begitu. Kami bilang, "Yang penting sampai." Dan sampai. Ratusan tahun.
# logat
rh0 Waktu baru datang ke sini, aku bilang "iye'" terus. Dikira setuju semua.
b0 Memangnya ditanya apa?
rh0 Ditanya, mau jadi bendahara arisan?
b1 Terus jadi?
rh1 Tujuh tahun, sampai sekarang.
# kopi
rh0 Nelayan Jawa bawa kopi. Aku bawa sarabba. Jahe, gula merah, santan.
b1 Enak buat subuh.
rh0 Pak Darsono sekali minum, langsung buka jaket. Di tengah laut. Jam tiga pagi.
# tangan
rh0 Lihat telapak tanganku. Ini bekas tuna pertama. Ini bekas tuna paling besar.
b0 Yang di jempol?
rh0 Itu bekas buka kaleng ikan. Yang itu paling sakit.
# hujan | hujan | u1
rh0 Kalau hujan di laut, dengar arahnya. Hujan yang benar suaranya merata.
b0 Kalau tidak merata?
rh0 Berarti ada angin di belakangnya. Kau pulang. Jangan pakai tapi.
# bintang | pagi
rh0 Subuh tadi bintangnya terang. Kakekku berlayar cuma pakai itu.
b0 Tanpa kompas?
rh0 Tanpa. Aku pernah coba. Dapat jalan pulang juga.
b1 Hebat!
rh1 Pulangnya ke pelabuhan orang lain, tapi orangnya baik-baik.
# pulang | h2-10
rh0 Anakku di Sinjai sudah kelas enam. Dia ukur tingginya di tiang rumah. Dikirim fotonya tiap bulan.
b0 Daeng kapan pulang?
rh0 Habis musim tuna. Selalu begitu jawabku.
rh1 Tahun ini aku sudah beli tiketnya duluan. Biar musimnya yang menyesuaikan aku.
# sama | h4-10
rh0 Orang tanya, kau orang mana? Dulu kujawab Sinjai. Sekarang aku berpikir dulu.
b0 Aku juga begitu. Malang, tapi hatiku banyak di Saguling.
rh0 Kakekku bilang, pelaut punya satu kampung lahir, dan banyak kampung tempat orang menyisakan nasi.
rh1 Di sini aku disisakan nasi terus, Dambi.
`;
OBR_TXT.darsono = `
# kapal
dn0 Kapalku iki tak cat dhewe, Le. Birunya pas, to?
b1 Bagus, Pak. Yang hijau di pojok itu?
dn0 Catnya habis. Minta sisa cat sekolahnya Yuni.
dn1 Sekarang kalau melaut, kapalku ono ijo-ijone koyo kelas siji SD.
# radio
dn0 Radio kapal iku rusak, Le. Cuma dapat satu siaran.
b0 Siaran cuaca?
dn0 Siaran campursari. Ikan-ikan sampai hafal.
b1 Malah mendekat, nggak?
dn1 Nek lagune sedih, mendekat. Aku yakin.
# solar
dn0 Sebelum berangkat, yang dicek tiga: solar, pelampung, sama cangkem awak kapal.
b0 Cangkem?
dn0 Yang sukanya sesumbar, "Hari ini pasti dapat banyak." Itu tak suruh diam dulu.
# ombak
dn0 Ombak itu jangan dilawan dari depan persis, Le. Miring sedikit.
b0 Biar nggak terbalik?
dn0 Iyo. Sama kalau bojomu lagi nesu. Datang dari samping, bawa gorengan.
# hujan | hujan | u1
dn0 Langit ngene iki aku ora budhal. Wis pernah ngeyel sepisan, kapok.
b0 Waktu itu kenapa, Pak?
dn0 Ombaknya lewat di atas kepala. Aku janji, kalau pulang selamat, tak dengarkan omongane bojoku.
b1 Ditepati?
dn1 Sampai sekarang. Ternyata rezekinya malah tambah.
# ngijih | ngijih | u1
dn0 Musim angin begini banyak kapal parkir. Nelayane dadi tukang kabeh.
b1 Bapak juga?
dn0 Aku betulkan kandang ayam. Ayamnya sekarang malah pindah ke rumah tetangga.
# yuni | h2-10
dn0 Yuni pengin dadi ahli laut. Aku ini ahli laut juga, tapi nggak pakai sekolah.
b0 Bapak senang?
dn0 Senang. Kemarin dia njelaske arus ke aku. Pakai gambar panah-panah.
dn1 Aku wis ngerti kabeh, Le. Tapi aku pura-pura takon. Ben dijelasno maneh.
# hilang | h4-10
dn0 Kancaku ono sing ora mulih, Le. Wis suwe. Namanya masih tak tulis di dinding kapal, di dalam.
b0 …Yang ukiran kecil itu, Pak?
dn0 Iyo. Nek berangkat, tak tepuk pisan.
dn0 Makane aku cerewet soal pelampung. Aku wis ora gelem nulis jeneng maneh.
`;
OBR_TXT.tini = `
# suara
ti1 Suaraku iki modal, Mas. Nek aku mbengok, sak pelabuhan krungu.
b0 Kalau di rumah juga begitu, Bu?
ti0 Nang omah aku meneng. Anakku takon, "Ibu lara, ta?"
# nawar
ti0 Onok bakul anyar, nawar tuna karo nangis. Anaknya banyak, katanya.
b0 Dikasih murah?
ti0 Tak kasih. Besoke nangis maneh, anake tambah siji.
b2 Lho, semalam tambah satu?
ti1 Saiki tak takoni jenenge siji-siji. Langsung bayar penuh.
# buku
ti0 Catatanku iki rapi, Mas. Sing utang tak tulis abang.
b1 Banyak merahnya, Bu.
ti0 Iyo. Nek dideloki suwe-suwe koyo taman mawar.
# kucing
ti0 Kucing TPI iku wis ora doyan iwak cilik. Maunya tongkol.
b1 Pilih-pilih!
ti0 Kemarin tak kasih teri, dia ndelok aku. Suwe. Aku sing dadi isin.
# hujan | hujan | u1
ti0 Hujan begini kapalnya sedikit yang masuk. Lelangnya sepi.
b0 Ibu istirahat, dong.
ti0 Ora iso meneng aku, Mas. Mau isuk aku nglelang kursi plastik. Payu telu.
# langka | langka | u3
ti2 Lho, Mas! Kata orang-orang sampeyan entuk {ikan}? Kok ora digowo mrene?
b1 Hahaha, lain kali, Bu.
ti1 Aku wis latihan mbengok jenenge, lho. Ben gagah pas dilelang!
# pertama | h2-10
ti0 Aku dodol iwak ket umur pitulas, Mas. Bapakku lara, adikku telu.
b0 Berat, ya, Bu.
ti0 Dina pertama aku diapusi, rugi kabeh. Mulih, nangis, sesuke budhal maneh.
ti1 Adikku telu-telune saiki sarjana. Nek kondangan, aku lungguh paling ngarep.
# adil | h3-10
ti0 Nelayan iku kadang ora ngerti rego, Mas. Gampang diakali.
b0 Ibu nggak pernah tergoda?
ti0 Tau. Sepisan. Duite tak nggo tuku gelang. Gelange tak deleng, ora seneng.
ti0 Tak dol maneh, tak balekno. Ket iku timbanganku tak deh ngarep, ben kabeh weruh.
`;
OBR_TXT.darmi = `
# sambal
dm0 Mas, sambal saya kebanyakan cabai lagi?
b2 Huah… nggak, Bu. Pas.
dm1 Matanya sampai berair begitu. Bapaknya Yuni juga selalu bilang pas. Sambil minum sekendi.
# sapu
dm0 Sapu saya ini paling cepat rusak se-kampung.
b0 Karena halamannya luas?
dm0 Karena suami saya nelayan, Mas. Kalau dia telat, saya menyapu.
# jagung
dm0 Nasi jagung itu dulu makanan orang susah. Sekarang orang kota datang jauh-jauh mau bayar.
b1 Memang enak, Bu.
dm1 Saya jadi bingung. Dulu saya susah apa sudah kaya, ya?
# tamu
dm0 Kemarin ada tamu kota menginap. Tanya, "Bu, AC-nya mana?" Saya buka jendela.
b1 Terus?
dm0 Jam dua malam dia bangunkan saya, minta selimut tambahan. Katanya AC-nya kedinginan.
# hujan | hujan | u1
dm0 Kalau hujan begini saya masak banyak, Mas. Bapak nggak melaut, Yuni nggak ke mana-mana.
b1 Jadi lengkap, ya.
dm1 Iya. Gentengnya bocor satu. Saya taruh ember. Bunyinya malah enak, kayak ikut makan.
# yuni
dm0 Mas, kalau Yuni tanya macam-macam, jawab sebisanya saja, nggih.
b0 Pertanyaannya kadang susah, Bu.
dm0 Kemarin dia tanya, ikan tahu nggak kalau dia basah. Saya sampai gosong gorengannya.
# kenal | h2-10
dm0 Dulu Bapaknya Yuni melamar saya bawa cakalang dua ekor. Bapak saya tanya, "Kerjamu apa?"
b1 Dijawab apa?
dm0 "Nelayan, Pak. Tapi saya selalu pulang." Itu saja.
dm1 Sudah lima belas tahun. Belum pernah bohong dia, Mas. Cuma sering telat.
# lampu | h3-10
dm0 Lampu teras itu nggak pernah saya matikan kalau Bapak di laut. Boros, kata tetangga.
b0 Dari laut kelihatan, Bu?
dm0 Kelihatan, katanya. Paling kecil, paling kiri.
dm1 Sejak Mas Dambi sering ikut melaut, saya nyalakan dua. Yang satu lagi itu punya sampeyan.
`;
OBR_TXT.sarni = `
# lalat
sr0 Musuhku iku siji, Le: laler.
b1 Banyak, Mbok?
sr0 Wingi tak kipasi seharian. Sore tak itung, sing kalah lenganku.
# asin
sr0 Kabeh wong takon, "Mbok, rahasiane opo?" Tak jawab, uyah.
b0 Cuma garam?
sr0 Karo srengenge. Nanging srengenge ora iso didol, dadi ora tak critakno.
# resep
sr0 Iwak asin iku yen kesusu dadi mambu. Yen kesuwen dadi sandal.
b1 Sandal?
sr1 Pernah tak lali seminggu. Ditokok palu ora pecah. Saiki dadi ganjel lawang.
# kucing
sr0 Kucing oren kae wis ping telu nyolong. Tak uber, mlayu. Tak tinggal turu, teko maneh.
b0 Diusir saja, Mbok.
sr0 Ora tego. Tak kei jatah dhewe. Saiki dheweke sing njogo jemuran seko kucing liyane.
# hujan | hujan | u1
sr2 Udan, Le! Terpal! Endi terpale?
b2 Sudah ditutup semua, Mbok!
sr1 Oh, iyo. Awake dhewe wae sing kudanan. Yo wis, lungguh, ngrungokno udan.
# halodo | halodo | u1
sr1 Panas ngene iki, Le, srengenge lagi sregep. Iwak cepet garing.
b0 Mbok nggak kepanasan?
sr0 Wis garing ket biyen. Ora iso luwih garing maneh, hehe.
# suami | h2-10
sr0 Bojoku biyen nelayan. Sekarang wis tenang nang kono.
b0 …Mbok kangen?
sr0 Saben isuk. Nanging nek jemuran wis kebak, koyo krungu suarane: "Apik, Ni, ojo nganti kudanan."
# sekolah | h3-10
sr0 Ragilku lulus guru, Le. Gajine cilik, nanging bangga.
b1 Mbok pasti bangga juga.
sr0 Nang wisuda, kancane takon, "Ibumu kerjo opo?" Jawabe banter, "Ibuku ngasinke iwak!"
sr1 Sak gedung nyawang aku. Ambuku mungkin yo isih ono. Aku ngadeg jejeg, Le.
`;
OBR_TXT.wati = `
# cepet
wt1 Mas, aku wis mari bagianku. Saiki tak balapan karo jam.
b1 Siapa yang menang, Bu?
wt0 Jamnya curang. Baterainya baru.
# gorengan
wt0 Ono rumuse, Mas. Siji gorengan podo karo sepuluh kaleng.
b0 Kalau dua gorengan?
wt1 Yo lima kaleng. Soale sing lima maneh tak enggo mangan.
# saus
wt0 Sausnya muncrat ke tembok kemarin. Bentuknya mirip Pak Lurah.
b2 Sudah dibersihkan?
wt0 Durung wani, Mas. Mosok Pak Lurah diusap-usap.
# bojo
wt0 Bojoku melaut, aku nang kene. Sing dicekel podo-podo iwak.
b0 Kalau di rumah ngobrolin apa?
wt1 Iwak. Wingi janji ora ngomong iwak sedino. Meneng-menengan sampek bengi.
# hujan | hujan | u1
wt0 Untung saiki nyambut gawene nang njero, Mas. Biyen nek udan, mlayu-mlayu nutup terpal.
b1 Sudah nggak kangen, dong?
wt0 Kangen sithik. Mlayune bareng-bareng karo ngguyu.
# tabung | h2-10
wt0 Gajiku tak celengi, Mas. Nang kaleng sarden bekas.
b0 Buat apa, Bu?
wt0 Anakku pengin sepatu bal-balan. Sing ono paku-pakune ngisore.
wt1 Wis kebak rong kaleng. Sepatu siji, bola siji. Bojoku ora ngerti, arep tak gawe kejutan.
`;
OBR_TXT.imah = `
# label
im0 Kang, label yang ini miring sedikit. Setengah mili.
b0 Nggak kelihatan, Teh.
im0 Sekarang Akang tahu, kan? Nah, pasti kelihatan terus.
b2 …Iya. Aduh. Sekarang kelihatan.
# hitung
im0 Saya kalau jalan suka menghitung langkah. Dari rumah ke sini dua ribu empat ratus dua belas.
b1 Hafal, ya!
im0 Kemarin dua ribu empat ratus tiga belas. Saya balik lagi, cari salahnya di mana.
# ciletuh
im0 Di Ciletuh, ikan asin dijemur sambil lihat laut. Di sini sambil lihat mesin.
b0 Kangen kampung, Teh?
im1 Sedikit. Makanya saya tempel gambar pantai di depan oven. Jadi serasa panas beneran.
# wati
im0 Bu Wati itu cepat, saya teliti. Kalau digabung jadi satu orang, bagus sekali.
b1 Kalau dibalik?
im0 Lambat dan berantakan. Itu kami berdua kalau belum sarapan, Kang.
# hujan | hujan | u1
im0 Kalau hujan, kardusnya jangan ditaruh di lantai, Kang. Lembap.
b0 Sudah Teteh pindahkan semua?
im1 Sudah. Sekalian saya urutkan menurut tinggi. Yang pendek di depan, biar kelihatan semua waktu difoto.
# surat | h2-10
im0 Ibu saya nggak bisa baca, Kang. Jadi kalau kirim kabar, saya kirim kaleng.
b0 Kaleng sarden?
im0 Di tutupnya saya tempel bintang. Satu bintang artinya sehat. Dua bintang artinya betah.
im1 Bulan ini saya tempel tiga. Ibu pasti bingung, terus senyum-senyum sendiri.
`;
OBR_TXT.ibu = `
# rantang
ibu0 Le, rantang Ibu yang hijau di kamu, ya?
b2 Ehm… yang mana, Bu?
ibu0 Yang Ibu kasih waktu kamu berangkat ke Jakarta. Lima tahun lalu.
b0 …Masih ada, Bu. Kupakai tempat kail.
ibu1 Oalah. Ya sudah. Yang penting masih dipakai.
# tetangga
ibu0 Tadi tetangga tanya, "Dambi kerja apa sekarang?" Ibu jawab, "Mancing."
b0 Terus mereka bilang apa?
ibu0 "Kasihan." Ibu jawab lagi, "Iya, kasihan ikannya."
b1 Hahaha! Ibu!
# makan
ibu0 Sudah makan?
b0 Sudah, Bu.
ibu0 Makan apa?
b0 Mi cup.
ibu0 Ibu tanya lagi, ya, Le. Sudah makan?
# kecil
ibu1 Kamu waktu kecil pernah mancing di bak mandi, Le. Dua jam.
b1 Dapat apa?
ibu0 Dapat sikat gigi Bapakmu. Kamu bangga sekali. Minta digoreng.
# telepon
ibu0 Ibu sudah bisa kirim gambar di HP, Le. Kemarin Ibu kirim ke kamu.
b0 Yang gambarnya gelap semua itu, Bu?
ibu0 Itu rawon.
b1 Oh. Pantas.
# hujan | hujan | u1
ibu0 Payungnya mana, Le?
b0 Nggak deras, kok, Bu.
ibu0 Ibu nggak tanya derasnya. Ibu tanya payungnya.
# pingsan | pingsan | u3
ibu2 Le, Ibu dengar kamu pingsan. Kenapa Ibu tahunya dari orang lain?
b0 Aku takut Ibu khawatir.
ibu0 Khawatir itu pekerjaan Ibu, Le. Sudah dua puluh tahun lebih. Jangan diambil alih.
b0 …Maaf, Bu. Lain kali aku kabari duluan.
ibu1 Nah. Sekarang duduk. Ibu ambilkan nasi.
# malam | h2-10
ibu0 Waktu kamu di Jakarta, tiap malam Ibu lihat ramalan cuaca Jakarta.
b0 Buat apa, Bu?
ibu0 Kalau hujan, Ibu doakan kamu nggak lembur. Kalau panas, Ibu doakan AC-nya nyala.
b0 …Aku nggak pernah tahu.
ibu1 Sekarang Ibu lihat cuaca Saguling. Lebih enak, Le. Doanya tinggal satu: semoga ikannya banyak.
# bangga | h4-10
ibu0 Ibu dulu pengin kamu kerja kantoran, Le. Pakai kemeja, duduk, aman.
b0 Ibu kecewa?
ibu0 Ibu simpan foto hari pertamamu kerja. Kamu senyum, tapi matanya nggak ikut.
ibu1 Kemarin Ibu ganti fotonya. Yang kamu pegang ikan. Matanya sampai hilang saking senyumnya.
`;
OBR_TXT.tejo = `
# helm
tj0 Helm kuning ini sudah menyelamatkan saya tiga kali, Mas.
b2 Kejatuhan bata?
tj0 Mangga. Tiga-tiganya mangga. Pohon tetangga proyek.
# ukur
tj0 Ukur dua kali, potong satu kali. Itu ilmu bapak saya.
b0 Kalau ukurnya beda?
tj1 Nah, itu baru ukur yang ketiga. Yang keempat biasanya minum kopi dulu.
# tukang
tj0 Tukang saya, si Gendon, bisa tidur di atas perancah sambil berdiri.
b2 Bahaya, Mas!
tj0 Makanya saya ikat. Pas bangun, dia kira lagi kerja. Langsung ngecat lagi.
# retak
tj0 Tembok retak itu kayak orang ngomel, Mas. Jangan langsung ditutup. Dicari dulu sebabnya.
b0 Kalau sudah ketemu?
tj1 Baru ditutup. Sama seperti di rumah. Biasanya sebabnya saya.
# maket
tj0 Maket rumah impian saya tambah satu kamar, Mas.
b1 Anaknya mau nambah?
tj0 Bukan. Anak saya bilang, "Pak, buat kamar Bapak. Bapak tidurnya di sofa terus."
# hujan | hujan | u1
tj0 Hujan begini cor-coran libur. Semen itu manja, Mas.
b0 Jadi ngapain, Mas?
tj0 Saya gambar. Dari tadi gambar atap. Lucu, ya. Kalau hujan, yang kepikiran atap.
# warisan | h2-10
tj0 Saya kalau lewat bangunan lama buatan saya, suka berhenti sebentar.
b0 Mengecek retaknya?
tj0 Mendengar. Ada yang suara anak-anak, ada yang suara orang masak.
tj1 Orangnya nggak kenal saya, Mas. Nggak apa-apa. Temboknya kenal.
# sekolah | h3-10
tj0 Anak saya yang besar masuk teknik sipil, Mas. Kemarin dia mengoreksi hitungan saya.
b1 Benar hitungannya?
tj0 Benar. Saya kelebihan besi empat batang.
tj1 Saya pura-pura cemberut. Padahal di kamar mandi saya joget, Mas.
`;
OBR_TXT.bayu = `
# klakson
by0 Mas, orang beli mobil itu yang dicoba pertama apa, coba?
b0 Mesinnya?
by0 Klaksonnya. Selalu. Saya sampai pakai penutup telinga.
# tidur
by0 Kemarin ada bapak-bapak mencoba kursi mobil. Direbahkan, merem.
b1 Nyaman, ya.
by0 Nyaman. Dua jam. Istrinya menunggu di depan, dikira lagi tawar-menawar.
# parkir
by0 Saya jualan mobil, Mas. Tapi jujur, saya nggak bisa parkir paralel.
b2 Terus yang menguji SIM?
by1 Makanya ujiannya parkir lurus. Hehe. Jangan bilang siapa-siapa.
# wangi
by0 Pengharum mobil paling laku itu rasa kopi, Mas.
b0 Aku malah bau ikan terus.
by1 Wah, itu langka! Saya sebut edisi pesisir. Nggak bisa dipalsukan.
# hujan | hujan | u1
by0 Hujan begini showroom ramai, Mas. Penuh.
b1 Laris, dong.
by0 Berteduh semua. Tapi saya kasih teh, saya kasih brosur. Tahun lalu satu orang jadi beli. Payungnya ketinggalan, mobilnya kebeli.
# motor | h2-10
by0 Saya dulu ngamen, Mas. Di lampu merah depan sana.
b0 Di sini?
by0 Iya. Saya hafal semua merek dari bawah. Ada satu bapak tiap hari buka kaca, tanya, "Sudah makan?"
by1 Dia yang punya showroom ini. Jadi kalau ada pengamen lewat, Mas, saya yang buka pintu.
`;
OBR_TXT.darto = `
# kentongan
dt0 Kentongan ini ada bahasanya, Mas. Satu kali, aman. Dua kali, waspada. Tiga kali…
b2 Bahaya?
dt0 Tiga kali itu saya minta kopi. Bu Lumi sudah hafal.
# maling
dt0 Kemarin malam ada yang manjat pagar. Saya kejar!
b2 Maling?
dt0 Pak RW. Lupa bawa kunci.
b1 Hahaha! Terus?
dt1 Saya bantu dorong dari bawah. Nyangkut sarungnya.
# kucing
dt0 Kucing belang itu tiap malam ikut saya ronda, Mas. Jalannya di depan.
b0 Jadi asisten, ya.
dt0 Asisten apa. Dia yang pegang rute. Saya belok kiri, dia duduk sampai saya ikut kanan.
# tamu
dt0 Tamu wajib lapor, Mas. Kemarin ada yang lapor dengan sangat lengkap.
b0 Siapa?
dt1 Anak kecil kelas dua. Lapor mau main ke rumah temannya, pulang jam lima, bawa dua kelereng.
# hujan | hujan | u1
dt0 Hujan begini rondanya sambil nyanyi, Mas. Biar maling tahu saya nggak takut.
b1 Lagunya apa?
dt0 Keroncong. Kata warga, malingnya nggak takut, tapi nggak tega.
# malamsekali | malam | u1
dt0 Jam segini yang masih nyala cuma tiga rumah. Yang satu mahasiswa skripsi, yang satu bayi baru lahir.
b0 Yang satu lagi?
dt1 Pos saya. Kalau saya padam, yang dua itu jadi sendirian.
# bangga | h2-10
dt0 Saya dulu pengin jadi tentara, Mas. Tinggi saya kurang dua senti.
b0 Kecewa, Pak?
dt0 Lama. Terus suatu malam ada ibu-ibu bilang, "Saya bisa tidur karena dengar kentongan Bapak."
dt1 Dua senti itu nggak ada apa-apanya, Mas.
`;
OBR_TXT.lumi = `
# uduk
lm0 Mas, nasi uduk itu santannya jangan pelit. Nanti nasinya tersinggung.
b1 Nasi bisa tersinggung, Bu?
lm1 Bisa. Jadi pera. Diajak ngomong juga diam.
# subuh
lm0 Saya bangun jam dua. Yang bangun duluan di gang ini cuma saya sama ayam Pak Slamet… bukan, ayam Pak RT.
b0 Siapa yang lebih pagi?
lm0 Saya. Sekarang ayamnya yang kaget.
# langganan
lm0 Ada mahasiswa tiap hari beli nasi saja. Tanpa lauk.
b0 Lagi irit, ya, Bu.
lm0 Saya taruh telur di bawah nasinya. Saya tutup rapat.
lm1 Besoknya dia datang lagi. Nggak bilang apa-apa, tapi meja saya dilap sampai kinclong.
# sambal
lm0 Kemarin ada yang minta sambalnya dipisah. Terus minta tambah. Terus minta tambah.
b1 Doyan, ya.
lm1 Akhirnya nasinya yang saya pisah, Mas.
# hujan | hujan | u1
lm0 Hujan begini orang malas masak. Rezeki saya, Mas!
b1 Ramai, Bu?
lm0 Ramai yang WA. "Bu, sisakan, ya." Semua minta disisakan. Kalau semua disisakan, yang dijual apa?
# lulus | h2-10
lm0 Lihat foto-foto di dinding itu, Mas? Itu mahasiswa yang dulu langganan. Semua pakai toga.
b0 Banyak sekali, Bu.
lm0 Saya ini nggak tamat SD. Tapi tiap tahun saya punya yang wisuda.
lm1 Yang paling pojok itu sekarang dokter. Kalau pulang, pesannya tetap: nasi uduk, tanpa lauk. Ngeledek dia.
`;
OBR_TXT.nisa = `
# jarum
ns0 Mas, yang paling takut jarum suntik itu siapa, coba?
b0 Anak kecil?
ns0 Bapak-bapak bertato. Kemarin ada yang pegangan tiang infus sambil baca doa keras-keras.
b1 Terus disuntik?
ns1 Belum, Mas. Baru saya buka kapasnya.
# sayur
ns0 Hari ini sudah makan sayur?
b0 …Daun bawang dihitung?
ns0 Di mana daun bawangnya?
b2 Di mi.
ns1 Saya catat, ya: pasien bandel, tapi jujur.
# tulisan
ns0 Tugas saya yang paling berat bukan jaga malam, Mas. Tapi membaca tulisan dr. Hendri.
b1 Separah itu?
ns0 Kemarin saya kira resep. Ternyata dia menggambar ikan.
# novel
ns0 Saya lagi baca novel. Tokohnya sakit parah di bab tiga.
b0 Sedih, dong.
ns0 Saya kesal, Mas. Dosis obatnya salah. Saya sampai kirim surat ke penulisnya.
# malamjaga | malam | u1
ns0 Jaga malam itu sepi, Mas. Yang bunyi cuma jam dinding sama dengkuran Pak satpam.
b0 Nggak ngantuk?
ns1 Ngantuk. Makanya saya susun kapas menurut ukuran. Sudah tiga kali malam ini.
# hujan | hujan | u1
ns0 Mas kehujanan? Sini, duduk. Handuknya di situ.
b0 Nggak apa-apa, Sus. Cuma basah sedikit.
ns0 "Nggak apa-apa" itu kalimat yang paling sering saya dengar sebelum orang bersin tujuh kali.
# pingsan | pingsan | u3
ns2 Mas Dambi. Duduk. Saya mau marah sebentar.
b0 …Iya, Sus.
ns0 Badan itu bukan perahu sewaan, Mas. Nggak bisa dikembalikan kalau rusak. Cuma punya satu.
b0 Maaf. Aku janji makan teratur.
ns1 Sudah. Marahnya selesai. Ini roti, dari saya, bukan dari klinik.
# kenapa | h2-10
ns0 Dulu Nenek saya sakit, Mas. Ada suster yang tiap malam membetulkan selimutnya. Padahal nggak diminta.
b0 Jadi Suster ingin seperti itu?
ns0 Saya lupa nama obatnya, lupa nama penyakitnya. Yang saya ingat cuma selimut itu.
ns1 Makanya kalau jaga malam saya keliling terus. Selimut itu obat juga, Mas.
`;
OBR_TXT.hendri = `
# resep
hn0 Dambi, saya mau tulis resep buat kamu. Tidur delapan jam, tiga kali sehari.
b1 Dok, itu nggak muat.
hn0 …Benar. Saya memang kurang tidur.
# pelampung
hn0 Tadi ada pasien cerita panjang sekali. Saya mengangguk-angguk. Terus saya sadar.
b0 Sadar apa, Dok?
hn0 Saya mengangguk karena membayangkan pelampung.
b1 Pasiennya tahu?
hn1 Dia tanya, "Umpannya apa, Dok?" Ternyata pemancing juga.
# tensi
hn0 Tensi orang itu naik di tiga tempat: di jalan macet, di kantor, dan di ruang saya.
b0 Turunnya di mana?
hn1 Di pinggir danau. Sayang danau tidak bisa dimasukkan ke kapsul.
# kopi
hn0 Saya larang pasien minum kopi lebih dari dua gelas.
b0 Dokter sendiri?
hn0 Satu gelas. Gelasnya dari istri saya. Muat satu liter.
# hujan | hujan | u1
hn0 Hujan begini yang datang pasti batuk, pilek, dan orang yang mengaku tidak kehujanan.
b1 Padahal rambutnya basah?
hn0 Padahal ada daun di kepalanya, Dambi.
# ikan | h2-10
hn0 Sudah tiga bulan saya mancing tiap Sabtu. Dapat nol.
b1 Dokter nggak bosan?
hn0 Kemarin akhirnya ada yang menyambar. Besar. Saya panik, joran saya serahkan ke anak kecil di sebelah.
b2 Terus?
hn1 Dia dapat, saya yang difoto. Di klinik orang-orang masih memberi selamat. Saya belum sanggup jujur.
# pasien | h3-10
hn0 Dulu saya mengukur hari dari berapa pasien yang sembuh. Lama-lama berat.
b0 Karena tidak semuanya sembuh?
hn0 Iya. Lalu ada seorang kakek bilang, "Dok, saya ke sini bukan minta sembuh. Saya senang didengarkan."
hn1 Sejak itu kursi pasien saya ganti yang lebih empuk.
`;
OBR_TXT.ahong = `
# putus
ah0 Dambi, senar Koh putus tiga kali sama ikan kumis itu. Kamu tahu apa yang Koh rasakan?
b0 Kesal?
ah0 Bangga. Yang mengalahkan Koh bukan sembarangan ikan.
b1 Yang ketiga kalinya juga bangga?
ah1 Yang ketiga Koh nangis, hahaha.
# pembeli
ah0 Ada anak muda masuk, tanya, "Koh, umpan yang pasti dapat apa?"
b0 Dijawab apa?
ah0 Koh tunjuk pasar ikan di seberang.
# kail
ah0 Kail kecil itu jangan diremehkan. Koh pernah dapat patin besar pakai kail nomor dua belas.
b2 Kok kuat?
ah0 Bukan kuat. Patinnya sopan.
# istri
ah0 Istri Koh bilang, toko ini isinya sama dengan rumah. Joran semua.
b1 Terus disuruh pilih?
ah0 Iya. "Joran atau aku." Koh jawab, "Lho, yang pegang ujung jorannya kan kamu."
b1 Lolos?
ah1 Lolos. Tapi joran di kamar mandi harus keluar.
# hujan | hujan | u1
ah0 Hujan begini pembeli cuma lihat-lihat. Koh juga cuma lihat-lihat mereka.
b0 Jadi saling lihat, dong.
ah1 Ada yang malu, akhirnya beli pelampung satu. Koh kasih diskon karena sudah menemani.
# langka | langka | u3
ah2 Kamu dapat {ikan}? Pegang dulu, pegang dulu. Ceritanya jangan di pintu. Duduk.
b1 Cuma cerita, Koh. Ikannya nggak kubawa.
ah0 Cerita lebih awet. Ikan di foto itu lama-lama pudar. Ikan di cerita lama-lama malah tambah besar.
# ayah | h2-10
ah0 Toko ini dulu toko kelontong Papa. Koh diam-diam taruh satu joran di pojok.
b0 Papa Koh marah?
ah0 Marah. Besoknya jorannya laku. Papa diam, terus bilang, "Taruh dua."
ah1 Sekarang kelontongnya yang tinggal satu rak di pojok. Koh nggak pernah pindahkan. Itu rak Papa.
# tua | h3-10
ah0 Mata Koh sudah susah masukkan senar ke lubang kail.
b0 Sini, kubantu.
ah0 Dulu Koh yang masukkan buat orang-orang tua di sini. Koh pikir, kok lama sekali mereka bilang terima kasihnya.
ah1 Sekarang Koh tahu. Terima kasih, Dambi.
`;
OBR_TXT.ooh = `
# sandal
oh0 Kasep, sandal di depan kos itu ada sebelas. Yang ngekos cuma empat.
b0 Terus yang tujuh punya siapa, Bu Haji?
oh0 Itu yang Ibu pikirkan dari Lebaran.
# kereta
oh0 Ibu mah hafal kereta dari suaranya. Itu yang tadi, telat empat menit.
b1 Hebat!
oh1 Kalau jemuran goyang ke kiri, dari Jakarta. Kalau ke kanan, dari Surabaya.
# yogi
oh0 Kang Yogi bilang mau bayar kos pakai ikan babon.
b1 Diterima, Bu Haji?
oh0 Ibu bilang, "Boleh, mana ikannya?" Katanya, "Belum dapat." Ya sama, Ibu juga belum kasih kuncinya.
# galon
oh0 Siapa yang habiskan galon tapi nggak diganti?
b2 Bukan aku, Bu Haji!
oh1 Ibu tahu. Ibu sendiri. Tapi Ibu tanya saja dulu, siapa tahu ada yang mengaku.
# jumat | jumat | u1
oh0 Hari ini Ibu goreng bala-bala. Minyaknya baru, hatinya lama.
b1 Hatinya lama itu bagus atau jelek, Bu Haji?
oh1 Bagus, Kasep. Sudah tahan panas.
# hujan | hujan | u1
oh0 Jemuran! Aduh, jemuran siapa itu belum diangkat?
b0 Kaosku, Bu Haji…
oh0 Sudah Ibu angkat. Ibu lipat juga. Tapi kaos kakinya cuma ada sebelah. Yang satunya ikut kereta, mungkin.
# anak | h2-10
oh0 Anak Ibu tiga, jauh-jauh semua. Kamar kosong. Makanya Ibu buka kos.
b0 Biar ramai, ya.
oh0 Orang kira Ibu cari uang. Padahal Ibu cari yang bilang, "Bu, saya pulang."
oh1 Jadi kamu jangan lupa bilang itu, ya. Biar malam juga.
# pak | h3-10
oh0 Pak Haji dulu masinis, Kasep. Kalau lewat belakang rumah, dia bunyikan peluit dua kali.
b0 Buat Bu Haji?
oh0 Buat Ibu. Artinya, "Sebentar lagi pulang, siapkan teh."
oh1 Sekarang kadang masih ada yang lewat, peluitnya dua kali. Ibu tetap seduh, satu cangkir.
`;
OBR_TXT.yogi = `
# tugas
yg0 Kang, tugasku dikumpul besok jam delapan. Sekarang baru jadi judulnya.
b2 Terus kok di sini?
yg1 Cari inspirasi. Judulnya juga baru jadi setengah.
# mi
yg0 Aku sudah hitung, Kang. Uangku cukup sampai akhir bulan, asal akhir bulannya hari Kamis.
b1 Sekarang hari apa?
yg0 Jangan ditanya, Kang.
# umpan
yg0 Aku bikin adonan umpan di kamar. Ternyata wanginya menyebar sampai kamar Teh Rini.
b0 Dia marah?
yg0 Dia kira aku bikin kue. Dia ketuk pintu, bawa piring.
# kamar
yg0 Kamarku itu rapi, Kang. Cuma lantainya yang nggak kelihatan.
b1 Ketutup apa?
yg1 Barang-barang yang sebenarnya sudah rapi, tapi lagi istirahat.
# hujan | hujan | u1
yg0 Hujan begini enaknya tidur, Kang. Panasnya juga enak buat tidur.
b0 Kalau mendung?
yg0 Mendung itu pemanasan. Sebelum tidur.
# ibu | h2-10
yg0 Semalam Ibu telepon. Tanya kuliah lancar nggak. Aku bilang lancar.
b0 Padahal?
yg0 Ada satu yang ngulang. Aku diam lama. Ibu bilang, "Ngulang juga nggak apa-apa, asal pulang Lebaran."
yg1 Ibu sudah tahu, Kang. Nggak tahu dari mana. Hari ini aku buka bukunya lagi.
`;
OBR_TXT.rini = `
# sif
ri0 Kang, hari ini hari apa, ya?
b0 Habis sif malam, Teh?
ri0 Tadi saya ucapkan selamat pagi ke satpam. Dia jawab selamat sore.
# kulkas
ri0 Siapa yang menaruh ikan di rak telur?
b2 …Itu aku.
ri0 Tadi saya buka kulkas setengah sadar. Dia menatap saya, Kang. Saya minta maaf ke dia.
# yogi
ri0 Kang Yogi kemarin sakit perut. Saya tanya makan apa.
b0 Makan apa?
ri1 "Roti, Teh. Tanggalnya sih sudah lewat, tapi bulannya belum."
# tanaman
ri0 Saya pelihara kaktus. Katanya paling gampang dirawat.
b0 Sehat kaktusnya?
ri0 Terlalu sehat, Kang. Jemuran saya sudah tiga kali kesangkut.
# hujan | hujan | u1
ri0 Payung saya ketinggalan di klinik. Payung klinik ketinggalan di kos.
b1 Jadi sekarang?
ri1 Dua-duanya aman, kering. Yang basah cuma saya.
# pasien | h2-10
ri0 Kemarin ada nenek pulang dari klinik, sembuh. Dia pegang pipi saya, bilang, "Neng capek, ya?"
b0 …Terus?
ri0 Saya jawab nggak. Begitu beliau pergi, saya nangis di gudang obat lima menit.
ri1 Habis itu lega, Kang. Kadang yang dirawat itu gantian.
`;
OBR_TXT.oman = `
# kacang
om1 A, rahasia kupat tahu itu di ulekannya. Harus pakai perasaan.
b0 Perasaan apa, Mang?
om1 Kemarin tim bola kesayangan Mang kalah, Mang kesal. Bumbunya halus sekali.
# kerupuk
om1 Ada pelanggan pesan kupat tahu, nggak pakai kupat, nggak pakai tahu.
b2 Terus isinya apa?
om1 Kerupuk, A. Sama bumbu. Dia bayar penuh, senang, besoknya bawa teman.
# pagi | pagi | u1
om1 Pagi, A! Uapnya masih naik. Ini jam terbaik makan kupat.
b1 Kenapa, Mang?
om1 Lima menit lagi orang kantor turun dari kereta. Mereka makannya sambil lari. Kasihan kupatnya.
# roda
om1 Gerobak Mang ini sudah ke mana-mana, A. Pernah sampai Lembang.
b0 Jauh! Didorong?
om1 Remnya lepas, A. Mang yang ikut dia.
# hujan | hujan | u1
om1 Hujan-hujan makan kupat tahu, kuah kacangnya nambah terus, ya.
b1 Kok bisa?
om1 Kecampur air hujan, A. Sini, geser sedikit ke bawah terpal.
# bapak | h2-10
om1 Dulu Bapak Mang jualan di titik ini juga. Gerobaknya kayu, belum ada rodanya.
b0 Dipikul?
om1 Dipikul, dari Cicadas. Kalau capek, istirahatnya pas di sini. Lama-lama jadi pangkalan.
om1 Jadi pelanggan pertama Mang itu, sebenarnya, kaki Bapak yang pegal.
`;
OBR_TXT.odih = `
# belang
od0 Si Belang itu kalau tidur pilih-pilih buku, Jang.
b1 Sukanya buku apa?
od0 Ensiklopedia. Tebal. Kalau buku puisi, katanya kurang empuk.
# telat
od0 Ada yang mengembalikan buku kemarin. Pinjamnya tahun sembilan puluh.
b2 Ini kan toko, Bah, bukan perpustakaan.
od1 Abah juga heran. Tapi dendanya Abah terima.
# ikan
od0 Jang, Abah punya buku judulnya "Cara Menangkap Ikan dengan Sabar".
b0 Isinya bagus?
od0 Halaman terakhirnya belum datang. Katanya ditunggu saja.
# hujan | hujan | u1
od0 Hujan begini buku-buku senang. Ada yang datang berteduh, terus pura-pura baca.
b0 Pura-pura?
od1 Bukunya terbalik, Jang. Tapi lama-lama dia balik juga. Terus dia beli.
# cahya
od0 Kamu pernah ketemu kembaran Abah?
b1 Aki Cahya? Pernah.
od0 Waktu kecil kami rebutan lampu. Abah mau baca, dia mau gelap supaya lihat kunang-kunang.
b0 Terus siapa yang menang?
od1 Ibu. Kami berdua disuruh tidur.
# kacamata
od0 Jang, lihat kacamata Abah?
b0 Di kepala, Bah.
od0 Bukan yang itu. Yang itu buat mencari yang satunya.
# tutup | h2-10
od0 Anak-anak sekarang bacanya di HP. Ada yang bilang toko Abah sebentar lagi tutup.
b0 Abah khawatir?
od0 Lalu datang anak kecil, menabung recehan tiga bulan, beli satu buku dinosaurus. Dia peluk bukunya sampai ke pintu.
od1 Selama masih ada yang memeluk buku, Abah buka.
# istri | h3-10
od0 Di buku-buku tua itu kadang Abah selipkan surat buat istri Abah.
b0 Beliau suka baca?
od0 Dulu beliau yang menata rak ini. Jadi Abah selipkan saja, siapa tahu sedang dirapikan.
od1 Kalau kamu beli buku dan ada suratnya, baca saja, Jang. Isinya cuma cerita hari itu.
`;
OBR_TXT.nadia = `
# cermin
nd0 Kang, orang kalau ngaca di distro itu ada tiga gaya.
b1 Apa saja, Teh?
nd0 Yang pura-pura betulkan kerah. Yang miring kanan-kiri. Sama yang senyum, terus kaget sendiri.
b2 …Aku yang mana?
nd1 Yang ketiga, Kang. Tadi saya lihat.
# ukuran
nd0 Ada yang beli kaos, maunya ukuran pas. Saya tanya, pas buat kapan?
b0 Maksudnya?
nd1 Sebelum Lebaran atau sesudah. Itu beda dua nomor, Kang.
# warna
nd0 Saya seharian bikin warna hijau. Hijau daun sudah, hijau lumut sudah.
b0 Yang dicari hijau apa?
nd0 Hijau "tadi pagi di Situ Datar Buana". Pelanggannya cuma bilang begitu.
# benang
nd0 Kaos itu ada perasaannya, Kang. Kalau dicuci sambil marah-marah, melar.
b0 Masa?
nd1 Coba saja. Punya adik saya sekarang bisa dipakai berdua.
# hujan | hujan | u1
nd0 Hujan begini sablonannya lama kering. Saya tiup-tiup dari pagi.
b1 Pusing, dong.
nd1 Pusing. Tapi desainnya jadi dapat ide. Judulnya "Berkunang-kunang".
# mesin | h2-10
nd0 Mesin jahit pertama saya punya Nenek. Yang digoyang pakai kaki.
b0 Masih dipakai?
nd0 Masih, buat jahitan terakhir tiap desain baru. Harus lewat mesin itu dulu.
nd1 Nenek dulu bilang, baju bagus itu yang bikin orang berdiri lebih tegak. Saya masih mengejar itu, Kang.
`;
OBR_TXT.cs = `
# tanya
cs0 Selamat datang di Stasiun. Ada yang bisa dibantu?
b0 Pertanyaan paling aneh hari ini apa, Mbak?
cs0 "Mbak, kereta yang jam tujuh berangkatnya jam berapa?"
b1 Dijawab apa?
cs1 Dengan senyum, Mas. Itu ada pelatihannya.
# tertinggal
cs0 Barang tertinggal minggu ini: payung sembilan, jaket tiga, gigi palsu satu.
b2 Gigi palsu?
cs0 Sudah diambil. Bapaknya telepon, tapi kami butuh waktu lama memahami laporannya.
# lari
cs0 Kalau ada yang lari ke peron, saya bisa tebak dia naik kereta apa dari gaya larinya.
b0 Serius?
cs1 Yang larinya santai, keretanya masih lama. Yang larinya kencang, keretanya sudah berangkat.
# hujan | hujan | u1
cs0 Hati-hati, lantainya licin, Mas. Sudah saya pasang tandanya.
b1 Rapi sekali.
cs0 Tadi pagi ada yang kesandung tandanya. Sekarang saya pikirkan tanda buat tandanya.
# pelukan | h2-10
cs0 Di stasiun itu, yang paling sering saya lihat bukan kereta, Mas.
b0 Apa?
cs0 Orang yang sudah dadah, tapi belum pergi juga. Berdiri, sampai keretanya nggak kelihatan.
cs1 Kalau ada yang begitu, pengumuman berikutnya saya tunda sebentar. Jangan bilang atasan saya.
`;
OBR_TXT.darsa = `
# buntet
hd0 Jang, si Buntet hari ini tidak mau makan.
b0 Sakit, Pak Haji?
hd0 Tadi Bapak lihat, perutnya penuh. Semalam ada yang melempar sisa hajatan. Dia makan rengginang.
# sarung
hd0 Sarung Bapak ini sudah ikut tiga kali tercebur kolam.
b2 Pak Haji nggak apa-apa?
hd1 Bapak tidak. Sarungnya yang trauma. Kalau dekat air, dia naik sendiri.
# pipa
hd0 Semua orang rebutan lapak dekat pipa. Katanya ikannya banyak.
b0 Memang benar, kan?
hd0 Benar. Tapi dari dulu tidak ada yang tanya kenapa. Bapak kasih makan di situ tiap pagi, Jang. Kebiasaan, dekat dapur.
# wasit
hd0 Jadi juri itu susah. Kemarin dua orang rebutan satu ikan. Kailnya dua-duanya nyangkut.
b0 Terus keputusannya?
hd1 Bapak tanya ikannya. Dia berontak ke kiri. Ya sudah, yang kiri menang.
# hujan | hujan | u1
hd0 Kolam kalau hujan airnya naik. Bapak harus jaga, takut ikannya jalan-jalan ke sawah.
b1 Pernah kejadian?
hd0 Pernah. Pak RT panen padi, dapat bonus lele.
# kejujuran | h2-10
hd0 Warung di sini tidak dijaga, Jang. Cuma kotak. Orang bilang Bapak nekat.
b0 Pernah kurang uangnya?
hd0 Malah lebih. Tiap bulan. Ada yang diam-diam melebihkan.
hd1 Bapak tidak pernah cari tahu siapa. Nanti kebaikannya jadi malu.
# kolam | h3-10
hd0 Dulu di sini rawa, tempat orang buang sampah. Almarhumah istri Bapak yang bilang, "Gali saja, isi ikan."
b0 Makanya namanya Barokah?
hd0 Itu nama beliau, Jang. Siti Barokah.
hd1 Jadi kalau orang bilang, "Ayo ke Barokah," Bapak selalu senyum sendiri.
`;
OBR_TXT.gatot = `
# toa
gt1 Mas, toa iki mau isuk macet. Aku pengumuman nganggo tangan.
b1 Peserta mengerti?
gt0 Kabeh malah melu senam.
# hakim
gt0 Jadi panitia itu harus tegas. Tadi ada yang protes, katanya ikannya lawan kelihatan lebih bahagia.
b2 Itu masuk peraturan?
gt1 Belum. Saya catat buat musim depan.
# piala
gt0 Piala itu saya lap tiap hari, Mas. Sampai tulisannya hampir hilang.
b0 Kenapa nggak disimpan saja?
gt0 Kalau disimpan, nanti saya kangen.
# doel
gt0 Cak Doel iku lek menang pidatone mung siji: "Ayo mangan."
b1 Pendek sekali.
gt1 Itulah sebabe penonton seneng lek dekne menang.
# hujan | hujan | u1
gt0 Hujan, Mas. Tenda panitia bocornya tepat di buku skor.
b0 Waduh, skornya?
gt0 Luntur. Yang tadi dua kilo jadi dua puluh. Pesertanya diam-diam saja.
# panitia | h2-10
gt0 Saya ini nggak bisa mancing, Mas.
b2 Serius, Pak?
gt0 Nggak sabaran. Tapi saya suka lihat orang nunggu. Muka orang nunggu itu paling jujur.
gt1 Dua puluh tahun saya di pinggir kolam. Nggak pernah dapat ikan, tapi pulang selalu bawa cerita.
`;
OBR_TXT.rina = `
# struk
rn0 Struknya mau dibawa, A?
b0 Nggak usah, Mbak.
rn0 Tuh, kan. Nggak ada yang mau. Padahal di belakangnya saya tulis pantun.
b2 Eh, sini, kubaca!
# bebek
rn0 Tadi ada bebek masuk, A. Muter-muter, terus berhenti di rak telur.
b1 Waduh.
rn0 Dia diam lama. Saya jadi nggak enak. Akhirnya saya tutup pakai koran.
# roti
rn0 Roti diskon malam itu yang beli orangnya sama terus, A.
b0 Siapa?
rn1 Saya.
# pintu
rn0 Kalau sepi, saya latihan bilang selamat datang. Nadanya ada lima.
b1 Yang mana yang paling bagus?
rn0 Yang keempat. Tapi pas saya pakai, yang masuk cuma angin.
# hujan | hujan | u1
rn0 Hujan, ya, A? Payung ada, jas hujan ada, mi cup panas juga ada.
b1 Lengkap banget.
rn1 Matahari lagi kosong, A. Tapi ada minyak kayu putih, hangatnya mirip.
# kuliah | h2-10
rn0 Saya sambil kuliah, A. Kelas malam, lewat HP. Kalau ada pembeli, saya mute.
b0 Capek, dong, Mbak.
rn0 Minggu lalu lupa mute. Sekelas dengar saya bilang, "Pakai kantong, A?"
rn1 Dosennya jawab, "Tidak, terima kasih." Dapat A saya, A.
`;
OBR_TXT.dodik = `
# sepatu
dk0 Mas, pintu otomatise iki kadang mbukak dewe.
b2 Nggak ada orangnya?
dk0 Nggak ada. Tak sapa wae, "Monggo." Daripada dianggap sombong.
# cokelat
dk0 Yang paling laris dekat kasir itu cokelat kecil. Nggak ada yang niat beli.
b0 Terus kenapa dibeli?
dk1 Karena antre. Makanya kalau sepi, saya lama-lamakan scan-nya.
# mi
dk0 Ono arek nyeduh mi cup, banyune adem.
b1 Dia sadar?
dk0 Sadar pas suapan pertama. Tapi gengsi, Mas. Dihabiskan. Kriuk-kriuk.
# hujan | hujan | u1
dk0 Udan ngene iki sing payu payung karo gorengan, Mas.
b0 Di sini ada gorengan?
dk1 Nggak ada. Makanya yang tanya gorengan akhirnya beli payung, buat cari gorengan.
# saklar
dk0 Toko ini nggak pernah tutup, Mas. Jadi nggak ada yang tahu saklar lampunya di mana.
b1 Serius?
dk0 Kemarin teknisi datang, tanya. Kami bertiga saling pandang.
# band | h2-10
dk0 Aku biyen anak band, Mas. Vokalis.
b1 Wah! Lagunya apa?
dk0 Cuma satu lagu. Bubar sebelum bikin yang kedua. Drummernya nikah, gitarisnya nikah.
b0 Sama siapa?
dk1 Sama satu sama lain, Mas. Saya yang nyanyi di resepsinya. Lagu yang satu itu.
`;
OBR_TXT.tiwi = `
# malam1
tw0 Selamat malam, Kak. Jam segini yang belanja cuma tiga jenis orang.
b0 Apa saja?
tw0 Yang lembur, yang lapar, sama yang habis nonton film horor nggak berani pulang.
b1 Aku yang kedua.
tw1 Syukurlah. Yang ketiga tadi baru pulang sesudah saya temani sampai parkiran.
# freezer
tw0 Kalau ngantuk, saya buka freezer es krim sebentar, Kak.
b1 Biar segar?
tw0 Iya. Tapi kemarin saya ketiduran di situ. Bangun-bangun poni saya berdiri.
# musik
tw0 Lagu tokonya diputar terus. Dua belas lagu, berulang.
b0 Bosan?
tw0 Sudah lewat bosan, Kak. Sekarang saya tahu di menit berapa penyanyinya ambil napas.
# hujan | hujan | u1
tw0 Hujan malam-malam begini enaknya dengar suaranya di atap.
b0 Sepi, ya.
tw1 Sepi, tapi terang. Katanya dari ujung jalan toko ini kelihatan kayak akuarium. Saya ikannya.
# skripsi | h2-10
tw0 Saya ambil sif malam biar siangnya bisa jaga Bapak, Kak. Lagi sakit.
b0 …Semoga cepat pulih, Mbak.
tw0 Kemarin beliau sudah bisa jalan sampai pagar. Katanya mau jemput saya pagi-pagi.
tw1 Beneran dijemput, Kak. Jalannya pelan sekali. Itu jalan pulang paling bagus seumur hidup saya.
`;
OBR_TXT.iwan = `
# pelampung
iw0 Dambi, pelampung merah sama kuning itu bedanya apa, coba tebak.
b0 Yang merah buat air keruh?
iw0 Bukan. Yang kuning lebih mahal lima ratus.
b1 Jujur banget, Kang.
iw1 Kalau bohong, kamu tiap hari lewat sini. Saya yang capek menghindar.
# lapak
iw0 Enak jualan di sebelah tendamu. Aman, teduh, wangi masakan.
b1 Mau ikut sarapan, Kang?
iw0 Nah. Itu yang saya tunggu dari tadi. Saya sudah bawa piring.
# senar
iw0 Ada pembeli balikkan senar. Katanya kusut.
b0 Diganti?
iw0 Saya urai satu jam, sambil ngobrol. Selesai, dia kusutkan lagi sedikit. Katanya obrolannya belum habis.
# cacing
iw0 Cacing saya kabur semalam, Dambi. Sekotak.
b2 Ke mana?
iw0 Arahnya ke tendamu. Saya nggak mau menakuti, cuma memberi kabar.
# hujan | hujan | u1
iw0 Hujan begini saya masukkan joran satu-satu. Kayak menidurkan anak.
b0 Banyak, ya.
iw1 Yang paling susah tidur yang panjang. Kakinya selalu keluar dari terpal.
# langka | langka | u3
iw2 Kamu dapat {ikan}?! Pakai joran dari lapak saya?
b1 Iya, Kang!
iw1 WAH! Sebentar, saya ganti tulisan di papan. "Joran yang dipakai menangkap…" Aduh, kapurnya patah, tangan saya gemetar.
# pemula | h2-10
iw0 Saya dulu kerja di bank, Dambi. Pakai dasi.
b2 Serius, Kang?
iw0 Jam makan siang saya lihat video mancing. Jam pulang juga. Lama-lama nasabah saya ajak ngobrol umpan.
iw1 Manajernya memanggil. Saya kira dipecat. Ternyata dia tanya, umpan patin yang bagus apa. Besoknya saya mengundurkan diri, baik-baik.
`;
OBR_TXT.cahya = `
# sst
ak0 Jang, jalannya pelan. Yang di semak itu baru saja menyala.
b0 Yang mana, Ki?
ak0 …Sudah padam. Dia pemalu. Nanti menyala lagi kalau kamu pura-pura tidak lihat.
# uang
ak0 Ada orang kaya datang, mau beli semua toples Aki. Uangnya sekoper.
b0 Terus?
ak0 Aki bilang, uangmu tidak menyala, Jang.
ak1 Dia pulang. Besoknya kembali, duduk di sini sampai subuh. Kopernya ketinggalan.
# tidur
ak0 Aki tidurnya siang. Malam kerja.
b1 Kayak burung hantu.
ak0 Burung hantu itu tetangga Aki. Sering kasbon.
# bulan
ak0 Kalau bulan purnama dagangan Aki sepi.
b0 Kenapa, Ki?
ak0 Kalah terang. Aki biasanya istirahat, lihat bulan, pura-pura tidak bersaing.
# kabut | ngijih | u1
ak0 Habis hujan begini mereka paling ramai, Jang. Tanahnya basah, hatinya ikut basah.
b0 Kunang-kunang punya hati?
ak1 Kalau tidak, kenapa mereka repot-repot menyala?
# odih
ak0 Kembaran Aki itu, si Odih, hafal isi seribu buku. Tapi takut gelap.
b2 Abah Odih takut gelap?
ak0 Waktu kecil Aki tangkapkan kunang-kunang setoples, taruh di samping bantalnya.
ak1 Dari situ dia jadi rajin baca malam-malam, dan Aki jadi tukang kunang-kunang. Salah siapa, coba?
# toples | h3-10
ak0 Jang, kunang-kunang di toples ini tiap subuh Aki lepas lagi.
b2 Semuanya? Terus besok malam?
ak0 Kalau mereka mau, mereka datang. Yang datang itu yang Aki bawa.
ak1 Dari dulu begitu. Yang ditutup rapat cepat padam. Yang boleh pergi malah betah.
`;
OBR_TXT.ratna = `
# rusa
rt0 Kang, rusa di sini sudah tahu jam buka kios Teteh.
b1 Datang belanja?
rt0 Datang melihat. Berdiri di depan, diam. Persis ibu-ibu yang lupa mau beli apa.
# kayu
rt0 Ada pekemah beli kayu bakar, terus tanya, "Ini kayunya sudah matang belum, Teh?"
b2 Terus Teteh jawab apa?
rt1 "Mentah, Kang. Dibakar dulu, ya."
# dingin
rt0 Tadi subuh dingin sekali. Sabun cuci Teteh membatu.
b0 Terus mandi pakai apa?
rt1 Pakai niat, Kang.
# pinus
rt0 Pinus itu kalau malam berbisik. Teteh kadang jawab.
b1 Ngobrolin apa?
rt0 Biasanya dia cuma bilang, "Sssst." Ya sudah, Teteh diam.
# hujan | hujan | u1
rt0 Hujan di hutan pinus itu dua kali, Kang. Sekali dari langit, sekali lagi dari daun.
b0 Yang kedua lebih lama, ya.
rt1 Lebih lama, lebih pelan, dan selalu masuk ke kerah baju.
# halodo | halodo | u1
rt0 Kemarau begini Teteh keliling terus, cek bekas api. Daun pinus itu cepat sekali menyambar.
b0 Kubantu cek yang sebelah sana, Teh.
rt1 Nah, pekemah begini yang Teteh suka. Nanti singkongnya Teteh lebihkan satu.
# kios | h2-10
rt0 Dulu hutan ini mau dibuka jadi vila, Kang. Warga rapat sampai tengah malam.
b0 Terus nggak jadi?
rt0 Kami bilang, biar kami yang jaga, yang datang cukup bawa tenda. Kios ini dibangun dari patungan.
rt1 Jadi kalau Akang beli kayu bakar di sini, sedikit banyak Akang ikut punya pinusnya.
`;
OBR_TXT.sum = `
# monyet
ms0 Le, monyet kae nyolong pisange Mbok. Mbok uber, dekne luwih cepet.
b0 Terus gimana, Mbok?
ms0 Mbok lungguh, kesel. Eh, dekne nyedak, nyelehne kulite nang ngarepku.
ms1 Sopan. Ngerti buang sampah.
# ranger
ms0 Pak Slamet kalau ngopi di sini bayarnya pakai cerita.
b1 Cukup buat bayar?
ms0 Ceritane apik. Tapi beras ora iso dituku nganggo buaya, Le.
# kelapa
ms0 Kelapa muda ini Mbok buka sendiri. Sekali tebas.
b2 Kuat, Mbok!
ms1 Kuncinya marah sedikit. Mbok bayangno rego cabe.
# nyamuk | sore | u1
ms0 Sore begini nyamuknya keluar. Mbok bakar sabut kelapa.
b0 Ampuh?
ms0 Nyamuke lunga. Mbok melu lunga sisan, perih mripate.
# hujan | hujan | u1
ms0 Hujan, Le. Sini masuk. Atapnya bocor cuma di tempat yang Mbok tahu.
b1 Aku berdiri di sebelah sini, ya.
ms1 Lha, yang itu belum Mbok kasih tahu.
# halodo | halodo | u1
ms0 Panas-panas ngene, buaya wae metu, berjemur. Mbok malah mlebu.
b0 Nggak takut buayanya ke sini?
ms0 Ora. Warunge Mbok ora dodol wong.
# muara | h2-10
ms0 Bojoku biyen sing nggawe dermaga cilik kae, Le. Paku siji-siji.
b0 Masih kokoh, Mbok.
ms0 Saben isuk Mbok idak. Nek papane muni "kriet", Mbok jawab, "Iyo, Pak, wis tangi."
ms1 Pak Slamet arep ndandani papan kuwi. Mbok bilang, ojo. Ben muni terus.
`;
OBR_TXT.darmo = `
# coklat
dr0 Si Coklat ini pintar, Mas. Kalau penumpangnya selfie, dia ikut berhenti.
b1 Diajari?
dr0 Tidak. Malah kalau belum bagus, dia tidak mau jalan.
# krem
dr0 Kuda yang krem itu pemalu. Kalau dipuji, ekornya dikibas-kibas.
b0 Kalau dimarahi?
dr0 Saya yang dikibas.
# sayur
dr0 Kemarin si Coklat masuk kebun wortel. Pemiliknya datang, bawa keranjang.
b2 Marah?
dr1 Minta tolong, Mas. Katanya, "Sekalian, Pak Mo, yang sebelah sana belum dicabut."
# lawu | pagi
dr0 Kalau pagi Lawu kelihatan utuh, Mas. Nanti siang dia pakai selimut.
b1 Awannya turun, ya.
dr0 Iya. Simbah saya bilang, gunung juga butuh tidur siang.
# hujan | hujan | u1
dr0 Hujan, kudanya saya selimuti. Saya sendiri pakai karung.
b0 Kok Bapak yang karungan?
dr1 Dia yang kerja, Mas. Saya kan cuma jalan di sebelahnya.
# halodo | halodo | u1
dr0 Kemarau dinginnya malah lebih tajam di sini, Mas. Pagi-pagi embunnya jadi es.
b2 Kudanya kedinginan?
dr0 Dia santai. Keluar uap dari hidungnya, kayak kereta. Anak-anak jadi tepuk tangan.
# pensiun | h2-10
dr0 Si Coklat sudah empat belas tahun ikut saya. Ada yang menawar mahal.
b0 Dijual, Pak?
dr0 Saya lihat matanya, dia lihat mata saya. Sama-sama sudah tua.
dr1 Saya bilang ke orangnya, "Maaf, Pak. Yang ini bukan kuda saya. Saya yang orangnya dia."
`;
OBR_TXT.sarmi = `
# asap
sm0 Asap sate itu iklan paling murah, Le. Tidak usah toa.
b1 Aku memang ke sini karena asapnya, Bu.
sm1 Lha iya. Angine tak kipasi ke arah halte. Jangan bilang-bilang.
# tusuk
sm0 Sehari Ibu menusuk seribu, Le. Pernah ketusuk sendiri?
b0 Pernah, Bu?
sm0 Sering. Sampai tangannya hafal bilang "aduh" duluan sebelum kena.
# kacang
sm0 Bumbu kacange resep simbah. Yang tahu cuma Ibu sama simbah.
b0 Nggak ditulis?
sm0 Ditulis. Tapi tulisane simbah… Ibu juga nggak bisa baca. Jadi ya kira-kira.
# kelinci
sm0 Ada anak kecil nangis, Le. Katanya kasihan kelincinya.
b0 Terus Ibu gimana?
sm0 Tak bikinkan sate jamur. Dia makan sepuluh tusuk.
sm1 Sekarang sate jamur masuk menu. Namanya Sate Nangis.
# hujan | hujan | u1
sm0 Hujan, dingin, makan sate panas. Sudah, Le, jangan mikir apa-apa dulu.
b1 Siap, Bu.
sm0 Mikirnya nanti pas bayar.
# simbah | h2-10
sm0 Simbah dulu jualan di pinggir telaga pakai pikulan. Lampunya teplok.
b0 Ibu ikut?
sm0 Ibu kecil tidur di bawah meja, kepalanya dekat bara. Hangat.
sm1 Sekarang kalau cucu Ibu ketiduran di bawah meja itu, tidak Ibu bangunkan, Le.
`;
OBR_TXT.yanto = `
# wingko
yt0 Mas, oleh-oleh paling laris itu wingko. Yang paling sering ketinggalan di bus juga wingko.
b1 Terus nggak sampai rumah?
yt1 Makanya mereka balik lagi tahun depan. Penasaran rasanya.
# sandal
yt0 Sandal kulit Magetan ini awet, Mas. Bapak saya pakai dari saya SD.
b0 Sampai sekarang?
yt0 Sampai sekarang. Talinya ganti enam kali, alasnya ganti empat kali. Selebihnya masih asli.
# foto
yt0 Ada rombongan masuk, foto-foto di depan keripik setengah jam.
b0 Terus beli?
yt0 Nggak. Tapi mereka pamit sama keripiknya.
# dingin
yt0 Orang Surabaya kalau ke sini, jam tujuh malam sudah pakai jaket dua.
b1 Mas Yanto pakai apa?
yt1 Kaos. Padahal kedinginan, Mas. Gengsi sama pembeli.
# hujan | hujan | u1
yt0 Hujan-hujan turis beli jas plastik. Warnanya macam-macam.
b1 Ramai, ya.
yt0 Dari sini telaganya kelihatan kayak dikelilingi permen.
# ibu | h2-10
yt0 Saya pernah merantau dua tahun, Mas. Oleh-oleh yang Ibu kirim selalu wingko.
b0 Dari toko sendiri?
yt0 Iya. Di kos teman-teman rebutan. Saya sendiri nggak makan, cuma saya cium bungkusnya.
yt1 Habis itu saya pulang, jaga toko. Jadi tiap bungkus wingko, saya tahu itu kira-kira obat apa.
`;
OBR_TXT.gino = `
# ngebut
gn0 Mas, penumpang tadi bilang, "Pelan-pelan saja, ya." Terus tangannya pegang helm saya.
b0 Jadi pelan?
gn0 Pelan. Sampai disalip bebek.
b1 Hahaha!
gn1 Habis itu dia sendiri yang teriak, "Kejar, Mas! Kejar bebeknya!"
# bebek
gn0 Bebek telaga itu hafal jadwal saya, Mas. Sebelum mesin nyala, mereka sudah minggir.
b0 Takut?
gn0 Bukan. Cari posisi. Mereka suka naik ombaknya.
# cincin
gn0 Kemarin ada orang mau melamar pacarnya di tengah telaga. Cincinnya jatuh.
b2 Ke air?!
gn0 Ke perahu. Nyelip di bawah kaki saya. Saya nggak berani gerak sampai pulang.
b1 Terus diterima?
gn1 Diterima. Saya dapat undangan. Duduknya di depan.
# hujan | hujan | u1
gn0 Hujan begini speedboat libur. Perahu dayung juga.
b0 Mas Gino ngapain?
gn0 Menimba air dari perahu. Masuk lagi, timba lagi. Olahraga gratis.
# kabut | pagi
gn0 Pagi tadi kabutnya tebal, Mas. Saya dayung lima belas menit, kira sudah di tengah.
b0 Ternyata?
gn1 Talinya belum dilepas.
# mbah | h2-10
gn0 Waktu kecil saya tenggelam di telaga ini, Mas. Ditarik Mbah Kakung pakai dayung.
b0 Syukurlah…
gn0 Besoknya saya diajak naik perahu lagi. Saya nangis. Mbah bilang, "Kenalan dulu, nanti dia nggak galak."
gn1 Sekarang dayungnya saya yang pegang. Masih yang itu juga.
`;
// v601: Katya, peneliti tumbuhan dari Karelia, Rusia. Kalau malu ia bergumam bahasa Rusia; arti dalam kurung hanya untuk pemain. Mulai ♥8 Dambi mengerti.
OBR_TXT.laras = `
# judul
lr0 Mas Dambi, tebak. Buku apa yang paling sering dipinjam anak-anak Sarangan?
b0 Dongeng?
lr0 Buku resep. Mereka pinjam, pilih gambar yang paling enak, lalu pulang dan merengek ke ibunya.
b1 Strategi yang bagus.
lr1 Ibu-ibunya sudah dua kali rapat untuk menutup rumah baca saya.
# pelan | h0-6
b0 Mbak Laras kalau membaca cepat sekali, ya?
lr0 Yang cepat itu mata saya. Kepalanya tertinggal di halaman tiga.
b1 Masa? Kelihatannya paham semua.
lr1 Itu rahasia kacamata, Mas. Dipasang, mengangguk pelan, semua orang percaya.
# ikanbuku
lr0 Di buku, ikan nila bernapas dengan insang, berkembang biak cepat, dan mudah dipelihara.
b0 Betul semua.
lr0 Tidak ada satu kalimat pun yang bilang dia menampar muka waktu diangkat.
b1 Kena, ya?
lr2 …Kacamata saya masih bau telaga.
# dingin | di_sarangan
lr0 Pagi tadi sebelas derajat. Kabutnya masuk lewat jendela, duduk di kursi nomor dua.
b1 Kabutnya ikut baca?
lr1 Tamu paling sopan. Tidak pernah melipat ujung halaman.
# lipat
lr0 Ada dua macam orang di dunia. Yang memakai pembatas buku, dan yang melipat ujung halaman.
b2 …Kalau yang pakai bungkus permen?
lr0 Saya sedang mencari kata yang sopan untuk golongan ketiga.
b1 Tolong jangan dicari, Mbak.
# sapi | di_sarangan
lr0 Kemarin sapi Pak Karso masuk rumah baca. Berdiri di depan rak peternakan.
b1 Serius?
lr0 Lima menit. Lalu keluar dengan wajah kecewa.
b0 Mungkin bukunya kurang lengkap.
lr1 Saya sudah pesan dua judul lagi, Mas. Demi kepuasan pelanggan.
# odih | di_tokobuku
lr0 Abah Odih menyusun buku menurut perasaannya. Buku sedih di bawah, buku marah dekat pintu.
b0 Terus kalau ada yang cari judul?
lr0 Abah bertanya dulu, "Hatina kumaha?" Baru menunjuk rak.
b1 Dan Mbak Laras yang merapikan?
lr1 Saya mencoba. Abjadnya kalah, Mas. Selalu.
# belang | di_tokobuku
lr0 Si Belang tidur di atas buku yang sedang saya cari. Sejak jam sepuluh.
b0 Kenapa nggak dipindah?
lr0 Saya sudah membaca sebelas buku tentang kucing. Semuanya sepakat.
b1 Sepakat apa?
lr1 Manusianya yang pindah.
# kamus | h1-8
lr0 Kata kesukaan saya "gerimis". Kecil, tapi membuat orang berhenti berjalan.
b0 Kalau aku… "sambar".
lr0 Sambar. Menarik. Pendek dan tidak memberi waktu berpikir.
b1 Kayak ikannya.
lr1 Kata kesukaan memang selalu membuka rahasia orangnya, Mas.
# tanyaterus | h1-7
lr0 Hari ini ada yang bertanya cara membuat pupuk, arti mimpi digigit ular, dan nomor tukang sedot sumur.
b1 Dan Mbak Laras tahu semuanya?
lr0 Yang ketiga saya hafal. Dia pelanggan tetap rak komik.
b0 Nggak capek ditanya terus?
lr0 …Pertanyaan yang bagus. Belum pernah ada yang menanyakan itu.
# prenjak | h3-10
lr0 Dengar itu? Burung prenjak. Kata orang Jawa, kalau dia berkicau di depan rumah, akan ada tamu.
b1 Berarti betul. Aku datang.
lr0 Secara statistik dia berkicau setiap hari, Mas.
b0 Aku juga bisa datang setiap hari.
lr2 …Statistiknya perlu saya hitung ulang.
# pagi1 | pagi
lr0 Pagi, Mas. Jam segini pikirannya masih kosong. Enak. Seperti halaman pertama.
b0 Kalau aku, kosongnya sampai siang.
lr1 Itu bukan halaman pertama, Mas. Itu belum sarapan.
# sore1 | sore
lr0 Cahaya sore membuat tulisan kecil jadi mudah dibaca. Lima belas menit saja setiap hari.
b0 Terus Mbak Laras nungguin lima belas menit itu?
lr0 Saya simpan halaman terbaik untuk jam ini.
b1 Aku mengganggu, dong.
lr1 Tidak. Hari ini saya sengaja menutup bukunya lebih awal.
# hujan1 | hujan | u1
lr0 Hujan. Buku-buku di rak jadi lembap dan gemuk. Seperti orang habis kondangan.
b1 Hahaha! Terus diapakan?
lr0 Diberi kapur barus dan dibiarkan berdiri renggang. Mereka perlu ruang untuk bernapas.
b0 Kayak orang juga.
lr0 …Iya. Seperti orang juga.
# ngijih1 | ngijih | u1
lr0 Musim begini atap rumah baca bocor di tiga tempat. Anak-anak sudah hafal harus duduk di mana.
b0 Mau kubantu tambal?
lr1 Jangan dulu, Mas. Mereka menamai bocornya. Yang besar namanya Pak Lurah.
# halodo1 | halodo | u1
lr0 Kemarau bagus untuk kertas, buruk untuk orang. Saya berkali-kali lupa minum.
b0 Mbak Laras yang segitu pintarnya, lupa minum?
lr0 Di buku tidak ada tokoh yang berhenti untuk minum, Mas.
b1 Makanya mereka tamat di halaman terakhir.
lr1 …Itu kalimat yang sangat bagus. Boleh saya pinjam?
# tangan | h4-10
b0 Jarinya kotor pensil, Mbak.
lr0 Saya sedang menulis catatan pinggir. Kebiasaan lama.
b0 Buat siapa?
lr0 Untuk orang berikutnya yang membuka halaman itu. Entah kapan, entah siapa.
b1 Kayak nitip umpan di tempat yang belum tentu ada ikannya.
lr1 Ternyata kita satu pekerjaan, Mas.
# sempurna | h5-10
lr0 Waktu SD saya selalu juara satu. Semua orang bilang, "Laras memang begitu."
b0 Bangga, dong.
lr0 Sekali saya juara dua. Semua orang bertanya, "Laras kenapa?"
b0 …Terus Mbak jawab apa?
lr0 Saya jawab, "Tidak apa-apa." Saya pandai sekali mengucapkan kalimat itu, Mas.
# kacamata | t2
b0 Lho, kacamatanya mana?
lr0 Sedang dibersihkan. Sekarang Mas Dambi cuma warna biru dan putih yang bergerak.
b1 Kalau begini kelihatan?
lr2 Itu… terlalu dekat. Sekarang kelihatan semua. Mundur satu langkah, Mas.
# halamansama | t2
lr0 Mas, saya mau mengaku. Sejak Mas datang, saya masih di halaman yang sama.
b0 Ceritanya sulit?
lr2 Tidak. Ceritanya biasa saja. Yang duduk di depan saya yang sulit diabaikan.
# ramal | t2
lr0 Di novel, kalau dua orang terlalu sering bertemu kebetulan, biasanya itu tanda.
b0 Tanda apa?
lr0 Tanda penulisnya malas.
b1 Terus kalau kita?
lr2 …Saya curiga kali ini penulisnya rajin sekali, Mas.
# kataindah | t3
lr0 Saya tahu dua puluh tiga kata untuk "rindu". Dari kamus lama, puisi, dan surat orang.
b0 Yang paling pas yang mana?
lr2 Kemarin saya coba semuanya. Tidak ada yang cukup, Mas. Jadi saya naik kereta ke sini saja.
# tidakselesai | t3
lr0 Ada satu buku yang sengaja tidak saya selesaikan. Tinggal dua halaman.
b0 Nggak penasaran?
lr0 Dulu saya takut pada halaman terakhir. Sekarang saya cuma ingin ada yang duduk di sebelah waktu membukanya.
b1 Aku bisa. Kapan saja.
lr2 Saya tahu. Makanya saya bawa bukunya hari ini.
# pacar1 | pacar
lr0 Mas, saya sudah membaca empat buku tentang hubungan.
b2 Terus katanya kita bagaimana?
lr0 Kata buku pertama, harus sering bicara. Kata buku kedua, harus sering diam.
b0 Buku ketiga?
lr1 Buku ketiga saya tutup. Mas keburu datang membawa gorengan.
# pacar2 | pacar
lr0 Anak-anak rumah baca membuat buku. Judulnya "Mbak Laras dan Tukang Ikan".
b2 Aku tukang ikan?!
lr0 Di halaman tiga Mas jadi pangeran. Halaman lima jadi lele. Ada kutukan.
b1 Akhirnya gimana?
lr2 …Ditulis pakai krayon merah besar. Saya sita. Saya simpan di bawah bantal.
# pacar3 | pacar
lr0 Dulu kalau saya sedih, saya mencari bukunya. Ada rak khusus.
b0 Sekarang?
lr2 Sekarang saya mencari Mas. Raknya jadi berdebu.
b1 Nggak apa-apa?
lr1 Buku-bukunya mengerti. Mereka memang sudah lama menyuruh saya keluar.
# nikah1 | nikah, rumah
lr0 Mas, rak buku kita sudah penuh. Saya punya usul.
b0 Beli rak lagi?
lr0 Kompornya jarang dipakai setelah jam delapan malam.
b2 Jangan di kompor, Dik Laras.
lr1 Saya sudah menduga jawabannya. Kulkas, kalau begitu. Yang bawah saja.
# nikah2 | nikah
lr0 Saya menemukan catatan pinggir di buku resep. Bukan tulisan saya.
b1 Eh. Ketemu, ya?
lr0 "Yang ini jangan pakai kencur. Laras nggak suka." Kapan Mas menulisnya?
b0 Sudah lama. Waktu baru kenal.
lr2 …Saya kira cuma saya yang menitip pesan di halaman.
# nikah3 | nikah, malam
lr0 Mas, bacakan sesuatu. Apa saja. Saya mau mendengar, bukan membaca.
b0 Ini… petunjuk pakai mesin cuci.
lr0 Bagus. Pelan-pelan saja.
b1 "Satu. Colokkan kabel."
lr1 Hm. Pembukaannya kuat.
# nikah4 | nikah
lr0 Tadi ada tetangga bertanya cara mengusir semut. Saya jawab, "Saya tidak tahu."
b2 Kamu bilang begitu?
lr1 Iya! Rasanya ringan sekali, Mas. Saya bilang sekali lagi ke semutnya.
# langka | langka | u3
lr0 {ikan}? Di ensiklopedia saya, halamannya cuma setengah. Penulisnya belum pernah melihat langsung.
b1 Sekarang ada yang pernah.
lr0 Kalau begitu saya butuh pensil. Warnanya seperti apa waktu baru keluar dari air?
b0 Kayak… pagi, tapi licin.
lr1 "Seperti pagi, tapi licin." Ensiklopedianya kalah, Mas.
# bos | bos | u3
lr0 Saya dengar Mas menaklukkan {ikan}. Ceritakan. Pelan-pelan, jangan ada yang dilewat.
b0 Awalnya kukira kailku tersangkut batu…
lr2 …Tunggu. Saya sampai lupa bernapas. Lanjutkan, Mas.
b1 Nggak dicatat?
lr1 Nanti. Ada cerita yang harus didengar dulu sampai habis.
# pingsan | pingsan | u3
lr0 Mas Dambi pingsan. Sebabnya kelelahan dan perut kosong. Saya sudah membaca semuanya semalam.
b0 Maaf bikin khawatir, Mbak.
lr0 Saya hafal tandanya, penyebabnya, penanganannya. Empat bab.
lr2 Tapi tangan saya tetap gemetar waktu dengar kabarnya. Itu tidak ada di bab mana pun.
b0 …Aku janji makan dulu sebelum mancing.
`;
OBR_TXT.ikut_laras = `
# kebun
lr0 Kata buku, cabai disiram pagi. Kata Ibu, cabai disiram kalau ingat.
b1 Yang berhasil yang mana?
lr0 Cabai Ibu setinggi pagar. Cabai saya menulis surat wasiat.
b1 Hahaha! Yang ini kita rawat berdua.
lr1 Setuju. Mas bagian ingat, saya bagian minta maaf ke tanamannya.
# resto
lr0 Meja dua meminta saran menu. Saya jelaskan asal-usul tiap bumbu.
b0 Terus mereka pesan apa?
lr0 Semuanya. Katanya supaya ceritanya lengkap.
b1 Kamu harus sering-sering ikut.
lr1 Besok saya siapkan cerita tentang kerupuk. Kita untung besar, Mas.
# kemah
lr0 Saya sudah membaca tujuh buku tentang menyalakan api. Batu, kayu gesek, kaca pembesar.
b0 Yang mana yang mau dicoba?
lr0 Korek, Mas.
b1 Pilihan orang berilmu.
lr1 Ada di bab delapan. Bab yang paling tipis dan paling jujur.
# puncak
lr0 Saya punya sembilan puisi tentang lautan awan. Saya hafal semuanya.
b0 Mau dibacakan?
lr2 …Tidak jadi. Mereka semua kedengaran seperti orang yang melihatnya dari kartu pos.
b1 Ya sudah. Lihat saja dulu.
lr1 Iya. Lihat saja dulu. Aneh, ya, baru sekarang saya bisa.
# pantai
lr0 Umur sembilan belas saya menulis karangan tentang laut. Dimuat di koran.
b1 Hebat!
lr0 Saya belum pernah ke laut waktu itu, Mas.
b2 Terus sekarang?
lr2 Saya mau minta korannya dikembalikan. Saya lupa menulis bahwa suaranya sampai ke perut.
# teh
lr0 Teh, kalau dipetik dengan tergesa, rasanya jadi pahit. Itu kata Ceu Iyah.
b0 Di buku ada?
lr0 Tidak ada. Jadi tadi saya tulis di pinggir halamannya.
b1 Pakai nama Ceu Iyah?
lr1 Tentu. Pengarang harus disebut, Mas.
# malang
lr0 Ibu mengajak saya menata lemari. Di laci paling bawah ada rapor Mas kelas empat.
b2 Jangan dibaca!
lr0 "Dambi anak yang baik, tetapi sering memandang keluar jendela."
b1 Jendelanya menghadap kali.
lr1 Saya minta izin Ibu untuk meminjamnya. Ini buku terbaik yang saya baca tahun ini.
# laut
lr0 Mas, di peta lama, bagian yang belum dikenal diisi gambar naga.
b1 Kalau di sini?
lr0 Di sini yang belum dikenal diisi Pak Darsono. "Ojok nyender pager, Mbak!"
b1 Lebih galak dari naga.
lr1 Tapi dia membagi nasi jagungnya. Naga tidak pernah begitu.
`;
OBR_TXT.katya = `
# nomor | h0-5
ky0 Nomor tujuh belas bertambah satu daun hari ini.
b0 Kamu kasih nomor ke rumput?
ky0 Pakis. Dan ya. Kalau diberi nama, nanti saya sedih waktu mereka dicabut petugas kebersihan.
b1 Nomor tujuh belas kayaknya sudah dikasih nama, deh.
ky2 …Borya. Jangan bilang siapa-siapa.
# mangga | h0-6
ky0 Ibu kos bilang "mangga" waktu saya lewat. Saya jawab, "Terima kasih, saya sudah makan buah."
b1 Mangga itu artinya "silakan", Katya.
ky2 Satu bulan! Satu bulan saya menolak buah yang tidak ada!
b1 Ibu kos nggak pernah meluruskan?
ky1 Beliau malah memberi saya mangga sungguhan. Sekarang saya punya sebelas.
# jam | h1-7
ky0 Di negara saya, jam tujuh artinya jam tujuh. Di sini ada "jam tujuhan".
b0 Itu antara jam tujuh sampai… kira-kira delapan.
ky0 Saya sudah membuat grafiknya. Tukang kupat tahu paling tepat. Kang Yogi tidak masuk grafik.
b1 Aku di mana?
ky2 Kamu… terlalu sering datang lebih awal. Merusak rata-rata.
# sambal
ky0 Kemarin saya makan sambal satu sendok. Warnanya cantik, saya kira saus tomat.
b2 Satu sendok penuh?! Terus gimana?
ky0 Saya melihat masa kecil saya. Lalu melihat masa depan.
b1 Jadi kapok?
ky1 Tidak. Hari ini dua sendok. Ini soal harga diri.
# semut
ky0 Semut di tembok ini berjalan satu baris. Kalau bertemu, mereka berhenti, lalu saling menyentuh kepala.
b0 Kata orang sini, mereka lagi salaman.
ky1 Salaman. Hm. Jurnal ilmiah menyebutnya pertukaran feromon. Saya lebih suka versimu.
b1 Boleh dikutip, kok.
ky0 "Dambi, komunikasi pribadi, sambil bau ikan." Sudah saya tulis.
# ojek | h0-7
ky0 Saya naik ojek hari ini. Sopirnya bertanya asal saya, umur saya, dan kapan saya menikah.
b1 Itu basa-basi, Katya. Artinya dia ramah.
ky0 Di Rusia, orang duduk di sebelah saya dua belas jam di kereta. Tidak bertanya nama pun.
b0 Mana yang lebih enak?
ky2 …Yang tahu nama saya. Sedikit lebih enak.
# daunpisang
ky0 Daun pisang bisa jadi piring, payung, dan bungkus nasi. Satu tumbuhan, tiga pekerjaan.
b0 Kalau di Rusia?
ky0 Pohon birch. Jadi sapu, jadi sepatu, airnya diminum.
b1 Berarti kita sama-sama suka merepotkan pohon.
ky1 Itu kesimpulan yang buruk. Dan benar.
# pagi1 | pagi
ky0 Selamat pagi. Embunnya masih ada di ujung daun. Lihat cepat, nanti jam delapan sudah pergi.
b0 Kamu tiap pagi keluar cuma buat ini?
ky0 Embun tidak bisa difoto. Selalu kalah cantik. Jadi harus didatangi.
b1 Kayak matahari terbit di waduk.
ky1 Oh. Jadi kamu mengerti. Bagus. Saya tidak perlu menjelaskan banyak-banyak.
# pagi2 | pagi, h2-10
ky2 Kamu melihat saya menguap tadi?
b0 Nggak. Eh, iya. Sedikit.
ky0 Saya tidur jam dua. Ada tokek di kamar. Saya menunggu dia selesai bicara.
b1 Katanya kalau tokeknya bunyi tujuh kali, rezeki datang.
ky0 Dua belas kali. Saya hitung. Semoga rezekinya bisa disimpan di kulkas.
# sore1 | sore
ky0 Cahaya jam segini miring. Tulang daunnya kelihatan semua, seperti peta sungai.
b0 Wah, iya. Yang ini mirip Citarum.
ky1 Kamu melihat sungai, saya melihat daun. Menarik.
b1 Padahal gambarnya sama.
ky2 …Iya. Jangan bilang hal seperti itu tiba-tiba. Pensil saya jadi jatuh.
# hujan1 | hujan | u1
ky0 Hujan pertama yang saya lihat di sini turun dari langit yang masih cerah. Saya kira ada yang menyiram dari atap.
b1 Hujan panas, namanya.
ky0 Bahasa kalian punya nama untuk semuanya.
b0 Bahasa Rusia juga, kan?
ky1 Untuk salju, iya. Untuk hujan yang bikin orang tersenyum, tidak ada.
# ngijih1 | ngijih | u1
ky0 Musim basah. Semua temboknya hijau. Petugas kelurahan mau mengeroknya besok.
b0 Terus kamu bagaimana?
ky0 Saya menempelkan tulisan: "Sedang diteliti. Terima kasih." Dengan cap universitas.
b1 Berhasil?
ky1 Mereka menambahkan pagar kecil. Dan bangku untuk saya. Orang-orang di sini… aneh. Aneh yang baik.
# halodo1 | halodo | u1
ky0 Tiga puluh tiga derajat. Di Karelia, suhu segini masuk berita.
b0 Minum dulu, Katya. Mukamu merah.
ky2 Ini karena matahari!
b0 Iya, makanya kusuruh minum.
ky2 …Oh. Ya. Tentu saja. Karena matahari.
# baret | t1, h2-6
b0 Baretnya nggak panas dipakai tiap hari?
ky0 Panas. Tapi ini rajutan Nenek. Katanya, supaya saya gampang ditemukan di tengah hutan.
b1 Terbukti. Dari ujung jalan aku sudah lihat.
ky2 Kamu mencari saya dari ujung jalan?
b2 Eh. Maksudku… kebetulan kelihatan.
# nadanama | t1
ky0 Kamu menyebut nama saya dengan nada naik di belakang. "Katya?" Seperti bertanya terus.
b0 Harusnya gimana?
ky0 Turun. Katya. Seperti menaruh cangkir di meja.
b0 Katya.
ky2 …Cukup. Sudah benar. Tidak usah diulang-ulang.
# hutanpinus | t1, h4-7, L_hutan
ky0 Saya sudah ke hutan pinusmu. Sendirian, Sabtu lalu.
b0 Gimana? Mirip rumah?
ky0 Baunya sama. Saya sampai berdiri lama sekali. Lalu ada monyet lewat.
b1 Di Karelia nggak ada monyet.
ky1 Tidak ada. Jadi saya ingat saya di mana. Dan anehnya, saya senang.
# borya | t2
ky2 Nomor tujuh belas kering. Borya. Sudah saya siram, tapi…
b0 Coba pindahkan ke tempat teduh. Mang Ujang bilang, yang layu jangan dimarahi, didinginkan dulu.
ky0 Itu nasihat untuk tanaman?
b1 Untuk orang, sebenarnya.
ky1 …Ty dobryy. (Rusia: "kamu baik hati") Itu, hm, nama pupuk.
# kartupos | t2
ky0 Saya menulis kartu pos untuk Nenek. Gambarnya waduk. Saya kehabisan tempat untuk menulis.
b0 Cerita apa saja, sampai penuh?
ky0 Tentang pakis. Tentang tukang kupat tahu. Tentang… cuaca.
b1 Ini ada namaku?
ky2 Itu nama cuaca! Cuaca lokal! Kembalikan kartunya!
# tali | t2
b0 Tali sepatumu lepas, Katya.
ky0 Saya tahu. Saya sedang… membiarkannya bernapas.
b1 Sepatu perlu bernapas?
ky2 Kamu berdiri di situ terlalu lama, jadi saya lupa caranya mengikat. Puas?
# dingin | t2, malam
ky0 Malam di sini dua puluh derajat. Orang-orang memakai jaket. Di Karelia ini hari musim panas yang panas.
b0 Jadi kamu nggak kedinginan?
ky0 Sama sekali tidak.
b0 Kok tangannya dimasukkan ke lengan baju?
ky2 …Ruki zamyorzli. (Rusia: "tanganku kedinginan") Saya sedang meniru kura-kura. Untuk penelitian.
# kamus1 | t3 | x
ky0 Kamus itu. Coba saya lihat. …Kamu memberi tanda di halaman-halaman ini?
b0 Kata-kata yang pernah kamu gumamkan.
ky2 "Hangat", "akhirnya", "risol"?! Risol bukan bahasa Rusia!
b1 Aku sempat cari setengah jam.
ky1 Hahaha! Ya ampun. Hahaha! …Jangan lihat saya tertawa. Ya sudah, lihat saja.
# tebak | t3
ky0 Permainan. Saya bilang satu kata, kamu tebak. Zvezda.
b0 …Bintang?
ky0 Benar. Solntse.
b0 Matahari. Yang itu gampang.
ky2 Dorogoy. …Jangan dijawab. Cari sendiri di kamus. Nanti. Di rumah. Jangan di depan saya.
# hitung | t3
ky0 Saya menghitung. Dalam satu minggu kamu lewat sini enam kali.
b0 Yang satu hari aku ke mana, ya?
ky0 Rabu. Hujan. Saya membawa dua payung. Lalu membawa pulang dua payung.
b1 Maaf, ya.
ky1 Tidak perlu minta maaf. Cukup jangan ada Rabu lagi.
# pacar1 | pacar
ky1 Rybka! …Kenapa semua orang di trotoar menengok?
b1 Kamu teriaknya kencang. Dan mereka penasaran itu bahasa apa.
ky0 Mang Oman tanya artinya. Saya jawab, "ikan kecil". Sekarang beliau memanggilmu begitu juga.
b2 Tadi pagi! Pantas!
ky1 Hahaha. Harga kupat tahunya turun tidak?
# pacar2 | pacar
ky0 Saya punya daftar. "Hal yang tidak ada di buku bergambar waktu saya kecil."
b0 Apa saja isinya?
ky0 Bau tanah sehabis hujan. Suara tokek. Gorengan. Kamu.
b1 Nomor empat?
ky2 Nomornya tidak berdasarkan urutan penting! …Besok saya susun ulang.
# pacar3 | pacar
ky2 Saya latihan mengatakan sesuatu. Tanpa bergumam. Dengarkan baik-baik, hanya sekali.
b0 Aku dengar.
ky2 Hari ini… saya… senang… karena kamu datang.
b1 Nggak pakai bahasa Rusia sama sekali.
ky1 Saya tahu. Kaki saya lemas. Ayo duduk.
# nikah1 | nikah, pagi
ky0 Bangun, Rybka. Embunnya tinggal dua puluh menit.
b0 Lima menit lagi…
ky0 Baik. Saya akan melihatnya sendirian. Dengan dua cangkir teh. Dan menangis sedikit.
b1 Iya, iya, aku bangun.
ky1 Bagus. Saya tidak akan menangis, sebenarnya. Tapi berhasil.
# nikah2 | nikah
ky0 Nenek bertanya apakah kamu sudah gemuk.
b2 Kok pertanyaannya begitu?
ky0 Di rumah kami, kalau suami tetap kurus, istrinya dianggap tidak bisa memasak.
b1 Terus kamu jawab apa?
ky1 Saya bilang kamu berat ikan, bukan berat badan. Beliau puas.
# nikah3 | nikah, rumah
ky0 Semua pot di rumah ini sudah saya beri nomor. Dapur nomor satu sampai enam.
b0 Aku nomor berapa?
ky2 Kamu bukan pot.
b1 Yah.
ky1 …Nol. Nomor nol. Semua hitungan dimulai dari situ.
# nikah4 | nikah
ky0 Saya masih bergumam kalau gugup. Kebiasaan.
b0 Sekarang kan aku ngerti semuanya.
ky0 Justru itu. Dulu saya bergumam supaya kamu tidak tahu.
b0 Kalau sekarang?
ky1 Sekarang supaya cuma kamu yang tahu.
# nikah5 | nikah, malam
ky0 Di Karelia, musim panas mataharinya hampir tidak tidur. Langitnya putih sampai pagi.
b0 Nggak bisa lihat bintang, dong?
ky0 Tidak bisa. Jadi waktu kecil, bintang buat saya hanya cerita musim dingin.
b1 Di sini tiap malam ada. Kecuali mendung.
ky1 Kalau mendung pun ada lampu perahumu. Cukup.
# nikah6 | nikah, hujan
ky1 Hujan! Cepat, keluarkan semua pot!
b2 Katya, baju jemurannya!
ky0 Oh. …Baju juga boleh diselamatkan. Setelah pot.
b1 Bajuku yang mana yang basah?
ky2 Semua. Maaf, Rybka. Tapi lihat pakisnya. Bahagia sekali.
# langka | langka | u3
ky2 {ikan}? Yang hanya ada beberapa baris di buku saya?! Jangan dimasak dulu!
b0 Mau digambar?
ky0 Diukur. Digambar. Lalu saya pura-pura tidak lihat ketika kamu menggorengnya.
b1 Siap, Bu Peneliti.
ky1 Kamu tahu orang meneliti seumur hidup untuk melihat ini sekali? Dan kamu menaruhnya di ember.
# bos | bos | u3
ky2 Kamu melawan {ikan}? Sendirian? Dengan tali setipis itu?
b0 Iya. Tanganku masih gemetar.
ky0 Duduk. Tarik napas. Saya marah, tapi nanti. Sekarang duduk dulu.
b1 Kok marah?
ky2 Karena saya baru tahu sekarang! Molodets… (Rusia: "hebat") Itu omelan. Omelan yang keras.
# pingsan | pingsan | u3
ky0 Suster Nisa bilang kamu pingsan. Di klinik itu. Delapan puluh langkah dari sini.
b0 Maaf. Aku lupa makan.
ky2 Saya lewat di depannya pagi itu. Saya lewat, dan tidak tahu.
b0 Katya…
ky0 Ini roti, telur, dan teh. Saya akan berdiri di sini sampai habis. Saya orang Rusia. Saya kuat berdiri lama.
`;
// v601, PASANGAN IKUT TAHAP 2: obrolan berdua per tempat (kunci = IKT_TEMPAT di game.js), sekali saja tiap tempat
OBR_TXT.ikut_rani = `
# kebun
ra1 Tomatnya sudah mulai bulat. Kemarin belum, lho. Kamu lihat?
b1 Kamu ingat ukurannya?
ra0 Setiap pagi aku sapa satu-satu. Yang paling kecil kusapa paling lama.
b0 Biar semangat?
ra1 Biar dia tahu, kecil itu bukan berarti tertinggal. Aku juga kecil, dan makanku paling banyak.
# resto
ra0 Aku bantu antar, ya. Lihat orang tersenyum waktu piringnya datang itu menyenangkan sekali.
b0 Kalau capek bilang, Ran.
ra1 Tadi ada bapak yang makan sendirian. Aku taruh piringnya, lalu bilang, "Selamat makan, Pak."
b0 Terus?
ra0 Beliau diam sebentar, lalu bilang, "Terima kasih, Nak. Sudah lama nggak ada yang bilang begitu."
# kemah
ra0 Ingat api pertamaku di Situ? Lima belas menit, hasilnya asap.
b1 Kamu sampai minta maaf ke kayunya.
ra1 Korek yang waktu itu masih kusimpan. Bersama tiket bus pertamaku ke sini.
b0 Kenapa disimpan?
ra0 Karena dua benda kecil itu yang membawaku ke sebelahmu.
# puncak
ra2 Dam… awannya seperti krim di atas bolu.
b1 Aku sudah menduga kamu bakal bilang itu.
ra0 Dulu kantor kita di lantai dua puluh tiga. Tinggi sekali, tapi aku nggak pernah merasa di atas.
b0 Kalau sekarang?
ra1 Sekarang kakiku di tanah, dan rasanya justru sampai.
# pantai
ra1 Aku bawa klepon. Kita makan sambil lihat ombak, ya.
b0 Berapa banyak?
ra0 Dua puluh. Angin laut bikin lapar.
b2 Kita baru sarapan, Ran.
ra1 Itu tadi, di daratan. Ini pantai.
# teh
ra0 Kalau minum teh ini nanti, aku akan ingat baunya pagi ini.
b0 Baunya seperti apa?
ra0 Tanah basah. Daun. Dan sedikit topimu.
b2 Topiku lagi…
ra1 Jangan dicuci terlalu bersih, ya. Nanti paginya ikut hilang.
# malang
ra1 Jadi ini jalan yang dulu kamu lewati waktu kecil.
b0 Iya. Di tikungan itu aku pernah jatuh dari sepeda. Menangis lama.
ra0 Yang mana? Yang ini?
b2 Kamu ngapain, Ran?
ra1 Berdiri sebentar di sini. Supaya anak kecil yang dulu jatuh itu ada temannya.
# laut
ra2 Lautnya besar sekali, Dam. Aku takut sedikit.
b0 Mau tunggu di darat? Nggak apa-apa, kok.
ra0 Aku mau ikut. Takutnya biar ikut juga, asal duduk di belakang.
b1 Kamu berani, Ran.
ra1 Karena kamu yang di depan. Dan karena Pak Darsono bilang ada pisang goreng di kapal.
`;
OBR_TXT.ikut_nirmala = `
# kebun
ni0 Teteh bicara pelan-pelan ke tanamannya, A. Katanya jadi cepat besar.
b0 Teteh bilang apa ke tomatnya?
ni2 …Rahasia.
b1 Tomatnya merah semua, lho.
ni2 M-mereka memang gampang malu, A!
# resto
ni2 T-tadi Teteh berani menyapa tamu duluan, A. Empat meja!
b1 Kulihat. Suaranya sampai dapur.
ni1 Meja pertama Teteh gemetar. Meja keempat, nampannya saja yang gemetar.
b0 Capek?
ni1 Sedikit. Tapi kalau Aa menengok dari dapur, capeknya lupa.
# kemah
ni0 Kalau gelap begini, sebenarnya Teteh agak takut, A.
b0 Mau pindah lebih dekat ke api?
ni1 Tidak usah. Dari sini Teteh bisa lihat Aa. Itu sudah cukup terang.
b2 …
ni2 K-kayunya! Kayunya ditambah, A!
# puncak
ni1 Masya Allah… Teteh tidak pernah berani naik setinggi ini sendirian.
b0 Takut melihat ke bawah?
ni0 Takut. Jadi dari tadi Teteh lihat punggung Aa saja. Tahu-tahu sudah sampai.
b1 Padahal aku juga cuma lihat kaki sendiri.
ni1 Hihi. Berarti kita sampai karena saling percaya, A.
# pantai
ni0 A, dulu waktu kecil Teteh kira laut itu waduk yang lupa diberi pinggir.
b1 Sekarang?
ni1 Sekarang Teteh tahu, pinggirnya ada. Cuma jauh, dan harus ditemani kalau mau melihatnya.
b0 Kutemani.
ni2 …I-iya. Teteh dengar. Teteh simpan kalimatnya.
# teh
ni0 Nini Teteh dulu pemetik di sini. Teteh suka ikut, sembunyi di dalam keranjang.
b1 Dari kecil memang suka sembunyi, ya.
ni1 Keranjangnya hangat, A. Dan dari celahnya, semua kelihatan indah.
b0 Sekarang nggak perlu sembunyi lagi.
ni1 Iya. Sekarang keranjangnya Teteh isi teh saja.
# malang
ni2 A-Aa… orang-orang di sini semua kenal Aa. Mereka semua lihat Teteh.
b0 Mau pulang saja?
ni0 …Tidak. Teteh mau menyapa mereka. Ini kampung Aa.
ni2 S-sugeng enjing! …Sudah sore, nya? Aduh.
b1 Mereka senang sekali, Teh. Lihat, semuanya melambai.
# laut
ni2 O-ombaknya tinggi, A…
b0 Pegang tiang ini. Nanti kalau takut, kita kembali.
ni0 Tidak. Kalau Aa di laut, Teteh mau di laut juga. Gemetar boleh, nya?
b1 Boleh.
ni1 Bismillah. …Lihat, A. Teteh gemetar, tapi kapalnya tetap maju.
`;
OBR_TXT.ikut_wulan = `
# kebun
wu1 Kang, tomat, cabai, kemangi… Ini bukan kebun. Ini SUP yang belum dimasak!
b1 Baru juga disiram, Teh.
wu0 Cepat besar, ya, semuanya. Teteh sudah siapkan pancinya.
b0 Tanamannya jadi takut.
wu1 Nggak, mereka semangat! Lihat, yang itu langsung tegak!
# resto
wu1 Silakan masuk, silakan! Di kiri nasi, di kanan sambal, di tengah kebahagiaan!
b1 Teh, ini rumah makan, bukan tur tebing.
wu0 Tadi ada bapak yang makan sendirian. Teteh ajak pindah ke meja rombongan. Sekarang mereka arisan.
b2 Secepat itu?
wu1 Sambal, Kang. Sambal itu bikin orang cepat akrab.
# kemah
wu1 Nah! Tenda sudah, api sudah, suami sudah. Lengkap!
b0 Makanannya belum.
wu2 …Astaga. Untung Akang ingat. Teteh terlalu bahagia sampai lupa lapar!
b1 Baru kali ini, ya?
wu0 Baru kali ini, Kang. Catat di jurnal.
# puncak
wu2 Kang… dari sini kelihatan semua tempat Teteh pernah pasang tenda.
b0 Yang mana saja?
wu0 Yang itu hujan. Yang itu kambingnya masuk. Yang itu Teteh ketiduran sampai siang.
b1 Yang paling bagus?
wu1 Belum kelihatan dari sini. Soalnya Teteh lagi berdiri di atasnya.
# pantai
wu1 Selamat datang di kantor Teteh! Hari ini kantornya libur, jadi kita boleh bakar jagung di dalamnya!
b0 Dulu waktu kecil Teteh kemah di sini?
wu0 Di balik karang itu. Pakai layar perahu Bapak. Sampai sekarang kalau lewat, Teteh masih cium bau supnya.
b0 Nanti malam kita pasang tenda di situ?
wu1 Teteh kira Akang nggak bakal nanya!
# teh
wu0 Kang, embunnya dingin, udaranya wangi. Tahu apa yang kurang?
b1 Mi rebus.
wu2 Kok tahu?!
b0 Kita sudah menikah, Teh.
wu1 Hahaha! Ayo metik dulu. Nanti airnya kita seduh teh, sisanya buat mi!
# malang
wu1 Kota Akang ramai! Teteh baru turun sudah kenal tukang parkir, ibu cilok, sama kucing namanya Broto.
b1 Kita baru sepuluh menit di sini.
wu0 Bu cilok bilang Akang dulu suka nangis kalau bumbunya habis.
b2 Beliau masih ingat?!
wu1 Masih! Ini, Teteh dikasih bumbu dobel. Katanya buat anak itu.
# laut
wu1 Laut lepas! Kang, kalau kapalnya ada tendanya, ini jadi kemah terapung!
b0 Jangan kasih ide ke Pak Darsono.
wu0 Terlambat. Beliau sudah mengangguk.
b2 Hah?
wu1 Katanya boleh, asal Teteh yang masak. Kang, hidup kita kok enak pisan, ya?
`;
OBR_TXT.ikut_dewi = `
# kebun
de0 Mas, tanah sing apik iku ambune kayak ampas kopi. Coba cium.
b0 …Iya, mirip!
de1 Soale memang tak campur ampas kopi. Tiga kantong dari Kopi Pojok.
b1 Pantas cabainya melek terus.
de1 Hahaha! Besok kalau berbuah warnanya hitam, aku nggak tanggung jawab.
# resto
de0 Gantian, Mas. Biasanya kamu yang duduk di tempatku. Sekarang aku yang kerja di tempatmu.
b1 Gajinya berapa, Mbak?
de0 Sepiring nasi, sambel, karo ngguyu siji.
b1 Ketawanya sekarang atau nanti?
de1 Lho, barusan kamu sudah. Lunas. Wis, meja pojok minta tambah nasi!
# kemah
de0 Kopi di gunung iku curang, Mas. Bubuk murah pun rasanya jadi mahal.
b0 Kenapa bisa begitu?
de0 Tangannya dingin, gelasnya panas. Ditambah nggak ada yang buru-buru.
b1 Berarti rahasianya bukan di kopinya.
de1 Ssst. Ojok bilang pelangganku. Nanti mereka kemah semua, kedaiku sepi.
# puncak
de2 Waduh, Mas. Iki langit opo susu?
b1 Lautan awan, Dew.
de1 Kayak busa susu yang baru dituang. Aku gatal pengen nggambar hati di tengahnya.
b0 Besar banget nanti hatinya.
de2 Ben. Sekalian. Sing ndelok lak cuma kamu.
# pantai
de0 Aku arek gunung, Mas. Pertama lihat laut umur sepuluh. Aku kira itu langit yang jatuh.
b0 Terus?
de1 Aku lari, mau ngasih tahu Ibu supaya diangkat lagi.
b1 Sekarang sudah tahu itu laut?
de1 Wis. Tapi tiap ke sini, aku tetap lihat ke atas dulu. Mastikno langite sik genep.
# teh
de0 Barista kopi masuk kebun teh. Rasane kayak pindah agama, Mas. Ojok dilaporno Pakdhe.
b1 Aman. Rahasia kita.
de0 Tapi jujur, teh itu sopan. Kopi masuk langsung mbentak: tangi! Teh ngetok pintu dulu.
b1 Kalau kamu kopi atau teh, Dew?
de1 Aku sing nggawe. Jadi dua-duanya nurut karo aku.
# malang
de1 Selamat datang di kampungku, Mas! …Lho, iyo, kampungmu juga.
b1 Kita ini sebenarnya sering papasan waktu kecil, ya?
de0 Mesti. Mungkin di tukang es lilin. Kamu beli merah, aku beli hijau, terus pulang beda arah.
b0 Dua puluh tahun kemudian arahnya sama.
de2 …Halah. Arek iki saiki pinter ngomong. Ayo, mlaku.
# laut
de0 Mas, kapalnya goyang. Kopiku tadi pagi ikut goyang di dalam.
b2 Mau pulang saja?
de0 Ojok! Lihat titik paling jauh, napas pelan. Pakdhe yang ngajari, waktu naik truk kopi.
b0 Gimana, mendingan?
de1 Mendingan. Saiki endi iwake? Aku sudah nahan mual, minimal dapat cakalang!
`;
OBR_TXT.ikut_katya = `
# kebun
ky0 Tanah di sini tidak pernah tidur. Di Karelia, tujuh bulan tanahnya sekeras batu.
b0 Terus Nenek berkebun gimana?
ky0 Lima bulan dikebut. Kentang, kubis, bawang. Selebihnya menunggu, sambil melihat katalog bibit.
b1 Di sini bisa tanam terus, lho.
ky1 Saya tahu. Nenek sampai tidak percaya. Saya kirim foto cabai bulan Januari. Beliau membalas, "Foto editan."
# resto
ky0 Meja tiga selesai. Meja lima minta sambal. Meja satu bertanya apakah saya artis.
b1 Kamu jawab apa?
ky0 Saya jawab, "Saya ahli pakis." Mereka memesan lalapan.
b1 Berarti promosi berhasil.
ky1 Tentu. Saya jelaskan khasiat kemangi selama satu menit. Lalapannya sekarang habis.
# kemah
ky0 Waktu kecil, kami membakar kentang di abu, di tepi danau. Kulitnya hitam, tangannya hitam, semuanya hitam.
b1 Besok kita coba pakai singkong.
ky0 Singkong. Kentang yang tinggal di daerah tropis. Saya setuju.
b0 Terus abunya dioles ke hidung, kayak anak-anak.
ky2 Dari mana kamu tahu kami melakukan itu?! …Oh. Semua anak ternyata sama.
# puncak
ky2 Ini… seperti danau di pagi bulan Oktober. Kabutnya menutup semuanya, tinggal pucuk pinus.
b0 Jadi kangen rumah?
ky0 Anehnya tidak. Dulu kalau lihat kabut begini, saya ingin cepat pulang.
b0 Sekarang?
ky1 Sekarang saya sudah di rumah. Rumahnya sedang berdiri di sebelah saya, pakai topi ikan.
# pantai
ky0 Pandan laut. Akarnya seperti kaki. Dia berdiri begitu supaya tidak dibawa ombak.
b1 Berarti dia keras kepala.
ky0 Dia punya alasan untuk tinggal. Itu berbeda dengan keras kepala.
b0 Oh, ya?
ky2 Kenapa kamu senyum? Saya sedang bicara soal PANDAN.
# teh
ky1 Di Rusia semua rumah punya samovar. Teh diminum pagi, siang, sore, dan waktu ada masalah.
b0 Kalau masalahnya besar?
ky0 Dua cangkir. Dengan selai.
b1 Selai di dalam teh?
ky1 Jangan menilai dulu. Kalian menaruh es batu di dalam teh. Kita sama-sama punya dosa.
# malang
ky0 Ibumu menggandeng keranjang saya, membawa saya ke pasar, dan memperkenalkan saya ke empat puluh orang.
b1 Maaf, ya. Ibu memang begitu.
ky0 Beliau bilang, "Iki mantuku, teko Rusia, pinter godong-godongan." Saya minta artinya ditulis.
b1 "Ini menantuku, dari Rusia, pintar soal dedaunan."
ky2 …Saya tahu. Saya cuma mau dengar sekali lagi.
# laut
ky0 Danau saya kelihatan seperti laut. Tapi lautmu tidak kelihatan seperti danau. Curang.
b0 Kakekmu mancing di atas es, ya?
ky0 Dia melubangi esnya, duduk di ember, dan diam enam jam. Kalau ditanya dapat apa, jawabnya "dapat tenang".
b1 Aku pasti cocok sama beliau.
ky1 Ya. Kalian berdua akan duduk diam, dan saya serta Nenek yang mengobrol. Sempurna.
`;
OBR_TXT.oma = `
# oven
ow0 Oven itu umurnya sama dengan anak sulung Oma. Dua-duanya kalau pagi susah dibangunkan.
b1 Yang mana yang lebih susah?
ow1 Anak Oma. Oven mah nggak pernah bilang "lima menit lagi, Ma".
# timbangan
b0 Oma nggak pakai timbangan?
ow0 Pakai. Ini, tangan Oma. Sudah dikalibrasi lima puluh tahun.
b2 Pernah salah?
ow1 Pernah. Jadinya bolu susu. Sekarang malah paling laku.
# klepon
ow0 Tadi ada bapak-bapak berjas, makan klepon digigit setengah.
b2 Aduh. Muncrat?
ow1 Ke dasinya. Terus dia ketawa, pesan dua puluh lagi buat orang kantornya. Katanya biar adil.
# rani
ow0 Si geulis Rani itu kalau makan kue, Oma yang kenyang lihatnya.
b1 Dia memang sungguh-sungguh kalau makan.
ow0 Dia satu-satunya langganan yang masuk ke dapur cuma buat bilang terima kasih ke oven.
# bangku | h2-10
ow0 Meja di pojok itu Oma beli dua kursi. Bertahun-tahun yang dipakai cuma satu.
b0 Sekarang?
ow1 Sekarang Oma sering lihat dua piring. Oma mah pura-pura nggak lihat. Tapi Oma lihat.
# opa | h3-10
ow0 Opa dulu melamar Oma pakai bunga kenanga. Padahal Oma bersin-bersin kalau cium bunga.
b2 Terus Oma terima?
ow0 Diterima, sambil bersin. Dia kira Oma menangis, jadi dia ikut menangis.
ow1 Makanya toko ini namanya Kenanga. Bunganya nggak pernah ada di dalam, cuma di papan.
# hujan | hujan | u1
ow0 Kalau hujan, adonan naiknya lama. Manja, kedinginan.
b0 Terus diapakan?
ow1 Diselimuti, ditunggu. Nggak usah dimarahi. Orang juga begitu, kasep.
# capek | sore | u1
ow0 Kamu kelihatan capek. Sok, duduk dulu. Pilih kuenya nanti saja.
b0 Nggak apa-apa, Oma?
ow0 Yang datang ke sini ada yang lapar perutnya, ada yang lapar duduk. Oma layani dua-duanya.
# gagal | h2-10
b0 Kuenya ada yang pernah gagal, Oma?
ow1 Tiap minggu! Yang gagal Oma makan sendiri, sambil bilang "Enak, kok."
b1 Memang enak?
ow0 Kadang. Tapi yang penting dia dengar.
`;
// v615: penjual kios umpan per area (Ciletuh, Telaga Sarangan, Sendang Biru)
OBR_TXT.yuyun = `
# udang
yy0 Kang, hati-hati buka embernya. Udang Teteh suka kabur.
b1 Sampai ke mana kaburnya, Teh?
yy1 Kemarin sampai sandal Abah Odo. Abah kira kakinya kesemutan.
# kerang
yy0 Kulit kerang yang digantung itu Teteh rangkai sendiri.
b2 Cantik, Teh. Bunyinya juga enak.
yy1 Kalau bunyinya cepat, angin lagi kencang. Jadi sekalian ramalan cuaca.
# saung
yy0 Dulu umpan dititip di Saung Abah. Pernah ketukar sama pesanan orang.
b2 Waduh! Terus dimakan?
yy2 Hampir! Untung yang pesan bertanya, kok udangnya masih melambai.
# ikan
yy0 Ikan laut di sini pemangsa semua. Kasih pelet, cuma dilirik.
b0 Jadi pakai udang hidup saja, ya?
yy1 Iya. Tapi pegang jorannya yang kuat. Yang lapar tarikannya beda.
# hujan | hujan
yy0 Kalau hujan begini Teteh pindahkan udangnya ke dalam dulu.
b1 Takut basah, Teh?
yy2 ...Kang, itu udang. Aduh, Teteh juga baru sadar!
# sepi
yy0 Kalau sepi, Teteh menghitung perahu yang pulang.
b0 Ada yang ditunggu?
yy0 Bapak. Dari dulu kebiasaan begitu. Kalau layarnya kelihatan, baru Teteh tutup kios.
`;
OBR_TXT.bagyo = `
# sweter
bg0 Mas, kok ora nganggo jaket? Sarangan iku adem, lho.
b1 Tadi pagi kukira cukup pakai semangat.
bg1 Semangat iku panase mung limang menit. Sisane, ya, sweter.
# tombro
bg0 Tombro di telaga ini senang pelet. Datangnya pelan, tapi besar-besar.
b0 Berarti harus sabar, Mas?
bg1 Sabar, karo ojok rame. Tombro iku koyo mertua, kaget sithik langsung mundur.
# perkutut
bg0 Perkututku wis rong dino ora gelem muni.
b1 Sakit, Mas?
bg2 Ngambek. Tak tinggal ndelok bal-balan. Manuk kok cemburu karo tivi.
# joran
bg0 Joran yang di samping kios itu bukan dagangan, Mas.
b0 Lalu buat apa?
bg0 Titipan pemancing tua. Katanya nanti diambil. Sudah tiga tahun, tetap tak lap tiap pagi.
# kabut | pagi
bg0 Pagi begini kabutnya turun sampai meja kios.
b1 Pembelinya kelihatan, Mas?
bg1 Ora. Makane tak takoni dhisik, "sopo kuwi?". Kadang sing njawab jaran.
# sate
bg0 Bau sate Bu Sarmi iku musuhku.
b2 Lapar terus, ya?
bg1 Untung hari ini Rp 20.000, sate Rp 25.000. Saben dino aku nombok, Mas.
`;
OBR_TXT.mukid = `
# mabuk
mk0 Mas, tak kandani rahasia. Aku iki mabuk laut.
b2 Lho, jualannya umpan di pelabuhan!
mk1 Makane jualan umpan, Mas. Sing melaut wong liyo, aku sing ndongakno.
# handuk
mk0 Handuk ini sudah ikut aku sepuluh tahun.
b1 Pernah dicuci, Cak?
mk2 Lha iki! Kok podho karo pertanyaane bojoku.
# darsono
mk0 Pak Darsono itu kalau beli umpan nggak pernah ngomong. Cuma mengangguk.
b0 Cak Mukid paham maksudnya?
mk1 Paham. Sekali angguk udang, dua kali pelet. Tiga kali, utang.
# pelampung
mk0 Pelampung oranye itu dari kapal almarhum Bapak.
b0 Makanya digantung di depan, ya?
mk0 Iya. Biar yang pulang malam tahu, kios ini masih ada yang menunggu.
# hujan | hujan
mk0 Hujan begini jangan dipaksa berangkat, Mas.
b0 Ikannya nggak ke mana-mana, ya?
mk1 Lha yo. Iwake yo ngiyup koyo awake dhewe.
# lelang | pagi
mk0 Pagi-pagi Bu Tini sudah teriak lelang. Nggak perlu alarm aku.
b1 Ramai terus, Cak.
mk2 Pernah aku garuk kepala, dikira nawar! Pulang bawa tongkol enam belas kilo.
`;
