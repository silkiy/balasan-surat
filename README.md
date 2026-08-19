# 💌 Balasan Surat Cinta (Next.js Interactive Love Letter Website)

Sebuah website balasan surat cinta interaktif dan estetik yang dibuat dengan **Next.js 16**, **Tailwind CSS**, **Framer Motion**, dan **Web Audio API**.

---

## ✨ Fitur Utama (Anti-Slop AI & Deeply Human)

1. **Amplop Segel Lilin Interaktif (*Interactive Wax-Sealed Envelope*)**:
   - Pengalaman membuka amplop realistis dengan segel lilin *wax seal* dan efek suara kertas serta hujan mawar (*rose petal rain*).
2. **Pemutar Suasana & Melodi (*Ambient Soundscape*)**:
   - Melodi piano akustik hangat & suara hujan rintik (*petrichor atmospheric sound*) menggunakan Web Audio API (100% jalan secara lokal/offline tanpa perlu link eksternal yang rawan rusak).
3. **Surat Balasan Utama di Kertas Bertekstur (*Tactile Parchment Letter*)**:
   - Balasan mendalam dan tulus yang secara spesifik merespons setiap bait surat pasangan (tentang takdir, pelangi di hari mendung, arti rumah & binar mata, cangkir teh hangat, dan komitmen melangkah bersama).
4. **Resonansi Dua Hati (*Interactive Dialogue Comparison*)**:
   - Komparasi berdampingan interaktif yang menampilkan bait surat aslinya dan balasan tulus dari lubuk hati.
5. **Kepingan Hal Manis (*Interactive Polaroid Keepsakes*)**:
   - Kartu polaroid beraksen *washi tape* dengan sudut kemiringan alami, catatan tulisan tangan, dan jendela detail interaktif.
6. **4 Janji & Komitmen Tulus (*Sacred Promises Tokens*)**:
   - Kartu janji interaktif yang dapat diperluas (*expandable*) untuk merawat hubungan.
7. **Kapsul Waktu & Pelukan Darurat (*Emergency Love Capsules*)**:
   - 4 amplop darurat: Buka saat kangen, saat lelah/sedih, saat ngambek, atau saat overthinking/insecure, lengkap dengan tombol kirim pelukan virtual.
8. **Penghitung Hari Bersama (*Milestone Live Ticker*)**:
   - Menghitung hari, jam, menit, dan detik perjalanan cinta, dengan fitur ubah tanggal jadian/pertemuan langsung di website.

---

## 🚀 Cara Menjalankan Project

Buka terminal di folder project `balasan-surat`:

```bash
npm run dev
```

Buka browser dan akses: [http://localhost:3000](http://localhost:3000)

---

## 🛠️ Cara Kustomisasi

Semua teks, tanggal, kenangan, dan janji tersusun rapi di satu file:
👉 **[`src/lib/letter-data.ts`](src/lib/letter-data.ts)**

- Ingin mengubah nama panggilan atau isi surat? Edit di `REPLY_LETTER`.
- Ingin menambah/mengganti foto & momen polaroid? Edit di `POLAROID_MEMORIES`.
- Ingin mengganti janji atau kapsul darurat? Edit di `PROMISES_LIST` dan `EMERGENCY_CAPSULES`.

---

## 🌐 Cara Deploy Gratis ke Vercel (Biar Bisa Dibuka Pacar Lewat HP)

1. Upload folder `balasan-surat` ke GitHub Anda.
2. Buka [vercel.com](https://vercel.com) dan login/signup.
3. Klik **Add New Project** → pilih repositori GitHub Anda.
4. Klik **Deploy**. Dalam 1 menit Anda akan mendapatkan link website (misal: `surat-cinta-untuk-kamu.vercel.app`) yang siap dikirimkan lewat WhatsApp!
