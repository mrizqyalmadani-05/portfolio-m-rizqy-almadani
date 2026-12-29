// Diary harian selama PKL, urut dari yang terbaru.
// Sumber: ekspor chat grup magang; diary atas nama Rizqy dan diary
// tanpa nama (pekerjaan berdua) saja, diary Sofyan tidak dicantumkan.
// Tambahkan diary baru di paling atas daftar ini.
export const diaryPkl = [
  {
    date: 'Senin, 28 Desember 2026',
    items: [
      "Merapikan detail tim dan edit tim DuluInnovation, menghapus badge versi form, menyembunyikan Logo Tim, mengganti Dokumen Teknis menjadi Dokumen, dan menghapus simpan paksa di edit tim",
      "Mengganti label Pertanyaan Teks Terbuka menjadi Jawaban Teks Pendek di create form",
      "Membuat batas ukuran file upload form pendaftaran mengikuti pilihan admin, file yang melebihi batas tidak bisa dikirim",
      "Mengganti label tipe file upload menjadi PDF, Word agar mudah dibaca peserta",
      "Membuat dropdown program di halaman form DuluInnovation, lengkap dengan Buat Program Baru, dan pesan jika form program belum dibuat",
      "Memperbaiki logo universitas finalis yang tidak ditemukan dan membuat finalis bisa ditambahkan walaupun timnya hanya satu",
    ],
  },
  {
    date: 'Selasa, 22 Desember 2026',
    items: [
      "Create form DuluInnovation",
    ],
  },
  {
    date: 'Senin, 21 Desember 2026',
    items: [
      "TrulyHealing: setup repository",
      "TrulyHealing: implementasi halaman beranda",
      "duluin.com: SMTP",
      "duluin.com: page slug",
      "duluin.com: kolom kategori sudah dua kolom ID & EN",
      "duluin.com: tag sudah bisa langsung ditambahkan di create artikel",
    ],
  },
  {
    date: 'Kamis, 17 Desember 2026',
    items: [
      "Menambahkan submenu program, tim , dan finalis di menu DuluInnovation",
      "Show hasil revisi",
    ],
  },
  {
    date: 'Rabu, 16 Desember 2026',
    items: [
      "Halaman ditambah slug",
      "Settingan aktifin buat di landingpage",
    ],
  },
  {
    date: 'Selasa, 15 Desember 2026',
    items: [
      "Show hasil migrasi Website Duluin",
      "Yang sudah di Revisi Dashboard: tambahin ukuran gambar di upload gambar",
      "Yang sudah di Revisi Dashboard: button artikel tambah. kembali, save to draft, sama publish. hapus simpan",
      "Yang sudah di Revisi Dashboard: ENG wajib diisi saat tambah kategori",
      "Yang sudah di Revisi Dashboard: urutan du klien gaboleh sama",
      "Yang sudah di Revisi Dashboard: push notif take out",
      "Yang sudah di Revisi Dashboard: di bagian permission tambahin hide per kategori",
      "Yang sudah di Revisi Dashboard: tambahkan kategori bisa langsung di dropdown, disimpan button tambahnya di paling bawah list kategori",
      "Yang sudah di Revisi Dashboard: button halaman sama kaya artikel",
    ],
  },
  {
    date: 'Senin, 14 Desember 2026',
    items: [
      "Verifikasi + Testing sisa endpoint yang belum",
      "Monitoring dari sekolah ke perusahaan",
    ],
  },
  {
    date: 'Jumat, 11 Desember 2026',
    items: [
      "Verifikasi + testing Endpoint hasil migrasi",
    ],
  },
  {
    date: 'Kamis, 10 Desember 2026',
    items: [
      "Selesai endpoint bagian wbs, karir, magang, DuluInnovation",
    ],
  },
  {
    date: 'Rabu, 9 Desember 2026',
    items: [
      "Publik: /api/health, /api/app-version, /api/stats/summary, /api/articles*, /api/pages/[slug], /api/promo*, /api/promo-categories, /api/partners, /api/auth/, /api/user, /api/submit-collaboration, /api/chatbot/, /api/public/uploads/*.",
      "Dashboard CMS: artikel, promo, pages, banner, partner, kategori, tag, promo-category, notifikasi, overview, upload gambar, file privat.",
      "Akses/RBAC: user, role, permission, permission-category, activity log, profile, settings.",
      "Satu Sync: health, categories, articles GET, articles PUT/DELETE.",
    ],
  },
  {
    date: 'Selasa, 8 Desember 2026',
    items: [
      "Convert image format jpg to webp",
      "Migrasi endpoint Laravel ke Next.js: menyusun mapping 164 endpoint dan alur penerapan bertahap (Strangler Fig)",
      "Migrasi endpoint: fondasi backend selesai (Prisma MySQL, Zod, JWT HttpOnly, RBAC Spatie, dual-zone storage, security guard, fallback ke Laravel, Docker Node 22) dan 3 endpoint dasar (health, public/uploads, dashboard/files)",
      "Migrasi endpoint tahap 1: 34 dari 41 endpoint selesai, meliputi Auth, Dashboard Summary & Overview, Upload Image, Manajemen Users, Roles, Permissions, dan Kategori",
      "Verifikasi migrasi endpoint: 235 automated test lulus, TypeScript & ESLint file baru 0 error, build sukses",
    ],
  },
  {
    date: 'Senin, 7 Desember 2026',
    items: [
      "Mengganti foto hero layanan dan lowongan yang blur ke aset baru di images/hero-layanan",
      "Memperbaiki format date time di input form jadi dd/mm/yyyy",
    ],
  },
  {
    date: 'Jumat, 4 Desember 2026',
    items: [
      "List yang sudah selesai perbaikan landing page mda",
      "Update asset landingpage",
    ],
  },
  {
    date: 'Kamis, 3 Desember 2026',
    items: [
      "List yang sudah selesai perbaikan landing page mda",
      "Update CTA per-layanan, link ke wa dengan text template",
      "Update lokasi di footer",
    ],
  },
  {
    date: 'Rabu, 2 Desember 2026',
    items: [
      "List yang sudah selesai perbaikan landing page mda",
      "Improve layanan section versi mobile",
    ],
  },
  {
    date: 'Selasa, 1 Desember 2026',
    items: [
      "List yang sudah selesai perbaikan landing page mda",
      "Section layanan versi mobile, udah ngga saling tumpuk",
      "Fix type data dan type input di form konsultasi dan lamaran",
    ],
  },
  {
    date: 'Senin, 30 November 2026',
    items: [
      "List yang sudah selesai perbaikan landing page mda",
      "Button \"konsultasikan kebutuhan\" di cta",
      "Icon kategori di artikel",
      "Footer bagian instagram",
      "Validasi email dan nomor telepon baru muncul ketika pengguna klik submit form. harusnya selesai mengisi > format langsung dicek. kalo tidak sesuai, error state langsung muncul",
      "Offside arrow icon button di layanan",
    ],
  },
  {
    date: 'Kamis, 26 November 2026',
    items: [
      "Menjelaskan hasil landing page versi mobile dan integrasi CMS",
      "Integrasi sudah selesai",
    ],
  },
  {
    date: 'Rabu, 25 November 2026',
    items: [
      "Integrasi hari ini selesai bagian loker, blog, dan company profil",
      "Section layanan di beranda versi mobile scrollingnya sudah dibuat animasi",
      "Penyesuaian frame image di cta",
      "Slider artikel diberanda sudah menyesuaikan dengan di blog",
    ],
  },
  {
    date: 'Selasa, 24 November 2026',
    items: [
      "CMS banner sudah berhasil di integrasi ke Hero banner",
      "CMS loker sudah terintegrasi ke /karir, tinggal penyesuaian di form CMS",
      "Beranda, layanan, karir, dan blog di mobile sudah sesuai dengan desain figma",
      "Blog versi mobile, search bar dan kategori sudah sticky",
      "Beranda di keunggulan kami, 3 section paling bawah Framenya sudah sejajar",
    ],
  },
  {
    date: 'Senin, 23 November 2026',
    items: [
      "Mengerjakan responsif landing page",
    ],
  },
  {
    date: 'Jumat, 20 November 2026',
    items: [
      "Landing page selesai, tinggal animasi pada setiap pagenya",
    ],
  },
  {
    date: 'Kamis, 19 November 2026',
    items: [
      "Kita melanjutkan mengerjakan landing page",
      "Task yang kita kerjakan hari ini adalah beranda, tentang kami, detail blog",
    ],
  },
  {
    date: 'Rabu, 18 November 2026',
    items: [
      "Tugas kita Hari ini untuk mengerjakan landing page web mda partner",
    ],
  },
  {
    date: 'Selasa, 17 November 2026',
    items: [
      "Kita melanjutkan menganalisis produk dari PT Duluin",
      "Penjelasan lebih detail mengenai keseluruhan produk serta fitur yang disediakan Duluin Group oleh KA Rafli",
    ],
  },
  {
    date: 'Senin, 16 November 2026',
    items: [
      "Hari pertama diawali dengan on boarding PT Duluin",
      "Disini ada kebiasaan disetiap hari Senin wajib menggunakan bahasa inggris",
      "Dan kita juga dikenalkan bagaimana nanti kita mulai absen, memakai aplikasi workin by Duluin",
      "Saya dibimbing oleh pak agus dan pak Rafli selama 6 bulan PKL",
      "Dan saya diperkenalkan kepada pak Ardi sebagai direktur",
      "Hari pertama tugas kita adalah menganalisis produk produk dari PT duluin",
    ],
  },
]
