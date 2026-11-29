/**
 * Database Sampah Sortir Cepat
 * Berisi 28 item harian dengan kategorisasi faktual, jebakan edukatif,
 * komposisi material, miskonsepsi umum, fakta ilmiah, ringkasan feedback edukasi, dan dampak lingkungan.
 */

export const CATEGORIES = {
  ORGANIK: {
    id: 'organik',
    name: 'Organik',
    tag: 'Tong Hijau',
    color: '#15803D',
    bgColor: '#DCFCE7',
    borderColor: '#86EFAC',
    darkBg: '#14532D',
    description: 'Sisa makanan, kulit buah, daun & bahan alami terurai',
    keyHint: '← Kiri',
  },
  DAUR_ULANG: {
    id: 'daur_ulang',
    name: 'Daur Ulang',
    tag: 'Tong Kuning',
    color: '#B45309',
    bgColor: '#FEF3C7',
    borderColor: '#FDE68A',
    darkBg: '#78350F',
    description: 'Plastik kosong bersih, kardus kering, kaleng & kaca',
    keyHint: '↓ Bawah',
  },
  RESIDU: {
    id: 'residu',
    name: 'Residu & B3',
    tag: 'Tong Merah',
    color: '#B91C1C',
    bgColor: '#FEE2E2',
    borderColor: '#FCA5A5',
    darkBg: '#7F1D1D',
    description: 'Terkontaminasi minyak/kotoran, multilayer, & bahan beracun',
    keyHint: '→ Kanan',
  },
};

