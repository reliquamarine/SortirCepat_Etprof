/**
 * Database Sampah Sortir Cepat
 * Berisi 40 item harian dengan kategorisasi faktual sesuai praktik pemilahan di Indonesia,
 * jebakan edukatif, komposisi material, miskonsepsi umum, penjelasan ilmiah, dan estimasi bobot simulasi.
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
    weightKg: 0.01,
    icon: 'receipt',
    clue: 'Kertas struk licin mengilap dari kasir minimarket',
    shortFeedback: 'Lapisan kimianya dapat mencemari proses daur ulang kertas.',
    misconception:
      'Terlihat dan terasa seperti kertas biasa sehingga sering langsung masuk ke tempat sampah kertas daur ulang.',
    recyclingImpact:
      'Jika kertas thermal tercampur ke dalam bubur kertas (pulp), bahan kimia pelapisnya dapat mencemari batch kertas daur ulang sehingga produk kertas baru berisiko mengandung residu kimia.',
    scientificFact:
      'Kertas struk thermal dilapisi zat pengembang warna seperti Bisphenol A (BPA) atau Bisphenol S (BPS) agar tulisan tercetak saat dipanaskan, sehingga tidak cocok untuk daur ulang kertas biasa.',
    actionTip: 'Tolak struk kertas jika tidak perlu, pilih struk digital via email/SMS.',
  },
  {
    id: 'gelas-kopi',
    name: 'Gelas Kopi Kertas',
    category: 'residu',
    composition: 'Kertas Karton + Lapisan Plastik Polietilena (PE)',
    isTrap: true,
    isB3: false,
    weightKg: 0.02,
    icon: 'coffee',
    clue: 'Paper cup kopi takeaway dengan lapisan kedap air di dalamnya',
    shortFeedback: 'Lapisan film plastik di dalamnya sangat sulit dipisahkan dari kertas.',
    misconception:
      'Banyak orang mengira paper cup bisa didaur ulang bersama kertas biasa karena sebagian besar bahannya tampak seperti karton.',
    recyclingImpact:
      'Lapisan film plastik tipis di bagian dalam menempel kuat dan tidak larut saat direndam air di pabrik bubur kertas biasa, sehingga menyumbat saringan mesin daur ulang.',
    scientificFact:
      'Memisahkan lapisan plastik polietilena (PE) dari serat kertas pada gelas kopi memerlukan proses pemisahan khusus bersuhu tinggi yang jarang tersedia di fasilitas daur ulang lokal.',
    actionTip: 'Bawa tumbler pribadi saat membeli kopi takeaway favoritmu.',
  },
  {
    id: 'kardus-pizza',
    name: 'Kardus Pizza Berminyak',
    category: 'residu',
    composition: 'Kardus Bergelombang + Lemak Minyak & Sisa Keju',
    isTrap: true,
    isB3: false,
    weightKg: 0.25,
    icon: 'pizza',
    clue: 'Kardus kemasan pizza dengan noda minyak dan saus menempel',
    shortFeedback: 'Minyak dan sisa makanan membuat kardus tidak bisa didaur ulang.',
    misconception:
      'Sering dikira Kuning (Daur Ulang) karena berbahan dasar kardus tebal yang biasanya laku dijual ke pengepul.',
    recyclingImpact:
      'Kertas yang terkena minyak atau sisa makanan sulit diproses di pabrik kertas. Minyak dan air tidak menyatu sehingga mengganggu ikatan serat selulosa saat dijadikan bubur kertas.',
    scientificFact:
      'Serat kertas yang sudah jenuh oleh lemak dan minyak makanan menurunkan kekuatan lembaran kertas daur ulang dan sering ditolak oleh bank sampah maupun pengepul lokal.',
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
    weightKg: 0.03,
    icon: 'battery',
    clue: 'Baterai jam dinding atau remote yang sudah habis daya',
    shortFeedback: 'Termasuk limbah B3. Jangan campurkan dengan sampah rumah tangga.',
    misconception:
      'Dibuang bercampur dengan sampah rumah tangga biasa karena ukurannya kecil dan tidak tampak beracun.',
    recyclingImpact:
      'Jika hancur atau berkarat di TPA, logam berat dan elektrolit di dalamnya dapat bocor ke air tanah serta berisiko memicu percikan api atau ledakan (terutama baterai litium).',
    scientificFact:
      'Berdasarkan PP No. 27 Tahun 2020 tentang Pengelolaan Sampah Spesifik, baterai bekas termasuk sampah mengandung B3 yang harus dipisahkan dari sampah rumah tangga biasa.',
    actionTip:
      'Kumpulkan baterai bekas dalam wadah kering tertutup tersendiri, lalu serahkan ke dropbox e-waste atau titik pengumpulan B3 resmi.',
  },
  {
    id: 'obat-kadaluwarsa',
    name: 'Obat Kedaluwarsa',
    category: 'residu',
    composition: 'Zat Aktif Kimia Farmasi + Pengisi Sintetis',
    isTrap: true,
    isB3: true,
    weightKg: 0.05,
    icon: 'pill',
    clue: 'Tablet dan sirup obat yang sudah melewati tanggal kedaluwarsa',
    shortFeedback: 'Termasuk limbah B3 farmasi. Jangan dibuang sembarangan atau ke kloset.',
    misconception:
      'Sering dibuang langsung ke tong sampah umum dalam kondisi utuh atau diguyur ke wastafel / kloset toilet.',
    recyclingImpact:
      'Zat aktif antibiotik dan bahan kimia obat yang masuk ke saluran air tidak tersaring sempurna dan dapat mencemari biota perairan serta memicu resistensi bakteri.',
    scientificFact:
      'Pembuangan antibiotik dan zat aktif farmasi ke lingkungan perairan berkontribusi pada penyebaran resistensi antimikroba (AMR) yang menjadi perhatian kesehatan global.',
    actionTip:
      'Setor obat kedaluwarsa secara utuh ke drop box obat di apotek/Puskesmas/program BPOM. Jika tidak tersedia, keluarkan dari kemasan, hancurkan, campur ampas kopi/tanah dalam wadah tertutup sebelum masuk residu.',
  },
  {
    id: 'botol-isi-air',
    name: 'Botol Plastik Masih Berisi Air',
    category: 'residu',
    composition: 'Plastik PET + Residu Cairan Manis/Air',
    isTrap: true,
    isB3: false,
    weightKg: 0.35,
    icon: 'bottle-water',
    clue: 'Botol plastik minuman kemasan yang masih ada sisa airnya',
    shortFeedback: 'Masuk residu jika masih berisi air; kosongkan dulu agar bisa didaur ulang.',
    misconception:
      'Langsung dimasukkan ke tong kuning tanpa dikosongkan karena merasa bahan luarnya tetap plastik.',
    recyclingImpact:
      'Cairan yang tertinggal di dalam botol menambah bobot semu, membasahi kertas/kardus lain di tong daur ulang, dan berisiko ditolak fasilitas sortir. Solusinya bukan membuang botolnya ke residu, melainkan mengosongkannya terlebih dahulu.',
    scientificFact:
      'Fasilitas daur ulang plastik menuntut wadah dalam kondisi kosong dan kering agar cairan tidak memicu jamur, bau, atau merusak kualitas cacahan plastik.',
    actionTip:
      'Selalu habiskan atau kosongkan airnya, bilas singkat jika manis, dan remas botol hingga pipih agar siap masuk Tong Kuning (Daur Ulang).',
  },
  {
    id: 'tisu-bekas',
    name: 'Tisu Bekas Pakai',
    category: 'residu',
    composition: 'Serat Selulosa Daur Ulang Pendek + Cairan/Kotoran',
    isTrap: true,
    isB3: false,
    weightKg: 0.01,
    icon: 'layers',
    clue: 'Tisu pembersih muka atau mulut setelah makan',
    shortFeedback: 'Serat tisu terlalu pendek dan kotor sehingga tidak dapat didaur ulang.',
    misconception:
      'Sering dikira Hijau (Organik) karena terbuat dari pohon atau dikira Kuning (Kertas).',
    recyclingImpact:
      'Serat kertas tisu sudah terlalu pendek dan lemah, serta mengandung kotoran/minyak/bakteri sehingga tidak memenuhi syarat higienis untuk didaur ulang menjadi kertas baru.',
    scientificFact:
      'Kertas tisu dirancang agar mudah hancur seratnya saat terkena air, sehingga tidak dapat membentuk ikatan serat baru pada proses daur ulang kertas.',
    actionTip:
      'Gunakan sapu tangan atau serbet kain yang bisa dicuci ulang untuk mengurangi pemakaian tisu sekali pakai.',
  },
  {
    id: 'kulit-pisang',
    name: 'Kulit Pisang',
    category: 'organik',
    composition: 'Bahan Organik Alami Kaya Kalium & Fosfor',
    isTrap: false,
    isB3: false,
    weightKg: 0.12,
    icon: 'banana',
    clue: 'Kulit buah pisang matang setelah dimakan',
    shortFeedback: 'Sampah organik alami yang mudah terurai menjadi pupuk kompos.',
    misconception:
      'Kadang dibuang campur ke plastik sampah atau pinggir jalan karena dianggap cepat membusuk sendiri.',
    recyclingImpact:
      'Jika dipilah ke tong organik, kulit pisang akan terurai menjadi pupuk kompos berkualitas yang menyuburkan tanah dalam waktu singkat.',
    scientificFact:
      'Kulit pisang mengandung unsur hara alami seperti kalium dan fosfor yang bermanfaat bagi pertumbuhan tanaman dan aktivitas mikroorganisme tanah.',
    actionTip: 'Jadikan bahan pembuatan eco-enzyme atau masukkan ke komposter / lubang biopori rumah.',
  },
  {
    id: 'sisa-nasi',
    name: 'Sisa Nasi & Sayuran',
    category: 'organik',
    composition: 'Karbohidrat, Serat Nabati & Air Alami',
    isTrap: false,
    isB3: false,
    weightKg: 0.25,
    icon: 'utensils',
    clue: 'Sisa makanan lauk pauk dan nasi dari piring makan',
    shortFeedback: 'Sisa makanan organik kaya hara, cocok dijadikan kompos atau pakan maggot.',
    misconception:
      'Sering dianggap sampah sepele padahal jika menumpuk di TPA tanpa oksigen akan menghasilkan gas metana.',
    recyclingImpact:
      'Sangat cocok diolah menjadi pakan larva BSF (maggot) atau pupuk kompos aerobik kaya hara.',
    scientificFact:
      'Sampah makanan yang membusuk secara anaerobik (tanpa oksigen) di TPA menghasilkan gas metana (CH4) yang memiliki potensi pemanasan global jauh lebih kuat dibanding CO2.',
    actionTip: 'Ambil porsi makan secukupnya untuk mencegah timbulan sisa makanan sejak awal.',
  },
  {
    id: 'botol-pet-bersih',
    name: 'Botol Plastik PET Bersih & Pipih',
    category: 'daur_ulang',
    composition: 'Polyethylene Terephthalate (PET) Kode 1',
    isTrap: false,
    isB3: false,
    weightKg: 0.03,
    icon: 'wine',
    clue: 'Botol plastik air mineral bening tanpa label, sudah kosong dan kering',
    shortFeedback: 'Plastik PET bersih dan kering memiliki nilai daur ulang sangat tinggi.',
    misconception:
      'Kadang dianggap sampah remeh padahal merupakan jenis plastik yang paling luas diserap oleh industri daur ulang.',
    recyclingImpact:
      'Dapat dicacah menjadi serpihan (flakes) bersih untuk diolah kembali menjadi serat poliester tekstil, kemasan baru, atau produk plastik lainnya.',
    scientificFact:
      'Polimer PET (kode 1) memiliki kualitas serat dan stabilitas tinggi sehingga daur ulangnya menghemat bahan baku minyak bumi serta energi dibanding memproduksi plastik baru.',
    actionTip: 'Lepas label plastiknya dan remas hingga pipih untuk menghemat ruang tong sampah.',
  },
  {
    id: 'kaleng-soda',
    name: 'Kaleng Minuman Aluminium',
    category: 'daur_ulang',
    composition: 'Aluminium Murni 100% Recyclable',
    isTrap: false,
    isB3: false,
    weightKg: 0.02,
    icon: 'cup-soda',
    clue: 'Kaleng soda aluminium kosong dan bersih',
    shortFeedback: 'Aluminium dapat didaur ulang berulang kali tanpa penurunan kualitas.',
    misconception:
      'Sering dikira sampah residu karena berupa logam keras yang tidak bisa terurai di tanah.',
    recyclingImpact:
      'Aluminium dapat dilebur dan didaur ulang berulang kali tanpa kehilangan kekuatan maupun kualitas logamnya.',
    scientificFact:
      'Mendaur ulang aluminium bekas membutuhkan energi listrik yang jauh lebih hemat dibandingkan menambang dan memurnikan aluminium baru dari bijih bauksit.',
    actionTip: 'Bilas sisa minuman manis dan pipihkan kaleng sebelum disetor ke bank sampah.',
  },
  {
    id: 'kardus-kering',
    name: 'Kardus Paket Bersih & Kering',
    category: 'daur_ulang',
    composition: 'Karton Kraft Bergelombang (OCC)',
    isTrap: false,
    isB3: false,
    weightKg: 0.35,
    icon: 'package',
    clue: 'Kardus boks pengiriman barang belanja online yang bersih dan tidak basah',
    shortFeedback: 'Kardus bersih dan kering adalah bahan baku daur ulang bernilai tinggi.',
    misconception:
      'Kadang dibiarkan kehujanan di luar ruangan sehingga basah, berjamur, dan tidak lagi laku didaur ulang.',
    recyclingImpact:
      'Mudah diproses kembali menjadi lembaran kardus kemasan baru hingga beberapa siklus daur ulang selama seratnya masih panjang dan kering.',
    scientificFact:
      'Sebagian besar kardus kemasan industri modern memanfaatkan bahan baku serat kertas daur ulang dari boks bekas yang bersih dan kering.',
    actionTip: 'Lepas selotip plastik lakban, lipat hingga pipih, dan simpan di tempat kering.',
  },
  {
    id: 'kantong-teh',
    name: 'Kantong Teh Celup Sintetis',
    category: 'residu',
    composition: 'Kertas Kasa + Benang Nilon + Staples Logam',
    isTrap: true,
    isB3: false,
    weightKg: 0.01,
    icon: 'coffee',
    clue: 'Kantong teh celup setelah diseduh air panas',
    shortFeedback: 'Kantong teh komersial sering mengandung plastik penyegel dan staples logam.',
    misconception:
      'Sering dikira 100% Organik karena berisi daun teh alami yang aman untuk tanah.',
    recyclingImpact:
      'Banyak kantong teh komersial disegel menggunakan polimer plastik (polipropilena) atau nilon serta staples logam kecil yang tidak terurai sempurna di komposter.',
    scientificFact:
      'Kantong teh berbahan plastik sintetis dapat melepaskan partikel mikroplastik saat diseduh dengan air panas dan meninggalkan residu plastik di tanah kompos.',
    actionTip:
      'Sobek kantongnya: tuang ampas daun teh ke tong organik, buang kantong sintetis dan staplesnya ke tong residu.',
  },
  {
    id: 'daun-kering',
    name: 'Daun & Ranting Kering',
    category: 'organik',
    composition: 'Lignin & Selulosa Alami (Unsur Karbon Tinggi)',
    isTrap: false,
    isB3: false,
    weightKg: 0.25,
    icon: 'leaf',
    clue: 'Guguran daun kering dan ranting pohon dari halaman',
    shortFeedback: 'Sampah daun alami adalah penyeimbang karbon terbaik untuk kompos.',
    misconception:
      'Banyak warga yang masih terbiasa membakar daun kering di pekarangan rumah.',
    recyclingImpact:
      'Merupakan bahan "unsur cokelat" (karbon) penting untuk menyeimbangkan kelembapan kompos bersama sisa sayur dapur.',
    scientificFact:
      'Membakar sampah dedaunan melepaskan partikel halus (PM2.5), asap, dan karbon monoksida yang berbahaya bagi saluran pernapasan.',
    actionTip: 'Kumpulkan untuk campuran kompos atau jadikan mulsa alami penutup tanah pot tanaman.',
  },
  {
    id: 'pecahan-cermin',
    name: 'Pecahan Cermin / Kaca Jendela',
    category: 'residu',
    composition: 'Kaca Silikat + Lapisan Pelapis Perak/Logam',
    isTrap: true,
    isB3: false,
    weightKg: 0.4,
    icon: 'sparkles',
    clue: 'Pecahan cermin rias yang retak atau kaca jendela',
    shortFeedback: 'Komposisi dan lapisan pelapisnya merusak tungku daur ulang botol kaca.',
    misconception:
      'Sering dikira Kuning (Daur Ulang) karena berbahan kaca seperti botol kecap/sirup.',
    recyclingImpact:
      'Kaca jendela dan cermin memiliki komposisi kimia, lapisan pelapis (perak/logam), serta suhu leleh yang berbeda dengan kaca botol kemasan, sehingga dapat merusak batch peleburan.',
    scientificFact:
      'Fasilitas daur ulang kaca kemasan (cullet) memisahkan kaca lembaran dan cermin karena perbedaan titik leleh dan kontaminasi bahan pelapisnya.',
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
    weightKg: 0.02,
    icon: 'shopping-bag',
    clue: 'Bungkus keripik kentang dengan bagian dalam perak mengilap',
    shortFeedback: 'Kemasan multilayer (plastik + foil perak) tidak dapat didaur ulang biasa.',
    misconception:
      'Sering dikira plastik daur ulang (kuning) karena bentuk luarnya plastik lentur.',
    recyclingImpact:
      'Teknologi daur ulang mekanis biasa tidak mampu memisahkan laminasi plastik dan lapisan aluminium mikro yang direkatkan erat.',
    scientificFact:
      'Kemasan multi-lapis (multilayer sachet) membutuhkan waktu ratusan tahun untuk terdegradasi di lingkungan dan menjadi pencemar persisten di perairan.',
    actionTip:
      'Kumpulkan bungkus sachet kering dan bersih untuk program pengumpulan khusus atau kurangi pembelian kemasan sachet.',
  },
  {
    id: 'cangkang-telur',
    name: 'Cangkang Telur',
    category: 'organik',
    composition: 'Kalsium Karbonat Alami (CaCO3)',
    isTrap: false,
    isB3: false,
    weightKg: 0.06,
    icon: 'egg',
    clue: 'Kulit telur ayam sisa memasak di dapur',
    shortFeedback: 'Sumber kalsium organik alami yang baik untuk menyuburkan tanah.',
    misconception: 'Dikira sampah keras yang tidak dapat terurai oleh mikroba tanah.',
    recyclingImpact:
      'Menambah mineral kalsium pada kompos dan membantu menyeimbangkan keasaman tanah.',
    scientificFact:
      'Cangkang telur sebagian besar tersusun dari kalsium karbonat (CaCO3) alami yang dapat terurai perlahan dan memperkaya mineral tanah.',
    actionTip: 'Remas cangkang telur hingga menjadi serpihan kecil sebelum dicampur ke kompos atau pot tanaman.',
  },
  {
    id: 'lampu-neon',
    name: 'Lampu Neon / Fluorescent Bekas',
    category: 'residu',
    composition: 'Tabung Kaca + Uap Gas Merkuri B3',
    isTrap: true,
    isB3: true,
    weightKg: 0.15,
    icon: 'lamp',
    clue: 'Bohlam atau lampu neon spiral yang sudah mati',
    shortFeedback: 'Limbah B3 beracun karena mengandung uap merkuri berbahaya.',
    misconception:
      'Dibuang sembarangan ke tong daur ulang kaca atau tong sampah umum tanpa pelindung.',
    recyclingImpact:
      'Jika bohlam atau tabung pecah, uap merkuri beracun dapat menguap ke udara atau mencemari tanah dan sangat berbahaya bagi kesehatan petugas maupun warga.',
    scientificFact:
      'Lampu neon/CFL mengandung merkuri (neurotoksin) dan dikategorikan sebagai sampah mengandung B3 dalam PP No. 27 Tahun 2020 sehingga tidak boleh dicampur dengan kaca daur ulang biasa.',
    actionTip:
      'Simpan dalam kardus bawaannya, rekatkan dengan isolasi agar tidak pecah, dan serahkan ke titik pengumpulan limbah B3 resmi.',
  },
  {
    id: 'styrofoam-box',
    name: 'Styrofoam Wadah Makanan',
    category: 'residu',
    composition: 'Expanded Polystyrene (PS Foam)',
    isTrap: true,
    isB3: false,
    weightKg: 0.03,
    icon: 'box',
    clue: 'Wadah kotak makanan putih styrofoam bekas makanan',
    shortFeedback: 'Styrofoam sangat rapuh, sulit didaur ulang lokal, dan mudah jadi mikroplastik.',
    misconception:
      'Sering dikira plastik yang mudah didaur ulang bersama botol plastik.',
    recyclingImpact:
      'Volumenya besar namun bobotnya sangat ringan dan sering terkontaminasi minyak makanan sehingga tidak ekonomis didaur ulang dan mudah hancur menjadi serpihan di lingkungan.',
    scientificFact:
      'Styrofoam adalah busa polistirena (EPS) yang terbuat dari monomer stirena; strukturnya sangat sulit terurai secara alami dan mudah pecah menjadi mikroplastik.',
    actionTip: 'Hindari penggunaan styrofoam dengan membawa wadah makan guna ulang sendiri dari rumah.',
  },
  {
    id: 'botol-kaca-sirup',
    name: 'Botol Kaca Sirup Bersih',
    category: 'daur_ulang',
    composition: 'Kaca Soda-Lime Bersih 100% Recyclable',
    isTrap: false,
    isB3: false,
    weightKg: 0.35,
    icon: 'glass-water',
    clue: 'Botol kaca bekas sirup atau kecap yang sudah dibilas bersih',
    shortFeedback: 'Wadah kaca bersih dapat dilebur kembali menjadi botol baru berkali-kali.',
    misconception:
      'Sering dianggap sampah residu padahal wadah kaca bersih dapat didaur ulang tanpa penurunan kualitas material.',
    recyclingImpact:
      'Dapat dilebur kembali menjadi botol baru berulang kali tanpa mengurangi kejernihan maupun kekuatan kaca.',
    scientificFact:
      'Menggunakan kaca daur ulang (cullet) menghemat energi tungku peleburan pabrik botol dibandingkan melebur bahan baku pasir kuarsa baru.',
    actionTip: 'Bilas bersih sisa sirup/kecap dan pisahkan tutup logamnya sebelum masuk tong daur ulang.',
  },
  {
    id: 'popok-bayi',
    name: 'Popok Bayi Sekali Pakai',
    category: 'residu',
    composition: 'Super Absorbent Polymer (SAP) + Plastik + Limbah Biologis',
    isTrap: false,
    isB3: false,
    weightKg: 0.2,
    icon: 'baby',
    clue: 'Diaper sekali pakai bekas yang sudah terisi kotoran',
    shortFeedback: 'Limbah residu biologis kotor dengan polimer kimia yang sulit terurai.',
    misconception:
      'Ada yang membuangnya ke sungai atau membuangnya terbuka tanpa membilas kotoran padat.',
    recyclingImpact:
      'Merupakan limbah higienis rumah tangga yang membawa bakteri patogen serta gel polimer sintetis yang tidak dapat didaur ulang secara konvensional.',
    scientificFact:
      'Popok sekali pakai mengandung polimer penyerap sintetis (SAP) dan lapisan plastik yang membutuhkan waktu ratusan tahun untuk terurai di alam.',
    actionTip: 'Bilas kotoran padat ke kloset, gulung popok dengan rapi, dan ikat dalam kantong residu tertutup.',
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
    clue: 'Sedotan plastik kecil dari gelas minuman dingin',
    shortFeedback: 'Ukurannya terlalu kecil dan mudah lolos atau menyumbat mesin sortir.',
    misconception:
      'Sering dimasukkan ke tong kuning daur ulang karena bahannya plastik polipropilena.',
    recyclingImpact:
      'Ukurannya yang sangat tipis dan ringan membuatnya lolos dari saringan atau tersangkut pada mesin sortir daur ulang otomatis.',
    scientificFact:
      'Karena dimensi dan bobotnya yang sangat kecil, sedotan plastik hampir tidak pernah terserap oleh sistem daur ulang mekanis konvensional dan sering mencemari pesisir.',
    actionTip: 'Tolak sedotan plastik saat memesan minuman, atau gunakan sedotan guna ulang.',
  },
  {
    id: 'tulang-ayam',
    name: 'Tulang Ayam & Sisa Daging',
    category: 'organik',
    composition: 'Kalsium Fosfat & Kolagen Hewani Alami',
    isTrap: false,
    isB3: false,
    weightKg: 0.15,
    icon: 'bone',
    clue: 'Sisa tulang ayam goreng atau duri ikan setelah makan',
    shortFeedback: 'Materi organik alami, namun perlu komposter tertutup atau maggot BSF.',
    misconception:
      'Kadang dikira sampah residu karena teksturnya keras seperti batu.',
    recyclingImpact:
      'Secara biologis tetap merupakan materi organik, tetapi jika dibuang di komposter pot terbuka dapat memicu bau busuk dan mengundang hama.',
    scientificFact:
      'Tulang dan sisa protein hewani kaya akan fosfor dan kalsium yang dapat diurai lebih efektif melalui pengomposan tertutup rapat, biopori dalam, atau larva BSF.',
    actionTip: 'Masukkan ke komposter tertutup rapat, lubang biopori dalam, atau pakan maggot BSF (hindari komposter terbuka).',
  },
  {
    id: 'masker-medis',
    name: 'Masker Medis Sekali Pakai',
    category: 'residu',
    composition: 'Kain Non-Woven Spunbond Polipropilena + Kawat Hidung',
    isTrap: true,
    isB3: false,
    weightKg: 0.01,
    icon: 'shield-alert',
    clue: 'Masker 3 lapis medis setelah dipakai bepergian',
    shortFeedback: 'Bahan polimer sintetis non-woven dan membawa risiko bakteri/virus.',
    misconception: 'Dikira berbahan kain katun atau kertas tisu biasa.',
    recyclingImpact:
      'Mengandung kawat logam tersembunyi serta berpotensi membawa droplet infeksius sehingga tidak boleh dicampur ke jalur daur ulang plastik biasa.',
    scientificFact:
      'Masker medis terbuat dari serat polimer sintetis polipropilena yang dapat terpecah menjadi mikroplastik bila terlepas ke lingkungan.',
    actionTip: 'Lipat bagian dalam masker, gunting talinya agar tidak menjerat satwa, lalu buang ke tong residu tertutup.',
  },
  {
    id: 'kertas-hvs',
    name: 'Buku Catatan / Kertas HVS Kering',
    category: 'daur_ulang',
    composition: 'Serat Selulosa Kayu Murni (White Paper)',
    isTrap: false,
    isB3: false,
    weightKg: 0.25,
    icon: 'file-text',
    clue: 'Tumpukan kertas dokumen atau buku tulis bekas yang bersih dan kering',
    shortFeedback: 'Kertas bersih dan kering bernilai daur ulang sangat tinggi.',
    misconception:
      'Sering dibakar bersama sampah pekarangan karena dianggap praktis lenyap.',
    recyclingImpact:
      'Material daur ulang bernilai tinggi untuk diproses kembali menjadi kertas tulis, tisu baru, maupun karton kemasan.',
    scientificFact:
      'Mendaur ulang kertas HVS bersih menghemat penebangan pohon, konsumsi air bersih, serta energi produksi secara signifikan dibanding membuat kertas dari pulp kayu baru.',
    actionTip: 'Lepas klip staples logam atau spiral kawatnya dan pastikan kertas tetap kering.',
  },
  {
    id: 'botol-hdpe',
    name: 'Botol Pembersih Lantai Kosong (HDPE)',
    category: 'daur_ulang',
    composition: 'High-Density Polyethylene (HDPE Kode 2)',
    isTrap: false,
    isB3: false,
    weightKg: 0.12,
    icon: 'spray-can',
    clue: 'Botol sabun atau pembersih lantai plastik tebal yang sudah kosong dan dibilas',
    shortFeedback: 'Plastik HDPE tebal bernilai tinggi untuk didaur ulang setelah dibilas.',
    misconception:
      'Sering dikira B3 padahal wadah plastiknya sendiri sangat bernilai setelah dibilas bersih.',
    recyclingImpact:
      'Plastik HDPE tebal memiliki ketahanan kimia tinggi dan sangat diminati pengolah daur ulang untuk dijadikan pipa, pot, atau ember plastik.',
    scientificFact:
      'HDPE (kode 2) merupakan salah satu polimer plastik paling stabil dan aman untuk didaur ulang secara mekanis berulang kali.',
    actionTip: 'Bilas sisa sabun dengan air hingga bersih sebelum dimasukkan ke tong daur ulang.',
  },
  {
    id: 'spons-cuci',
    name: 'Spons Cuci Piring Bekas',
    category: 'residu',
    composition: 'Busa Poliuretana Sintetis + Serat Abrasif Nilon',
    isTrap: true,
    isB3: false,
    weightKg: 0.02,
    icon: 'square',
    clue: 'Spons cuci piring kuning-hijau yang sudah menipis dan berbau',
    shortFeedback: 'Busa sintetis mudah rontok jadi mikroplastik dan tidak bisa didaur ulang.',
    misconception:
      'Sering dikira bisa terurai seperti spons alami atau didaur ulang bersama plastik.',
    recyclingImpact:
      'Busa sintetis bercampur kotoran dapur tidak dapat dilebur kembali dan melepaskan serpihan serat plastik mikro.',
    scientificFact:
      'Spons dapur sintetis terbuat dari busa poliuretana dan nilon yang tidak terurai secara hayati serta dapat menjadi sumber pelepasan mikroplastik.',
    actionTip:
      'Pertimbangkan beralih ke spons alami berbahan gambas (loofah) atau sabut kelapa yang dapat dikomposkan.',
  },
  {
    id: 'kulit-jeruk',
    name: 'Kulit Jeruk & Sisa Buah',
    category: 'organik',
    composition: 'Serat Pektin Alami + Minyak Atsiri D-Limonene',
    isTrap: false,
    isB3: false,
    weightKg: 0.15,
    icon: 'citrus',
    clue: 'Kulit jeruk manis atau lemon segar sisa perasan',
    shortFeedback: 'Kulit buah organik sangat bagus untuk kompos dan cairan eco-enzyme.',
    misconception:
      'Sering dibuang ke kantong plastik sampah campur karena dianggap tak berguna.',
    recyclingImpact:
      'Dapat diolah menjadi kompos maupun cairan pembersih serbaguna alami (Eco-Enzyme) yang ramah lingkungan.',
    scientificFact:
      'Minyak atsiri D-limonene alami pada kulit jeruk membantu memberi aroma segar dan mendukung fermentasi pembuatan eco-enzyme.',
    actionTip:
      'Manfaatkan kulit buah segar untuk fermentasi eco-enzyme atau campurkan ke dalam komposter.',
  },
  {
    id: 'ampas-kopi',
    name: 'Ampas Kopi & Teh Tubruk',
    category: 'organik',
    composition: 'Serat Biji Kopi / Daun Teh Alami Kaya Nitrogen',
    isTrap: false,
    isB3: false,
    weightKg: 0.08,
    icon: 'coffee',
    clue: 'Bubuk ampas kopi hitam atau daun teh seduhan tanpa kantong',
    shortFeedback: 'Ampas kopi dan daun teh murni kaya nitrogen untuk kompos.',
    misconception:
      'Sering dibuang ke wastafel atau dikira terlalu asam untuk tanaman jika dikomposkan.',
    recyclingImpact:
      'Jika dibuang ke wastafel dapat menyumbat pipa, sedangkan di komposter ampas kopi mempercepat aktivitas mikroba pengurai.',
    scientificFact:
      'Ampas kopi mengandung unsur nitrogen (~2%) beserta mineral kalium dan fosfor yang membantu menyeimbangkan rasio karbon-nitrogen di kompos.',
    actionTip:
      'Campurkan ampas kopi dingin ke komposter rumah atau taburkan tipis di sekitar pangkal tanaman.',
  },
  {
    id: 'kulit-bawang',
    name: 'Kulit Bawang & Potongan Sayur',
    category: 'organik',
    composition: 'Selulosa Nabati, Mineral & Senyawa Sulfur Alami',
    isTrap: false,
    isB3: false,
    weightKg: 0.1,
    icon: 'leaf',
    clue: 'Kulit bawang merah/putih dan bonggol sayur sisa memasak',
    shortFeedback: 'Sisa kupasan sayur dapur mudah terurai menjadi pupuk kompos.',
    misconception:
      'Sering langsung disatukan dengan plastik pembungkus belanjaan ke tong residu.',
    recyclingImpact:
      'Di TPA tertutup yang tercampur plastik, sisa sayur menghasilkan gas metana; di kompos, ia berubah menjadi humus penyubur tanah.',
    scientificFact:
      'Kulit bawang dan potongan sayur mengandung mineral kalium, kalsium, dan serat nabati yang cepat diuraikan oleh mikroorganisme pengompos.',
    actionTip:
      'Siapkan wadah kecil khusus di dapur untuk menampung sisa kupasan sayur sebelum masuk komposter.',
  },
  {
    id: 'roti-basi',
    name: 'Roti & Kue Basi',
    category: 'organik',
    composition: 'Karbohidrat Tepung, Ragi & Gula Alami',
    isTrap: false,
    isB3: false,
    weightKg: 0.15,
    icon: 'cookie',
    clue: 'Roti tawar atau kue basah berjamur yang sudah tidak layak makan',
    shortFeedback: 'Makanan basi tanpa plastik bisa diolah kompos atau pakan maggot.',
    misconception:
      'Sering dibuang masih terbungkus plastik kemasan ke tong sampah umum.',
    recyclingImpact:
      'Membusuk cepat dan memicu bau di TPA jika tercampur sampah anorganik, padahal sangat bernutrisi bagi larva pengurai BSF.',
    scientificFact:
      'Larva Black Soldier Fly (maggot BSF) mampu mengurai limbah karbohidrat seperti roti basi jauh lebih cepat dibanding pengomposan pasif.',
    actionTip:
      'Keluarkan roti basi dari plastik kemasannya terlebih dahulu sebelum dibuang ke tong organik.',
  },
  {
    id: 'tusuk-sate-bambu',
    name: 'Tusuk Sate / Sumpit Bambu Bersih',
    category: 'organik',
    composition: 'Serat Kayu / Bambu Alami Tanpa Lapisan Cat',
    isTrap: false,
    isB3: false,
    weightKg: 0.02,
    icon: 'utensils',
    clue: 'Tusuk sate atau sumpit bambu polos setelah dipakai makan',
    shortFeedback: 'Bambu alami tanpa cat atau plastik dapat terurai di komposter.',
    misconception:
      'Dikira tidak bisa terurai karena teksturnya keras dan tidak cepat membusuk seperti daun.',
    recyclingImpact:
      'Berfungsi sebagai unsur karbon (sampah cokelat) untuk menjaga rongga udara di dalam tumpukan kompos.',
    scientificFact:
      'Bambu alami tersusun atas selulosa dan lignin yang dapat diuraikan perlahan oleh jamur pengurai kayu menjadi bahan organik tanah.',
    actionTip:
      'Patahkan tusuk sate agar tidak melukai petugas kebersihan, lalu masukkan ke kompos atau lubang biopori.',
  },
  {
    id: 'gelas-plastik-bersih',
    name: 'Gelas Plastik PP Bersih & Kering',
    category: 'daur_ulang',
    composition: 'Polypropylene (PP Kode 5) Bersih Tanpa Tutup Foil',
    isTrap: false,
    isB3: false,
    weightKg: 0.02,
    icon: 'cup-soda',
    clue: 'Gelas plastik minuman bening yang sudah dibilas dan dikeringkan',
    shortFeedback: 'Gelas plastik PP bersih bernilai tinggi untuk dicacah jadi biji plastik.',
    misconception:
      'Sering disamakan dengan gelas kopi kertas padahal plastik PP murni mudah didaur ulang.',
    recyclingImpact:
      'Jika bersih dari sisa minuman dan plastik segel tutupnya, gelas PP dapat dilebur ulang menjadi pot tanaman atau wadah rumah tangga.',
    scientificFact:
      'Plastik kode 5 (Polypropylene) memiliki stabilitas termal dan ketahanan mekanis yang baik untuk didaur ulang menjadi produk plastik injeksi baru.',
    actionTip:
      'Lepas segel plastik penutup dan sedotannya, lalu bilas gelas plastik sebelum masuk tong kuning.',
  },
  {
    id: 'koran-majalah',
    name: 'Koran & Majalah Bekas Kering',
    category: 'daur_ulang',
    composition: 'Serat Selulosa Kertas Cetak Kering',
    isTrap: false,
    isB3: false,
    weightKg: 0.25,
    icon: 'newspaper',
    clue: 'Tumpukan koran atau majalah bekas yang bersih dan tidak basah',
    shortFeedback: 'Koran dan majalah kering dapat didaur ulang menjadi karton atau kertas baru.',
    misconception:
      'Sering dikira tidak bisa didaur ulang karena bertinta cetak tebal.',
    recyclingImpact:
      'Pabrik kertas memiliki tahap pemisahan tinta (de-inking) dari serat kertas sehingga dapat diolah ulang dengan efisien.',
    scientificFact:
      'Mendaur ulang kertas koran bekas menggunakan energi lebih sedikit dibandingkan membuat bubur kertas dari kayu hutan baru.',
    actionTip:
      'Ikat tumpukan koran dan majalah dalam kondisi kering sebelum disetor ke bank sampah.',
  },
  {
    id: 'kaleng-biskuit',
    name: 'Kaleng Biskuit / Tutup Logam Bersih',
    category: 'daur_ulang',
    composition: 'Baja Lapis Timah (Tinplate Steel) 100% Recyclable',
    isTrap: false,
    isB3: false,
    weightKg: 0.2,
    icon: 'package',
    clue: 'Kaleng bekas biskuit atau wadah makanan logam yang sudah kosong dan bersih',
    shortFeedback: 'Logam kaleng bersih dapat dilebur kembali tanpa menurunkan kualitasnya.',
    misconception:
      'Kadang dibuang ke residu karena dianggap besi rongsokan biasa yang tidak laku.',
    recyclingImpact:
      'Kaleng baja mudah dipisahkan di fasilitas sortir menggunakan magnet dan bernilai ekonomi untuk dilebur ulang.',
    scientificFact:
      'Baja adalah material logam yang dapat didaur ulang berulang kali di tungku peleburan tanpa kehilangan kekuatan strukturnya.',
    actionTip:
      'Manfaatkan ulang sebagai wadah penyimpanan barang di rumah, atau setor bersih ke bank sampah.',
  },
  {
    id: 'kardus-telur',
    name: 'Karton Wadah Telur (Egg Tray) Kering',
    category: 'daur_ulang',
    composition: 'Bubur Kertas Cetak Kering (Molded Pulp)',
    isTrap: false,
    isB3: false,
    weightKg: 0.08,
    icon: 'box',
    clue: 'Wadah karton tempat telur yang masih kering dan bebas noda pecah',
    shortFeedback: 'Karton wadah telur kering masih dapat diproses menjadi bubur kertas daur ulang.',
    misconception:
      'Sering dikira langsung menjadi residu karena permukaannya kasar dan tipis.',
    recyclingImpact:
      'Selama tidak terkena cairan telur mentah atau minyak, karton ini tetap bisa diolah kembali menjadi kemasan pelindung barang.',
    scientificFact:
      'Molded pulp terbuat dari serat kertas daur ulang yang dibentuk ulang dengan air tanpa perekat kimia sintetis.',
    actionTip:
      'Kembalikan karton telur yang masih utuh dan bersih ke penjual telur langganan agar bisa dipakai ulang.',
  },
  {
    id: 'kemasan-makanan-kotor',
    name: 'Wadah Plastik Berminyak & Kotor',
    category: 'residu',
    composition: 'Plastik Mika/PP + Kontaminasi Minyak & Sisa Saus',
    isTrap: true,
    isB3: false,
    weightKg: 0.05,
    icon: 'box',
    clue: 'Kotak plastik makanan takeaway yang masih kotor berminyak dan bersaus',
    shortFeedback: 'Sisa minyak dan saus pada wadah plastik mencemari mesin dan batch daur ulang.',
    misconception:
      'Langsung dimasukkan ke tong kuning tanpa dicuci karena berbahan plastik bening.',
    recyclingImpact:
      'Minyak dan sisa makanan yang menempel pada plastik menarik hama, menimbulkan bau busuk, dan merusak kualitas pelet plastik daur ulang.',
    scientificFact:
      'Fasilitas daur ulang membutuhkan bahan baku bersih; kontaminasi lemak makanan menurunkan mutu polimer daur ulang hingga sering ditolak.',
    actionTip:
      'Cuci bersih wadah plastik dengan sabun hingga kesat sebelum masuk daur ulang, atau masukkan ke residu jika sulit dibersihkan.',
  },
  {
    id: 'kantong-kresek-kotor',
    name: 'Kantong Plastik Kresek Kotor / Tipis',
    category: 'residu',
    composition: 'Film Plastik HDPE Tipis + Kontaminasi Air/Kotoran',
    isTrap: true,
    isB3: false,
    weightKg: 0.01,
    icon: 'shopping-bag',
    clue: 'Kantong plastik belanja tipis yang basah atau terkena sisa sayur dan daging',
    shortFeedback: 'Plastik kresek tipis dan kotor mudah tersangkut di mesin sortir daur ulang.',
    misconception:
      'Semua kantong plastik sering dianggap otomatis masuk tong daur ulang.',
    recyclingImpact:
      'Plastik film tipis yang kotor sering melilit poros mesin pencacah di pabrik sortir dan memiliki biaya pencucian yang lebih tinggi dari nilai jualnya.',
    scientificFact:
      'Kantong plastik sekali pakai membutuhkan waktu puluhan hingga ratusan tahun untuk terpecah menjadi mikroplastik di tanah dan perairan.',
    actionTip:
      'Bawa tas belanja kain lipat sendiri setiap berbelanja untuk mengurangi timbulan kantong kresek.',
  },
  {
    id: 'kabel-rusak',
    name: 'Kabel Charger & Earphone Rusak',
    category: 'residu',
    composition: 'Tembaga, Timbal Solder & Selubung PVC (E-Waste B3)',
    isTrap: true,
    isB3: true,
    weightKg: 0.06,
    icon: 'cable',
    clue: 'Kabel pengisi daya ponsel atau earphone putus yang sudah tidak berfungsi',
    shortFeedback: 'Termasuk limbah elektronik (e-waste/B3). Jangan dibuang ke tong biasa.',
    misconception:
      'Sering dibuang ke tong plastik atau sampah umum karena terbungkus karet/plastik.',
    recyclingImpact:
      'Jika dibuang ke TPA dan terbakar, selubung PVC dan solder timbal pada kabel melepaskan gas beracun dan logam berat ke udara serta tanah.',
    scientificFact:
      'Limbah elektronik (e-waste) mengandung logam berat seperti timbal dan zat aditif berbahaya sehingga termasuk sampah spesifik B3 berdasarkan PP No. 27 Tahun 2020.',
    actionTip:
      'Kumpulkan kabel dan elektronik rusak, lalu serahkan ke dropbox e-waste resmi di pusat kota atau gerai elektronik.',
  },
  {
    id: 'kaleng-aerosol',
    name: 'Kaleng Aerosol / Semprotan Nyamuk',
    category: 'residu',
    composition: 'Tabung Logam Bertekanan + Residu Propellan & Insektisida B3',
    isTrap: true,
    isB3: true,
    weightKg: 0.18,
    icon: 'spray-can',
    clue: 'Kaleng semprotan nyamuk, cat semprot, atau parfum bertekanan yang habis',
    shortFeedback: 'Limbah B3 bertekanan yang berisiko meledak di truk sampah atau tungku daur ulang.',
    misconception:
      'Sering dimasukkan ke tong kuning daur ulang karena tabungnya terbuat dari logam.',
    recyclingImpact:
      'Sisa gas propelan yang terperangkap dapat meledak saat kaleng dipres di truk sampah atau dilebur dalam tungku peleburan logam.',
    scientificFact:
      'Kaleng aerosol mengandung gas bertekanan mudah terbakar dan residu bahan kimia B3 sehingga memerlukan penanganan khusus terpisah dari logam rumah tangga.',
    actionTip:
      'Jangan melubangi atau membakar kaleng aerosol; pisahkan ke wadah khusus B3 untuk disetor ke pengelola limbah resmi.',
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
 * Menjamin seluruh 40 item muncul satu per satu dalam 1 siklus tanpa duplikasi.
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

/**
 * Menghitung estimasi bobot simulasi (kg) dari rekaman sesi bermain.
 * - totalWeightKg: seluruh item yang berhasil dipilah dengan benar.
 * - divertedWeightKg: khusus item organik & daur ulang yang benar-benar berpotensi dialihkan dari TPA.
 */
export function calculateSessionWeights(records = []) {
  let total = 0;
  let diverted = 0;

  for (const record of records) {
    if (!record?.isCorrect || !record?.item) continue;
    const weight =
      typeof record.item.weightKg === 'number' && record.item.weightKg > 0
        ? record.item.weightKg
        : 0.05;
    total += weight;
    if (
      record.item.category === 'organik' ||
      record.item.category === 'daur_ulang'
    ) {
      diverted += weight;
    }
  }

  return {
    totalWeightKg: Number(total.toFixed(2)),
    divertedWeightKg: Number(diverted.toFixed(2)),
  };
}
