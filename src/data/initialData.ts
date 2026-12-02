import {
  DataSentimenHarian,
  KlarifikasiItem,
  LaporanKeluhan,
  PostinganMedsos,
} from '../types/humas';

export const INITIAL_LAPORAN: LaporanKeluhan[] = [
  {
    id: 'lap-1',
    kode: 'KLS-2411-01',
    judul: 'Gangguan Portal Pendaftaran Layanan Publik Sejak Pukul 07.30 WIB',
    ringkasan:
      'Ratusan warga mengeluhkan laman pendaftaran online tidak dapat diakses dan muncul galat server 503 di X dan Instagram.',
    isiLengkap:
      'Sejak pukul 07.30 WIB terjadi lonjakan keluhan di kolom komentar Instagram resmi dan utas X (Twitter) terkait kegagalan login pada portal layanan terpadu. Beberapa akun komunitas daerah mulai mengunggah tangkapan layar antrean panjang di loket fisik akibat sistem daring lumpuh.',
    pelapor: 'Rizky Pratama & 42 Warganet',
    akunPelapor: '@rizkypratama_id',
    kanal: 'X (Twitter)',
    kategori: 'Gangguan Sistem & Layanan',
    lokasi: 'Nasional / Pusat Layanan Daring',
    waktuMasuk: '24 Nov 2026 · 08:15 WIB',
    sentimen: 'Negatif',
    levelKrisis: 'Krisis Aktif',
    alasanKrisis:
      'Menyangkut akses layanan dasar masyarakat luas, mulai diliput dua portal berita lokal, dan mengalami peningkatan interaksi lebih dari 300% dalam 2 jam.',
    status: 'Sedang Ditangani',
    picUnit: 'Tim IT Infrastruktur & Humas Pusat',
    jangkauanEstimasi: 48500,
    faktorRisiko: {
      kecepatanViral: 'Tinggi',
      sensitivitasIsu: 'Tinggi',
      keterlibatanMedia: true,
    },
    tindakLanjut: [
      {
        id: 'tl-101',
        waktu: '24 Nov 2026 · 08:30 WIB',
        petugas: 'Dina Kusuma',
        unit: 'Tim Pemantauan Humas',
        catatan:
          'Keluhan terdeteksi melonjak di X dan Instagram. Status dinaikkan menjadi Krisis Aktif dan diteruskan ke Divisi TI.',
      },
      {
        id: 'tl-102',
        waktu: '24 Nov 2026 · 09:05 WIB',
        petugas: 'Bagas Wirawan',
        unit: 'Divisi TI & Operasional',
        catatan:
          'Penambahan kapasitas server sedang berjalan. Loket darurat manual di kantor pelayanan dibuka sementara.',
      },
      {
        id: 'tl-103',
        waktu: '24 Nov 2026 · 09:40 WIB',
        petugas: 'Sari Wulandari',
        unit: 'Koordinator Humas',
        catatan:
          'Draf pengumuman permohonan maaf dan panduan layanan alternatif disiapkan untuk dipublikasikan pukul 10.15 WIB.',
      },
    ],
  },
  {
    id: 'lap-2',
    kode: 'KLS-2411-02',
    judul: 'Beredar Video Hoaks Pungutan Biaya Tambahan Pengurusan Dokumen',
    ringkasan:
      'Video pendek di TikTok menuding adanya biaya administrasi tambahan sebesar Rp150.000 oleh oknum petugas lapangan.',
    isiLengkap:
      'Sebuah video berdurasi 42 detik di TikTok menampilkan narasi keliru mengenai tarif pengurusan dokumen yang sebenarnya gratis. Video tersebut telah dibagikan ulang lebih dari 1.400 kali dan memicu komentar negatif mengenai transparansi layanan.',
    pelapor: 'Pemantauan Media Sosial Humas',
    akunPelapor: '@suarawarga.update',
    kanal: 'TikTok',
    kategori: 'Disinformasi & Reputasi',
    lokasi: 'Wilayah Timur',
    waktuMasuk: '24 Nov 2026 · 09:20 WIB',
    sentimen: 'Negatif',
    levelKrisis: 'Berpotensi Krisis',
    alasanKrisis:
      'Isu sensitif terkait integritas petugas dan pungutan liar yang mudah memicu kemarahan publik bila tidak segera diklarifikasi dengan bukti resmi.',
    status: 'Menunggu Klarifikasi',
    picUnit: 'Tim Hukum, Pengawasan Internal & Jubir',
    jangkauanEstimasi: 31200,
    faktorRisiko: {
      kecepatanViral: 'Tinggi',
      sensitivitasIsu: 'Tinggi',
      keterlibatanMedia: false,
    },
    tindakLanjut: [
      {
        id: 'tl-201',
        waktu: '24 Nov 2026 · 09:35 WIB',
        petugas: 'Hendro Saputra',
        unit: 'Inspektorat Internal',
        catatan:
          'Verifikasi rekaman CCTV dan jadwal piket tanggal 23 November mengonfirmasi kejadian berlangsung di luar area kantor resmi dan bukan petugas kami.',
      },
      {
        id: 'tl-202',
        waktu: '24 Nov 2026 · 10:00 WIB',
        petugas: 'Sari Wulandari',
        unit: 'Koordinator Humas',
        catatan:
          'Menyiapkan infografis klarifikasi resmi tentang tarif gratis dan kanal pelaporan pungli untuk persetujuan Pimpinan.',
      },
    ],
  },
  {
    id: 'lap-3',
    kode: 'KLS-2411-03',
    judul: 'Keterlambatan Pengiriman Notifikasi SMS OTP bagi Pengguna Baru',
    ringkasan:
      'Pengguna mengeluhkan kode verifikasi SMS tidak kunjung masuk lebih dari 15 menit saat jam sibuk pagi hari.',
    isiLengkap:
      'Laporan masuk melalui WhatsApp Pengaduan resmi dan email layanan sebanyak 19 tiket serupa dalam 3 jam terakhir. Kendala terjadi terutama pada operator seluler tertentu saat melakukan aktivasi akun baru.',
    pelapor: 'Nadia Permatasari',
    akunPelapor: '0812-xxxx-4821',
    kanal: 'WhatsApp Pengaduan',
    kategori: 'Kendala Teknis Aplikasi',
    lokasi: 'Jawa Barat & Jabodetabek',
    waktuMasuk: '24 Nov 2026 · 10:12 WIB',
    sentimen: 'Negatif',
    levelKrisis: 'Waspada',
    alasanKrisis:
      'Masih terbatas pada keluhan kanal privat, belum menyebar luas ke media sosial publik, namun berpotensi meningkat jika tidak segera diatasi.',
    status: 'Dalam Verifikasi',
    picUnit: 'Tim Layanan Digital',
    jangkauanEstimasi: 4200,
    faktorRisiko: {
      kecepatanViral: 'Sedang',
      sensitivitasIsu: 'Sedang',
      keterlibatanMedia: false,
    },
    tindakLanjut: [
      {
        id: 'tl-301',
        waktu: '24 Nov 2026 · 10:28 WIB',
        petugas: 'Rama Aditya',
        unit: 'Layanan Pelanggan',
        catatan:
          'Tiket dikumpulkan dan diteruskan ke vendor gateway SMS untuk pengecekan antrean pengiriman.',
      },
    ],
  },
  {
    id: 'lap-4',
    kode: 'KLS-2411-04',
    judul: 'Pertanyaan Publik Terkait Perubahan Jam Operasional Akhir Pekan',
    ringkasan:
      'Warga menanyakan kepastian jadwal layanan hari Sabtu melalui kolom komentar Instagram setelah beredar poster jadwal lama.',
    isiLengkap:
      'Sebanyak 14 komentar masuk di unggahan Instagram terbaru menanyakan apakah gerai pelayanan akhir pekan tetap buka hingga pukul 14.00 WIB atau tutup pukul 12.00 WIB.',
    pelapor: 'Komunitas Warga Kota',
    akunPelapor: '@infokota_harian',
    kanal: 'Instagram',
    kategori: 'Informasi Layanan',
    lokasi: 'Kota Bandung',
    waktuMasuk: '24 Nov 2026 · 11:05 WIB',
    sentimen: 'Netral',
    levelKrisis: 'Bukan Krisis',
    alasanKrisis:
      'Bersifat permintaan informasi operasional rutin dan tidak mengandung keluhan berat atau sentimen negatif yang meluas.',
    status: 'Selesai',
    picUnit: 'Admin Media Sosial Humas',
    jangkauanEstimasi: 6800,
    faktorRisiko: {
      kecepatanViral: 'Rendah',
      sensitivitasIsu: 'Rendah',
      keterlibatanMedia: false,
    },
    tindakLanjut: [
      {
        id: 'tl-401',
        waktu: '24 Nov 2026 · 11:20 WIB',
        petugas: 'Aulia Putri',
        unit: 'Tim Media Sosial',
        catatan:
          'Seluruh komentar sudah dibalas dengan tautan jadwal terbaru dan Story Instagram pengingat jadwal akhir pekan telah ditayangkan.',
      },
    ],
  },
  {
    id: 'lap-5',
    kode: 'KLS-2411-05',
    judul: 'Keluhan Antrean Layanan Prioritas Lansia di Kantor Cabang Selatan',
    ringkasan:
      'Pengunjung mengeluhkan ruang tunggu khusus lansia penuh dan belum ada petugas pemandu sejak pagi.',
    isiLengkap:
      'Laporan dikirim melalui Email Resmi disertai foto ruang tunggu yang padat. Pelapor meminta adanya penambahan kursi serta petugas pendamping khusus bagi lansia dan penyandang disabilitas.',
    pelapor: 'Budi Santoso',
    akunPelapor: 'budi.santoso@mail.id',
    kanal: 'Email Resmi',
    kategori: 'Fasilitas & Pelayanan Tatap Muka',
    lokasi: 'Kantor Cabang Selatan',
    waktuMasuk: '24 Nov 2026 · 11:45 WIB',
    sentimen: 'Negatif',
    levelKrisis: 'Berpotensi Krisis',
    alasanKrisis:
      'Menyangkut kelompok rentan (lansia/disabilitas) dengan bukti visual yang berisiko tinggi menimbulkan empati publik negatif jika diunggah ke media sosial.',
    status: 'Baru Masuk',
    picUnit: 'Kepala Cabang Selatan & Humas',
    jangkauanEstimasi: 9500,
    faktorRisiko: {
      kecepatanViral: 'Sedang',
      sensitivitasIsu: 'Tinggi',
      keterlibatanMedia: false,
    },
    tindakLanjut: [
      {
        id: 'tl-501',
        waktu: '24 Nov 2026 · 11:55 WIB',
        petugas: 'Dina Kusuma',
        unit: 'Tim Pemantauan Humas',
        catatan:
          'Laporan diterima dan diteruskan ke Kepala Cabang Selatan untuk peninjauan lapangan segera.',
      },
    ],
  },
  {
    id: 'lap-6',
    kode: 'KLS-2411-06',
    judul: 'Pemberitaan Media Daring Mengenai Evaluasi Kinerja Layanan Triwulan IV',
    ringkasan:
      'Portal berita nasional meminta tanggapan resmi mengenai temuan waktu tunggu layanan di dua wilayah perbatasan.',
    isiLengkap:
      'Redaksi Portal Berita Nusantara mengirimkan permintaan wawancara tertulis dan konfirmasi data capaian waktu tunggu layanan masyarakat pada triwulan IV sebagai bahan berita lanjutan sore ini.',
    pelapor: 'Redaksi Berita Nusantara',
    akunPelapor: 'redaksi@beritanusantara.id',
    kanal: 'Portal Berita',
    kategori: 'Hubungan Media & Pers',
    lokasi: 'Nasional',
    waktuMasuk: '24 Nov 2026 · 12:15 WIB',
    sentimen: 'Netral',
    levelKrisis: 'Waspada',
    alasanKrisis:
      'Permintaan konfirmasi media resmi membutuhkan data akurat dan pernyataan seragam sebelum tenggat cetak/tayang sore ini.',
    status: 'Sedang Ditangani',
    picUnit: 'Juru Bicara & Biro Data',
    jangkauanEstimasi: 22400,
    faktorRisiko: {
      kecepatanViral: 'Sedang',
      sensitivitasIsu: 'Sedang',
      keterlibatanMedia: true,
    },
    tindakLanjut: [
      {
        id: 'tl-601',
        waktu: '24 Nov 2026 · 12:30 WIB',
        petugas: 'Sari Wulandari',
        unit: 'Koordinator Humas',
        catatan:
          'Permintaan konfirmasi telah dijawab sementara dan data statistik resmi sedang dikompilasi oleh Biro Data.',
      },
    ],
  },
];

