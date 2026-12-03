# Santorini — UI Structure

> Versi 1.0 · Referensi `image(7).webp`, 566 × 2048 px. Gunakan bersama `design-system.md`. \[O\] = observasi screenshot; \[R\] = rekomendasi implementasi. Teks kecil yang tidak terbaca pasti tidak dianggap data bisnis valid.

## 1. Tujuan dan arsitektur halaman

Landing page luxury private tours di Santorini dengan dua jalur konversi: pengalaman wisata dan private helicopter flights. Urutan visual: navbar → hero + booking → best-selling experiences → helicopter flights → why choose us → guest reviews → footer. Tidak ada section blog, newsletter, FAQ atau CTA banner terpisah pada referensi; jangan menambahkannya untuk versi high-fidelity.

``` text
App
└── LandingPage
    ├── Header
    │   ├── Wordmark
    │   ├── DesktopNav / MobileMenu
    │   └── BookExperienceCTA
    ├── Main
    │   ├── HeroSection
    │   │   ├── BackgroundMedia + Scrim + BottomFade
    │   │   ├── HeroHeading + Description
    │   │   └── ExperienceBookingForm
    │   ├── ExperiencesSection
    │   │   ├── SectionHeading + Intro
    │   │   ├── CategoryFilters
    │   │   ├── ExperienceCarousel
    │   │   │   └── ExperienceCard × N
    │   │   └── BookingLink + CarouselControls
    │   ├── HelicopterSection
    │   │   ├── BackgroundMedia + Scrim + EdgeFades
    │   │   ├── SectionHeading + Description
    │   │   └── FlightContentGrid
    │   │       ├── FlightRouteList + ExploreFlightsCTA
    │   │       └── FlightBookingForm
    │   ├── BenefitsSection
    │   │   ├── SectionHeading + Description
    │   │   └── BentoGrid
    │   │       └── FeatureCard × 4
    │   └── ReviewsSection
    │       ├── BlurredBackground + Scrim
    │       ├── ReviewIntro + CarouselControls
    │       └── ReviewCard
    └── Footer
        ├── FooterPanel
        │   ├── BrandBlock + SocialLinks
        │   ├── ExperiencesLinks
        │   ├── QuickLinks
        │   ├── LegalLinks
        │   └── Copyright
        └── DecorativeWordmark
```

## 2. Peta screenshot dan proporsi

\[O\] Koordinat perkiraan dalam piksel gambar asli, bukan ukuran CSS. Area halaman x≈28–539 (511 px). Bingkai blur luar bukan UI produksi. \[R\] Kolom tinggi desktop adalah titik awal untuk viewport 1440px, dengan tinggi fleksibel berdasarkan konten.

| Section     | Y screenshot | Tinggi desktop awal | Latar                  |
|-------------|-------------:|--------------------:|------------------------|
| Header      |        28–54 |                72px | Glass putih            |
| Hero        |       54–443 |          950–1100px | Sunset + fade putih    |
| Experiences |      443–780 |           850–950px | Putih                  |
| Helicopter  |     780–1180 |         1000–1120px | Foto helikopter + fade |
| Benefits    |    1180–1529 |           850–980px | Putih                  |
| Reviews     |    1529–1775 |           600–700px | Foto blur              |
| Footer      |    1775–2020 |           600–680px | Putih                  |

Proporsi desktop diperoleh dengan menskalakan area halaman sekitar 2.8×; bukan target pixel-perfect wajib. Jangan mengunci tinggi pada mobile atau saat teks membungkus.

## 3. Header — `Header`

\[O\] Wordmark SANTORINI kiri; nav tengah: Experiences, Helicopter Flights, About Us, Reviews, Contact; CTA Book Your Experience kanan. Background putih translucent tipis. Header berada di atas hero, bukan floating pill.

\[R\] Full-width, inner container 1320px, flex justify-between, padding horizontal 40–56px, min-height 72px. Desktop nav gap 24px. Gunakan anchor ke section yang tersedia; Contact menuju footer/contact action yang benar. Mobile: logo + menu icon, CTA dalam drawer; jangan memaksa semua link masuk satu baris. Header static sebagai default karena sticky tidak terbukti. Jika sticky dipilih, atur scroll-margin-top dan jangan tutupi focus.

