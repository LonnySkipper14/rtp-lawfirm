export interface PracticeArea {
  slug: string;
  title: string;
  description: string;
  icon: string;
  highlights: string[];
  body: string;
}

export const practiceAreas: PracticeArea[] = [
  {
    slug: 'hukum-perdata',
    title: 'Hukum Perdata',
    description:
      'Penanganan perjanjian, sengketa perdata, wanprestasi, dan gugatan ganti rugi.',
    icon: '⚖️',
    highlights: [
      'Penyelesaian sengketa & gugatan perdata',
      'Penanganan kasus wanprestasi & perbuatan melawan hukum',
      'Somasi & negosiasi penyelesaian sengketa',
      'Eksekusi putusan & pemulihan hak perdata',
    ],
    body: 'Setiap hubungan keperdataan memiliki risiko sengketa dan wanprestasi. Kami mendampingi klien secara terukur mulai dari upaya somasi, mediasi, hingga litigasi di pengadilan untuk melindungi hak dan kepentingan hukum Anda.',
  },
  {
    slug: 'hukum-pidana',
    title: 'Hukum Pidana',
    description:
      'Pendampingan, pembelaan, dan penanganan kasus pidana di setiap tahap proses hukum.',
    icon: '🛡️',
    highlights: [
      'Pendampingan sejak tingkat penyelidikan & penyidikan',
      'Pembelaan perkara pidana di persidangan',
      'Pelaporan pidana & pengaduan masyarakat',
      'Pendampingan saksi, korban, maupun terlapor',
    ],
    body: 'Menghadapi proses hukum pidana memerlukan ketenangan, ketelitian, dan strategi pembelaan yang tepat sejak awal. Kami memberikan pendampingan dan pembelaan hukum yang profesional dengan menjunjung tinggi asas praduga tak bersalah dan hak asasi klien.',
  },
  {
    slug: 'hukum-keluarga',
    title: 'Hukum Keluarga',
    description:
      'Pendampingan hukum terkait perceraian, hak asuh anak, kewarisan, dan perjanjian keluarga.',
    icon: '👨‍👩‍👧',
    highlights: [
      'Pengurusan perkara perceraian',
      'Penetapan hak asuh anak (hadhanah) & nafkah',
      'Pembagian harta bersama & sengketa waris',
      'Perjanjian pranikah & pascanikah',
    ],
    body: 'Perkara keluarga menyangkut aspek emosional sekaligus kepastian hukum jangka panjang. Kami menangani isu perceraian, hak asuh anak, dan waris secara bijak, rahasia, dan mengutamakan solusi terbaik bagi klien serta keluarga.',
  },
  {
    slug: 'hukum-bisnis-perdagangan',
    title: 'Hukum Bisnis & Perdagangan',
    description:
      'Solusi hukum untuk perizinan usaha, struktur korporasi, kontrak komersial, dan transaksi dagang.',
    icon: '🏛️',
    highlights: [
      'Pengurusan perizinan & kepatuhan usaha',
      'Pendirian, restrukturisasi & tata kelola korporasi',
      'Penyusunan & negosiasi kontrak dagang',
      'Perlindungan transaksi & kemitraan bisnis',
    ],
    body: 'Kelancaran operasional usaha bertumpu pada kepatuhan regulasi dan kepastian kontrak. Kami membantu pelaku usaha dan perusahaan mengelola risiko bisnis, perizinan, serta perjanjian komersial agar pertumbuhan usaha berjalan aman dan berkelanjutan.',
  },
  {
    slug: 'legal-drafting-legal-review',
    title: 'Legal Drafting & Legal Review',
    description:
      'Penyusunan dan penelaahan kontrak, perjanjian, MoU, serta kajian regulasi secara cermat.',
    icon: '📄',
    highlights: [
      'Penyusunan kontrak bisnis, kerja sama & perjanjian kerja',
      'Perancangan & penelaahan Nota Kesepahaman (MoU)',
      'Legal review untuk meminimalkan celah risiko & sengketa',
      'Kajian kepatuhan terhadap regulasi terkait',
    ],
    body: 'Dokumen hukum yang jelas dan seimbang adalah benteng utama mencegah sengketa di kemudian hari. Kami menyusun dan menelaah kontrak, perjanjian, MoU, serta regulasi dengan bahasa hukum yang presisi dan melindungi posisi klien.',
  },
  {
    slug: 'legal-audit-due-diligence',
    title: 'Legal Audit & Due Diligence',
    description:
      'Audit hukum dan uji tuntas menyeluruh atas dokumen, legalitas, dan kepatuhan perusahaan.',
    icon: '🔍',
    highlights: [
      'Audit hukum (legal audit) & evaluasi kepatuhan',
      'Pemeriksaan & verifikasi dokumen perizinan serta kontrak',
      'Uji tuntas (due diligence) untuk investasi, akuisisi & kerja sama',
      'Pemetaan risiko hukum & rekomendasi mitigasi',
    ],
    body: 'Keputusan strategis seperti investasi, ekspansi, atau kerja sama besar membutuhkan data hukum yang akurat. Melalui legal audit dan due diligence, kami memeriksa dokumen serta status legalitas secara menyeluruh agar Anda dapat mengambil keputusan dengan penuh keyakinan.',
  },
  {
    slug: 'lain-lain',
    title: 'Lain-Lain',
    description:
      'Konsultasi hukum umum, mediasi, arbitrase, dan penyelesaian masalah hukum khusus lainnya.',
    icon: '🤝',
    highlights: [
      'Konsultasi & pemberian pendapat hukum (legal opinion)',
      'Fasilitasi & pendampingan mediasi',
      'Penyelesaian sengketa melalui arbitrase',
      'Pendampingan isu hukum lintas sektor sesuai kebutuhan klien',
    ],
    body: 'Tidak setiap persoalan hukum harus berakhir di meja hijau. Kami menyediakan layanan konsultasi hukum, mediasi, dan arbitrase serta penanganan kebutuhan hukum lainnya secara responsif, tepat sasaran, dan berorientasi pada penyelesaian.',
  },
];