export const TRASH_ITEMS = [
  {
    id: 'struk-thermal',
    name: 'Struk Belanja Thermal',
    category: 'residu',
    composition: 'Kertas + Lapisan Kimia BPA/BPS',
    isTrap: true,
    isB3: false,
    weightKg: 0.05,
    icon: 'receipt',
    clue: 'Kertas struk licin mengilap dari kasir minimarket',
    shortFeedback: 'Lapisan kimianya dapat mencemari proses daur ulang kertas.',
    misconception:
      'Terlihat dan terasa seperti kertas biasa sehingga sering langsung masuk ke tempat sampah kertas daur ulang.',
    recyclingImpact:
      'Jika kertas thermal tercampur dalam jumlah banyak ke dalam bubur kertas (pulp), bahan kimia ini dapat mencemari seluruh batch kertas daur ulang, sehingga produk kertas baru yang dihasilkan berisiko mengandung sisa zat kimia berbahaya.',
    scientificFact:
      'Menurut John Warner, Ph.D dari Institute for Green Chemistry, ada lebih banyak BPA dalam satu penerimaan kertas termal daripada jumlah total dari botol air polikarbonat yang digunakan selama bertahun-tahun.',
    actionTip: 'Tolak struk kertas jika tidak perlu, pilih struk digital via email/SMS.',
  },
  {
    id: 'gelas-kopi',
    name: 'Gelas Kopi Kertas',
    category: 'residu',
    composition: 'Kertas Karton + Lapisan Plastik Polietilena (PE)',
    isTrap: true,
    isB3: false,
    weightKg: 0.15,
    icon: 'coffee',
    clue: 'Paper cup kopi takeaway dengan lapisan kedap air di dalamnya',
    shortFeedback: 'Lapisan film plastik di dalamnya sangat sulit dipisahkan dari kertas.',
    misconception:
      'Banyak orang mengira paper cup bisa didaur ulang bersama kertas biasa karena sebagian besar bahannya tampak seperti karton.',
    recyclingImpact:
      'Lapisan film plastik tipis di bagian dalam menempel sangat kuat dan tidak larut saat direndam air di pabrik bubur kertas daur ulang, menyumbat filter mesin pencacah.',
    scientificFact:
      'Riset University of British Columbia menemukan bahwa memisahkan lapisan plastik dari gelas kopi kertas membutuhkan mesin hydro-pulper bersuhu tinggi khusus yang jarang tersedia di bank sampah lokal.',
    actionTip: 'Bawa tumbler pribadi saat membeli kopi takeaway favoritmu.',
  },
  {
    id: 'kardus-pizza',
    name: 'Kardus Pizza Berminyak',
    category: 'residu',
    composition: 'Kardus Bergelombang + Lemak Minyak & Sisa Keju',
    isTrap: true,
    isB3: false,
    weightKg: 0.35,
    icon: 'pizza',
    clue: 'Kardus kemasan pizza dengan noda minyak dan saus menempel',
    shortFeedback: 'Minyak dan sisa makanan membuat kardus tidak bisa didaur ulang.',
    misconception:
      'Sering dikira Kuning (Daur Ulang) karena berbahan dasar kardus tebal yang biasanya laku dijual ke pengepul.',
    recyclingImpact:
      'Kertas yang terkena minyak atau sisa makanan tidak dapat diproses dalam daur ulang. Minyak dan air tidak bisa menyatu; minyak mengikat serat kertas sehingga bubur kertas gagal memadat.',
    scientificFact:
      'Studi dari American Forest & Paper Association menegaskan bahwa bagian kardus yang sudah tembus minyak makanan otomatis menjadi residu dan merusak kualitas lembaran kertas daur ulang baru.',
    actionTip:
      'Gunting bagian tutup kardus yang masih bersih dan kering untuk didaur ulang, buang bagian berminyak ke residu.',
  },
  {
    id: 'baterai-bekas',
    name: 'Baterai Bekas',
    category: 'residu',
    composition: 'Seng, Mangan Dioksida, Kadmium, Litium & Merkuri',
    isTrap: true,
    isB3: true,
    weightKg: 0.1,
    icon: 'battery',
    clue: 'Baterai jam dinding atau remote yang sudah habis daya',
    shortFeedback: 'Termasuk limbah B3. Jangan campurkan dengan sampah rumah tangga.',
    misconception:
      'Dibuang bercampur dengan sampah rumah tangga biasa karena ukurannya kecil dan tidak tampak beracun.',
    recyclingImpact:
      'Jika hancur atau terlindas traktor TPA, zat kimia baterai bocor dan meresap ke dalam air tanah yang diminum warga sekitar, serta berisiko meledak dan memicu kebakaran TPA.',
    scientificFact:
      'Satu baterai bekas ukuran AA yang berkarat berpotensi mencemari hingga puluhan ribu liter air tanah dengan logam berat beracun (Kementerian Lingkungan Hidup).',
    actionTip:
      'Kumpulkan baterai bekas dalam toples kering tersendiri, lalu serahkan ke dropbox e-waste atau bank sampah resmi.',
  },
  {
    id: 'obat-kadaluwarsa',
    name: 'Obat Kedaluwarsa',
    category: 'residu',
    composition: 'Zat Aktif Kimia Farmasi + Pengisi Sintetis',
    isTrap: true,
    isB3: true,
    weightKg: 0.2,
    icon: 'pill',
    clue: 'Tablet dan sirup obat yang sudah melewati tanggal kedaluwarsa',
    shortFeedback: 'Termasuk limbah B3 farmasi. Jangan dibuang sembarangan atau ke kloset.',
    misconception:
      'Sering dibuang langsung ke tong sampah umum atau diguyur ke wastafel / kloset toilet.',
    recyclingImpact:
      'Zat aktif antibiotik dan hormon obat yang meresap ke ekosistem air membunuh mikroorganisme pengurai dan menciptakan resistensi bakteri berbahaya pada lingkungan.',
    scientificFact:
      'WHO mencatat pembuangan obat sembarangan berkontribusi langsung pada krisis antimicrobial resistance (AMR) global yang mencemari rantai makanan dan biota air tawar.',
    actionTip:
      'Keluarkan obat dari blister, hancurkan, campur ampas kopi/tanah, lalu setor ke drop box obat di Puskesmas atau BPOM terdekat.',
  },
  {
    id: 'botol-isi-air',
    name: 'Botol Plastik Masih Berisi Air',
    category: 'residu',
    composition: 'Plastik PET + Residu Cairan Manis/Air',
    isTrap: true,
    isB3: false,
    weightKg: 0.45,
    icon: 'bottle-water',
    clue: 'Botol plastik minuman kemasan yang masih ada sisa airnya',
    shortFeedback: 'Kosongkan dan keringkan cairan terlebih dahulu sebelum masuk daur ulang.',
    misconception:
      'Langsung dimasukkan ke tong kuning tanpa dikosongkan karena merasa bahan luarnya tetap plastik.',
    recyclingImpact:
      'Cairan yang tertinggal di dalam botol menambah bobot palsu, membusuk di gudang sortir, merusak mesin pencacah daur ulang, dan membuat seluruh bal plastik terinfeksi jamur.',
    scientificFact:
      'Asosiasi Daur Ulang Plastik Indonesia (ADUPI) menyatakan botol berisi cairan akan langsung ditolak oleh pabrik daur ulang otomatis karena sensor berat dan optik membacanya sebagai kontaminan.',
    actionTip:
      'Selalu kosongkan isinya, bilas sebentar, dan remas botol hingga pipih sebelum masuk tong daur ulang.',
  },
  {
    id: 'tisu-bekas',
    name: 'Tisu Bekas Pakai',
    category: 'residu',
    composition: 'Serat Selulosa Daur Ulang Pendek + Cairan/Kotoran',
    isTrap: true,
    isB3: false,
    weightKg: 0.05,
    icon: 'layers',
    clue: 'Tisu pembersih muka atau mulut setelah makan',
    shortFeedback: 'Serat tisu terlalu pendek dan kotor sehingga tidak dapat didaur ulang.',
    misconception:
      'Sering dikira Hijau (Organik) karena terbuat dari pohon atau dikira Kuning (Kertas).',
    recyclingImpact:
      'Serat kertas tisu sudah terlalu pendek karena melalui proses daur ulang berulang, serta mengandung bakteri/kotoran sehingga tidak bisa diproses kembali menjadi kertas baru.',
    scientificFact:
      'Tisu toilet dan tisu wajah dirancang agar mudah larut atau terurai seratnya saat basah, sehingga bubur kertas daur ulang tidak mampu mengikat kembali serat mikro tisu tersebut.',
    actionTip:
      'Gunakan sapu tangan kain yang bisa dicuci ulang untuk mengeringkan tangan atau menyeka keringat.',
  },
  {
    id: 'kulit-pisang',
    name: 'Kulit Pisang',
    category: 'organik',
    composition: 'Bahan Organik Alami Kaya Kalium & Fosfor',
    isTrap: false,
    isB3: false,
    weightKg: 0.2,
    icon: 'banana',
    clue: 'Kulit buah pisang matang setelah dimakan',
    shortFeedback: 'Sampah organik alami yang mudah terurai menjadi pupuk kompos.',
    misconception:
      'Kadang dibuang sembarangan di pinggir jalan karena dianggap lekas membusuk sendiri.',
    recyclingImpact:
      'Jika dipilah ke tong organik, kulit pisang akan membusuk menjadi pupuk kompos berkualitas tinggi yang menyuburkan tanah dalam waktu singkat.',
    scientificFact:
      'Kulit pisang mengandung hingga 42% kalium dan fosfor alami yang merupakan nutrisi esensial bagi mikroorganisme tanah.',
    actionTip: 'Jadikan bahan pembuatan eco-enzyme atau masukkan ke lubang biopori pekarangan rumah.',
  },
  {
    id: 'sisa-nasi',
    name: 'Sisa Nasi & Sayuran',
    category: 'organik',
    composition: 'Karbohidrat, Serat Nabati & Air Alami',
    isTrap: false,
    isB3: false,
    weightKg: 0.35,
    icon: 'utensils',
    clue: 'Sisa makanan lauk pauk dan nasi dari piring makan',
    shortFeedback: 'Sisa makanan organik kaya hara, cocok dijadikan kompos atau maggot.',
    misconception:
      'Sering dianggap sampah sepele padahal jika bercampur plastik di TPA tertutup akan menghasilkan gas metana berbahaya.',
    recyclingImpact:
      'Sangat cocok untuk pakan maggot BSF (Black Soldier Fly) atau pupuk kompos aerobik kaya hara dalam hitungan hari.',
    scientificFact:
      'Sampah makanan yang membusuk tanpa oksigen di TPA menghasilkan gas metana (CH4) yang 28 kali lebih kuat mempercepat pemanasan global dibanding CO2.',
    actionTip: 'Ambil porsi makan secukupnya untuk mencegah timbulan sisa makanan sejak awal.',
  },
  {
    id: 'botol-pet-bersih',
    name: 'Botol Plastik PET Bersih & Pipih',
    category: 'daur_ulang',
    composition: 'Polyethylene Terephthalate (PET) Kode 1',
    isTrap: false,
    isB3: false,
    weightKg: 0.08,
    icon: 'wine',
    clue: 'Botol plastik air mineral bening tanpa label, sudah kosong dan kering',
    shortFeedback: 'Plastik PET bersih dan kering memiliki nilai daur ulang sangat tinggi.',
    misconception:
      'Kadang dianggap sampah remeh padahal merupakan plastik bernilai daur ulang paling tinggi di industri sirkular.',
    recyclingImpact:
      'Dapat dicacah menjadi serpihan (flakes) dan dipintal menjadi serat dakron untuk jaket, tas, atau botol daur ulang baru (bottle-to-bottle).',
    scientificFact:
      'Mendaur ulang 1 ton botol plastik PET menghemat hingga 3.8 barel minyak bumi dan memangkas 1.5 ton emisi gas rumah kaca.',
    actionTip: 'Lepas label plastiknya dan remas hingga pipih untuk menghemat ruang tong sampah.',
  },
  {
    id: 'kaleng-soda',
    name: 'Kaleng Minuman Aluminium',
    category: 'daur_ulang',
    composition: 'Aluminium Murni 100% Recyclable',
    isTrap: false,
    isB3: false,
    weightKg: 0.05,
    icon: 'cup-soda',
    clue: 'Kaleng soda aluminium kosong dan bersih',
    shortFeedback: 'Aluminium 100% dapat didaur ulang tanpa batas kualitas berkurang.',
    misconception:
      'Sering dikira sampah residu karena berupa logam keras yang sulit terurai.',
    recyclingImpact:
      'Aluminium dapat didaur ulang tanpa batas waktu tanpa penurunan kualitas logam sama sekali.',
    scientificFact:
      'Mendaur ulang satu kaleng aluminium menghemat energi listrik hingga 95% dibandingkan memproses aluminium baru dari tambang bijih bauksit.',
    actionTip: 'Bilas sisa minuman manis dan injak hingga pipih sebelum disetor ke bank sampah.',
  },
  {
    id: 'kardus-kering',
    name: 'Kardus Paket Bersih & Kering',
    category: 'daur_ulang',
    composition: 'Karton Kraft Bergelombang (OCC)',
    isTrap: false,
    isB3: false,
    weightKg: 0.5,
    icon: 'package',
    clue: 'Kardus boks pengiriman barang belanja online yang bersih dan tidak basah',
    shortFeedback: 'Kardus bersih dan kering adalah bahan baku daur ulang bernilai tinggi.',
    misconception:
      'Kadang dibiarkan kehujanan di luar ruangan sehingga membusuk dan rusak.',
    recyclingImpact:
      'Mudah diproses kembali menjadi lembaran kardus kemasan baru hingga 5-7 siklus daur ulang.',
    scientificFact:
      'Industri logistik modern mengandalkan lebih dari 80% bahan baku kardus dari hasil daur ulang box bekas yang bersih dan kering.',
    actionTip: 'Lepas selotip plastik lakban, lipat hingga pipih, dan simpan di tempat kering.',
  },
  {
    id: 'kantong-teh',
    name: 'Kantong Teh Celup Sintetis',
    category: 'residu',
    composition: 'Kertas Kasa + Benang Nilon + Staples Logam',
    isTrap: true,
    isB3: false,
    weightKg: 0.02,
    icon: 'coffee',
    clue: 'Kantong teh celup setelah diseduh air panas',
    shortFeedback: 'Kantong teh komersial mengandung plastik sintetis dan staples logam.',
    misconception:
      'Sering dikira 100% Organik karena berisi daun teh alami yang aman untuk tanah.',
    recyclingImpact:
      'Sebagian besar kantong teh komersial disegel menggunakan plastik polipropilena tipis dan staples logam kecil yang tidak bisa terurai di komposter.',
    scientificFact:
      'Penelitian McGill University menemukan bahwa satu kantong teh berbahan plastik sintetis melepaskan sekitar 11.6 miliar partikel mikroplastik ke dalam cangkir saat diseduh.',
    actionTip:
      'Sobek kantongnya: tuang ampas daun teh ke tong organik, buang kantong dan staplesnya ke tong residu.',
  },
  {
    id: 'daun-kering',
    name: 'Daun & Ranting Kering',
    category: 'organik',
    composition: 'Lignin & Selulosa Alami (Unsur Karbon Tinggi)',
    isTrap: false,
    isB3: false,
    weightKg: 0.4,
    icon: 'leaf',
    clue: 'Guguran daun kering dan ranting pohon dari halaman',
    shortFeedback: 'Sampah daun alami adalah penyeimbang karbon terbaik untuk kompos.',
    misconception:
      'Banyak warga yang masih terbiasa membakar daun kering di pekarangan rumah.',
    recyclingImpact:
      'Merupakan bahan "unsur cokelat" penting dalam proses pembuatan kompos seimbang bersama sisa sayur dapur.',
    scientificFact:
      'Membakar sampah dedaunan melepaskan partikel PM2.5 beracun dan karbon monoksida yang mengancam saluran pernapasan warga sekitar.',
    actionTip: 'Kumpulkan dan jadikan mulsa alami penutup tanah pot tanaman agar tetap lembap.',
  },
  {
    id: 'pecahan-cermin',
    name: 'Pecahan Cermin / Kaca Jendela',
    category: 'residu',
    composition: 'Kaca Silikat + Lapisan Nitrat Perak Pelapis',
    isTrap: true,
    isB3: false,
    weightKg: 0.6,
    icon: 'sparkles',
    clue: 'Pecahan cermin rias yang retak atau kaca jendela',
    shortFeedback: 'Titik lelehnya berbeda dan merusak tungku daur ulang botol kaca biasa.',
    misconception:
      'Sering dikira Kuning (Daur Ulang) karena berbahan kaca seperti botol kecap/sirup.',
    recyclingImpact:
      'Kaca jendela dan cermin memiliki titik leleh kimia yang berbeda dengan kaca botol kemasan biasa, sehingga dapat merusak tungku peleburan pabrik daur ulang.',
    scientificFact:
      'Pabrik daur ulang kaca botol (cullet) hanya menerima wadah kaca minuman/makanan; kontaminasi cermin dapat menggagalkan seluruh wadah leburan ratusan kilogram.',
    actionTip:
      'Bungkus pecahan cermin dengan koran/kardus tebal dan beri tanda peringatan sebelum dibuang ke tong residu agar tidak melukai petugas kebersihan.',
  },
  {
    id: 'bungkus-snack',
    name: 'Bungkus Snack Multilayer (Foil)',
    category: 'residu',
    composition: 'Plastik Poliester Berlapis Aluminium Foil Tipis',
    isTrap: true,
    isB3: false,
    weightKg: 0.03,
    icon: 'shopping-bag',
    clue: 'Bungkus keripik kentang dengan bagian dalam perak mengilap',
    shortFeedback: 'Kemasan multilayer (plastik + foil perak) tidak dapat didaur ulang biasa.',
    misconception:
      'Sering dikira plastik daur ulang (kuning) karena bentuk luarnya plastik lentur.',
    recyclingImpact:
      'Teknologi daur ulang mekanis biasa tidak mampu memisahkan laminasi plastik dan lapisan aluminium mikro yang dipress erat.',
    scientificFact:
      'Kemasan multi-lapis (multilayer sachet) menjadi salah satu penyumbang sampah abadi terbesar di laut karena butuh lebih dari 400 tahun untuk terdegradasi.',
    actionTip:
      'Kumpulkan bungkus sachet kering dan bersih untuk dijadikan bahan baku ecobrick atau bahan semen daur ulang alternatif.',
  },
  {
    id: 'cangkang-telur',
    name: 'Cangkang Telur',
    category: 'organik',
    composition: 'Kalsium Karbonat Alami (CaCO3)',
    isTrap: false,
    isB3: false,
    weightKg: 0.1,
    icon: 'egg',
    clue: 'Kulit telur ayam sisa memasak di dapur',
    shortFeedback: 'Sumber kalsium organik alami yang sangat baik untuk menyuburkan tanah.',
    misconception: 'Dikira sampah keras yang tidak dapat terurai oleh mikroba tanah.',
    recyclingImpact:
      'Sumber kalsium organik terbaik yang memperkuat batang tanaman dan menetralkan keasaman tanah komposting.',
    scientificFact:
      'Cangkang telur mengandung 95% kalsium karbonat yang juga berfungsi mengusir hama siput secara alami di kebun pekarangan.',
    actionTip: 'Remas cangkang telur hingga serpihan kecil sebelum dicampur ke pot tanaman.',
  },
  {
    id: 'lampu-neon',
    name: 'Lampu Neon / Fluorescent Bekas',
    category: 'residu',
    composition: 'Tabung Kaca + Uap Gas Merkuri B3',
    isTrap: true,
    isB3: true,
    weightKg: 0.25,
    icon: 'lamp',
    clue: 'Bohlam atau lampu neon spiral yang sudah mati',
    shortFeedback: 'Limbah B3 beracun karena mengandung uap merkuri berbahaya.',
    misconception:
      'Dibuang sembarangan ke tong daur ulang kaca atau tong sampah umum tanpa pelindung.',
    recyclingImpact:
      'Jika bohlam atau tabung pecah, uap merkuri beracun menguap ke udara dan sangat berbahaya jika terhirup paru-paru anak-anak atau petugas kebersihan.',
    scientificFact:
      'Merkuri merupakan neurotoksin berat yang merusak sistem saraf otak. Satu tabung neon mengandung cukup merkuri untuk mencemari air hingga puluhan ribu galon.',
    actionTip:
      'Simpan dalam kardus bawaannya, rekatkan dengan isolasi, dan bawa ke tempat pengelolaan limbah B3 resmi.',
  },
  {
    id: 'styrofoam-box',
    name: 'Styrofoam Wadah Makanan',
    category: 'residu',
    composition: 'Expanded Polystyrene (PS Foam - 95% Udara)',
    isTrap: true,
    isB3: false,
    weightKg: 0.05,
    icon: 'box',
    clue: 'Wadah kotak makanan putih styrofoam bekas seblak/mie',
    shortFeedback: 'Styrofoam sangat rapuh, sulit didaur ulang lokal, dan jadi sampah abadi.',
    misconception:
      'Sering dikira plastik yang mudah didaur ulang bersama botol plastik.',
    recyclingImpact:
      'Volume sangat besar namun bobot sangat ringan sehingga biaya transportasi daur ulang tidak ekonomis. Sangat rapuh dan mudah hancur menjadi serpihan mikroplastik di sungai.',
    scientificFact:
      'Styrofoam dibuat dari stirena dan benzena yang karsinogenik dan diperkirakan tidak akan pernah terurai secara alami selama ratusan tahun di alam terbuka.',
    actionTip: 'Hindari penggunaan styrofoam dengan membawa kotak makan (mistar) sendiri dari rumah.',
  },
  {
    id: 'botol-kaca-sirup',
    name: 'Botol Kaca Sirup Bersih',
    category: 'daur_ulang',
    composition: 'Kaca Soda-Lime Bersih 100% Recyclable',
    isTrap: false,
    isB3: false,
    weightKg: 0.45,
    icon: 'glass-water',
    clue: 'Botol kaca bekas sirup atau kecap yang sudah dibilas bersih',
    shortFeedback: 'Wadah kaca bersih dapat dilebur kembali menjadi botol baru berkali-kali.',
    misconception:
      'Sering dianggap sampah berbahaya padahal wadah kaca bersih adalah material paling ramah daur ulang tanpa batas.',
    recyclingImpact:
      'Dapat dilebur kembali menjadi botol baru berkali-kali tanpa penurunan kualitas kaca sama sekali.',
    scientificFact:
      'Menggunakan kaca daur ulang menghemat 30% konsumsi energi tungku peleburan pabrik botol dibandingkan menggunakan pasir kuarsa tambang baru.',
    actionTip: 'Bilas bersih sisa sirup manis dan lepas tutup logamnya secara terpisah.',
  },
  {
    id: 'popok-bayi',
    name: 'Popok Bayi Sekali Pakai',
    category: 'residu',
    composition: 'Super Absorbent Polymer (SAP) + Plastik + Limbah Biologis',
    isTrap: false,
    isB3: false,
    weightKg: 0.3,
    icon: 'baby',
    clue: 'Diaper sekali pakai bekas yang sudah terisi kotoran',
    shortFeedback: 'Limbah residu biologis kotor dengan polimer kimia yang sulit terurai.',
    misconception:
      'Ada yang membuangnya ke sungai atau membungkusnya rapat lalu dibuang sembarangan.',
    recyclingImpact:
      'Merupakan limbah biologis rumah tangga yang membawa jutaan kuman patogen serta gel plastik sintetis yang sulit terurai.',
    scientificFact:
      'Popok bayi sekali pakai membutuhkan waktu hingga 500 tahun untuk terurai di alam liar dan menjadi ancaman utama kualitas air sungai perkotaan.',
    actionTip: 'Bilas kotoran padat ke kloset, gulung popok dengan rapi, ikat dalam kantong residu tertutup.',
  },
  {
    id: 'sedotan-plastik',
    name: 'Sedotan Plastik Sekali Pakai',
    category: 'residu',
    composition: 'Plastik Polipropilena (PP Kode 5) Ukuran Mikro',
    isTrap: true,
    isB3: false,
    weightKg: 0.01,
    icon: 'slash',
    clue: 'Sedotan plastik kecil dari gelas minuman dingin es teh',
    shortFeedback: 'Ukurannya terlalu kecil dan mudah menyumbat mesin sortir daur ulang.',
    misconception:
      'Sering dimasukkan ke tong kuning daur ulang karena bahannya plastik polipropilena.',
    recyclingImpact:
      'Ukurannya yang sangat tipis dan ringan membuatnya lolos atau tersangkut pada jeruji saringan mesin sortir daur ulang otomatis.',
    scientificFact:
      'Sedotan plastik adalah salah satu dari 10 sampah terbanyak yang ditemukan dalam aksi bersih-bersih pantai global dan sering tertelan satwa laut.',
    actionTip: 'Tolak sedotan plastik saat memesan minuman dingin, atau gunakan sedotan stainless steel.',
  },
  {
    id: 'tulang-ayam',
    name: 'Tulang Ayam & Sisa Daging',
    category: 'organik',
    composition: 'Kalsium Fosfat & Kolagen Hewani Alami',
    isTrap: false,
    isB3: false,
    weightKg: 0.2,
    icon: 'bone',
    clue: 'Sisa tulang ayam goreng atau duri ikan setelah makan',
    shortFeedback: 'Materi organik kaya fosfor alami yang dapat diurai mikroba tanah.',
    misconception:
      'Kadang dikira sampah residu karena teksturnya keras seperti batu.',
    recyclingImpact:
      'Tetap merupakan materi biologis yang dapat terurai oleh mikroba tanah dan sangat kaya unsur hara fosfor bagi tanaman.',
    scientificFact:
      'Tepung tulang hewani adalah salah satu bahan baku pupuk organik terbaik untuk merangsang pertumbuhan akar tanaman.',
    actionTip: 'Campurkan ke dalam komposter ember tumpuk atau biopori di pekarangan rumah.',
  },
  {
    id: 'masker-medis',
    name: 'Masker Medis Sekali Pakai',
    category: 'residu',
    composition: 'Kain Non-Woven Spunbond Polipropilena + Kawat Hidung',
    isTrap: true,
    isB3: false,
    weightKg: 0.04,
    icon: 'shield-alert',
    clue: 'Masker 3 lapis medis setelah dipakai bepergian',
    shortFeedback: 'Bahan polimer sintetis non-woven dan membawa risiko bakteri/virus.',
    misconception: 'Dikira berbahan kain katun atau kertas tisu biasa.',
    recyclingImpact:
      'Mengandung kawat logam tersembunyi dan berpotensi membawa droplet virus atau bakteri infeksius sehingga dilarang dicampur ke daur ulang biasa.',
    scientificFact:
      'Masker medis terbuat dari polimer mikroplastik yang terurai menjadi serat mikro mematikan bagi ikan jika terhanyut ke saluran air laut.',
    actionTip: 'Gunting tali masker sebelum dibuang ke tong residu untuk mencegah satwa terjerat.',
  },
  {
    id: 'kertas-hvs',
    name: 'Buku Catatan / Kertas HVS Kering',
    category: 'daur_ulang',
    composition: 'Serat Selulosa Kayu Murni (White Paper)',
    isTrap: false,
    isB3: false,
    weightKg: 0.3,
    icon: 'file-text',
    clue: 'Tumpukan kertas dokumen atau buku tulis bekas yang bersih dan kering',
    shortFeedback: 'Kertas bersih dan kering bernilai daur ulang sangat tinggi.',
    misconception:
      'Sering dibakar bersama sampah pekarangan karena dianggap praktis lenyap.',
    recyclingImpact:
      'Material daur ulang paling dicari pabrik kertas untuk diproses kembali menjadi buku tulis dan karton kemasan baru.',
    scientificFact:
      'Mendaur ulang 1 ton kertas HVS menyelamatkan sekitar 17 pohon dewasa dan 26.000 liter air bersih.',
    actionTip: 'Lepas klip staples logam dan pastikan kertas dalam kondisi kering.',
  },
  {
    id: 'botol-hdpe',
    name: 'Botol Pembersih Lantai Kosong (HDPE)',
    category: 'daur_ulang',
    composition: 'High-Density Polyethylene (HDPE Kode 2)',
    isTrap: false,
    isB3: false,
    weightKg: 0.18,
    icon: 'spray-can',
    clue: 'Jerigen kecil atau botol sabun lantai plastik tebal yang sudah kosong',
    shortFeedback: 'Plastik HDPE tebal bernilai tinggi untuk didaur ulang setelah dibilas.',
    misconception:
      'Sering dikira B3 padahal wadah plastiknya sendiri sangat bernilai setelah dibilas bersih.',
    recyclingImpact:
      'Plastik HDPE tebal memiliki ketahanan kimia tinggi dan sangat disukai pengolah daur ulang untuk dijadikan pipa paralon atau ember baru.',
    scientificFact:
      'HDPE adalah salah satu jenis plastik paling stabil dan aman untuk didaur ulang secara mekanis berulang kali.',
    actionTip: 'Bilas sisa sabun dengan air sebelum dimasukkan ke tong daur ulang.',
  },
  {
    id: 'spons-cuci',
    name: 'Spons Cuci Piring Bekas',
    category: 'residu',
    composition: 'Busa Poliuretana Sintetis + Serat Abrasif Nilon',
    isTrap: true,
    isB3: false,
    weightKg: 0.05,
    icon: 'square',
    clue: 'Spons cuci piring kuning-hijau yang sudah menipis dan berbau',
    shortFeedback: 'Busa sintetis mudah rontok jadi mikroplastik dan tidak bisa didaur ulang.',
    misconception:
      'Sering dikira bisa terurai seperti spons alami atau didaur ulang bersama plastik.',
    recyclingImpact:
      'Busa sintetis mudah hancur melepaskan ribuan serat mikroplastik ke saluran cuci dan tidak bisa dilebur kembali.',
    scientificFact:
      'Spons dapur sintetis mengandung koloni bakteri tinggi dan menjadi sumber pelepasan mikroplastik primer langsung ke saluran air limbah domestik.',
    actionTip:
      'Gunakan spons alami berbahan gambas (loofah) kering yang 100% dapat dikomposkan di kebun.',
  },
  {
    id: 'kulit-jeruk',
    name: 'Kulit Jeruk & Sisa Buah',
    category: 'organik',
    composition: 'Serat Pektin Alami + Minyak Atsiri D-Limonene',
    isTrap: false,
    isB3: false,
    weightKg: 0.2,
    icon: 'citrus',
    clue: 'Kulit jeruk manis atau lemon segar sisa perasan',
    shortFeedback: 'Kulit buah organik sangat bagus untuk kompos dan cairan eco-enzyme.',
    misconception:
      'Sering dibuang ke kantong plastik sampah campur karena dianggap tak berguna.',
    recyclingImpact:
      'Bahan terbaik pembuat cairan pembersih serbaguna alami (Eco-Enzyme) yang harum dan ramah lingkungan.',
    scientificFact:
      'Minyak atsiri alami dalam kulit jeruk memiliki sifat antibakteri alami yang menghambat pertumbuhan jamur pembusuk di tanah.',
    actionTip:
      'Rendam dengan gula merah dan air (rasio 3:1:10) selama 3 bulan untuk membuat cairan eco-enzyme.',
  },
];

