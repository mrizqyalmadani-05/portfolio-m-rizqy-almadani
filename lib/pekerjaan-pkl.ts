export type LangkahKerja = {
  judul: string
  periode: string
  items: string[]
}

export type LaporanPekerjaan = {
  id: string
  proyek: string
  ringkasan: string
  periode: string
  status: string
  namaPekerjaan: string
  waktu: string
  alat: string[]
  bahan: string[]
  langkah: LangkahKerja[]
  masalah: string[]
  pemecahan: string[]
  hasil: string
}

export const laporanPekerjaan: LaporanPekerjaan[] = [
  {
    id: 'duluin',
    proyek: 'Website duluin.com',
    ringkasan:
      'Migrasi endpoint Laravel ke Next.js, dashboard admin, dan form pendaftaran dinamis DuluInnovation.',
    periode: '9–29 Desember 2026',
    status: 'Masih berjalan',
    namaPekerjaan:
      'Frontend Developer — Pengembangan Website duluin.com: migrasi endpoint Laravel ke Next.js, dashboard admin, dan form pendaftaran dinamis DuluInnovation.',
    waktu: '9–29 Desember 2026, dikerjakan bertahap per tugas dan masih berjalan.',
    alat: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Prisma & MySQL', 'Zod', 'Docker', 'Git & GitHub', 'VS Code'],
    bahan: [
      'Kode website duluin.com yang sudah ada.',
      'Endpoint Laravel lama sebagai acuan migrasi.',
      'Data program, tim, dan finalis DuluInnovation.',
      'Catatan tugas dan masukan selama pengerjaan.',
    ],
    langkah: [
      {
        judul: 'Migrasi endpoint Laravel ke Next.js',
        periode: '9 Desember 2026',
        items: [
          'Memindahkan endpoint publik: karir (termasuk proxy HRMS, daftar lowongan, lamaran, dan bagikan lowongan), magang, serta pendaftaran dan dokumen DuluInnovation.',
          'Memindahkan endpoint Speak Up: kategori laporan, pengiriman laporan, pencarian tiket, mutasi laporan dashboard, alur status, pernyataan, analitik, dan CRUD kategori serta subkategori.',
          'Menambahkan skema validasi Zod untuk karir, magang, pelamar, DuluInnovation, dan Speak Up.',
          'Memperluas skema Prisma dan helper domain Speak Up, karir, dan DuluInnovation, termasuk validasi file audio.',
          'Menambahkan layanan notifikasi admin dan email penutupan laporan Speak Up yang sudah disanitasi.',
          'Memperkeras pertahanan XSS pada rich-text Speak Up dan modal lamaran, membatasi ukuran upload dan rich-text, membersihkan file bukti yang tidak terpakai, serta memakai tanggal tiket WIB.',
        ],
      },
      {
        judul: 'Pengaturan situs dan kategori artikel',
        periode: '15 Desember 2026',
        items: [
          'Membuat site settings yang mengatur header, footer, tombol WhatsApp, dan konten kontak di halaman publik, dimuat dari root layout dengan fallback.',
          'Membuat kategori artikel langsung dari form artikel, lengkap dengan helper dan penanganan refresh serta tombol Enter.',
          'Memperbaiki pengosongan tautan sosial dan membatasi embed peta hanya ke Google HTTPS.',
        ],
      },
      {
        judul: 'Dashboard DuluInnovation: finalis, tim, dan program',
        periode: '16–18 Desember 2026',
        items: [
          'Membuat halaman finalis DuluInnovation, submenu sidebar, buat tim, dan hapus tim massal.',
          'Membuat endpoint finalis read-only dan menerapkan site settings ke landing page serta komponen publik.',
          'Membuat skema dan migrasi program, endpoint dashboard program, halaman daftar program, serta form buat dan edit program dengan menu aksi dan mode pilihan.',
          'Mencegah nama program duplikat dengan unique index dan penolakan di API, serta mengizinkan nama program sampai 255 karakter.',
          'Merombak finalis menjadi daftar master-detail dengan kategori dan alur edit baru, mengganti kategori aktif finalis menjadi toggle publish, dan menampilkan finalis terbit di halaman publik.',
          'Menambahkan anggota tim pada pendaftaran, alur logo tim, dan placeholder finalis.',
        ],
      },
      {
        judul: 'Aturan satu program aktif, slug, dan taksonomi',
        periode: '21 Desember 2026',
        items: [
          'Menerapkan aturan satu program aktif: pendaftaran membuka mengikuti program aktif, finalis publik tersaring ke program aktif, judul bagian finalis mengikuti program aktif, dan publish program dari tabel.',
          'Membatasi finalis sesuai jumlah tim terdaftar dan menyimpan dokumen teknis pendaftaran dengan menjaga file bersama.',
          'Mengizinkan admin mengatur slug halaman manual, mewajibkan slug saat buat dan edit halaman, dan menjaga slug terbit dari perubahan sembarangan.',
          'Menambahkan pemilih tag dengan pembuatan tag baru, memisahkan kolom Bahasa ID dan EN pada taksonomi, dan memindahkan dashboard admin ke /dashboard.',
          'Memperbaiki state dropdown navigasi header dan hook penutup dropdown.',
        ],
      },
      {
        judul: 'Form pendaftaran dinamis DuluInnovation',
        periode: '22–23 Desember 2026',
        items: [
          'Membuat skema form peserta, parser skema, builder form, renderer form peserta, dan halaman daftar form.',
          'Membuat form peserta bertahap per Page dengan indikator halaman, halaman pratinjau penuh, dan validasi jawaban terhadap skema.',
          'Menghubungkan form dinamis ke halaman pendaftaran publik dan tombol daftar, termasuk endpoint publiknya.',
          'Membuat tabel pendaftar dengan kolom dinamis mengikuti form program, halaman detail program, persetujuan pendaftar, dan pemindahan pendaftar ke halaman tim.',
          'Membuat edit jawaban dinamis oleh admin, detail tim yang dirender dari form program, jawaban yatim dan riwayat perubahan, serta pemetaan jawaban ke kolom tim lama.',
          'Membuat create team dinamis dengan pemilih program, panah naik dan turun urutan finalis, nomor baris menggantikan ID di tabel, dan menghapus halaman dashboard dokumen teknis.',
          'Menyempurnakan builder: semua pertanyaan jadi kolom tabel, pratinjau jawaban di bawah pertanyaan, modal pilih model pertanyaan, pertanyaan mengikuti tab bahasa halaman, section Page bertumpuk dalam satu frame, dan pengaturan upload dengan checkbox tipe file.',
        ],
      },
      {
        judul: 'Penyempurnaan form, tim, dan finalis',
        periode: '28–29 Desember 2026',
        items: [
          'Memblokir upload melebihi batas dengan pesan yang jelas dan label tipe file yang ramah, serta menghapus pemilih folder dari pengaturan upload.',
          'Membuat judul dan deskripsi opsional saat pendaftaran ditutup, dialog deskripsi penutupan saat program di-unpublish, dan dropdown program di halaman form.',
          'Mengganti tombol Create Program menjadi Create Form dengan pemilih program di dalam modal, dan mengganti label Jawaban Teks Terbuka menjadi Jawaban Teks Pendek.',
          'Merapikan detail tim, halaman tim, aksi edit tim dari menu, dan nomor pertanyaan per Page di builder dan form.',
          'Membuat nama dan logo universitas hanya berasal dari Edit Tim oleh admin, kartu logo universitas di edit tim, dan finalis mengikuti program yang dipilih.',
          'Memperbaiki tabel form agar hanya menampilkan program yang sudah punya form, dan menjaga nama universitas tetap tampil di edit tim serta detail finalis.',
        ],
      },
    ],
    masalah: [
      'Endpoint lama masih di Laravel, perlu dipindah ke Next.js tanpa mengganggu layanan yang berjalan, termasuk keamanan rich-text dan upload laporan Speak Up.',
      'Pengaturan situs seperti header, footer, dan tombol WhatsApp belum bisa diatur dari satu tempat.',
      'Program DuluInnovation bisa duplikat namanya dan lebih dari satu program bisa aktif bersamaan, membingungkan pendaftaran dan finalis.',
      'Form pendaftaran lama masih tetap, tidak bisa berbeda per program.',
      'Nama dan logo universitas finalis belum selalu sama dengan data tim.',
    ],
    pemecahan: [
      'Endpoint dipindah bertahap per domain (karir, magang, DuluInnovation, Speak Up) dengan validasi Zod, skema Prisma, dan pengerasan XSS serta batas upload.',
      'Site settings dibuat terpusat dengan fallback, lalu dipakai header, footer, tombol WhatsApp, dan halaman publik.',
      'Nama program dibuat unik di database dan API, dan aturan satu program aktif diterapkan di pendaftaran, finalis, dan publish.',
      'Form disusun dari skema pertanyaan per program, dirender sama untuk peserta dan admin, dan jawaban lama tetap terbaca lewat pemetaan kolom tim.',
      'Nama dan logo universitas diambil hanya dari data tim yang diisi admin di Edit Tim.',
    ],
    hasil:
      'Website duluin.com berjalan di Next.js dengan endpoint karir, magang, DuluInnovation, dan Speak Up yang sudah termigrasi. Dashboard admin bisa mengatur program, tim, finalis, dan form pendaftaran per program, dan peserta mendaftar lewat form dinamis mengikuti program aktif.',
  },
  {
    id: 'trulyhealing',
    proyek: 'TrulyHealing',
    ringkasan: 'Menyiapkan repository dan membuat halaman beranda mengikuti desain yang sudah ada.',
    periode: '21 Desember 2026',
    status: 'Baru mulai',
    namaPekerjaan: 'Frontend Developer — Penyiapan dan halaman beranda TrulyHealing.',
    waktu: '21 Desember 2026, tahap awal.',
    alat: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Git & GitHub', 'VS Code'],
    bahan: ['Paket proyek dan materi desain TrulyHealing.', 'Aset gambar yang sudah disiapkan.'],
    langkah: [
      {
        judul: 'Setup dan halaman beranda',
        periode: '21 Desember 2026',
        items: [
          'Menyiapkan repository dan struktur proyek TrulyHealing.',
          'Membuat halaman beranda mengikuti desain yang sudah ada.',
          'Menyesuaikan detail tampilan beranda setelah dicek ulang.',
        ],
      },
    ],
    masalah: ['Proyek baru diterima sebagai paket file, belum berbentuk repository yang siap dikerjakan bersama.'],
    pemecahan: ['Repository dan struktur proyek disiapkan lebih dulu, lalu halaman beranda dibangun mengikuti desain yang ada.'],
    hasil: 'Proyek TrulyHealing siap dikembangkan lebih lanjut dan halaman berandanya sudah terbentuk.',
  },
  {
    id: 'mda-partner',
    proyek: 'Landing Page MDA Partner',
    ringkasan:
      'Lima halaman website perusahaan, tampilan HP mengikuti desain Figma, dan interaksi scroll yang stabil.',
    periode: '19–30 November 2026',
    status: 'Selesai',
    namaPekerjaan:
      'Frontend Developer — Pengembangan Landing Page MDA Partner: halaman publik, tampilan mobile, dan interaksi scroll.',
    waktu: '19–30 November 2026.',
    alat: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Figma', 'Git & GitHub', 'VS Code'],
    bahan: [
      'Kode landing page MDA Partner yang sudah ada.',
      'Desain Figma untuk tampilan mobile dan halaman-halamannya.',
      'Aset visual: ikon, logo klien, peta, foto hero, dan gambar artikel.',
      'Data konten lowongan, blog, layanan, dan profil perusahaan dari CMS.',
    ],
    langkah: [
      {
        judul: 'Fondasi halaman Tentang Kami dan Blog',
        periode: '19 November 2026',
        items: [
          'Menyiapkan struktur halaman Tentang Kami beserta design token, layout dasar, data konten, aset gambar, logo klien, peta, dan galeri.',
          'Menambahkan halaman Blog dengan metadata, hero, carousel artikel unggulan, penjelajah artikel, kartu artikel, dan share rail.',
          'Memindahkan komponen dan aset bersama ke lokasi umum agar bisa dipakai ulang, serta memperbarui sitemap.',
        ],
      },
      {
        judul: 'Halaman Karir dan formulir lamaran',
        periode: '20–21 November 2026',
        items: [
          'Menambahkan halaman Karir beserta data lowongan, hero, daftar lowongan, filter, pagination, CTA, dan informasi kemitraan.',
          'Membuat formulir lamaran kerja dengan validasi isian agar tidak ada data kosong atau salah format.',
          'Merapikan komponen bersama, menyatukan CTA mitra yang sebelumnya ditulis terpisah di beberapa halaman, dan menyederhanakan data lowongan.',
        ],
      },
      {
        judul: 'Animasi yang menghormati pengguna',
        periode: '23 November 2026',
        items: [
          'Menambahkan dukungan pengaturan pengguna yang tidak suka banyak gerakan.',
          'Membuat animasi berhenti saat tidak terlihat di layar atau tab tidak aktif, diterapkan pada marquee klien, carousel, galeri, testimoni, dan hero.',
        ],
      },
      {
        judul: 'Tampilan mobile mengikuti desain Figma',
        periode: '27 November 2026',
        items: [
          'Menerapkan layout mobile pada halaman Produk/Layanan, Karir, Tentang Kami, Blog, dan Beranda, termasuk carousel dan accordion mobile.',
          'Menambahkan animasi menu navigasi mobile dan tautan langsung ke kategori layanan dari header dan footer.',
          'Menambahkan route loading bar, tombol WhatsApp melayang, dan ikon form bersama.',
        ],
      },
      {
        judul: 'Interaksi scroll kategori layanan',
        periode: '27 November 2026',
        items: [
          'Membuat laci kategori layanan mobile yang membuka dan menutup mengikuti posisi scroll, dan bisa dibalik arahnya.',
          'Menambahkan dukungan tap dan tautan langsung agar laci kategori tujuan terbuka penuh.',
          'Menstabilkan gerakan laci agar tidak kedip, melompat, atau bergetar saat halaman digeser, lengkap dengan pengujian otomatisnya.',
        ],
      },
      {
        judul: 'Perbaikan bagian Keunggulan Kami',
        periode: '27–30 November 2026',
        items: [
          'Menyelaraskan bagian Keunggulan Kami yang menempel saat scroll agar tidak bertabrakan dengan tombol WhatsApp melayang.',
          'Memusatkan kartu Keunggulan Kami di HP dan melepas pemotongan deskripsinya.',
          'Menghitung posisi kartu dari tinggi kartu itu sendiri, memperhitungkan header tetap dan ruang tombol WhatsApp, agar judul tidak tertutup di layar pendek.',
        ],
      },
    ],
    masalah: [
      'Tampilan mobile belum sesuai desain Figma: elemen berdesakan dan belum ada carousel serta accordion mobile.',
      'Judul dan isi kartu Keunggulan Kami tertutup header tetap dan tombol WhatsApp melayang di layar HP yang pendek.',
      'Menu kategori layanan bergetar dan melompat-lompat saat halaman digeser.',
      'Animasi tetap berjalan meski tidak terlihat dan belum menghormati pengaturan pengguna.',
      'Komponen dan data yang sama ditulis berulang di beberapa halaman sehingga sulit dirawat.',
    ],
    pemecahan: [
      'Layout mobile diterapkan per halaman mengikuti frame Figma, lengkap dengan carousel dan accordion.',
      'Posisi kartu dihitung ulang dari tinggi kartu, header, dan ruang tombol WhatsApp, lalu disinkronkan ulang setelah gambar dan huruf selesai dimuat.',
      'Aturan perpindahan kategori dibuat lebih tenang dengan ambang dan jeda, dan pengukurannya dilakukan sekali per sesi agar tidak berubah di tengah gerakan scroll.',
      'Animasi dibuat berhenti saat tidak terlihat dan mengikuti pengaturan pengguna.',
      'CTA mitra, ikon form, dan data lowongan disatukan menjadi komponen dan data bersama.',
    ],
    hasil:
      'Landing page MDA Partner tampil rapi di mobile dan desktop, interaksi scroll kategori layanannya stabil, animasinya menghormati pengaturan pengguna, dan komponen bersamanya mengurangi duplikasi di semua halaman.',
  },
]
