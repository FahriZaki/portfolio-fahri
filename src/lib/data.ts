export const profile = {
  name: "Fahri Zaki Mubarok",
  role: "Full Stack Mobile Developer",
  location: "Jakarta Barat, DKI Jakarta",
  phone: "+62 859-3950-2444",
  email: "fhrizaki@gmail.com",
  linkedin: "LinkedIn-Fahri-Zaki",
  linkedinUrl: "https://www.linkedin.com/in/fahri-zaki",
  summary:
    "Lulusan Teknik Informatika Universitas Gunadarma dengan IPK 3.88, fokus di Full Stack Mobile Development. Membangun aplikasi mobile dengan Flutter dan Kotlin, serta full stack website dengan Next.js, Vue.js, dan Golang — mulai dari perancangan UI/UX, backend, database, hingga deployment. Terbiasa mengembangkan sistem monitoring, dashboard performa, dan live tracker untuk kebutuhan perusahaan.",
};

export const stats = [
  { label: "IPK", value: "3.88", suffix: "/4.00" },
  { label: "Aplikasi live production", value: "4", suffix: "+" },
  { label: "Tahun pengalaman", value: "1", suffix: "+" },
];

export const experiences = [
  {
    company: "PT SCBD Artha Skyline",
    role: "Full Stack Web Developer",
    period: "April 2026 — Sekarang",
    status: "active",
    points: [
      "Mengembangkan dan memelihara aplikasi web dari sisi front-end maupun back-end, membuat tampilan yang responsif, interaktif, dan user-friendly.",
      "Mengelola database, server, serta integrasi API untuk mendukung performa dan stabilitas sistem — termasuk testing, debugging, dan troubleshooting.",
      "Berkolaborasi lintas tim dalam pengembangan, implementasi, dan maintenance sistem, serta peningkatan performa aplikasi secara berkala.",
    ],
  },
  {
    company: "PT Bank Muamalat Indonesia Tbk — Muamalat Tower",
    role: "Full Stack Mobile Developer",
    period: "Agustus 2025 — April 2026",
    status: "done",
    points: [
      "Bertanggung jawab penuh membangun dua aplikasi mobile full-stack berbasis Flutter, dari UI/UX, frontend, hingga database server (MySQL / phpMyAdmin).",
      "Membangun Sales Live Tracker — aplikasi real-time yang memantau aktivitas dan kinerja tim sales untuk mendukung keputusan manajemen berbasis data.",
      "Membangun Dashboard Performance — menampilkan performa cabang, kinerja pegawai, dan aktivitas harian secara live dan interaktif.",
    ],
  },
  {
    company: "PT Digitec Multi Solusi — Remote",
    role: "Full Stack Mobile Developer & IT Network Engineer",
    period: "Desember 2025 — Sekarang",
    status: "active",
    points: [
      "Membangun aplikasi Plan Do Check Activity (PDCA) dengan Flutter & PHP untuk monitoring absensi, aktivitas kunjungan nasabah, dan live tracker Google Maps.",
      "Melakukan onsite deployment & konfigurasi perangkat jaringan (BR1 Router & MRX5) di RS Mitra Keluarga Kelapa Gading, proyek bersama Siemens & Magnifi Machines (Malaysia).",
      "Menguji kualitas jaringan operator, menentukan lokasi optimal pemasangan router berdasarkan kekuatan sinyal, dan menyusun dokumentasi teknis.",
    ],
  },
  {
    company: "Bangkit Academy 2024 — Google, GoTo, Traveloka",
    role: "Peserta, Android Learning Path",
    period: "Februari — Juni 2024",
    status: "done",
    points: [
      "Terpilih sebagai peserta program Kampus Merdeka pada learning path Android Development.",
      "Menjadi Project Manager pada Capstone Project ArtSphere — aplikasi pendeteksi jenis batik berbasis Android, mengatur pembagian tugas, koordinasi tim, dan timeline.",
      "Berkontribusi langsung membangun aplikasi dengan Kotlin, memastikan tampilan responsif dan user-friendly.",
    ],
  },
];

