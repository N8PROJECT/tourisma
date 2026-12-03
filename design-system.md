# Santorini — Design System

> Versi 1.0 · Rekonstruksi visual dari `image(7).webp` (566 × 2048 px). Dokumen ini adalah spesifikasi implementasi, bukan ekspor Figma. Pasangan dokumen: `UI-structure.md`.

## 1. Prinsip dan batas referensi

- **\[O\] Observasi:** elemen yang terlihat pada screenshot.
- **\[R\] Rekomendasi:** keputusan engineering untuk mereproduksi visual; ukuran, font, warna hex, opacity, breakpoint, state, dan interaksi tidak dapat dipastikan dari gambar statis.
- \[O\] Luxury travel, fotografi sunset, permukaan kaca, tipografi sans-serif, CTA biru, kartu pengalaman dengan teks putih, transisi fade menuju putih, bento grid, testimonial di atas foto blur.
- \[R\] Prioritaskan foto, keterbacaan, booking yang mudah, dan konsistensi. Hindari dekorasi tambahan, gradient pada tombol, atau shadow berlebihan.
- \[O\] Bingkai blur di luar halaman adalah bagian presentasi mockup; \[R\] jangan jadikan bagian UI produksi. Halaman nyata full-width tanpa margin bingkai.

## 2. Fondasi warna

Semua nilai berikut \[R\], mendekati tampilan gambar. Warna fotografi bukan token aksi.

| Token                | Nilai    | Fungsi                           |
|----------------------|----------|----------------------------------|
| color.canvas         | \#FFFFFF | Latar section terang             |
| color.ink            | \#101820 | Judul, teks utama                |
| color.muted          | \#52616D | Teks sekunder pada putih         |
| color.primary        | \#006DA8 | CTA booking, aksen               |
| color.primary.hover  | \#005987 | Hover                            |
| color.primary.active | \#00476E | Pressed                          |
| color.on-primary     | \#FFFFFF | Label CTA                        |
| color.surface        | \#EFF4F7 | Bento card                       |
| color.border         | \#DCE4E9 | Border terang                    |
| color.inverse        | \#FFFFFF | Teks pada foto                   |
| color.inverse-muted  | \#F0F3F5 | Teks sekunder pada foto gelap    |
| color.rating         | \#FACC15 | Bintang rating                   |
| color.focus          | \#007CC2 | Focus ring pada permukaan terang |
| color.error          | \#B42318 | Validasi                         |
| color.success        | \#167047 | Konfirmasi                       |
| color.photo.peach    | \#E2B49B | Referensi art direction sunset   |
| color.photo.mist     | \#7895A8 | Referensi art direction laut     |

### CSS tokens siap pakai

``` css
:root {
  --color-canvas: #fff;
  --color-ink: #101820;
  --color-muted: #52616d;
  --color-primary: #006da8;
  --color-primary-hover: #005987;
  --color-primary-active: #00476e;
  --color-on-primary: #fff;
  --color-surface: #eff4f7;
  --color-border: #dce4e9;
  --color-inverse: #fff;
  --color-inverse-muted: #f0f3f5;
  --color-rating: #facc15;
  --color-focus: #007cc2;
  --color-error: #b42318;
  --color-success: #167047;
  --glass-light: rgb(255 255 255 / 24%);
  --glass-dark: rgb(16 24 32 / 48%);
  --glass-border: rgb(255 255 255 / 28%);
  --glass-blur: 16px;
  --font-sans: Inter, system-ui, -apple-system, sans-serif;
  --space-1: 4px; --space-2: 8px; --space-3: 12px;
  --space-4: 16px; --space-5: 20px; --space-6: 24px;
  --space-8: 32px; --space-10: 40px; --space-12: 48px;
  --space-16: 64px; --space-20: 80px; --space-24: 96px;
  --radius-sm: 6px; --radius-md: 12px; --radius-lg: 20px;
  --radius-xl: 28px; --radius-pill: 999px;
  --shadow-soft: 0 12px 36px rgb(16 24 32 / 8%);
  --shadow-float: 0 8px 32px rgb(16 24 32 / 14%);
  --container: 1152px;
  --gutter: clamp(20px, 5vw, 64px);
  --section-space: clamp(56px, 8vw, 112px);
  --duration-fast: 150ms; --duration-normal: 250ms;
  --ease-standard: cubic-bezier(.2,.7,.2,1);
}
```

