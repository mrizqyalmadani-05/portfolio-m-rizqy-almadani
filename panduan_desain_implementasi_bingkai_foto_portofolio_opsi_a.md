# Panduan Pembuatan & Gaya Bingkai Foto Portofolio (Opsi A)

Panduan ini dirancang berdasarkan gaya visual **Opsi A**—bingkai kartu minimalis tunggal dengan detail *metadata bar* di bagian bawah—agar menyatu secara alami dengan estetika modern dan bersih pada halaman portofolio **M Rizqy Almadani**.

---

## 1. Karakteristik Gaya Visual (Design Tokens)

Agar bingkai foto terlihat selaras dengan kartu proyek (*Converter Image*, *FLARY*, dll.) dan elemen tipografi di portofolio kamu:

* **Bentuk & Sudut (`Border Radius`):** Kartu luar menggunakan sudut membulat `rounded-2xl` (`16px`), sedangkan area foto di dalamnya menggunakan `rounded-xl` (`12px`) agar tercipta jarak (*padding*) bingkai yang rapi.
* **Garis Tepi & Latar (`Border & Surface`):** Menggunakan latar gelap/netral lembut dengan garis tepi tipis `1px solid` (`border-neutral-200` untuk mode terang, `border-neutral-800` untuk mode gelap).
* **Rasio Aspek Foto (`Aspect Ratio`):** **`4:5`** (potret) agar proporsional saat disandingkan dengan paragraf profil dan daftar *Tech Stack*.
* **Footer Metadata Bar:** Area tipis di bagian bawah bingkai foto untuk menampilkan lokasi (`BANDUNG, ID`), nama, dan indikator status hijau (`AVAILABLE FOR WORK` / `TERSEDIA UNTUK PROYEK`).

---

## 2. Rekomendasi Tata Letak (Section "Tentang Saya")

Gunakan tata letak **2 Kolom (Grid)** pada tampilan desktop dan **1 Kolom (Stack)** pada tampilan ponsel:

```text
+-------------------------------------------------------------------+
|  TENTANG SAYA                                                     |
|                                                                   |
|  +-----------------------+   Saya percaya semua kesulitan pasti   |
|  |                       |   ada kemudahan, jadi mulai saja dulu  |
|  |                       |   dan sempurnakan sambil berjalan.     |
|  |     [ FOTO PROFIL ]   |                                        |
|  |       Rasio 4:5       |   [ Perbanyak Aksi ]                   |
|  |                       |                                        |
|  |-----------------------|   TECH STACK                           |
|  | BANDUNG, ID | ● READY |   [TypeScript] [React/Next.js] [...]   |
|  +-----------------------+                                        |
+-------------------------------------------------------------------+
```

---

## 3. Implementasi Kode Komponen (Tailwind CSS / Next.js)

Berikut adalah kode komponen lengkap untuk **Opsi A** yang mencakup bingkai utama, efek *hover* halus pada foto, serta *metadata bar* di bagian bawah kartu.

```tsx
import Image from "next/image";

export function ProfileCardFrame() {
  return (
    <div className="group mx-auto w-full max-w-[320px] sm:max-w-[350px]">
      {/* Container Kartu Utama */}
      <div className="overflow-hidden rounded-2xl border border-neutral-200/80 bg-neutral-50/80 p-2.5 shadow-sm transition-all duration-300 hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-900/90 dark:hover:border-neutral-700">
        
        {/* Area Foto (Rasio 4:5) */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-neutral-200 dark:bg-neutral-800">
          <Image
            src="/images/profile.jpg" // Ganti dengan path foto kamu di folder public/
            alt="Foto Profil M Rizqy Almadani"
            fill
            sizes="(max-width: 768px) 320px, 350px"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            priority
          />
        </div>

        {/* Footer Metadata Bar di Bawah Foto */}
        <div className="mt-2.5 flex items-center justify-between gap-2 px-1 py-1 text-[11px] font-medium tracking-wider text-neutral-600 dark:text-neutral-400">
          {/* Badge Lokasi */}
          <div className="flex items-center gap-1.5 rounded-md border border-neutral-200 bg-white px-2 py-1 dark:border-neutral-800 dark:bg-neutral-950">
            <svg
              className="h-3 w-3 text-neutral-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>BANDUNG, ID</span>
          </div>

          {/* Indikator Status */}
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-neutral-700 dark:text-neutral-300">
              AVAILABLE
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
```

---

## 4. Contoh Integrasi ke Bagian "Tentang Saya"

Gunakan struktur berikut untuk menggabungkan komponen `ProfileCardFrame` dengan teks profil dan daftar keahlian yang sudah ada di portofolio kamu:

```tsx
import { ProfileCardFrame } from "@/components/ProfileCardFrame";

export function AboutSection() {
  const techStack = [
    "TypeScript",
    "React / Next.js",
    "Laravel",
    "Python",
    "REST API",
  ];

  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-20">
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12">
        
        {/* Kolom Kiri: Bingkai Foto Opsi A (5 kolom) */}
        <div className="md:col-span-5">
          <ProfileCardFrame />
        </div>

        {/* Kolom Kanan: Narasi & Tech Stack (7 kolom) */}
        <div className="space-y-6 md:col-span-7">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
            Tentang Saya
          </h2>

          <p className="text-xl font-medium leading-relaxed text-neutral-900 sm:text-2xl dark:text-neutral-100">
            Saya percaya semua kesulitan pasti ada kemudahan, jadi mulai saja
            dulu dan sempurnakan sambil berjalan.
          </p>

          <p className="leading-relaxed text-neutral-600 dark:text-neutral-400">
            Pelajar dan Software Developer asal Bandung yang berfokus membangun
            aplikasi web, API, dan tools yang bermanfaat dengan prinsip{" "}
            <span className="font-semibold text-neutral-900 dark:text-white">
              Perbanyak Aksi
            </span>
            .
          </p>

          {/* Daftar Tech Stack */}
          <div className="pt-2">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-600"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
```

---

## 5. Checklist Persiapan Foto

1. **Framing (`object-top`):** Gunakan kelas `object-top` pada gambar agar bagian kepala tidak terpotong oleh bingkai rasio `4:5`.
2. **Pencahayaan & Latar:** Pilih foto dengan latar belakang polos atau kontras bersih (seperti abu-abu netral atau dinding minimalis) agar menyatu dengan *border* kartu.
3. **Ukuran & Format File:** Simpan foto dalam format `.webp` atau `.jpg` dengan lebar sekitar `800px` dan ukuran di bawah **200 KB** agar performa halaman tetap cepat.