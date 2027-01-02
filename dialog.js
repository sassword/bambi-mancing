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
