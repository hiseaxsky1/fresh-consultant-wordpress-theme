export interface TrainingModuleGroup {
  groupTitle: string;
  items: string[];
}

export interface TrainingSchedule {
  date: string;
  venue: string;
  city: string;
}

export interface TrainingProgram {
  id: string;
  slug: string;
  title: string;
  shortTitle?: string;
  category: 'K3 & Safety' | 'Konstruksi' | 'Lingkungan' | 'Manajemen Mutu';
  certificationType: 'Sertifikasi' | 'Non Sertifikasi';
  method: 'Online' | 'Offline';
  methodLabel: string;
  location: 'Yogyakarta' | 'Jakarta' | 'Surabaya' | 'Bandung';
  date: string;
  certificateNote: string;
  image: string;
  description: string;
  modules: TrainingModuleGroup[];
  requirements: string[];
  facilities: string[];
  trainingMethods: string[];
  schedules: TrainingSchedule[];
}

export const HERO_BANNER_IMAGE = '/src/assets/images/hero_training_banner_1796620060394.jpg';
export const DETAIL_CARD_IMAGE = '/src/assets/images/detail_engineers_inspection_1796620058900.jpg';
export const WIZARD_PORTRAIT_IMAGE = '/src/assets/images/wizard_engineer_portrait_1796620059605.jpg';

const DEFAULT_MODULES: TrainingModuleGroup[] = [
  {
    groupTitle: 'Kelompok Dasar',
    items: ['Peraturan Perundang-Undangan K3 dalam Pekerjaan Pada Ketinggian (2JP)'],
  },
  {
    groupTitle: 'Kelompok Inti',
    items: [
      'Karakteristik Lantai Kerja Tetap dan Lantai Kerja Sementara (1JP)',
      'Alat Pencegah dan Penahan Jatuh Kolektif serta Alat Pembatas Gerak (1JP)',
      'Prinsip Penerapan Faktor Jatuh (1JP)',
      'Teori dan Praktek Bergerak Horizontal atau Vertikal Menggunakan Struktur Bangunan (4JP)',
      'Teori dan Praktek Teknik Bekerja Aman pada Struktur Bangunan dan Posisi Miring (10JP)',
      'Teori dan Praktek Teknik Menaikkan dan Menurunkan Barang dengan Sistem Katrol (1JP)',
    ],
  },
  {
    groupTitle: 'Kelompok Penunjang',
    items: ['Teori dan Praktek Upaya Penyelamatan dalam Keadaan Darurat (2JP)'],
  },
];

const DEFAULT_REQUIREMENTS = [
  'Berpendidikan sekurang-kurangnya berpendidikan SD',
  'Berbadan sehat',
  'Berkelakuan baik',
  'Bekerja penuh di instansi yang bersangkutan',
];

const DEFAULT_FACILITIES = [
  'Training Kit',
  'Handout',
  'Sertifikat',
  '1x Makan Siang & 2x Coffee Break',
  'Souvenir',
];

