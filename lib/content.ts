/**
 * Semua teks & data website ada di file ini.
 * Cukup edit di sini, komponen otomatis ikut berubah.
 * Bagian bertanda "GANTI" / "CONTOH" wajib kamu sesuaikan dengan data asli.
 */

export const site = {
  name: "Fcode.Dev",
  short: "Fcode",
  whatsapp: "6288297758043",
  email: "fcode.std@gmail.com",
  github: "https://github.com/fcodestd-io",
  location: "Indonesia",
};

export function waLink(
  msg = "Halo Fcode.Dev, saya ingin diskusi membuat website/web app.",
) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;
}

export const nav = [
  { href: "#layanan", label: "Layanan" },
  { href: "#project", label: "Project" },
  { href: "#harga", label: "Harga" },
  { href: "#testimoni", label: "Testimoni" },
  { href: "#faq", label: "FAQ" },
];

export const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Astro",
  "SvelteKit",
  "Tanstack Start",
  "WebSocket",
  "Shadcn UI",
];

export const services = [
  {
    no: "01",
    title: "Landing Page & Company Profile",
    desc: "Wajah digital bisnis kamu: cepat dibuka, enak dilihat, dan siap menjaring pelanggan lewat WhatsApp atau form.",
  },
  {
    no: "02",
    title: "Web App & Dashboard Custom",
    desc: "Sistem internal sesuai alur kerja kamu: login multi-role, database, laporan, sampai ekspor data.",
  },
  {
    no: "03",
    title: "Sistem Kasir, Stok & Inventory",
    desc: "POS dan manajemen stok untuk toko, F&B, atau apotek, dari pencatatan transaksi sampai laporan harian.",
  },
  {
    no: "04",
    title: "Integrasi, Bot & Otomasi",
    desc: "Hubungkan aplikasi dengan API, webhook, dan bot supaya pekerjaan berulang berjalan sendiri.",
  },
];

export const process = [
  { step: "Diskusi", note: "Kebutuhan & target" },
  { step: "Desain", note: "Tampilan disepakati" },
  { step: "Coding", note: "Dibangun bertahap" },
  { step: "Deploy", note: "Online + serah terima" },
];

export const projects: {
  title: string;
  type: string;
  desc: string;
  tags: string[];
  image: string;
  href: string;
}[] = [
  {
    title: "POS Toko Buah",
    type: "Web App · Fruit Store",
    desc: "Website dan sistem operasional toko buah, mulai dari po gudang, surat jalan supplier, transfer gudang ke toko, dan transakasi penjualan kasir.",
    tags: ["POS", "Procurenment", "Logistic"],
    image: "/images/projects/abs.jpeg",
    href: "https://alambuahsegar.com",
  },
  {
    title: "Kesiswaan dan Manajemen Absensi",
    type: "Web App · Sekolah",
    desc: "Sistem untuk mengelola poin, kedisiplinan siswa serta absensi siswa dan absensi guru.",
    tags: ["Sistem Sekolah", "Real Time", "Rekap Bulanan"],
    image: "/images/projects/kesiswaan.png",
    href: "https://student-affairs-indol.vercel.app/",
  },
  {
    title: "Hotel Booking & Reservation",
    type: "Web App · Booking",
    desc: "Website booking room hotel dengan date picker, validasi tanggal, login google, dashboard, dan integrasi payment gateway.",
    tags: ["Website & Dashboard", "Google Auth", "Payment Gateway"],
    image: "/images/projects/aurelia.png",
    href: "https://hotel-booking-aureliagrand.vercel.app/",
  },
  {
    title: "Library Management System",
    type: "Web App · Borrowing",
    desc: "Sistem manajemen perpustakaan swasta, mulai dari mengelola buku & copy, ruangan & rak lokasi buku, sistem peminjaman dan pengembalian, data peminjam, laporan arus kas, hingga denda keterlambatan/buku rusak.",
    tags: ["Internal System", "Library Management", "Borrow & Return"],
    image: "/images/projects/arunika.png",
    href: "https://library-management-system-beta-puce.vercel.app/",
  },
  {
    title: "Inventory Inbound & Outbound",
    type: "Web App · Stock Flow",
    desc: "Sistem Inventory brand fashion dengan barcode, meliputi barang masuk, barang keluar, barang retur, hingga stock opname, yang setiap pergerakan nya tercatat di stock ledger.",
    tags: ["Dashboard", "Stock Flow", "Inventory"],
    image: "/images/projects/azkadiena.png",
    href: "https://appazkadiena.vercel.app/",
  },
];