## 4. Hero — `HeroSection` (`#home`)

\[O\] Foto Oia/Santorini saat sunset dengan kubah biru di kiri bawah, laut dan matahari di tengah, teras putih di depan. Heading putih besar terpusat: “Discover Santorini in Absolute Luxury”. Deskripsi: “Private tours, exclusive experiences & premium helicopter flights across Greece.” Form kaca horizontal di bawah deskripsi, bukan di bagian paling bawah foto. Fade putih di batas bawah.

``` text
[ full-bleed sunset photograph ]
           Discover Santorini in
              Absolute Luxury
              supporting copy
    [ Persons | Date | Experience Type | Book Your Experience ]
             open scenic foreground
~~~~~~~~~~~~~~~~ white fade ~~~~~~~~~~~~~~~~
```

\[R\] Content max-width 1000px, padding-top 128–150px, heading max 900px, deskripsi max 520px, gap 20px. Booking panel max-width 960px, margin-top 112–128px, grid 1fr 1.2fr 1.1fr auto. Label di atas input. CTA sejajar input. Foto cover dengan focal point sekitar 50% 50%; jangan menutupi kubah biru dengan form bila crop memungkinkan. Sisakan area fotografi setelah form. Mobile: heading 40px, form stack, margin-top 32px, hero height auto, padding-bottom 120px, scrim lebih kuat bila perlu.

Field: Persons (contoh 2 Adults), Date (tanggal contoh di screenshot bukan default produksi), Experience Type (contoh Premium), Book Your Experience. Submit valid → hasil pengalaman sesuai filter atau booking request, tergantung backend. Jangan menampilkan konfirmasi palsu.

## 5. Best-Selling Experiences — `ExperiencesSection` (`#experiences`)

\[O\] Judul kiri “Best-Selling Experiences”, deskripsi singkat kanan. Filter horizontal di bawah judul: All, Private Tours, Sunset Experiences, Food & Wine, Luxury, Helicopter Flights. All aktif hitam. Carousel full-bleed memperlihatkan tiga kartu utama dan potongan kartu di kiri/kanan. Di bawah: Book Your Experience kiri dan dua panah kanan.

\[R\] Header container 1152px, flex align-end, deskripsi max 260px. Filter gap 8px. Carousel viewport full width, overflow-x:auto, scroll-snap-type:x mandatory; track gap 20px, kartu sekitar 360–380px pada desktop 1440, tinggi 500px, radius 14px. Center alignment untuk komposisi awal; jangan memotong kartu utama. Kartu tepi merupakan preview item lain, bukan duplikat DOM yang bisa difokuskan. Mobile width 82vw (max 360px), satu kartu + peek; tablet dua kartu + peek.

### Anatomy ExperienceCard

``` text
┌─────────────────────┐
│ rating       duration│
│                     │
│      photo cover    │
│                     │
│ title (1–2 lines)   │
│ From                │
│ €price  View Details│
└─────────────────────┘
```

\[O\] Contoh kartu terbaca: Santorini Highlights Private Tour (€420), Sunset in Oia Luxury Experience (€380), Wine Tasting & Local Cuisine Tour (€460). Metadata rating/durasi terlihat namun angka kecil tidak dapat dipastikan. Harga hanya contoh visual, bukan penawaran terverifikasi. Kartu parsial di tepi tidak cukup untuk menyimpulkan katalog lengkap.

\[R\] Gradient bawah gelap, padding 16–20px, title putih, harga tebal, outline CTA putih. Filter memperbarui daftar, reset posisi scroll, umumkan jumlah hasil. Prev/next scroll satu kartu; disabled pada ujung untuk non-looping. Bila memilih looping, clone harus aria-hidden dan tidak focusable. View Details menuju halaman detail atau dialog berisi info nyata. Empty state: “No experiences match this category” + reset filter. Loading: skeleton portrait.