export const INITIAL_MEDSOS: PostinganMedsos[] = [
  {
    id: 'med-1',
    platform: 'X (Twitter)',
    penulis: 'Rizky Pratama',
    handle: '@rizkypratama_id',
    waktu: '14 menit lalu',
    konten:
      'Dari jam 7.30 pagi portal pendaftaran masih muter terus lalu error 503. Mohon tim Humas atau admin segera beri kejelasan apakah harus datang langsung ke loket atau menunggu sistem pulih.',
    sentimen: 'Negatif',
    interaksi: 482,
    jangkauan: 24500,
    kataKunci: 'portal error · layanan online',
    sudahDieskalasi: true,
    laporanId: 'lap-1',
  },
  {
    id: 'med-2',
    platform: 'TikTok',
    penulis: 'Suara Warga Update',
    handle: '@suarawarga.update',
    waktu: '38 menit lalu',
    konten:
      'Viral! Katanya urus berkas sekarang diminta biaya tambahan 150rb di luar loket? Tolong klarifikasi resmi dari instansi terkait biar masyarakat tidak bingung.',
    sentimen: 'Negatif',
    interaksi: 1420,
    jangkauan: 31200,
    kataKunci: 'biaya tambahan · klarifikasi',
    sudahDieskalasi: true,
    laporanId: 'lap-2',
  },
  {
    id: 'med-3',
    platform: 'Instagram',
    penulis: 'Maya Kusuma',
    handle: '@mayakusuma.w',
    waktu: '52 menit lalu',
    konten:
      'Baru saja selesai urus pembaruan data di gerai mal pelayanan, prosesnya rapi banget dan petugasnya ramah membantu lansia. Terima kasih pelayanannya!',
    sentimen: 'Positif',
    interaksi: 196,
    jangkauan: 4800,
    kataKunci: 'apresiasi · gerai pelayanan',
    sudahDieskalasi: false,
  },
  {
    id: 'med-4',
    platform: 'Facebook',
    penulis: 'Forum Warga Peduli Kota',
    handle: 'fb.com/forumwargapeduli',
    waktu: '1 jam lalu',
    konten:
      'Ada informasi antrean di Cabang Timur sempat menumpuk karena mesin nomor antrean macet sejak jam 9. Apakah perbaikannya sudah selesai?',
    sentimen: 'Negatif',
    interaksi: 89,
    jangkauan: 5600,
    kataKunci: 'mesin antrean · cabang timur',
    sudahDieskalasi: false,
  },
  {
    id: 'med-5',
    platform: 'Portal Berita',
    penulis: 'Kabar Daerah Online',
    handle: 'kabardaerah.co.id',
    waktu: '1 jam lalu',
    konten:
      'Gangguan Portal Layanan Terpadu Pagi Ini Sebabkan Warga Beralih ke Loket Fisik, Humas Siapkan Penjelasan Resmi.',
    sentimen: 'Netral',
    interaksi: 315,
    jangkauan: 18900,
    kataKunci: 'portal layanan · loket fisik',
    sudahDieskalasi: true,
    laporanId: 'lap-1',
  },
  {
    id: 'med-6',
    platform: 'X (Twitter)',
    penulis: 'Arif Nugroho',
    handle: '@arifnugroho99',
    waktu: '2 jam lalu',
    konten:
      'Min, mau tanya kalau daftar ulang hari Sabtu apakah gerai di pusat kota buka sampai sore atau setengah hari saja?',
    sentimen: 'Netral',
    interaksi: 27,
    jangkauan: 1350,
    kataKunci: 'jadwal sabtu · jam operasional',
    sudahDieskalasi: false,
  },
];