export const projects = [
  {
    name: "Sales Live Tracker",
    description:
      "Aplikasi Flutter real-time yang memantau lokasi dan aktivitas tim sales di lapangan, membantu manajemen mengambil keputusan cepat berbasis data.",
    tags: ["Flutter", "MySQL", "Live Tracking", "REST API"],
    kind: "Kerja — Bank Muamalat",
  },
  {
    name: "Dashboard Performance",
    description:
      "Dashboard interaktif yang menampilkan performa cabang bank, kinerja pegawai, dan aktivitas harian secara live.",
    tags: ["Flutter", "Dashboard", "phpMyAdmin"],
    kind: "Kerja — Bank Muamalat",
  },
  {
    name: "Plan Do Check Activity (PDCA)",
    description:
      "Aplikasi monitoring absensi dan kunjungan nasabah dengan live tracker Google Maps serta pemantauan performa pengguna.",
    tags: ["Flutter", "PHP", "Google Maps API"],
    kind: "Kerja — Digitec Multi Solusi",
  },
  {
    name: "ArtSphere",
    description:
      "Aplikasi Android pendeteksi jenis-jenis batik Indonesia, dikembangkan sebagai capstone project Bangkit Academy dengan peran Project Manager.",
    tags: ["Kotlin", "Machine Learning", "UI/UX"],
    kind: "Bangkit Academy",
  },
  {
    name: "Pendeteksi Penyakit Daun Padi",
    description:
      "Website berbasis Python untuk mendeteksi penyakit pada daun padi secara digital, lengkap dengan perpustakaan informasi edukatif.",
    tags: ["Python", "Web"],
    kind: "Project",
  },
  {
    name: "Inventory & Kasir UMKM",
    description:
      "Aplikasi inventory dan kasir berbasis Python untuk pengelolaan stok barang, transaksi, dan laporan penjualan UMKM.",
    tags: ["Python", "POS System"],
    kind: "Project",
  },
  {
    name: "Jasa Photographer",
    description:
      "Website jasa fotografi dengan PHP dan MySQL — fitur CRUD untuk data layanan, galeri, dan pemesanan.",
    tags: ["PHP", "MySQL", "CRUD"],
    kind: "Project",
  },
  {
    name: "Online Photobooth",
    description:
      "Website photobooth online dengan tampilan interaktif dan responsif menggunakan HTML, CSS, dan JavaScript.",
    tags: ["HTML", "CSS", "JavaScript"],
    kind: "Project",
  },
];

export const skillGroups = [
  {
    label: "Mobile & Frontend",
    skills: [
      { name: "Flutter / Dart", level: 92 },
      { name: "Kotlin", level: 80 },
      { name: "Next.js / Vue.js", level: 85 },
      { name: "HTML / CSS / JavaScript", level: 85 },
    ],
  },
  {
    label: "Backend & Data",
    skills: [
      { name: "Golang", level: 75 },
      { name: "PHP", level: 78 },
      { name: "MySQL / phpMyAdmin", level: 85 },
      { name: "REST API & Firebase", level: 82 },
    ],
  },
  {
    label: "Tools & Cara Kerja",
    skills: [
      { name: "Git & Deployment", level: 85 },
      { name: "Desain UI/UX", level: 80 },
      { name: "Network Engineering (BR1 / MRX5)", level: 70 },
    ],
  },
];

export const softSkills = [
  "Pemecahan Masalah",
  "Komunikasi",
  "Kerja Sama Tim",
  "Manajemen Waktu",
  "Berpikir Kritis",
  "Cepat Belajar",
  "Adaptif",
  "Kepemimpinan",
  "Kolaborasi",
];

export const education = {
  school: "Universitas Gunadarma",
  period: "2021 — 2025",
  degree: "Sarjana Teknik Informatika — IPK 3.88/4.00",
  note: "Program MSIB Studi Independen Kampus Merdeka — Bangkit Academy 2024 by Google, GoTo, Traveloka (Android Learning Path).",
};

export const certificates = [
  "Sertifikasi BNSP — Junior Web Programming",
  "Sertifikat Training Pegawai Bank Muamalat",
  "Sertifikat Bangkit Academy — Android Mobile Developer Learning Path",
];
