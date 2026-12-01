// ============================================================
//  Semua isi website ada di file ini.
//  - profile, skills, projects, experience: data yang sama untuk kedua bahasa
//    (teks yang perlu diterjemahkan ditulis sebagai { en: '...', id: '...' })
//  - content.en / content.id: teks tampilan per bahasa
// ============================================================

export const profile = {
  name: 'Dody Marthen',
  city: 'Jakarta',
  timeZone: 'Asia/Jakarta',
  email: 'dodimarthen.sit@gmail.com',
  whatsapp: '6281343043663', // format internasional, tanpa + dan spasi
  cvUrl: '/Resume_DodyMarthen.pdf', // taruh file CV di folder public/
  socials: [
    { label: 'GitHub', url: 'https://github.com/dodimarthen' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/dody-marthen-0483a3366/' },
  ],
}

export const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Tailwind CSS',
  'PHP',
  'Laravel',
  'Python',
  'MySQL',
  'PostgreSQL',
  'Git',
  'Linux',
  'Docker',
  'WordPress',
]

export const projects = [
  {
    title: 'Geomagnetic Data Website',
    description: {
      en: 'Website for retrieving Earth’s geomagnetic data.',
      id: 'Website untuk mengambil data magnet bumi.',
    },
    tech: ['REACT VITE', 'TAILWIND CSS', 'MYSQL'], // isi dengan teknologi yang dipakai
    year: '2026', // isi dengan tahun pengerjaan
    image: '/assets/porto-1.png', // taruh di public/assets/
    demo: '', // kosong, supaya tombol Live demo tidak muncul
    repo: '',
    restricted: true, // website hanya bisa diakses terbatas
  },
  {
  title: 'Earthquake Precursor Website',
  description: {
    en: 'Website presenting gravity, geomagnetic, and geoelectric data to support earthquake precursor studies.',
    id: 'Website yang menampilkan data gayaberat, magnet bumi, dan geolistrik untuk mendukung kajian prekursor gempa bumi.',
  },
  tech: ['TYPESCRIPT', 'TAILWIND CSS', 'VITE JS'], // isi dengan teknologi yang dipakai
  year: 'YEAR', // isi dengan tahun pengerjaan
  image: '/assets/porto-2.png', // taruh di public/assets/
  demo: '', // kosong, supaya tombol Live demo tidak muncul
  repo: '',
  restricted: true, // website hanya bisa diakses terbatas
},
]

export const experience = [
  {
    period: '2024 — Now',
    role: { en: 'Meteorological & Geophysical Observer', id: 'Pengamat Meteorologi dan Geofisika' },
    org: {
      en: 'Badan Meteorologi, Klimatologi, dan Geofisika (BMKG) · Jakarta',
      id: 'Badan Meteorologi, Klimatologi, dan Geofisika (BMKG) · Jakarta',
    },
    points: {
      en: [
        'Built several websites for earthquake precursor monitoring, including a site for retrieving geomagnetic data.',
        'Conducted earthquake precursor observations.',
      ],
      id: [
        'Membangun beberapa website untuk pemantauan prekursor gempa bumi, termasuk website pengambilan data geomagnet.',
        'Melakukan pengamatan prekursor gempa bumi.',
      ],
    },
  },
  {
    period: '2021 — 2024',
    role: { en: 'IT Staff / System Engineer', id: 'Staf IT / Insinyur Sistem' },
    org: { en: 'PT Mindotama Avia Teknik · Jakarta', id: 'PT Mindotama Avia Teknik · Jakarta' },
    points: {
      en: [
        'Maintained Indonesia 1 seismograph equipment.',
        'Developed the Earthquake Early Warning System application.',
      ],
      id: [
        'Merawat peralatan seismograf Indonesia 1.',
        'Mengembangkan aplikasi Sistem Peringatan Dini Gempa Bumi.',
      ],
    },
  },
]

