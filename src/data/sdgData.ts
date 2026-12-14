import { SdgGoalItem } from '../types';

export interface SdgStrategicPillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  synergyPoint: string;
}

export const sdgStrategicPillars: SdgStrategicPillar[] = [
  {
    id: 'pillar-01',
    number: '01',
    title: 'Standarisasi Pengukuran Dampak Global',
    subtitle: 'Menjembatani Filantropi Syariah & Metrik PBB',
    description: 'SDGs memberikan taksonomi dan indikator dampak internasional yang terukur bagi penyaluran Zakat, Infak, Sedekah, dan Wakaf (ZISWAF) kripto sehingga kontribusi umat Islam dapat dievaluasi secara objektif secara global.',
    synergyPoint: 'Selaras dengan Maqashid Syariah (Hifzhul Maal, Hifzhun Nafs, Hifzhul ‘Aql)'
  },
  {
    id: 'pillar-02',
    number: '02',
    title: 'Akuntabilitas On-Chain Berbasis Bukti',
    subtitle: 'Audit Real-Time dari Hash Transaksi ke Dampak Riil',
    description: 'Setiap alokasi dana zakat dan hasil staking wakaf di Islamicity Cripto ditandai dengan tag SDGs spesifik, terhubung langsung dengan bukti ZK-SNARK, audit biometrik mustahiq, dan Feed Kisah Dampak.',
    synergyPoint: '0% Rekayasa Laporan · Verifikasi SHA-256 & Liveness Biometrik'
  },
  {
    id: 'pillar-03',
    number: '03',
    title: 'Transisi Dari Bantuan Konsumtif ke Produktif',
    subtitle: 'Transformasi Mustahiq Menjadi Muzakki Berdaya',
    description: 'Melalui SDG 1, 2, dan 8, kerangka SDGs mendorong desain smart contract Qardhul Hasan dan Wakaf Produktif (CWLS On-Chain) yang tidak hanya memberi pangan sesaat, tetapi membangun kemandirian ekonomi jangka panjang.',
    synergyPoint: 'Inkubasi UMKM Bebas Riba & Lumbung Pangan Organik'
  },
  {
    id: 'pillar-04',
    number: '04',
    title: 'Daya Tarik Filantropi & Wakaf Institusional',
    subtitle: 'Kepatuhan ESG, Ekonomi Hijau & Kredibilitas Internasional',
    description: 'Integrasi SDGs (seperti energi surya SDG 7 dan air bersih SDG 6) membuka kolaborasi lintas batas dengan investor dampak syariah, lembaga zakat internasional, dan dana abadi ESG global.',
    synergyPoint: 'Transparansi Multi-Node BAZNAS, BWI & Dewan Pengawas Syariah'
  }
];