## 6. Helicopter — `HelicopterSection` (`#helicopter-flights`)

\[O\] Foto helikopter putih di runway, langit biru dan awan. Fade putih atas dan bawah. Judul tengah “Private Helicopter Flights Across Greece”, deskripsi kecil putih. Dua kolom glass di atas foto: daftar rute kiri, booking form kanan. Tiga baris rute terlihat dengan kode STI → MKS, nama lokasi kecil, icon biru, harga From (sekitar €2,500–€2,600 pada gambar; tidak pasti). Tombol Explore Helicopter Flights di bawah daftar. Jangan memperbaiki kode STI menjadi kode lain secara diam-diam: kode screenshot tidak terverifikasi dan harus divalidasi sebelum publikasi.

``` text
              Private Helicopter
              Flights Across Greece
                  description
┌─────────────────────────┬────────────────────────┐
│ Route 1: origin → dest  │ Book Your Flight       │
│ Route 2: origin → dest  │ From [select]          │
│ Route 3: origin → dest  │ To   [select]          │
│ Explore Helicopter ...  │ Date [ ] Persons [ ]  │
│                         │ Book Your Experience   │
└─────────────────────────┴────────────────────────┘
```

\[R\] Container 1152px, grid 1fr 1fr, gap 48–64px, align-start. Heading max 680px, margin-bottom 48px. Background helikopter tetap di tengah, scrim 30–55% sesuai kontras. Route card padding 12–16px, gap 8px, kode dan lokasi pada baris atas, divider putus-putus, harga bawah. Booking panel padding 24px, radius 20px, field From/To full width, Date/Persons 2 kolom, CTA full width. Contoh nilai Santorini dan Mykonos terlihat. Pilih route card (jika dijadikan kontrol) mengisi origin/destination; jangan memalsukan ketersediaan. Pada tablet/mobile stack, route list sebelum form sesuai urutan DOM; background crop ulang, fade tidak overlap kontrol. CTA explore menuju daftar rute atau detail yang benar.

## 7. Why Choose Us — `BenefitsSection` (`#about`)

\[O\] Judul tengah “Why Choose Us”, subjudul “Experience the difference with Santorini Private Tours”. Bento 2 baris, masing-masing dua kartu dengan lebar berbeda. Baris pertama kartu besar media + teks kiri dan kartu kecil teks kanan. Baris kedua kartu kecil teks kiri dan kartu besar media + teks kanan. Surface ice gray, icon tile hitam.

``` text
Desktop 12-column grid
┌────────────────────── 7 ─────────────────┬───── 5 ─────┐
│ [operator photo] Local Licensed Operators│ Luxury ...  │
├───────── 5 ─────────┬─────────────────── 7 ────────────┤
│ 24/7 Concierge     │ [traveler photo] 5-Star Reviews  │
└────────────────────┴──────────────────────────────────┘
```

| Card | Heading                    | Isi berdasarkan makna visual                |
|------|----------------------------|---------------------------------------------|
| 1    | Local Licensed Operators   | Operator lokal berlisensi dan berpengalaman |
| 2    | Luxury Vehicles & Aircraft | Kendaraan dan helikopter premium            |
| 3    | 24/7 Concierge Support     | Dukungan concierge sepanjang waktu          |
| 4    | 5-Star Guest Reviews       | Pengalaman tamu dan ulasan positif          |

\[R\] Grid gap 20–24px; card besar span 7, kecil span 5; row min-height 240–270px. Media sekitar 45% lebar kartu, inset 20px, radius 12px. Teks flex 1, icon di atas heading, deskripsi 14–16px. Tablet grid 2 kolom setara, media stack bila sempit; mobile 1 kolom urutan 1–4. Klaim lisensi, dukungan 24/7 dan rating perlu verifikasi bisnis sebelum publikasi.

## 8. Guest Reviews — `ReviewsSection` (`#reviews`)

