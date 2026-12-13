<div align="center">

# AlightFinder

**Temukan preset Alight Motion dari suara, kata kunci, dan link VT TikTok.**

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

Mesin pencarian dan penyaring preset yang mengumpulkan tautan dari YouTube, TikTok, serta katalog preset yang sudah tersedia.

</div>

## Tentang Proyek

**AlightFinder** membantu kreator menemukan preset Alight Motion berdasarkan nama sound atau kata kunci. Aplikasi mendeteksi dan mengelompokkan tautan menjadi tiga jenis:

- **Preset 5MB** - tautan dari Alight Creative atau Alight Link
- **Preset XML** - tautan Google Drive
- **Sound** - tautan MediaFire, Catbox, atau berkas audio

Proyek ini membedah data hasil pencarian, menghilangkan duplikasi, dan menampilkan hasil dalam kartu dengan filter platform, jenis tautan, kategori, serta pengurutan.

## Fitur

- Pencarian preset berdasarkan nama sound atau kata kunci
- Pemindaian VT TikTok melalui URL atau tautan pendek
- Pencarian langsung YouTube untuk menemukan preset yang relevan
- Ekstraksi tautan dari teks deskripsi dan komentar
- Ekstraksi manual melalui modal khusus
- Filter berdasarkan platform, tipe tautan, dan kategori
- Pengurutan berdasarkan likes, views, atau jumlah tautan
- Hasil trending yang tersedia dalam beberapa kategori
- Layar loading, empty state, dan notifikasi hasil pemindaian
- Tampilan responsif dengan nuansa soft brutalism
- Animasi antarmuka menggunakan GSAP, Lenis, dan Motion

## Teknologi

- **Framework:** Next.js 15 App Router
- **UI:** React 19, Tailwind CSS 4
- **Bahasa:** TypeScript
- **Animasi:** GSAP, Lenis, Motion
- **Ikon:** Lucide React
- **Runtime:** Node.js

## Memulai

### Prasyarat

- Node.js 20 atau lebih baru
- npm, pnpm, yarn, atau Bun

### Instalasi

```bash
git clone https://github.com/eqsvsall/alightfinder.git
cd alightfinder
npm install
```

### Menjalankan secara lokal

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Konfigurasi lingkungan

Salin contoh konfigurasi bila diperlukan:

```bash
cp .env.example .env.local
```

File `.env.example` berisi variabel yang digunakan untuk integrasi AI Studio:

```env
GEMINI_API_KEY="MY_GEMINI_API_KEY"
APP_URL="MY_APP_URL"
```

Pastikan `.env.local` tidak dikomit ke repositori.

> **Catatan:** pencarian langsung saat ini menggunakan pemindaian YouTube/TikTok dari server. Hasil dapat dipengaruhi oleh perubahan struktur halaman pihak ketiga atau pembatasan akses.

## Perintah

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Membuat build produksi |
| `npm run start` | Menjalankan build produksi |
| `npm run lint` | Menjalankan ESLint |

## API Internal

### Pencarian preset

```http
GET /api/search?q=nama+sound&platform=all&linkType=all&category=all&sortBy=likes
```

Parameter utama:

- `q` - nama sound, kata kunci, atau URL VT TikTok
- `platform` - `all`, `youtube`, atau `tiktok`
- `linkType` - `all`, `5mb`, `xml`, atau `sound`
- `category` - kategori preset
- `sortBy` - `likes`, `views`, atau `links`
- `skipLive=1` - melewati pemindaian live

### Ekstraksi manual

```http
POST /api/search
Content-Type: application/json
```

Contoh body:

```json
{
  "rawText": "Preset 5MB: https://alight.link/example\nSound: https://www.mediafire.com/file/example",
  "vtTitle": "Preset Jedag Jedug",
  "soundName": "Nama Sound",
  "creatorHandle": "@creator",
  "platform": "tiktok"
}
```

### Data trending

```http
GET /api/trending?category=all
```

## Struktur Proyek

```text
app/
  api/search/       Endpoint pencarian dan ekstraksi manual
  api/trending/     Endpoint preset trending
  globals.css       Gaya global
  layout.tsx        Layout dan metadata aplikasi
  page.tsx          Entry halaman utama
components/
  preset-finder-workspace.tsx  Tampilan dan logika workspace
  vt-detail-modal.tsx          Detail preset
  manual-extractor-modal.tsx   Ekstraksi link manual
lib/
  live-scraper.ts   Pemindaian YouTube dan TikTok
  preset-filter.ts  Deteksi, filter, dan validasi tautan
  preset-seed-data.ts Katalog dan data preset bawaan
```

## Kontribusi

Kontribusi, laporan bug, dan saran fitur diterima melalui GitHub Issues atau Pull Request.

1. Fork repositori
2. Buat branch fitur
3. Commit perubahan
4. Push branch
5. Buka Pull Request

## Lisensi

Belum ada file lisensi yang ditambahkan pada repositori ini. Hubungi pemilik repositori sebelum menggunakan atau mendistribusikan proyek secara komersial.

---

<div align="center">

Dibuat oleh <a href="https://github.com/eqsvsall">eqsvsall</a>

</div>