## 3. Typography

\[O\] Sans-serif geometris/modern, heading medium–semibold, hero putih tebal. \[R\] Inter sebagai font pengganti; font asli tidak diketahui. Gunakan satu keluarga font dan fallback sistem. Hindari uppercase kecuali wordmark dan kode bandara.

| Role             | Desktop / line-height    | Mobile / line-height | Weight  |
|------------------|--------------------------|----------------------|---------|
| Display H1       | 80/88 px                 | 40/46 px             | 650–700 |
| H2               | 52/58                    | 32/38                | 600     |
| H3               | 26/32                    | 22/28                | 600     |
| Card title       | 22/28                    | 20/26                | 600     |
| Body             | 16/25                    | 16/24                | 400     |
| Small            | 14/20                    | 14/20                | 400–500 |
| Label            | 13/18                    | 13/18                | 500     |
| Button           | 14/20                    | 14/20                | 600     |
| Airport code     | 28/32                    | 24/28                | 600     |
| Footer watermark | clamp(80px, 17vw, 260px) | fluid                | 700     |

Heading letter spacing -0.025em; body normal. Hero maksimal 18–22 karakter rata-rata per baris pada desktop sesuai komposisi dua baris; gunakan max-width 900px dan text-wrap: balance, bukan hard break pada mobile. Harga gunakan tabular-nums. Jangan mengecilkan font demi meniru screenshot yang sudah diperkecil.

## 4. Layout dan spacing

\[R\] Basis desktop 1440px, container konten 1152px (sekitar 80% lebar). Grid 12 kolom, gap 24px; tablet 8 kolom, gap 20px; mobile 4 kolom, gap 16px. Background hero, flight, review, carousel full bleed. Section lain centered. Gunakan padding vertikal 80–112px desktop dan 56–72px mobile; gap judul ke konten 32–48px; gap label ke input 6–8px. Tidak ada fixed height untuk teks.

| Breakpoint | Perilaku                                                   |
|------------|------------------------------------------------------------|
| \< 640px   | Mobile, stack, menu drawer, carousel 1 kartu + peek        |
| 640–1023px | Tablet, grid 2 kolom, booking 2×2                          |
| ≥1024px    | Desktop, navbar inline, booking satu baris, flight 2 kolom |
| ≥1440px    | Container tetap, background full bleed                     |

## 5. Glass, overlay dan elevation

\[O\] Form hero berwarna kaca hangat; flight panel kaca abu kebiruan; review card kaca hangat. \[R\] Gunakan blur 16px dan border 1px translucent, radius 20–28px. Panel tidak boleh bergantung pada blur untuk kontras.

``` css
.glass {
  background: var(--glass-dark);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-lg);
  backdrop-filter: blur(var(--glass-blur));
  -webkit-backdrop-filter: blur(var(--glass-blur));
  color: var(--color-inverse);
}
@supports not (backdrop-filter: blur(1px)) {
  .glass { background: #35434e; }
}
.photo-section { position: relative; isolation: isolate; }
.photo-section::before {
  content: ''; position: absolute; inset: 0; z-index: -1;
  background: linear-gradient(180deg, rgb(0 0 0 / 30%), rgb(0 0 0 / 12%) 45%, rgb(0 0 0 / 52%));
  pointer-events: none;
}
.fade-bottom::after {
  content: ''; position: absolute; inset: auto 0 0; height: clamp(80px, 12vw, 180px);
  background: linear-gradient(transparent, #fff);
  pointer-events: none;
}
```