\[O\] Background foto Santorini blur dengan scrim gelap. Kiri: heading “Guest Reviews”, deskripsi kecil, dua panah di bawah. Kanan: glass card besar dengan foto portrait wisatawan kiri, lima bintang kuning, quote putih italic, nama Michael S., United States, quote mark dekoratif kanan bawah. Quote terbaca: “The helicopter transfer from Santorini to Mykonos was spectacular! Worth every penny for the convenience and incredible aerial views.” Ini transkripsi visual, bukan testimoni yang telah diverifikasi.

\[R\] Container 1152px, grid 4/8 kolom, gap 32px. Card internal 38% foto / 62% content, padding 16px, radius 20px, foto radius 12px. Quote 26px/36px desktop, 18px/27px mobile. Review intro flex column, controls di bawah; next putih solid, prev outline. Tidak autoplay. Prev/next mengganti data review, status aksesibel, focus tetap pada kontrol. Mobile stack intro, card (foto di atas atau kiri jika cukup lebar), controls dekat card dengan urutan keyboard konsisten. Jika hanya satu review, sembunyikan controls. Gunakan hanya review dan foto dengan izin publikasi.

## 9. Footer — `Footer` (`#contact`)

\[O\] Footer putih, panel rounded dengan shadow lembut, wordmark SANTORINI, deskripsi brand, tiga social icons, kolom Experiences, Quick Links, Legal. Divider horizontal dan copyright di tengah. Watermark SANTORINI sangat besar berwarna abu muda di bawah panel, sebagian terpotong pada batas halaman.

\[R\] Outer padding 80–96px top, 0 bottom; panel max 1152px, padding 40px, grid 2fr 1fr 1fr 1fr. Links yang terlihat: Private Tours, Sunset Experiences, Food & Wine Tours, Luxury Experiences; About Us, Reviews, Contact, Terms & Conditions, Privacy Policy; Legal: Terms & Conditions, Privacy Policy. Social terlihat menyerupai Facebook, Instagram, X; pastikan akun resmi sebelum link. Copyright gunakan tahun aktual/konfigurasi, bukan mengandalkan teks kecil screenshot. Watermark aria-hidden, pointer-events:none, overflow clip lokal; jangan menyebabkan horizontal scroll. Mobile grid 2 kolom dengan brand full width, lalu 1 kolom pada ruang sempit. Tidak ada newsletter pada screenshot.

## 10. Responsive matrix

| Area               | Desktop ≥1024         | Tablet 640–1023 | Mobile \<640 |
|--------------------|-----------------------|-----------------|--------------|
| Header             | Inline nav            | Menu drawer     | Menu drawer  |
| Hero form          | 4 kolom               | 2×2             | Stack        |
| Experiences header | Judul + intro sejajar | Stack           | Stack        |
| Filters            | Inline                | Scroll lokal    | Scroll lokal |
| Carousel           | 3 + peek              | 2 + peek        | 1 + peek     |
| Flight             | 2 kolom               | Stack           | Stack        |
| Bento              | 7/5 lalu 5/7          | 2 kolom         | 1 kolom      |
| Reviews            | 4/8 grid              | Stack           | Stack        |
| Footer             | 4 kolom               | 2 kolom         | 1–2 kolom    |

## 11. Data contracts \[R\]

``` ts
type Category = 'private-tours' | 'sunset' | 'food-wine' | 'luxury' | 'helicopter';
type Money = { amountMinor: number; currency: 'EUR' };
type Media = { src: string; alt: string; focalPoint?: string };
interface Experience {
  id: string; slug: string; title: string; categories: Category[];
  image: Media; fromPrice?: Money; rating?: number; durationMinutes?: number;
  description: string;
}
interface FlightRoute {
  id: string; originId: string; destinationId: string;
  originLabel: string; destinationLabel: string;
  originCode?: string; destinationCode?: string; fromPrice?: Money;
}
interface Review {
  id: string; name: string; country?: string; rating: number;
  quote: string; portrait?: Media;
}
interface ExperienceSearch { persons: number; date: string; category?: Category; }
interface FlightSearch { originId: string; destinationId: string; date: string; persons: number; }
type BookingStatus = 'idle' | 'validating' | 'submitting' | 'success' | 'error';
```