/**
 * Fisher-Yates array shuffler (non-mutating)
 */
export function shuffleItems(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * TrashDeck Manager
 * Menjamin seluruh 28 item muncul satu per satu dalam 1 siklus tanpa duplikasi.
 * Jika seluruh item telah ditarik, deck akan diacak ulang untuk siklus berikutnya
 * dengan jaminan item pertama di siklus baru tidak sama dengan item terakhir di siklus sebelumnya.
 */
export class TrashDeck {
  constructor(items = TRASH_ITEMS) {
    this.sourceItems = items;
    this.deck = [];
    this.lastDrawnItem = null;
    this.resetCycle();
  }

  resetCycle() {
    let nextDeck = shuffleItems(this.sourceItems);

    // Mencegah pengulangan item yang sama tepat di batas pergantian siklus
    if (
      this.lastDrawnItem &&
      nextDeck.length > 1 &&
      nextDeck[0].id === this.lastDrawnItem.id
    ) {
      const swapIndex = Math.floor(Math.random() * (nextDeck.length - 1)) + 1;
      [nextDeck[0], nextDeck[swapIndex]] = [nextDeck[swapIndex], nextDeck[0]];
    }

    this.deck = nextDeck;
  }

  drawNext() {
    if (this.deck.length === 0) {
      this.resetCycle();
    }
    const drawn = this.deck.shift();
    this.lastDrawnItem = drawn;
    return drawn;
  }
}

/**
 * Helper kompatibilitas untuk penarikan acak tunggal
 */
export function getRandomTrashItem(excludeId = null) {
  const filtered = excludeId
    ? TRASH_ITEMS.filter((item) => item.id !== excludeId)
    : TRASH_ITEMS;
  const randomIndex = Math.floor(Math.random() * filtered.length);
  return filtered[randomIndex];
}