const DEFAULT_METHODS = [
  'Pre Test',
  'Presentation',
  'Discussion',
  'Case Study',
  'Post Test',
  'Evaluation',
];

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: 'tkbt-2',
    slug: 'pembinaan-sertifikasi-tkbt-tingkat-2-kemnaker-ri',
    title: 'Pembinaan dan Sertifikasi Tenaga Kerja Bangunan Tinggi (TKBT) Tingkat 2 by KEMNAKER RI',
    shortTitle: 'Pembinaan dan Sertifikasi Tenaga Kerja Bangunan Tinggi ...',
    category: 'K3 & Safety',
    certificationType: 'Sertifikasi',
    method: 'Online',
    methodLabel: 'Tatap Muka (Offline)',
    location: 'Yogyakarta',
    date: '2 - 4 September 2026',
    certificateNote: 'Termasuk Sertifikat Kompetensi KEMNAKER RI (Lulus Ujian Evaluasi)',
    image: DETAIL_CARD_IMAGE,
    description:
      'Bekerja di ketinggian merupakan aktivitas berisiko tinggi pada sektor konstruksi maupun operasional gedung. Program pembinaan TKBT Tingkat 2 ini dirancang untuk membekali peserta dengan kompetensi teknis, pemahaman regulasi K3, serta praktik penggunaan alat pelindung jatuh secara aman dan terukur sesuai standar KEMNAKER RI.',
    modules: DEFAULT_MODULES,
    requirements: DEFAULT_REQUIREMENTS,
    facilities: DEFAULT_FACILITIES,
    trainingMethods: DEFAULT_METHODS,
    schedules: [{ date: '12 – 16 Agustus 2026', venue: '-', city: 'Yogyakarta' }],
  },
  {
    id: 'ak3u-1',
    slug: 'pelatihan-ahli-k3-umum-sertifikasi-kemnaker',
    title: 'Pelatihan Ahli K3 Umum',
    category: 'K3 & Safety',
    certificationType: 'Sertifikasi',
    method: 'Online',
    methodLabel: 'Pembelajaran Daring (Online)',
    location: 'Yogyakarta',
    date: '12 September 2026',
    certificateNote: 'Termasuk Sertifikat Kompetensi KEMNAKER RI (Lulus Ujian Evaluasi)',
    image: DETAIL_CARD_IMAGE,
    description:
      'Program pembinaan calon Ahli K3 Umum yang mempersiapkan tenaga profesional untuk mengawasi penerapan norma keselamatan dan kesehatan kerja di lingkungan perusahaan sesuai regulasi ketenagakerjaan nasional.',
    modules: DEFAULT_MODULES,
    requirements: ['Minimal lulusan D3 / S1 semua jurusan', ...DEFAULT_REQUIREMENTS.slice(1)],
    facilities: DEFAULT_FACILITIES,
    trainingMethods: DEFAULT_METHODS,
    schedules: [{ date: '12 – 24 September 2026', venue: 'Zoom Meeting', city: 'Yogyakarta' }],
  },
  {
    id: 'ak3u-2',
    slug: 'pembinaan-auditor-smk3-pp-50-2012',
    title: 'Pelatihan Ahli K3 Umum',
    category: 'K3 & Safety',
    certificationType: 'Sertifikasi',
    method: 'Online',
    methodLabel: 'Pembelajaran Daring (Online)',
    location: 'Yogyakarta',
    date: '12 September 2026',
    certificateNote: 'Termasuk Sertifikat Kompetensi KEMNAKER RI (Lulus Ujian Evaluasi)',
    image: DETAIL_CARD_IMAGE,
    description:
      'Pelatihan komprehensif mengenai identifikasi bahaya, penilaian risiko, dan implementasi sistem manajemen K3 perusahaan secara efektif dan berkelanjutan.',
    modules: DEFAULT_MODULES,
    requirements: DEFAULT_REQUIREMENTS,
    facilities: DEFAULT_FACILITIES,
    trainingMethods: DEFAULT_METHODS,
    schedules: [{ date: '14 – 18 September 2026', venue: 'Zoom Meeting', city: 'Jakarta' }],
  },
  {
    id: 'ak3u-3',
    slug: 'pelatihan-k3-konstruksi-muda',
    title: 'Pelatihan Ahli K3 Konstruksi',
    category: 'Konstruksi',
    certificationType: 'Sertifikasi',
    method: 'Offline',
    methodLabel: 'Tatap Muka (Offline)',
    location: 'Jakarta',
    date: '15 September 2026',
    certificateNote: 'Termasuk Sertifikat Kompetensi KEMNAKER RI (Lulus Ujian Evaluasi)',
    image: DETAIL_CARD_IMAGE,
    description:
      'Pembinaan keselamatan kerja khusus proyek konstruksi bangunan bertingkat, manajemen scaffolding, penggalian, serta pengendalian risiko di lapangan.',
    modules: DEFAULT_MODULES,
    requirements: DEFAULT_REQUIREMENTS,
    facilities: DEFAULT_FACILITIES,
    trainingMethods: DEFAULT_METHODS,
    schedules: [{ date: '15 – 19 September 2026', venue: 'Hotel Grandika', city: 'Jakarta' }],
  },
  {
    id: 'ak3u-4',
    slug: 'pelatihan-k3-listrik-teknisi',
    title: 'Pembinaan Teknisi K3 Listrik',
    category: 'K3 & Safety',
    certificationType: 'Sertifikasi',
    method: 'Online',
    methodLabel: 'Pembelajaran Daring (Online)',
    location: 'Surabaya',
    date: '18 September 2026',
    certificateNote: 'Termasuk Sertifikat Kompetensi KEMNAKER RI (Lulus Ujian Evaluasi)',
    image: DETAIL_CARD_IMAGE,
    description:
      'Sertifikasi kompetensi teknisi K3 kelistrikan untuk memastikan instalasi, pemeliharaan, dan inspeksi sistem tenaga listrik berjalan aman sesuai standar PUIL.',
    modules: DEFAULT_MODULES,
    requirements: DEFAULT_REQUIREMENTS,
    facilities: DEFAULT_FACILITIES,
    trainingMethods: DEFAULT_METHODS,
    schedules: [{ date: '18 – 22 September 2026', venue: 'Zoom Meeting', city: 'Surabaya' }],
  },
  {
    id: 'ak3u-5',
    slug: 'pelatihan-petugas-p3k-tempat-kerja',
    title: 'Pelatihan Petugas P3K di Tempat Kerja',
    category: 'K3 & Safety',
    certificationType: 'Sertifikasi',
    method: 'Offline',
    methodLabel: 'Tatap Muka (Offline)',
    location: 'Yogyakarta',
    date: '20 September 2026',
    certificateNote: 'Termasuk Sertifikat & Lisensi Petugas P3K KEMNAKER RI',
    image: DETAIL_CARD_IMAGE,
    description:
      'Pelatihan pertolongan pertama pada kecelakaan kerja meliputi penanganan trauma, resusitasi jantung paru, serta evakuasi medis darurat di perusahaan.',
    modules: DEFAULT_MODULES,
    requirements: DEFAULT_REQUIREMENTS,
    facilities: DEFAULT_FACILITIES,
    trainingMethods: DEFAULT_METHODS,
    schedules: [{ date: '20 – 22 September 2026', venue: 'Training Center Yogyakarta', city: 'Yogyakarta' }],
  },
  {
    id: 'ak3u-6',
    slug: 'pelatihan-penanggulangan-kebakaran-kelas-d',
    title: 'Pelatihan Petugas Peran Kebakaran Kelas D',
    category: 'K3 & Safety',
    certificationType: 'Sertifikasi',
    method: 'Offline',
    methodLabel: 'Tatap Muka (Offline)',
    location: 'Bandung',
    date: '22 September 2026',
    certificateNote: 'Termasuk Sertifikat Kompetensi KEMNAKER RI',
    image: DETAIL_CARD_IMAGE,
    description:
      'Pembinaan praktik pemadaman api awal menggunakan APAR, hidran, serta manajemen evakuasi keadaan darurat kebakaran di fasilitas industri.',
    modules: DEFAULT_MODULES,
    requirements: DEFAULT_REQUIREMENTS,
    facilities: DEFAULT_FACILITIES,
    trainingMethods: DEFAULT_METHODS,
    schedules: [{ date: '22 – 24 September 2026', venue: 'Bandung Safety Ground', city: 'Bandung' }],
  },
  {
    id: 'ak3u-7',
    slug: 'pelatihan-k3-kimia-operator',
    title: 'Pelatihan Petugas K3 Kimia',
    category: 'Lingkungan',
    certificationType: 'Sertifikasi',
    method: 'Online',
    methodLabel: 'Pembelajaran Daring (Online)',
    location: 'Jakarta',
    date: '25 September 2026',
    certificateNote: 'Termasuk Sertifikat Kompetensi KEMNAKER RI',
    image: DETAIL_CARD_IMAGE,
    description:
      'Pelatihan pengendalian bahan kimia berbahaya, pembacaan Lembar Data Keselamatan Bahan (LDKB/MSDS), dan prosedur penanganan tumpahan B3.',
    modules: DEFAULT_MODULES,
    requirements: DEFAULT_REQUIREMENTS,
    facilities: DEFAULT_FACILITIES,
    trainingMethods: DEFAULT_METHODS,
    schedules: [{ date: '25 – 28 September 2026', venue: 'Zoom Meeting', city: 'Jakarta' }],
  },
  {
    id: 'ak3u-8',
    slug: 'pelatihan-operator-forklift-kelas-2',
    title: 'Pembinaan Operator Forklift Kelas 2',
    category: 'Konstruksi',
    certificationType: 'Sertifikasi',
    method: 'Offline',
    methodLabel: 'Tatap Muka (Offline)',
    location: 'Surabaya',
    date: '28 September 2026',
    certificateNote: 'Termasuk Sertifikat & SIO KEMNAKER RI',
    image: DETAIL_CARD_IMAGE,
    description:
      'Pelatihan pengoperasian pesawat angkat dan angkut jenis forklift secara aman, inspeksi harian unit, serta perhitungan kapasitas beban.',
    modules: DEFAULT_MODULES,
    requirements: DEFAULT_REQUIREMENTS,
    facilities: DEFAULT_FACILITIES,
    trainingMethods: DEFAULT_METHODS,
    schedules: [{ date: '28 – 30 September 2026', venue: 'Surabaya Industrial Hub', city: 'Surabaya' }],
  },
  {
    id: 'ak3u-9',
    slug: 'pelatihan-iso-9001-2015-awareness',
    title: 'Internal Auditor ISO 9001:2015 & ISO 45001:2018',
    category: 'Manajemen Mutu',
    certificationType: 'Sertifikasi',
    method: 'Online',
    methodLabel: 'Pembelajaran Daring (Online)',
    location: 'Yogyakarta',
    date: '2 Oktober 2026',
    certificateNote: 'Termasuk Sertifikat Kelulusan Internal Auditor Terintegrasi',
    image: DETAIL_CARD_IMAGE,
    description:
      'Pelatihan perencanaan dan pelaksanaan audit internal terintegrasi sistem manajemen mutu dan K3 berbasis standar internasional ISO.',
    modules: DEFAULT_MODULES,
    requirements: DEFAULT_REQUIREMENTS,
    facilities: DEFAULT_FACILITIES,
    trainingMethods: DEFAULT_METHODS,
    schedules: [{ date: '2 – 4 Oktober 2026', venue: 'Zoom Meeting', city: 'Yogyakarta' }],
  },
  {
    id: 'ak3u-10',
    slug: 'pelatihan-confined-space-madya',
    title: 'Pelatihan Petugas Ruang Terbatas (Confined Space)',
    category: 'K3 & Safety',
    certificationType: 'Sertifikasi',
    method: 'Offline',
    methodLabel: 'Tatap Muka (Offline)',
    location: 'Yogyakarta',
    date: '5 Oktober 2026',
    certificateNote: 'Termasuk Sertifikat Kompetensi KEMNAKER RI',
    image: DETAIL_CARD_IMAGE,
    description:
      'Pembinaan keselamatan kerja di ruang terbatas meliputi pengujian gas beracun, sistem ventilasi, izin kerja aman, dan prosedur penyelamatan.',
    modules: DEFAULT_MODULES,
    requirements: DEFAULT_REQUIREMENTS,
    facilities: DEFAULT_FACILITIES,
    trainingMethods: DEFAULT_METHODS,
    schedules: [{ date: '5 – 8 Oktober 2026', venue: 'Yogyakarta', city: 'Yogyakarta' }],
  },
  {
    id: 'ak3u-11',
    slug: 'pelatihan-scaffolding-teknisi',
    title: 'Pembinaan Teknisi Perancah (Scaffolding)',
    category: 'Konstruksi',
    certificationType: 'Sertifikasi',
    method: 'Offline',
    methodLabel: 'Tatap Muka (Offline)',
    location: 'Bandung',
    date: '9 Oktober 2026',
    certificateNote: 'Termasuk Sertifikat Kompetensi KEMNAKER RI',
    image: DETAIL_CARD_IMAGE,
    description:
      'Pelatihan pemasangan, inspeksi, dan pembongkaran struktur perancah sesuai standar keselamatan kerja konstruksi.',
    modules: DEFAULT_MODULES,
    requirements: DEFAULT_REQUIREMENTS,
    facilities: DEFAULT_FACILITIES,
    trainingMethods: DEFAULT_METHODS,
    schedules: [{ date: '9 – 12 Oktober 2026', venue: 'Bandung', city: 'Bandung' }],
  },
  {
    id: 'non-1',
    slug: 'workshop-hiradc-manajemen-risiko-k3',
    title: 'Workshop Penyusunan HIRADC & JSA',
    category: 'K3 & Safety',
    certificationType: 'Non Sertifikasi',
    method: 'Online',
    methodLabel: 'Pembelajaran Daring (Online)',
    location: 'Yogyakarta',
    date: '12 September 2026',
    certificateNote: 'Termasuk E-Sertifikat Kehadiran Resmi PT Fresh Galang Mandiri',
    image: DETAIL_CARD_IMAGE,
    description:
      'Pelatihan praktis penyusunan Hazard Identification, Risk Assessment, and Determining Control (HIRADC) serta Job Safety Analysis (JSA) untuk tim operasional perusahaan.',
    modules: DEFAULT_MODULES,
    requirements: DEFAULT_REQUIREMENTS,
    facilities: DEFAULT_FACILITIES,
    trainingMethods: DEFAULT_METHODS,
    schedules: [{ date: '12 September 2026', venue: 'Zoom Meeting', city: 'Yogyakarta' }],
  },
  {
    id: 'non-2',
    slug: 'pelatihan-investigasi-kecelakaan-kerja',
    title: 'Teknik Investigasi Kecelakaan Kerja & RCA',
    category: 'K3 & Safety',
    certificationType: 'Non Sertifikasi',
    method: 'Online',
    methodLabel: 'Pembelajaran Daring (Online)',
    location: 'Jakarta',
    date: '14 September 2026',
    certificateNote: 'Termasuk E-Sertifikat Kehadiran Resmi PT Fresh Galang Mandiri',
    image: DETAIL_CARD_IMAGE,
    description:
      'Mempelajari metode Root Cause Analysis (RCA) dan pengumpulan fakta lapangan untuk mencegah terulangnya insiden kerja.',
    modules: DEFAULT_MODULES,
    requirements: DEFAULT_REQUIREMENTS,
    facilities: DEFAULT_FACILITIES,
    trainingMethods: DEFAULT_METHODS,
    schedules: [{ date: '14 September 2026', venue: 'Zoom Meeting', city: 'Jakarta' }],
  },
  {
    id: 'non-3',
    slug: 'pelatihan-pengelolaan-limbah-b3-industri',
    title: 'Pengelolaan Limbah B3 & Kepatuhan Lingkungan',
    category: 'Lingkungan',
    certificationType: 'Non Sertifikasi',
    method: 'Online',
    methodLabel: 'Pembelajaran Daring (Online)',
    location: 'Yogyakarta',
    date: '16 September 2026',
    certificateNote: 'Termasuk E-Sertifikat Kehadiran Resmi PT Fresh Galang Mandiri',
    image: DETAIL_CARD_IMAGE,
    description:
      'Panduan praktis tata kelola penyimpanan sementara limbah B3, pelaporan manifest, dan kesiapan audit PROPER.',
    modules: DEFAULT_MODULES,
    requirements: DEFAULT_REQUIREMENTS,
    facilities: DEFAULT_FACILITIES,
    trainingMethods: DEFAULT_METHODS,
    schedules: [{ date: '16 September 2026', venue: 'Zoom Meeting', city: 'Yogyakarta' }],
  },
  {
    id: 'non-4',
    slug: 'safety-leadership-untuk-supervisor',
    title: 'Safety Leadership untuk Supervisor Lapangan',
    category: 'Manajemen Mutu',
    certificationType: 'Non Sertifikasi',
    method: 'Offline',
    methodLabel: 'Tatap Muka (Offline)',
    location: 'Surabaya',
    date: '19 September 2026',
    certificateNote: 'Termasuk Sertifikat Pelatihan PT Fresh Galang Mandiri',
    image: DETAIL_CARD_IMAGE,
    description:
      'Membangun budaya kerja aman melalui komunikasi safety briefing yang efektif, inspeksi perilaku aman, dan kepemimpinan tim.',
    modules: DEFAULT_MODULES,
    requirements: DEFAULT_REQUIREMENTS,
    facilities: DEFAULT_FACILITIES,
    trainingMethods: DEFAULT_METHODS,
    schedules: [{ date: '19 September 2026', venue: 'Surabaya', city: 'Surabaya' }],
  },
  {
    id: 'non-5',
    slug: 'pelatihan-erp-simulasi-evakuasi-gedung',
    title: 'Emergency Response Plan & Simulasi Evakuasi',
    category: 'Konstruksi',
    certificationType: 'Non Sertifikasi',
    method: 'Offline',
    methodLabel: 'Tatap Muka (Offline)',
    location: 'Bandung',
    date: '21 September 2026',
    certificateNote: 'Termasuk Sertifikat Pelatihan PT Fresh Galang Mandiri',
    image: DETAIL_CARD_IMAGE,
    description:
      'Perancangan skenario tanggap darurat gedung bertingkat, jalur evakuasi, dan koordinasi tim tanggap darurat internal.',
    modules: DEFAULT_MODULES,
    requirements: DEFAULT_REQUIREMENTS,
    facilities: DEFAULT_FACILITIES,
    trainingMethods: DEFAULT_METHODS,
    schedules: [{ date: '21 September 2026', venue: 'Bandung', city: 'Bandung' }],
  },
  {
    id: 'non-6',
    slug: 'ergonomi-kerja-dan-pencegahan-pak',
    title: 'Ergonomi Tempat Kerja & Kesehatan Kerja',
    category: 'K3 & Safety',
    certificationType: 'Non Sertifikasi',
    method: 'Online',
    methodLabel: 'Pembelajaran Daring (Online)',
    location: 'Yogyakarta',
    date: '24 September 2026',
    certificateNote: 'Termasuk E-Sertifikat Pelatihan PT Fresh Galang Mandiri',
    image: DETAIL_CARD_IMAGE,
    description:
      'Identifikasi faktor ergonomi perkantoran dan manufaktur untuk menekan risiko cedera otot rangka dan penyakit akibat kerja.',
    modules: DEFAULT_MODULES,
    requirements: DEFAULT_REQUIREMENTS,
    facilities: DEFAULT_FACILITIES,
    trainingMethods: DEFAULT_METHODS,
    schedules: [{ date: '24 September 2026', venue: 'Zoom Meeting', city: 'Yogyakarta' }],
  },
];
