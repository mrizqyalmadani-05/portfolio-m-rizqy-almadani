export const GITHUB_PROFILE = 'https://github.com/mrizqyalmadani-05'

export type Project = {
  slug: string
  title: string
  type: string
  year: string
  image: string
  className: string
  description: string
  /** Nama repositori GitHub yang menjadi sumber detail karya ini. */
  repo: string
  /** Bahasa utama repositori menurut GitHub. */
  language: string
  status: string
  overview: string
  features: string[]
  techStack: string[]
  liveUrl?: string
  liveLabel?: string
}

export function repoUrl(project: Project) {
  return `${GITHUB_PROFILE}/${project.repo}`
}

export const projects: Project[] = [
  {
    slug: 'converter-image-free',
    title: 'Converter Image Free',
    type: 'Tools',
    year: '2026',
    image: '/converter-image.png',
    className: 'project-image-blue',
    description: 'Utilitas untuk mengonversi gambar ke berbagai format.',
    repo: 'Converter-Image',
    language: 'Python',
    status: 'Tersedia versi web & Windows',
    overview:
      'Aplikasi sederhana untuk mengonversi gambar antarformat, mengubah ukuran, dan memproses banyak file sekaligus. Tersedia sebagai aplikasi desktop Windows (GUI dan CLI) serta versi web yang berjalan sepenuhnya di browser, sehingga gambar tidak pernah diunggah ke server.',
    features: [
      'Konversi antarformat JPG, PNG, WebP, BMP, GIF, TIFF, dan ICO',
      'Dukungan input HEIC/HEIF (foto iPhone) di versi web',
      'Pengaturan kualitas kompresi untuk format JPG dan WebP',
      'Resize gambar dengan mempertahankan rasio aspek',
      'Konversi batch banyak file sekaligus, lengkap dengan progres dan ringkasan hasil',
      'Drag & drop file dan pilihan folder output sendiri',
      'Versi Windows .exe siap pakai (GUI dan CLI) di halaman Releases',
      'Unduh semua hasil konversi web sebagai ZIP',
    ],
    techStack: ['Python', 'Pillow', 'Tkinter', 'Canvas API', 'JavaScript'],
    liveUrl: 'https://mrizqyalmadani-05.github.io/Converter-Image/',
    liveLabel: 'Coba versi web',
  },
  {
    slug: 'flary',
    title: 'FLARY',
    type: 'Web App',
    year: '2026',
    image: '/flary.png',
    className: 'project-image-blue',
    description: 'Aplikasi perpustakaan digital untuk mengelola koleksi dan peminjaman buku.',
    repo: 'FLARY',
    language: 'Blade',
    status: 'Pengembangan awal',
    overview:
      'FLARY dirancang sebagai aplikasi perpustakaan digital. Repositorinya saat ini berisi fondasi awal berbasis Laravel — struktur proyek, routing, dan migrasi database dasar — yang menjadi pijakan untuk fitur pengelolaan koleksi dan peminjaman buku berikutnya.',
    features: [
      'Fondasi aplikasi web berbasis Laravel dengan template Blade',
      'Routing web dan struktur proyek MVC bawaan Laravel',
      'Migrasi database dasar (pengguna, cache, dan antrean pekerjaan)',
      'Aset frontend dibangun dengan Vite',
    ],
    techStack: ['Laravel', 'PHP', 'Blade', 'Vite'],
  },
  {
    slug: 'peminjaman-alat',
    title: 'PEMINJAMAN ALAT',
    type: 'API',
    year: '2026',
    image: '/peminjaman-alat.png',
    className: 'project-image-orange',
    description: 'API backend untuk kebutuhan uji kompetensi.',
    repo: '01.API-UJIKOM',
    language: 'Blade',
    status: 'Proyek uji kompetensi',
    overview:
      'Sistem peminjaman alat berbasis Laravel yang dibangun untuk uji kompetensi. Selain antarmuka web untuk tiga peran pengguna, proyek ini menyediakan REST API dengan autentikasi token Sanctum, sehingga data alat, peminjaman, dan pengembalian bisa diakses dari aplikasi lain.',
    features: [
      'Tiga peran pengguna: admin, petugas, dan peminjam, masing-masing dengan dashboard sendiri',
      'Katalog alat dengan kategori, stok, dan gambar alat',
      'Alur peminjaman dan pengembalian, termasuk riwayat dan pemantauan oleh petugas',
      'REST API dengan autentikasi Laravel Sanctum (register, login, profil, logout)',
      'Laporan peminjaman yang bisa dicetak menjadi PDF',
      'Log aktivitas untuk mencatat perubahan data penting',
      'Observer untuk menjaga status peminjaman dan pengembalian tetap konsisten',
    ],
    techStack: ['Laravel 12', 'PHP', 'Blade', 'Laravel Sanctum', 'DomPDF', 'MySQL'],
  },
  {
    slug: 'warteg-pesan-online',
    title: 'WARTEG PESAN ONLINE',
    type: 'Web App',
    year: '2026',
    image: '/warteg.png',
    className: 'project-image-orange',
    description: 'Web menu warteg dengan pencarian, filter kategori, dan kalkulator pesanan.',
    repo: 'warteg-website',
    language: 'TypeScript',
    status: 'Prototipe web',
    overview:
      'Website warteg untuk melihat menu hari ini dan memperkirakan total belanja sebelum memesan. Pengunjung bisa mencari menu, menyaring berdasarkan kategori, lalu menambahkan item ke kalkulator harga untuk mengatur budget makan harian.',
    features: [
      'Daftar menu dengan foto, harga rupiah, dan penanda tersedia atau habis',
      'Pencarian menu berdasarkan nama',
      'Filter menu berdasarkan kategori',
      'Kalkulator pesanan: atur jumlah tiap menu dan lihat total secara langsung',
      'Tombol pesan untuk pickup dan reset pilihan',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    slug: 'snapdoc',
    title: 'snapdoc',
    type: 'App Android',
    year: '2026',
    image: '/snapdoc.jpeg',
    className: 'project-image-orange',
    description: 'Pindai dokumen jadi PDF dengan cepat. Gratis, tanpa iklan, tanpa akun.',
    repo: 'snapdoc',
    language: 'Kotlin',
    status: 'Aplikasi Android',
    overview:
      'Aplikasi pemindai dokumen Android: kamera, crop perspektif, filter, lalu ekspor ke PDF atau JPG yang tersimpan lokal dan bisa dibagikan. Semuanya berjalan di perangkat — gratis, tanpa iklan, tanpa akun, dan tanpa server.',
    features: [
      'Dua mode pindai: otomatis dengan ML Kit Document Scanner, atau manual dengan mengatur 4 sudut',
      'Impor banyak foto dari galeri lewat Photo Picker sistem',
      'Editor halaman: rotasi, crop ulang, 4 filter, dan tanda tangan gambar yang bisa digeser serta diubah ukurannya',
      'Dokumen multi-halaman dengan ekspor PDF A4 dan berbagi PDF/JPG',
      'Pencarian judul dan isi OCR, pengurutan, ganti nama, dan hapus dokumen',
      'OCR Latin on-device yang berfungsi offline',
      'Bahasa Indonesia dan Inggris, tema terang dan gelap',
      'Privasi terjaga: tanpa SDK iklan/analitik dan tanpa panggilan jaringan',
    ],
    techStack: ['Kotlin', 'Jetpack Compose', 'CameraX', 'Room', 'Hilt', 'ML Kit', 'DataStore'],
  },
  {
    slug: 'wifi-qr-scanner',
    title: 'WiFi QR Scanner',
    type: 'App Android',
    year: '2026',
    image: '/Wifi Qr Scanner.jpeg',
    className: 'project-image-orange',
    description: 'Membuat QR code WiFi dari data yang Anda masukkan. untuk android 9 ke bawah.',
    repo: 'WiFi-QR-Scanner',
    language: 'Kotlin',
    status: 'Aplikasi Android 5.0–9.0',
    overview:
      'Aplikasi Android native untuk perangkat Android 5.0–9.0 yang membantu melihat jaringan WiFi di sekitar dan membuat QR code WiFi dari SSID dan password yang dimasukkan. QR hanya ditampilkan di layar dan tidak disimpan ke galeri, agar password tidak tertinggal di perangkat.',
    features: [
      'Scanner WiFi: SSID tersambung, perkiraan sinyal, jenis keamanan, IP lokal, dan daftar jaringan sekitar',
      'Generator QR WiFi dari SSID, password, dan jenis keamanan yang diketik pengguna',
      'Password tersembunyi sampai pengguna memverifikasi kunci layar (PIN, pola, atau sandi)',
      'QR tidak disimpan ke file dan layar dicegah untuk screenshot saat password terlihat',
      'Escape karakter khusus pada format QR WiFi agar SSID dan password terbaca benar',
    ],
    techStack: ['Kotlin', 'Jetpack Compose', 'Android WiFi API'],
  },
  {
    slug: 'form-library-nextjs',
    title: 'Form Library Next.js',
    type: 'Library',
    year: '2026',
    image: '/form-library-nextjs.svg',
    className: 'project-image-blue',
    description: 'Membuat formulir pendaftaran dua bahasa dengan bagian dan pertanyaan yang bisa diatur sendiri.',
    repo: 'form-library-nextjs',
    language: 'TypeScript',
    status: 'Prototipe web',
    overview:
      'Aplikasi web untuk menyusun formulir pendaftaran dalam bahasa Inggris dan Indonesia. Formulir dibagi menjadi beberapa bagian, lalu tiap bagian bisa diisi pertanyaan dengan tipe yang berbeda. Sebelum dibagikan, hasilnya bisa dilihat dulu seperti tampilan yang akan diisi peserta. Formulir yang dibuat masih tersimpan di browser dan belum terhubung ke server, jadi jawaban peserta belum tersimpan permanen.',
    features: [
      'Bagian formulir bisa ditambah, dihapus, dan diubah urutannya',
      'Judul, keterangan, dan pertanyaan tersedia dalam bahasa Inggris dan Indonesia',
      'Enam tipe pertanyaan: teks singkat, teks panjang, satu pilihan, banyak pilihan, dropdown, dan unggah file',
      'Pertanyaan bisa ditandai wajib diisi',
      'Pilihan jawaban bisa ditambah dan diubah dalam dua bahasa',
      'Pratinjau formulir seperti yang dilihat peserta, lengkap dengan pemeriksaan isian wajib',
      'Formulir tersimpan otomatis di browser',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
  },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}