export const plans: {
  name: string;
  price: string;
  pricePrefix?: string;
  note: string;
  featured?: boolean;
  features: string[];
}[] = [
  {
    name: "Landing",
    price: "500k",
    pricePrefix: "mulai Rp",
    note: "Satu halaman yang fokus menjual.",
    features: [
      "1 halaman, desain custom",
      "Responsif HP, tablet, desktop",
      "Tombol WhatsApp & form kontak",
      "SEO dasar + setup domain",
      "1x revisi",
      "Estimasi 3–5 hari",
    ],
  },
  {
    name: "Bisnis",
    price: "1,5 jt",
    pricePrefix: "mulai Rp",
    note: "Website lengkap untuk brand & UMKM.",
    features: [
      "Hingga 6 halaman",
      "Animasi halus & performa dioptimasi",
      "Konten mudah diubah",
      "SEO + analytics",
      "3x revisi",
      "Estimasi 1–2 minggu",
    ],
  },
  {
    name: "Web App",
    price: "Custom",
    pricePrefix: "harga",
    note: "Aplikasi custom sesuai alur kerja.",
    featured: true,
    features: [
      "Login & hak akses multi-role",
      "Dashboard, database, CRUD",
      "Laporan & ekspor data",
      "Integrasi API / webhook / bot",
      "Dokumentasi & pelatihan singkat",
      "Support 30 hari setelah rilis",
    ],
  },
];

// CONTOH: ganti dengan testimoni klien asli sebelum dipublikasikan.
export const testimonials = [
  {
    quote:
      "Prosesnya jelas dari awal. Hasilnya rapi, dan karyawan baru langsung paham cara pakainya tanpa training lama.",
    name: "Rina Maharani",
    role: "Pemilik Toko Retail",
  },
  {
    quote:
      "Revisi ditanggapi cepat dan komunikatif. Websitenya terasa profesional dan kencang dibuka di HP.",
    name: "Bima Aditya",
    role: "Founder Startup Kuliner",
  },
  {
    quote:
      "Alur stok dan shift kami akhirnya masuk ke satu sistem. Laporan yang dulu makan waktu kini tinggal klik.",
    name: "Dewi Lestari",
    role: "Apoteker Pengelola",
  },
];

// CONTOH: sesuaikan dengan kebijakan kerja kamu.
export const faqs = [
  {
    q: "Berapa lama pengerjaan website atau web app?",
    a: "Landing page biasanya 3–5 hari, website bisnis 1–2 minggu, dan web app custom 3–8 minggu tergantung fitur. Estimasi pasti kami berikan setelah diskusi kebutuhan.",
  },
  {
    q: "Apakah hasilnya responsif dan nyaman di HP?",
    a: "Ya. Semua project dirancang mobile-first, lalu disesuaikan untuk tablet dan desktop, dan diuji di berbagai ukuran layar.",
  },
  {
    q: "Berapa kali saya bisa revisi?",
    a: "Jumlah revisi tertera di tiap paket. Revisi kecil seperti teks atau warna ditangani cepat, sedangkan penambahan fitur baru dihitung terpisah.",
  },
  {
    q: "Apakah sudah termasuk domain dan hosting?",
    a: "Kami bantu setup dan deploy sampai online. Biaya domain dan hosting dibayar langsung ke penyedia layanan atas nama kamu, sehingga kamu tetap pemilik penuh.",
  },
  {
    q: "Bagaimana sistem pembayarannya?",
    a: "Umumnya DP di awal, lalu pelunasan setelah hasil disetujui dan sebelum serah terima. Untuk proyek besar, pembayaran bisa dibagi per tahap.",
  },
  {
    q: "Apakah ada support setelah website rilis?",
    a: "Ada. Paket Web App termasuk support 30 hari, dan kamu tetap bisa meminta perawatan atau pengembangan lanjutan kapan saja.",
  },
];