Fade hanya pada batas section hero dan flight, tidak menutupi form atau CTA. Flight memiliki fade atas dan bawah. Review menggunakan batas tegas, bukan fade putih. Gunakan stacking layer: foto 0, scrim 1, konten 2, popover 20, dialog 50. Shadow soft untuk footer/bento; glass tidak perlu shadow tebal. Uji kontras pada tiap crop foto.

## 6. Komponen

Seluruh ukuran dan state \[R\]; bentuk dasar \[O\].

| Komponen             | Anatomi dan spesifikasi                                                                                             |
|----------------------|---------------------------------------------------------------------------------------------------------------------|
| Wordmark             | SANTORINI uppercase, 20px, medium, link home; versi gelap pada navbar/footer                                        |
| Navbar               | 72px min-height, kaca putih, logo kiri, 5 link tengah, CTA kanan; border halus; mobile menu button 44px             |
| Primary button       | Biru solid, putih, radius 8–12px, min-height 44px, padding 12×20px; hover lebih gelap                               |
| Secondary button     | Outline putih di atas foto atau outline ink di putih, radius 8px, 44px min-height                                   |
| Text CTA             | Teks gelap sederhana, area klik ≥44px; gunakan link jika navigasi                                                   |
| Icon button          | 44×44px, outline/filled; panah carousel; accessible name wajib                                                      |
| Field                | Label di atas, value + chevron/calendar; tinggi 44–48px, radius 8px; glass field dengan border transparan terang    |
| Booking panel        | Grid persons/date/experience/CTA; padding 16–24px; gap 12px; CTA sejajar baseline input                             |
| Category filter      | Chip kecil rounded, active ink/white, inactive light/ink; min-height 44px; horizontal scroll pada mobile            |
| Experience card      | Foto portrait, radius 14px, aspect 3:4; badge metadata atas; gradient gelap bawah; title, From, harga, View Details |
| Metadata badge       | Kaca kecil, icon + label; rating/durasi hanya jika data tersedia; jangan mengandalkan icon saja                     |
| Flight route card    | Glass; kode asal/tujuan, nama lokasi, icon pesawat, garis putus-putus, From + harga; padding 16px                   |
| Flight booking panel | Heading, helper text, From/To full width, Date/Persons sejajar, CTA full width                                      |
| Feature card         | Surface ice gray, radius 16px; icon tile hitam 44px, judul, deskripsi; varian media horizontal dan text-only        |
| Review card          | Glass radius 20px; foto portrait kiri, bintang emas, quote, nama dan lokasi kanan; quote mark dekoratif             |
| Footer panel         | Putih, border halus, shadow soft, radius 24px; brand + social, 3 kolom link, divider, copyright                     |

### State matrix

| State         | Button                  | Field                | Filter/card                  |
|---------------|-------------------------|----------------------|------------------------------|
| Default       | token normal            | label + value        | normal                       |
| Hover         | primary-hover           | border lebih jelas   | border/overlay halus         |
| Focus-visible | ring 2px offset 3px     | ring 2px             | ring tidak terpotong         |
| Active        | primary-active          | popup terbuka        | selected chip ink            |
| Disabled      | muted solid, no pointer | disabled native      | aria-disabled bila perlu     |
| Loading       | spinner + label tetap   | pertahankan value    | skeleton dengan dimensi sama |
| Error         | pesan dekat aksi        | border error + pesan | retry atau empty state       |

Jangan menggunakan disabled untuk menyembunyikan alasan kegagalan. Button loading mencegah submit ganda. Focus pada foto memakai ring putih + outline gelap. Jangan membuat seluruh card clickable sekaligus nested button; gunakan link judul atau stretched link dengan kontrol terpisah.

## 7. Form dan validasi