export const INITIAL_KLARIFIKASI: KlarifikasiItem[] = [
  {
    id: 'klr-1',
    kode: 'KLR-2411-01',
    laporanId: 'lap-1',
    judul: 'Permohonan Maaf & Penanganan Gangguan Sementara Portal Layanan Daring',
    ringkasanIsu: 'Portal pendaftaran daring mengalami galat 503 akibat lonjakan trafik pagi hari.',
    isiKlarifikasi:
      'Kami menyampaikan permohonan maaf atas ketidaknyamanan masyarakat akibat gangguan akses pada portal pendaftaran layanan daring pagi ini sejak pukul 07.30 WIB. Saat ini tim teknis tengah melakukan peningkatan kapasitas server agar sistem kembali stabil. Sebagai solusi sementara, seluruh loket pelayanan tatap muka membuka jalur pendaftaran manual tanpa pengurangan kuota harian. Pembaruan pemulihan sistem akan kami sampaikan secara berkala setiap 60 menit melalui kanal resmi.',
    kanalPublikasi: ['Instagram', 'X (Twitter)', 'Situs Web Resmi'],
    juruBicara: 'Sari Wulandari (Kepala Bagian Humas)',
    statusPersetujuan: 'Dipublikasikan',
    tanggalDiperbarui: '24 Nov 2026 · 10:15 WIB',
  },
  {
    id: 'klr-2',
    kode: 'KLR-2411-02',
    laporanId: 'lap-2',
    judul: 'Klarifikasi Resmi: Seluruh Pengurusan Dokumen Dasar Tidak Dipungut Biaya (Gratis)',
    ringkasanIsu: 'Video viral di TikTok menarasikan adanya pungutan biaya administrasi Rp150.000.',
    isiKlarifikasi:
      'Menanggapi video yang beredar di media sosial mengenai dugaan biaya tambahan Rp150.000, kami menegaskan bahwa informasi tersebut TIDAK BENAR. Seluruh layanan pengurusan dokumen resmi di unit pelayanan kami 100% GRATIS sesuai peraturan yang berlaku. Berdasarkan penelusuran internal, kejadian dalam video tidak berlangsung di area kantor layanan kami dan pelaku bukan merupakan petugas resmi. Kami mengimbau masyarakat untuk selalu mengurus layanan melalui loket resmi atau portal daring terverifikasi, serta melaporkan segala indikasi pungutan liar ke WhatsApp Pengaduan resmi.',
    kanalPublikasi: ['TikTok', 'Instagram', 'X (Twitter)', 'Siaran Pers'],
    juruBicara: 'Dr. Hendra Wijaya (Juru Bicara Resmi)',
    statusPersetujuan: 'Menunggu Persetujuan',
    tanggalDiperbarui: '24 Nov 2026 · 10:40 WIB',
  },
  {
    id: 'klr-3',
    kode: 'KLR-2411-03',
    laporanId: 'lap-5',
    judul: 'Penambahan Kapasitas Ruang Tunggu Prioritas Lansia & Disabilitas di Cabang Selatan',
    ringkasanIsu: 'Keluhan kepadatan area tunggu prioritas lansia di Kantor Cabang Selatan.',
    isiKlarifikasi:
      'Terima kasih atas masukan konstruktif masyarakat terkait kenyamanan layanan prioritas di Kantor Cabang Selatan. Mulai siang ini pukul 13.00 WIB, kami telah menambah 20 unit kursi tambahan di area khusus serta menugaskan 2 petugas pendamping ramah lansia dan disabilitas secara penuh waktu untuk memastikan pelayanan berjalan lebih tertib dan nyaman.',
    kanalPublikasi: ['Instagram', 'Balasan Email Resmi'],
    juruBicara: 'Sari Wulandari (Kepala Bagian Humas)',
    statusPersetujuan: 'Draf',
    tanggalDiperbarui: '24 Nov 2026 · 12:10 WIB',
  },
];

export const INITIAL_SENTIMEN_HARIAN: DataSentimenHarian[] = [
  { hari: 'Rab', tanggal: '18 Nov', positif: 52, netral: 31, negatif: 17 },
  { hari: 'Kam', tanggal: '19 Nov', positif: 48, netral: 34, negatif: 18 },
  { hari: 'Jum', tanggal: '20 Nov', positif: 55, netral: 29, negatif: 16 },
  { hari: 'Sab', tanggal: '21 Nov', positif: 44, netral: 33, negatif: 23 },
  { hari: 'Min', tanggal: '22 Nov', positif: 46, netral: 35, negatif: 19 },
  { hari: 'Sen', tanggal: '23 Nov', positif: 36, netral: 30, negatif: 34 },
  { hari: 'Sel', tanggal: '24 Nov', positif: 28, netral: 26, negatif: 46 },
];