export const sdgGoalsData: SdgGoalItem[] = [
  {
    id: 'sdg-1',
    number: 1,
    title: 'No Poverty',
    titleId: 'Tanpa Kemiskinan',
    colorHex: '#E5243B',
    badgeBgClass: 'bg-rose-50 border-rose-200',
    badgeTextClass: 'text-rose-800',
    maqashidLink: 'Hifzhul Maal & Hifzhun Nafs (Perlindungan Harta & Jiwa)',
    roleInIslamicityCripto: 'Menjadi kompas utama penyaluran Zakat Fitrah, Zakat Maal, dan modal bergulir Qardhul Hasan agar tepat sasaran kepada Asnaf Fakir, Miskin, dan Gharimin guna memutus rantai kemiskinan ekstrem.',
    platformImplementation: 'Filter 8 Asnaf otomatis + Verifikasi Identitas Biometrik Wajah anti-duplikasi + Modal Usaha Mikro Syariah.',
    allocatedIdr: 1440000000,
    beneficiariesImpacted: 4500,
    kpiMetric: '88% Mustahiq mengalami kenaikan pendapatan rumah tangga dalam 6 bulan',
    linkedCampaignIds: ['cmp-001', 'cmp-004'],
    linkedStakingPoolIds: ['pool-agro-02']
  },
  {
    id: 'sdg-2',
    number: 2,
    title: 'Zero Hunger',
    titleId: 'Tanpa Kelaparan',
    colorHex: '#DDA63A',
    badgeBgClass: 'bg-amber-50 border-amber-200',
    badgeTextClass: 'text-amber-800',
    maqashidLink: 'Hifzhun Nafs (Menjaga Kelangsungan Hidup & Gizi)',
    roleInIslamicityCripto: 'Mengarahkan prioritas smart contract distribusi darurat untuk pasokan pangan pokok bergizi dan proyek wakaf sawah organik demi ketahanan pangan jangka panjang keluarga dhuafa.',
    platformImplementation: 'Program Zakat Pangan Darurat (Sukabumi & NTT) & Pool Staking Mudharabah Sawah Organik (45 Hektar).',
    allocatedIdr: 590000000,
    beneficiariesImpacted: 3850,
    kpiMetric: '2.700+ paket beras fortifikasi & pangan gizi terkirim langsung ke pintu rumah',
    linkedCampaignIds: ['cmp-001'],
    linkedStakingPoolIds: ['pool-agro-02']
  },
  {
    id: 'sdg-3',
    number: 3,
    title: 'Good Health & Well-Being',
    titleId: 'Kehidupan Sehat & Sejahtera',
    colorHex: '#4C9F38',
    badgeBgClass: 'bg-emerald-50 border-emerald-200',
    badgeTextClass: 'text-emerald-800',
    maqashidLink: 'Hifzhun Nafs (Kesehatan Fisik & Martabat Lansia Dhuafa)',
    roleInIslamicityCripto: 'Mendorong pemanfaatan instrumen Sukuk Wakaf Produktif (CWLS) dan hasil staking kripto untuk membiayai klinik mata, operasi katarak, dan layanan hemodialisis gratis bagi kaum dhuafa.',
    platformImplementation: 'Wakaf Produktif Klinik Mata Lombok & Pool Staking Sukuk Radiologi/Hemodialisis bersertifikat BWI.',
    allocatedIdr: 1650000000,
    beneficiariesImpacted: 12400,
    kpiMetric: '420+ operasi katarak lansia gratis & layanan diagnostik komunitas non-stop',
    linkedCampaignIds: ['cmp-002'],
    linkedStakingPoolIds: ['pool-medis-01']
  },
  {
    id: 'sdg-4',
    number: 4,
    title: 'Quality Education',
    titleId: 'Pendidikan Berkualitas',
    colorHex: '#C5192D',
    badgeBgClass: 'bg-red-50 border-red-200',
    badgeTextClass: 'text-red-800',
    maqashidLink: 'Hifzhul ‘Aql (Pengembangan Akal, Ilmu & Literasi Syariah)',
    roleInIslamicityCripto: 'Mewujudkan literasi keuangan digital syariah melalui Kurikulum Fiqh Muamalah Kripto (standar DSN-MUI & AAOIFI No. 59) serta beasiswa teknologi bagi santri yatim melalui akad Qardhul Hasan.',
    platformImplementation: 'Akademi Kurikulum Kripto Syariah (6 Modul + Uji Token + Sertifikat On-Chain) & Pool Staking Inkubasi Koding Santri.',
    allocatedIdr: 1450000000,
    beneficiariesImpacted: 1200,
    kpiMetric: '6 modul terakreditasi & 60 workstation AI untuk santri yatim-preneur',
    linkedCampaignIds: [],
    linkedStakingPoolIds: ['pool-edu-04']
  },
  {
    id: 'sdg-6',
    number: 6,
    title: 'Clean Water & Sanitation',
    titleId: 'Air Bersih & Sanitasi Layak',
    colorHex: '#26BDE2',
    badgeBgClass: 'bg-sky-50 border-sky-200',
    badgeTextClass: 'text-sky-800',
    maqashidLink: 'Hifzhun Nafs & Thaharah (Kesucian & Pencegahan Wabah)',
    roleInIslamicityCripto: 'Menyalurkan sedekah jariyah terbaik berupa infrastruktur air bersih abadi di wilayah kekeringan karst dan pesisir, mengurangi penyakit menular serta beban ekonomi pembelian air warga.',
    platformImplementation: 'Wakaf Sumur Bor Akuifer Dalam 120m Gunung Kidul & Sumba Barat + Pool Musyarakah Desalinasi Air Pesisir NTT.',
    allocatedIdr: 480000000,
    beneficiariesImpacted: 5200,
    kpiMetric: '5.200 warga desa karst menikmati air minum RO gratis di 12 titik hidran',
    linkedCampaignIds: ['cmp-003'],
    linkedStakingPoolIds: ['pool-air-03']
  },
  {
    id: 'sdg-7',
    number: 7,
    title: 'Affordable & Clean Energy',
    titleId: 'Energi Bersih & Terjangkau',
    colorHex: '#FCC30B',
    badgeBgClass: 'bg-yellow-50 border-yellow-200',
    badgeTextClass: 'text-yellow-800',
    maqashidLink: 'Hifzhul Bi’ah (Kelestarian Alam & Amanah Khalifah fil Ardh)',
    roleInIslamicityCripto: 'Memastikan proyek wakaf infrastruktur (klinik kesehatan dan pompa air) mengadopsi energi terbarukan panel surya fotovoltaik serta protokol konsensus Sharia-PoS hemat energi.',
    platformImplementation: 'Panel Surya Fotovoltaik 50 kWp & Pompa Submersible Surya pada Proyek Wakaf Klinik dan Sumur Bor.',
    allocatedIdr: 3600000000,
    beneficiariesImpacted: 17600,
    kpiMetric: '100% operasional pompa air & klinik menggunakan energi surya rendah emisi',
    linkedCampaignIds: ['cmp-002', 'cmp-003'],
    linkedStakingPoolIds: ['pool-air-03']
  },
  {
    id: 'sdg-8',
    number: 8,
    title: 'Decent Work & Economic Growth',
    titleId: 'Pekerjaan Layak & Pertumbuhan Ekonomi',
    colorHex: '#A21942',
    badgeBgClass: 'bg-pink-50 border-pink-200',
    badgeTextClass: 'text-pink-800',
    maqashidLink: 'Hifzhul Maal (Ekonomi Produktif Bebas Riba & Eksploitasi)',
    roleInIslamicityCripto: 'Mengubah paradigma filantropi dari sekadar konsumtif menjadi penggerak ekonomi inklusif bebas riba lewat modal kerja mikro Qardhul Hasan dan investasi produktif Mudharabah.',
    platformImplementation: 'Program Pemberdayaan Ekonomi Asnaf Gharimin (Solo, Surabaya, Aceh) & Pool Mudharabah Agribisnis.',
    allocatedIdr: 850000000,
    beneficiariesImpacted: 650,
    kpiMetric: '650 pelaku usaha mikro mustahiq beroperasi bebas rentenir & berbunga 0%',
    linkedCampaignIds: ['cmp-004'],
    linkedStakingPoolIds: ['pool-agro-02']
  },
  {
    id: 'sdg-16',
    number: 16,
    title: 'Peace, Justice & Strong Institutions',
    titleId: 'Perdamaian, Keadilan & Kelembagaan Tangguh',
    colorHex: '#00689D',
    badgeBgClass: 'bg-indigo-50 border-indigo-200',
    badgeTextClass: 'text-indigo-800',
    maqashidLink: 'Al-‘Adalah & Al-Amanah (Keadilan, Integritas & Transparansi)',
    roleInIslamicityCripto: 'Fondasi arsitektur teknologi Islamicity Cripto: tata kelola lembaga amil & nazhir yang bebas korupsi melalui ledger blockchain immutable, AI Deteksi Penipuan, dan pengawasan real-time smart contract.',
    platformImplementation: 'Blockchain Explorer ZK-SNARK, Contract Security Alerts (Circuit Breaker), AI Fraud Shield & Biaya Amil maksimal 3%.',
    allocatedIdr: 4950000000,
    beneficiariesImpacted: 22650,
    kpiMetric: '100% transaksi diaudit kriptografis + biaya amil ditekan 4x di bawah batas regulasi',
    linkedCampaignIds: ['cmp-001', 'cmp-002', 'cmp-003', 'cmp-004'],
    linkedStakingPoolIds: ['pool-medis-01', 'pool-agro-02', 'pool-air-03', 'pool-edu-04']
  }
];