- Persons: integer positif, batas berdasarkan kapasitas produk; default contoh 2 adults bukan aturan bisnis.
- Date: date picker, tanggal lokal Greece untuk layanan, larang tanggal lampau jika booking masa depan; format tampilan lokal, simpan ISO YYYY-MM-DD.
- Experience type: select dengan pilihan sesuai kategori produk; placeholder berbeda dari nilai valid.
- Flight: origin dan destination berbeda; rute valid dari inventory; jangan hardcode jadwal/harga screenshot.
- Error inline dan summary saat submit; gunakan aria-describedby, aria-invalid, label eksplisit. Pertahankan nilai ketika error. Success hanya setelah backend mengonfirmasi.
- Booking tanpa backend: tampilkan request/preview secara jujur, jangan klaim reservasi sukses.

## 8. Iconography dan media

\[R\] Gunakan Lucide atau set outline konsisten, stroke 1.75–2px, 16–24px. Feature icon putih dalam tile hitam. Icon kalender, user, chevron, plane, arrow, star, support, vehicle, social. Decorative icon aria-hidden. Rating memiliki teks alternatif, mis. “5 dari 5”.

| Media             | Rasio rekomendasi | Art direction                                                   |
|-------------------|-------------------|-----------------------------------------------------------------|
| Hero              | 16:10 atau cover  | Oia sunset, kubah biru, laut; horizon tengah, area judul tenang |
| Experience        | 3:4               | Oia putih, sunset laut, wine/food; focal point per foto         |
| Helicopter        | 16:10 cover       | Helikopter putih di tengah, langit dan runway                   |
| Feature           | 4:3               | Operator lokal dan wisatawan dengan panorama                    |
| Review background | 16:9 cover        | Santorini sunset blur, scrim gelap                              |
| Review portrait   | 3:5               | Wisatawan dengan kubah biru                                     |

Gunakan AVIF/WebP, srcset/sizes, width/height, object-fit: cover, focal position per aset. Hero eager/fetchpriority high; gambar bawah fold lazy. Foto asli tidak disediakan terpisah; gunakan aset berlisensi dengan komposisi setara. Jangan crop screenshot sebagai aset produksi. Alt deskriptif untuk foto informatif, alt kosong untuk dekorasi.

## 9. Motion dan aksesibilitas

- 150ms hover, 250ms popover, 350ms carousel; easing standar. Tidak ada parallax wajib atau autoplay; screenshot tidak membuktikan animasi.
- prefers-reduced-motion: nonaktifkan smooth scroll, transform dan animasi non-esensial.
- WCAG 2.2 AA: teks normal ≥4.5:1, teks besar ≥3:1, batas kontrol/focus ≥3:1 terhadap area sekitar; verifikasi di atas foto, jangan asumsikan kaca cukup.
- Target sentuh 44×44px sebagai target desain; keyboard tab order sesuai visual, skip link, landmark, satu H1, H2 per section.
- Drawer/dialog: focus trap, Escape, restore focus; dropdown native bila memungkinkan.
- Carousel: scroll-snap, tombol prev/next, keyboard, status posisi via aria-live polite setelah interaksi; tidak memindah focus otomatis.
- Zoom 200%, reflow 320 CSS px, tidak ada overflow horizontal halaman; carousel boleh scroll lokal.

## 10. Engineering dan QA

Gunakan token semantik, CSS custom properties, component variants, props terketik. Hindari magic numbers dan copy-paste style. CSS logical properties, fluid type, minmax(0,1fr), min-width:0. Gunakan container query bila komponen dipakai di area berbeda. Jangan menambah dark mode yang tidak terlihat tanpa kebutuhan.

- [ ] Visual regression desktop 1440, 1280; tablet 768; mobile 390 dan 320.
- [ ] Foto, crop, fade, kaca, bento dan carousel sesuai referensi.
- [ ] Semua state dan keyboard navigation berfungsi.
- [ ] Kontras diuji pada gambar aktual; reduced motion dihormati.
- [ ] Loading/error/empty state tidak menggeser layout besar.
- [ ] Tidak ada harga, rating, jadwal, atau review fiktif yang dipublikasikan sebagai fakta.
- [ ] Target performa rekomendasi LCP ≤2.5s, CLS ≤0.1, INP ≤200ms pada p75; ukur setelah implementasi.