// Gaya teks hero: 'light' = serif abu-abu, 'bold' = sans tebal, 'italic' = serif miring
export const content = {
  en: {
    role: 'Web Developer',
    nav: { work: 'Work', about: 'About', experience: 'Experience', contact: 'Contact' },
    hero: [
      { text: 'I turn ', style: 'light' },
      { text: 'complex data', style: 'bold' },
      { text: ' into ', style: 'light' },
      { text: 'websites and dashboards', style: 'bold' },
      { text: ' your team can ', style: 'light' },
      { text: 'actually use', style: 'italic' },
    ],
    servicesLabel: 'Services',
    services: [
      'Web Development',
      'Landing Pages',
      'Dashboards & Data Viz',
      'Data Automation',
      'WordPress',
      'Website Maintenance',
    ],
    scroll: 'Scroll',
    sections: {
      work: 'Selected Work',
      about: 'About',
      experience: 'Experience',
      contact: 'Contact',
    },
    workTitle: ['Projects I’m ', 'proud', ' of'],
    demo: 'Live demo',
    source: 'Source',
    restricted: 'Restricted access',
    aboutText: [
      'My career path has not been a straight line. I have worked as a barista, an event organizer, and in an office job for four years. Each role taught me something that still shapes how I work: serving people, handling details under pressure, and keeping things running smoothly.',
      'Today I work at BMKG (Indonesia\'s Meteorology, Climatology, and Geophysics Agency) as a meteorological and geophysical observer, where I also build and maintain the websites and data tools my team relies on. I bring that mix of field observation and web development to freelance clients: I understand data, and I make it easy to use.',
    ],
    skillsLabel: 'Tools I work with',
    contactTitle: ['Let’s work ', 'together'],
    contactText: 'Have a project in mind? I usually reply within 24 hours.',
    emailMe: 'Email me',
    whatsapp: 'WhatsApp',
    downloadCv: 'Download CV',
    footer: 'Built with React & Tailwind CSS.',
    themeLabel: 'Toggle light / dark theme',
    langLabel: 'Switch language',
    menu: 'Menu',
  },

  id: {
    role: 'Web Developer',
    nav: { work: 'Karya', about: 'Tentang', experience: 'Pengalaman', contact: 'Kontak' },
    hero: [
      { text: 'Saya mengubah ', style: 'light' },
      { text: 'data yang rumit', style: 'bold' },
      { text: ' menjadi ', style: 'light' },
      { text: 'website dan dasbor', style: 'bold' },
      { text: ' yang ', style: 'light' },
      { text: 'benar-benar terpakai', style: 'italic' },
    ],
    servicesLabel: 'Layanan',
    services: [
      'Pembuatan Website',
      'Landing Page',
      'Dasbor & Visualisasi Data',
      'Otomasi Data',
      'WordPress',
      'Pemeliharaan Website',
    ],
    scroll: 'Gulir',
    sections: {
      work: 'Karya Pilihan',
      about: 'Tentang',
      experience: 'Pengalaman',
      contact: 'Kontak',
    },
    workTitle: ['Project yang saya ', 'banggakan', ''],
    demo: 'Lihat demo',
    source: 'Kode sumber',
    restricted: 'Akses terbatas',
    aboutText: [
      'Perjalanan karier saya tidak lurus. Saya pernah bekerja sebagai barista, event organizer, dan bekerja di kantor selama empat tahun. Setiap pekerjaan itu mengajarkan sesuatu yang masih membentuk cara saya bekerja: melayani orang, menangani detail di bawah tekanan, dan menjaga agar semuanya tetap berjalan lancar.',
      'Kini saya bekerja di BMKG (Badan Meteorologi, Klimatologi, dan Geofisika) sebagai pengamat meteorologi dan geofisika, sekaligus membangun dan merawat website serta alat data yang dipakai tim. Gabungan pengamatan lapangan dan pengembangan web itulah yang saya bawa untuk klien freelance: saya memahami data, dan saya membuatnya mudah dipakai.',
    ],
    skillsLabel: 'Teknologi yang saya gunakan',
    contactTitle: ['Mari bekerja ', 'sama'],
    contactText: 'Punya rencana project? Biasanya saya membalas dalam 24 jam.',
    emailMe: 'Kirim email',
    whatsapp: 'WhatsApp',
    downloadCv: 'Unduh CV',
    footer: 'Dibuat dengan React & Tailwind CSS.',
    themeLabel: 'Ganti tema terang / gelap',
    langLabel: 'Ganti bahasa',
    menu: 'Menu',
  },
}