Harga format Intl.NumberFormat, tanggal layanan zona Europe/Athens. Backend memvalidasi ulang kapasitas, tanggal, harga dan rute. Jangan menyimpan data pribadi dalam URL. Data screenshot adalah fixture visual, bukan inventory.

## 12. Navigasi dan flow \[R\]

| Trigger                                                         | Tujuan                                                     |
|-----------------------------------------------------------------|------------------------------------------------------------|
| Logo                                                            | \#home                                                     |
| Experiences / Helicopter Flights / About Us / Reviews / Contact | Anchor section terkait                                     |
| Header booking                                                  | Fokus/scroll ke hero booking                               |
| Hero submit                                                     | /experiences?category=…&date=…&persons=… atau hasil inline |
| Filter                                                          | State lokal, opsional sinkron query                        |
| View Details                                                    | /experiences/:slug                                         |
| Explore Helicopter Flights                                      | /helicopter-flights                                        |
| Flight submit                                                   | Hasil quote/availability dari backend                      |
| Footer legal                                                    | /terms dan /privacy jika tersedia                          |

Rute di atas usulan, bukan rute yang teramati. Jika hanya landing page, gunakan anchor atau dialog yang benar-benar berfungsi; jangan membuat link mati. Booking flow: input → validasi → cek availability → review harga/ketentuan → request/confirmation sesuai layanan. Error network: pertahankan input, retry. Jangan mengklaim pembayaran atau reservasi berhasil tanpa respons backend.

## 13. Struktur folder rekomendasi

``` text
src/
  app/                 # routes / page composition
  components/
    ui/                # Button, IconButton, Field, GlassPanel, Chip
    layout/            # Header, Footer, Container
    sections/          # Hero, Experiences, Helicopter, Benefits, Reviews
    booking/           # ExperienceBookingForm, FlightBookingForm
    cards/             # ExperienceCard, FlightRouteCard, FeatureCard, ReviewCard
  data/                # fixtures terlabel / API adapters
  hooks/               # carousel, booking state
  lib/                 # validation, money, date
  styles/              # tokens.css, global.css
  types/               # data contracts
public/images/         # licensed assets
```

Framework-agnostic; nama folder dapat disesuaikan dengan React/Next/Vue/Svelte. Gunakan semantic HTML: header/nav/main/section/footer, form/fieldset/label, article untuk kartu, blockquote untuk review. Heading H1 hanya hero, H2 setiap section, H3 judul kartu bila sesuai.

## 14. Implementation roadmap dan acceptance criteria

1.  Setup tokens, typography, container, button/field/glass primitives.
2.  Header dan hero dengan foto, scrim, fade dan booking form.
3.  Experience carousel dan filter dengan data fixture terlabel.
4.  Flight section, route list dan form; integrasi backend bila tersedia.
5.  Bento, review carousel, footer watermark.
6.  Responsive, accessibility, visual regression, performance.

- [ ] Urutan section dan komposisi sesuai screenshot; tidak ada section tambahan.
- [ ] Hero dua baris pada desktop, form berada di tengah foto, fade halus.
- [ ] Carousel memiliki 3 kartu utama + peek pada desktop; filter dan panah berfungsi.
- [ ] Flight foto tetap dominan, dua panel terbaca, form tervalidasi.
- [ ] Bento mengikuti pola 7/5 dan 5/7, bukan empat kartu identik.
- [ ] Review portrait + quote, background blur, kontrol keyboard.
- [ ] Footer panel dan watermark, tanpa overflow halaman.
- [ ] Semua link, CTA, error, loading, empty dan success diuji.
- [ ] Tidak ada klaim bisnis yang belum diverifikasi pada versi publik.

## 15. Ketidakpastian referensi

Screenshot tidak memberikan font asli, nilai CSS, asset asli, state hover/focus, perilaku mobile, data API, jadwal, rute valid, rating, harga terkini, atau legal copy lengkap. Semua keputusan responsif dan interaktif di dokumen ini adalah rekomendasi. Prioritaskan verifikasi aset dan konten sebelum produksi; gunakan screenshot untuk komposisi visual, bukan bukti operasional.
