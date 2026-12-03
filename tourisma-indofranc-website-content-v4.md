# PT Tourisma Indofranc --- Website Content & Brand Data

> Dokumen implementasi konten untuk website yang desain dan layout-nya sudah tersedia. Gunakan data ini tanpa mengganti struktur UI yang sudah ada. Fokus bisnis: transportasi wisata dan penjemputan bandara di Bali, untuk wisatawan domestik maupun internasional.

## 0. Mapping implementasi berdasarkan desain website yang diberikan

Referensi UI: `image(9).webp` (Santorini). Pertahankan layout, ukuran komponen, tipografi, carousel, glassmorphism, animasi, breakpoint dan transisi gambar. Ganti konten dan warna saja. Jangan membuat ulang desain.

### 0.1 Navbar

| EN | ID | Target |
|---|---|---|
| Services | Layanan | #services |
| Airport Transfer | Transfer Bandara | #airport-transfer |
| About Us | Tentang Kami | #about |
| Reviews | Ulasan | #reviews (hanya jika tersedia ulasan asli) |
| Contact | Kontak | #contact |
| Book Your Transfer | Pesan Transfer | #booking |

Brand: Tourisma Indofranc; gunakan aset mahkota resmi setelah dikonfirmasi.

### 0.2 Hero (pengganti Discover Santorini)

- EN heading: Discover Bali in Comfort & Luxury
- ID heading: Jelajahi Bali dengan Nyaman dan Mewah
- EN subtitle: Seamless airport transfers, private drivers and personalized journeys across Bali.
- ID subtitle: Penjemputan bandara, pengemudi pribadi, dan perjalanan sesuai kebutuhan Anda di Bali.
- Background: foto Bali (pantai, tebing Uluwatu atau sawah Ubud); gunakan aset berlisensi.
- Quick booking bar: Destination / Destinasi; Arrival Date / Tanggal Kedatangan; Vehicle / Kendaraan; CTA Book Your Transfer / Pesan Transfer.
- CTA meneruskan pilihan ke formulir lengkap, bukan mengonfirmasi reservasi.

### 0.3 Carousel (pengganti Best-Selling Experiences)

Heading EN: Explore Our Services. ID: Jelajahi Layanan Kami.
Subtitle EN: Find the right ride for every journey in Bali. ID: Temukan kendaraan yang sesuai untuk setiap perjalanan Anda di Bali.

Filter: All / Semua; Airport Transfer; Private Driver; Luxury Vehicles; Concierge.

| Card EN | Card ID | Subtitle EN | Visual |
|---|---|---|---|
| Airport Transfer | Transfer Bandara | From DPS airport to your hotel or villa | Mobil di terminal |
| Private Driver | Pengemudi Pribadi | Flexible journeys across Bali | Mobil dan pengemudi |
| Luxury Vehicle | Kendaraan Premium | Travel in comfort and style | Mobil premium |
| Private Bali Tour | Wisata Privat Bali | Explore Bali at your own pace | Destinasi Bali |
| Meet & Greet | Penyambutan Bandara | Personalized arrival assistance | Papan nama penumpang |
| VIP Concierge | Concierge VIP | Personalized travel assistance | Layanan concierge |
| Luggage Van | Kendaraan Bagasi | Extra space for your luggage | Van bagasi |

CTA card: View Details / Lihat Detail. Harga airport pickup mengikuti bagian 6; layanan lain Request a Quote / Minta Penawaran. Jangan gunakan badge best-selling, rating atau jumlah booking tanpa data.

### 0.4 Airport Transfer (pengganti Private Helicopter Flights)

- Heading EN: Private Airport Transfers Across Bali
- Heading ID: Transfer Bandara Privat ke Seluruh Bali
- Subtitle EN: Arrive at Ngurah Rai International Airport and continue to your destination with a private vehicle and professional driver.
- Subtitle ID: Tiba di Bandara Internasional Ngurah Rai dan lanjutkan perjalanan menuju destinasi Anda dengan kendaraan pribadi dan pengemudi profesional.
- Background: foto kendaraan premium di area bandara, menggantikan helikopter.
- Panel kiri: rute DPS → Kuta, DPS → Seminyak, DPS → Canggu, DPS → Ubud; CTA Explore All Destinations / Lihat Semua Destinasi. Tampilkan tarif berdasarkan zona dan kendaraan sesuai bagian 6.
- Panel kanan: Book Your Transfer / Pesan Transfer Anda. Field ringkas: destination, arrival date, arrival time, flight number, passengers, vehicle. CTA Continue Booking / Lanjutkan Pemesanan membuka form lengkap dengan nama, WhatsApp, terminal, alamat hotel/villa, koper dan catatan (lihat bagian 7).
- Tidak ada layanan helikopter atau penjualan tiket reguler yang diasumsikan dari desain referensi.

### 0.5 Why Choose Us

Heading: Why Choose Tourisma Indofranc? / Mengapa Memilih Tourisma Indofranc?

| EN title | EN description | ID title | ID description |
|---|---|---|---|
| Personalized Meet & Greet | Arrival assistance with a name sign and luggage support. | Penyambutan Personal | Bantuan kedatangan dengan papan nama dan pendampingan bagasi. |
| Comfortable Vehicles | Choose a vehicle to suit your group and luggage. | Kendaraan Nyaman | Pilih kendaraan sesuai jumlah penumpang dan bagasi. |
| Professional Drivers | Travel with a professional driver. | Pengemudi Profesional | Perjalanan bersama pengemudi profesional. |
| Flexible Journeys | Arrange transfers and private trips around your plans. | Perjalanan Fleksibel | Atur transfer dan wisata privat sesuai rencana Anda. |

Jangan mengklaim lisensi, rating bintang lima, atau jumlah pelanggan tanpa bukti. About Us, visi, misi dan founder dari bagian 3 dapat ditempatkan pada halaman About yang sudah ada; jangan menambah section homepage jika layout harus tetap sama.

### 0.6 Guest Reviews

Pertahankan komponen carousel testimoni, tetapi jangan menyalin testimoni Santorini atau membuat testimoni fiktif. Data awal `reviews: []`. Jika belum ada ulasan asli, sembunyikan section atau gunakan empty state: Guest experiences will be available soon / Ulasan pelanggan akan segera tersedia. Foto, nama, negara dan rating hanya dari pelanggan yang memberikan izin.

### 0.7 Footer

- Brand: TOURISMA INDOFRANC
- Description EN: Airport transfers, private transportation and personalized travel services in Bali, Indonesia.
- Description ID: Transfer bandara, transportasi pribadi dan layanan perjalanan personal di Bali, Indonesia.
- Services: Airport Transfer, Private Driver, Luxury Vehicle, VIP Concierge.
- Quick Links: About Us, Fleet, Destinations, Contact.
- Legal: Terms & Conditions, Privacy Policy (aktif setelah dokumen disetujui).
- Contact: WhatsApp +62 87780867880; info@tourismaindofranc.com; Bali, Indonesia.
- Large background wordmark: TOURISMA (menggantikan SANTORINI).
- Social icons hanya jika URL resmi tersedia.

### 0.8 Color mapping untuk layout yang sudah ada

Pertahankan white/light sections dari referensi. Navy dan gold digunakan sebagai identitas, bukan mengubah semua section menjadi gelap.

| Existing UI token | New color |
|---|---|
| Primary button (biru) | #D4AF37 |
| Primary button text | #0B172D |
| Button hover | #F4D88C |
| Light section background | #FFFFFF |
| Secondary light surface | #F8F5EC |
| Main heading / body dark | #0B172D |
| Hero and photo section text | #FFFFFF |
| Photo overlay | rgba(11, 23, 45, 0.45) |
| Glass panel | rgba(11, 23, 45, 0.38) |
| Glass border | rgba(255, 255, 255, 0.25) |
| Decorative accent | #D4AF37 |
| Gold text on light surface (contrast) | #80601C |
| Footer watermark | rgba(11, 23, 45, 0.06) |

Semua copy pada bagian 0 adalah usulan adaptasi UI, bukan klaim perusahaan baru. Jika copy hero atau CTA berbeda dari bagian berikutnya, gunakan bagian 0 untuk homepage dan bagian berikutnya untuk halaman detail.

## 1. Identitas perusahaan

  ------------------------------------------------------------------------------------
  Field                               Value
  ----------------------------------- ------------------------------------------------
  Legal name                          PT Tourisma Indofranc

  Brand name                          Tourisma Indofranc

  Industry                            Travel, Airport Transfer & Concierge Services

  Service area                        Bali, Indonesia

  Main airport                        Bandara Internasional I Gusti Ngurah Rai (DPS)

  Founder & Principal                 Mohammad Nurdin

  Brand tagline                       Excellence Beyond Borders

  Original tagline ID                 Menghubungkan Indonesia ke Seluruh Dunia

  Website headline EN (usulan)        Your Journey in Bali Starts Here

  Website headline ID (usulan)        Perjalanan Anda di Bali Dimulai di Sini

  WhatsApp                            +62 87780867880

  WhatsApp URL                        https://wa.me/6287780867880

  Email                               info@tourismaindofranc.com

  Website                             https://www.tourismaindofranc.com

  Address                             Belum dikonfirmasi
  ------------------------------------------------------------------------------------

Nomor WhatsApp dipilih dari dua materi promosi yang konsisten dan halaman founder; materi layanan lain mencantumkan +62 812-3456-7890. Jangan gunakan nomor alternatif sebelum dikonfirmasi. Domain dan email berasal dari materi promosi, belum diverifikasi aktif. Materi awal menyebut Indonesia--Prancis dan Bali--Jakarta; untuk website ini cakupan layanan dibatasi ke Bali sesuai arahan terbaru.

## 2. Brand color & visual identity

Palet berikut adalah pendekatan warna dari materi visual, bukan kode resmi yang diberikan perusahaan.

``` css
:root {
  --brand-primary: #0B172D;
  --brand-secondary: #151C42;
  --brand-gold: #D4AF37;
  --brand-gold-light: #F4D88C;
  --brand-gold-dark: #A67C28;
  --brand-ivory: #F8F5EC;
  --brand-white: #FFFFFF;
  --brand-text-muted: #B8C1D0;
  --brand-black: #101010;
  --brand-border: #635331;
}
```

-   Primary: navy gelap; accent: royal gold; teks pada navy: ivory/white.
-   Tombol emas menggunakan teks navy gelap untuk kontras.
-   Logo: mahkota emas pada materi layanan; materi cover juga menggunakan fleur-de-lis. Logo final perlu dipilih dari aset resmi. Jangan menggabungkan kedua logo tanpa persetujuan.
-   Gunakan layout, tipografi, dan komponen website yang sudah ada; warna di atas dapat dipetakan ke design tokens yang tersedia.

## 3. Company profile --- copy siap pakai

### Hero

**ID:** Perjalanan Anda di Bali Dimulai di Sini

Nikmati penjemputan bandara, transportasi pribadi, dan perjalanan wisata di Bali bersama Tourisma Indofranc. Pilih kendaraan sesuai kebutuhan Anda, tentukan destinasi, dan atur perjalanan dengan pengemudi profesional.

**EN:** Your Journey in Bali Starts Here

Enjoy airport transfers, private transportation and tailor-made journeys across Bali with Tourisma Indofranc. Choose your vehicle, select your destination and arrange your journey with a professional driver.

CTA: Pesan Sekarang / Book Now; Lihat Armada / Explore Our Fleet; Hubungi Kami / Contact Us.

### About us

**ID:** PT Tourisma Indofranc adalah perusahaan travel dan concierge yang menyediakan layanan transportasi, penjemputan bandara, serta pengalaman perjalanan personal. Di Bali, kami membantu wisatawan domestik dan internasional mengatur perjalanan dari bandara menuju hotel, villa, maupun destinasi wisata, dengan mengutamakan kenyamanan, keamanan, ketepatan waktu, dan pelayanan profesional.

**EN:** PT Tourisma Indofranc is a travel and concierge company providing transportation, airport transfers and personalized travel experiences. In Bali, we help domestic and international travelers arrange journeys from the airport to hotels, villas and tourist destinations, with a focus on comfort, safety, punctuality and professional service.

### Vision / Visi

ID: Menjadi mitra perjalanan terpercaya di Bali yang dikenal atas profesionalisme, kepercayaan, dan kualitas pelayanan.

EN: To become a trusted travel partner in Bali, recognized for professionalism, reliability and service excellence.

### Mission / Misi

-   ID: Memberikan layanan perjalanan yang personal dan berkualitas. EN: Deliver high-quality, personalized travel services.
-   ID: Memperkenalkan destinasi, budaya, dan warisan Bali kepada wisatawan. EN: Showcase Bali's destinations, culture and heritage to travelers.
-   ID: Membangun kemitraan yang kuat untuk menciptakan perjalanan yang lancar. EN: Build strong partnerships to create seamless travel experiences.

Visi dan misi diadaptasi dari materi perusahaan yang semula berorientasi internasional, agar sesuai dengan cakupan Bali.

### Founder

Nama: Mohammad Nurdin. Jabatan: Founder & Principal. Gunakan foto founder dari materi About Us setelah memperoleh aset foto yang sesuai. Jangan menambahkan riwayat karier atau tahun pendirian tanpa data resmi.

## 4. Services / Layanan

  ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  ID / slug          Title EN                     Judul ID                  Deskripsi ID                                                                         Description EN
  ------------------ ---------------------------- ------------------------- ------------------------------------------------------------------------------------ ------------------------------------------------------------------------------
  meet-greet         Meet & Greet on Arrival      Penyambutan Kedatangan    Penyambutan di pintu kedatangan bandara dengan papan nama dan pendampingan bagasi.   Airport arrival welcome with a name sign and luggage assistance.

  airport-transfer   Airport Transfer             Transfer Bandara          Penjemputan dan pengantaran antara bandara dan destinasi Anda di Bali.               Pick-up and drop-off between the airport and your destination in Bali.

  hourly-charter     Hourly Charter               Sewa Mobil per Jam        Sewa kendaraan dengan pengemudi untuk kebutuhan wisata, meeting, atau bisnis.        Chauffeured vehicle hire for sightseeing, meetings or business needs.

  luxury-vehicle     Luxury Vehicle               Kendaraan Premium         Pilihan kendaraan premium dengan pengemudi profesional.                              Premium vehicles with professional drivers.

  vip-concierge      VIP Concierge                Concierge VIP             Bantuan personal untuk reservasi, perjalanan, dan kebutuhan khusus.                  Personalized assistance with reservations, travel and special requests.

  luggage-van        Luggage Van                  Transportasi Bagasi       Pengangkutan koper dan barang untuk keluarga, grup, dan acara korporat.              Luggage transportation for families, groups and corporate events.

  emergency-ticket   Emergency Ticket             Bantuan Tiket Darurat     Bantuan kebutuhan tiket penerbangan darurat dan perubahan jadwal.                    Assistance with urgent flight tickets and schedule changes.

  voa                Visa on Arrival Assistance   Bantuan Visa on Arrival   Bantuan informasi dan pengurusan VOA sesuai ketentuan imigrasi.                      Visa on Arrival guidance and assistance subject to immigration requirements.

  private-tour       Private Bali Tour            Wisata Privat Bali        Perjalanan wisata dengan kendaraan dan itinerary sesuai kebutuhan.                   Private sightseeing with a vehicle and itinerary tailored to your needs.
  ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

Private Bali Tour merupakan pengembangan konten dari layanan bespoke dan city tour serta arahan pengguna. Materi promosi menyebut airport transfer dan bantuan tiket 24/7; konfirmasi jam operasional sebelum menjadikannya jaminan. VOA bukan jaminan persetujuan visa.

## 5. Fleet / Armada

Pilihan kendaraan berdasarkan tabel terbaru yang diberikan pengguna. Ketersediaan aktual dan kapasitas kursi/koper harus dikonfirmasi.

| ID | Kendaraan | Kategori |
|---|---|---|
| avanza | Toyota Avanza | Economy |
| luggage-van | Luggage Van | Cargo only |
| innova-reborn | Toyota Innova Reborn | Comfort |
| innova-zenix | Toyota Innova Zenix | Executive |
| hiace | Toyota Hiace | Group |

Jangan tampilkan Alphard atau kendaraan lain sebagai pilihan booking tarif tetap. Luggage Van untuk bagasi, bukan pengangkutan penumpang.

## 6. Destinations & airport transfer pricing

Tarif IDR dari gambar tabel terbaru yang diberikan pengguna, digunakan sebagai data implementasi. Gambar berlabel Wijas Trans Bali; persetujuan komersial akhir Tourisma belum diverifikasi secara independen. Berlaku sebagai acuan airport pickup DPS; arah sebaliknya dan biaya tambahan belum ditetapkan.

| Zone | Destinations | Avanza / Luggage Van | Reborn | Zenix | Hiace |
|---|---|---:|---:|---:|---:|
| I | Tuban Area | 250000 | 300000 | 400000 | 500000 |
| II | Kuta, Legian, Kedonganan, Jimbaran | 300000 | 350000 | 550000 | 600000 |
| III | Seminyak, Sanur, Nusa Dua, Padma Utara, Ayana, Kutuh, Ungasan | 350000 | 400000 | 600000 | 650000 |
| IV | Denpasar, Kerobokan, Pantai Balangan, Uluwatu, Ubung, Batu Belig, Sawangan, Canggu | 400000 | 450000 | 650000 | 700000 |
| V | Ubud Center, Tabanan Kota, Tanah Lot, Abiansemal, Kediri, Mengwi, Kapal, Mambal, Pantai Keramas, Batu Bulan, Klungkung | 600000 | 650000 | 800000 | 850000 |
| VI | Kerambitan, Taro, Payangan, Gianyar, Tegallalang, Tampak Siring | 650000 | 750000 | 850000 | 1000000 |
| VII | Padang Bay, Candi Dasa, Manggis, Sidemen, Bangli | 750000 | 900000 | 1000000 | 1150000 |
| VIII | Bedugul, Kintamani, Surabrata | 850000 | 1050000 | 1150000 | 1200000 |
| IX | Kota Singaraja, Karangasem, Negara, Lovina, Munduk | 1150000 | 1200000 | 1350000 | 1450000 |
| X | Gilimanuk, Pulaki, Amed, Pemuteran, Tulamben, Buleleng | 1200000 | 1300000 | 1450000 | 1550000 |

### Machine-readable data (JSON)

```json
{
  "currency": "IDR",
  "airport": "DPS",
  "service": "airport_pickup",
  "price_status": "user_supplied_for_implementation",
  "vehicles": [
    {
      "id": "avanza",
      "name": "Toyota Avanza",
      "cargo_only": false
    },
    {
      "id": "luggage-van",
      "name": "Luggage Van",
      "cargo_only": true
    },
    {
      "id": "innova-reborn",
      "name": "Toyota Innova Reborn",
      "cargo_only": false
    },
    {
      "id": "innova-zenix",
      "name": "Toyota Innova Zenix",
      "cargo_only": false
    },
    {
      "id": "hiace",
      "name": "Toyota Hiace",
      "cargo_only": false
    }
  ],
  "zones": [
    {
      "id": "I",
      "destinations": [
        "Tuban Area"
      ],
      "prices": {
        "avanza": 250000,
        "luggage-van": 250000,
        "innova-reborn": 300000,
        "innova-zenix": 400000,
        "hiace": 500000
      }
    },
    {
      "id": "II",
      "destinations": [
        "Kuta",
        "Legian",
        "Kedonganan",
        "Jimbaran"
      ],
      "prices": {
        "avanza": 300000,
        "luggage-van": 300000,
        "innova-reborn": 350000,
        "innova-zenix": 550000,
        "hiace": 600000
      }
    },
    {
      "id": "III",
      "destinations": [
        "Seminyak",
        "Sanur",
        "Nusa Dua",
        "Padma Utara",
        "Ayana",
        "Kutuh",
        "Ungasan"
      ],
      "prices": {
        "avanza": 350000,
        "luggage-van": 350000,
        "innova-reborn": 400000,
        "innova-zenix": 600000,
        "hiace": 650000
      }
    },
    {
      "id": "IV",
      "destinations": [
        "Denpasar",
        "Kerobokan",
        "Pantai Balangan",
        "Uluwatu",
        "Ubung",
        "Batu Belig",
        "Sawangan",
        "Canggu"
      ],
      "prices": {
        "avanza": 400000,
        "luggage-van": 400000,
        "innova-reborn": 450000,
        "innova-zenix": 650000,
        "hiace": 700000
      }
    },
    {
      "id": "V",
      "destinations": [
        "Ubud Center",
        "Tabanan Kota",
        "Tanah Lot",
        "Abiansemal",
        "Kediri",
        "Mengwi",
        "Kapal",
        "Mambal",
        "Pantai Keramas",
        "Batu Bulan",
        "Klungkung"
      ],
      "prices": {
        "avanza": 600000,
        "luggage-van": 600000,
        "innova-reborn": 650000,
        "innova-zenix": 800000,
        "hiace": 850000
      }
    },
    {
      "id": "VI",
      "destinations": [
        "Kerambitan",
        "Taro",
        "Payangan",
        "Gianyar",
        "Tegallalang",
        "Tampak Siring"
      ],
      "prices": {
        "avanza": 650000,
        "luggage-van": 650000,
        "innova-reborn": 750000,
        "innova-zenix": 850000,
        "hiace": 1000000
      }
    },
    {
      "id": "VII",
      "destinations": [
        "Padang Bay",
        "Candi Dasa",
        "Manggis",
        "Sidemen",
        "Bangli"
      ],
      "prices": {
        "avanza": 750000,
        "luggage-van": 750000,
        "innova-reborn": 900000,
        "innova-zenix": 1000000,
        "hiace": 1150000
      }
    },
    {
      "id": "VIII",
      "destinations": [
        "Bedugul",
        "Kintamani",
        "Surabrata"
      ],
      "prices": {
        "avanza": 850000,
        "luggage-van": 850000,
        "innova-reborn": 1050000,
        "innova-zenix": 1150000,
        "hiace": 1200000
      }
    },
    {
      "id": "IX",
      "destinations": [
        "Kota Singaraja",
        "Karangasem",
        "Negara",
        "Lovina",
        "Munduk"
      ],
      "prices": {
        "avanza": 1150000,
        "luggage-van": 1150000,
        "innova-reborn": 1200000,
        "innova-zenix": 1350000,
        "hiace": 1450000
      }
    },
    {
      "id": "X",
      "destinations": [
        "Gilimanuk",
        "Pulaki",
        "Amed",
        "Pemuteran",
        "Tulamben",
        "Buleleng"
      ],
      "prices": {
        "avanza": 1200000,
        "luggage-van": 1200000,
        "innova-reborn": 1300000,
        "innova-zenix": 1450000,
        "hiace": 1550000
      }
    }
  ]
}
```

### Booking price rules

- Pilih destinasi individual, cari zona terkait, lalu lookup `zone.prices[vehicle_id]`.
- Tampilkan harga dengan `Intl.NumberFormat("id-ID", {style:"currency",currency:"IDR",maximumFractionDigits:0})`.
- Hitung ulang ketika kendaraan atau destinasi berubah; jangan kalikan tarif dengan jumlah penumpang.
- Destinasi tidak terdaftar atau layanan tanpa tarif: Request a Quote / Minta Penawaran; jangan gunakan tarif nol.
- Contoh: Kuta + Avanza = Rp300.000; Canggu + Zenix = Rp650.000; Ubud Center + Hiace = Rp850.000.
- Kirim zona, kendaraan, harga estimasi dan detail booking melalui WhatsApp. Konfirmasi ketersediaan dan total akhir oleh admin.
- Jangan menerapkan tarif airport pickup pada charter, private tour atau drop-off tanpa konfirmasi.

### Private Charter / Sewa Mobil 12 Jam

Tarif dari gambar terbaru pengguna, untuk implementasi; persetujuan komersial akhir tetap diperlukan.

| Vehicle | 12 hours (IDR) | Additional hour (IDR) |
|---|---:|---:|
| Avanza | 1550000 | 155000 |
| Luggage Van | 1550000 | 155000 |
| Innova Reborn | 1650000 | 165000 |
| Innova Zenix | 1800000 | 180000 |
| Hiace | 1950000 | 195000 |

### Optional add-ons / Layanan tambahan

| Item | IDR | Unit |
|---|---:|---|
| Baby Car Seat | 150000 | use |
| Garland | 200000 | pax |
| Mineral Water 330 ml | 10000 | bottle |
| VIP Service | 1000000 | pax |

### Structured charter and add-on data

```json
{
  "charter": {
    "service": "hourly_charter",
    "base_hours": 12,
    "price_status": "user_supplied_for_implementation",
    "vehicles": {
      "avanza": {
        "base_12h_idr": 1550000,
        "additional_hour_idr": 155000
      },
      "luggage-van": {
        "base_12h_idr": 1550000,
        "additional_hour_idr": 155000
      },
      "innova-reborn": {
        "base_12h_idr": 1650000,
        "additional_hour_idr": 165000
      },
      "innova-zenix": {
        "base_12h_idr": 1800000,
        "additional_hour_idr": 180000
      },
      "hiace": {
        "base_12h_idr": 1950000,
        "additional_hour_idr": 195000
      }
    }
  },
  "add_ons": [
    {
      "id": "baby-car-seat",
      "name_en": "Baby Car Seat",
      "name_id": "Kursi Bayi",
      "unit": "use",
      "price_idr": 150000
    },
    {
      "id": "garland",
      "name_en": "Garland",
      "name_id": "Kalung Bunga",
      "unit": "pax",
      "price_idr": 200000
    },
    {
      "id": "mineral-water",
      "name_en": "Mineral Water 330 ml",
      "name_id": "Air Mineral 330 ml",
      "unit": "bottle",
      "price_idr": 10000
    },
    {
      "id": "vip-service",
      "name_en": "VIP Service",
      "name_id": "Layanan VIP",
      "unit": "pax",
      "price_idr": 1000000
    }
  ]
}
```

### Calculation and implementation rules

- Charter: default 12 hours. For whole hours above 12, `base_12h_idr + (charter_hours - 12) * additional_hour_idr`. For shorter durations or fractional overtime, request a quote; no rounding or shorter-duration rate is supplied.
- Add-ons: `sum(price_idr * quantity)`; quantity is a nonnegative integer, default 0. For per-person services quantity cannot exceed passenger count. Baby seat quantity is number of uses, not automatically passenger count.
- Total estimate = selected service base + overtime (charter only) + selected add-ons. Never combine airport pickup and charter base rates unless separately requested and confirmed.
- Show base price, overtime, each add-on and total in existing booking UI. No redesign. Add-ons availability and compatibility require admin confirmation. Luggage Van is cargo-only.
- Example: Innova Reborn 14 hours + 1 baby seat + 2 bottles = 1650000 + 330000 + 150000 + 20000 = 2150000 IDR.
- Store `charter_hours`, `overtime_hours`, `base_price_idr`, `overtime_price_idr`, `add_ons` (id, quantity, unit_price_idr, subtotal_idr), `add_ons_total_idr`, `estimated_price_idr`. Recalculate server-side if backend exists.

Destinasi lain dan layanan tanpa tarif terkonfirmasi: Request a Quote / Minta Penawaran. Kebijakan pembatalan, biaya tunggu, tol, parkir, dan inklusi belum ditetapkan oleh Tourisma; jangan menyalin kebijakan Wijas sebagai kebijakan resmi.

## 7. Booking data specification

Spesifikasi usulan untuk mengisi form yang sudah ada. Tidak menentukan desain atau teknologi.

  -------------------------------------------------------------------------------------------------------------------------------------------------
  Field key             Label ID / EN                                        Type                               Required
  --------------------- ---------------------------------------------------- ---------------------------------- -----------------------------------
  service_type          Jenis layanan / Service type                         enum                               yes

  full_name             Nama lengkap / Full name                             string                             yes

  whatsapp              WhatsApp number                                      tel with country code              yes

  email                 Email                                                email                              optional

  flight_number         Nomor penerbangan / Flight number                    string                             airport pickup; drop-off optional

  terminal              Terminal / Terminal                                  domestic, international, unknown   airport pickup/drop-off

  pickup_date           Tanggal jemput / Pick-up date                        date                               yes

  pickup_time           Jam jemput / Pick-up time                            time                               yes

  flight_arrival_time   Jam tiba pesawat / Flight arrival time               time                               airport pickup

  pickup_location       Lokasi jemput / Pick-up location                     string                             yes

  destination_area      Area tujuan / Destination area                       string                             transfer

  destination_address   Hotel, villa atau alamat / Hotel, villa or address   string                             transfer

  vehicle_id            Pilihan kendaraan / Vehicle                          fleet slug                         yes

  passenger_count       Jumlah penumpang / Passengers                        integer                            yes

  luggage_count         Jumlah koper / Luggage                               integer                            yes

  charter_hours         Durasi sewa / Charter hours                          integer                            charter only

  itinerary             Rencana perjalanan / Itinerary                       text                               optional

  add_ons               Layanan tambahan / Add-ons                           array                              optional

  notes                 Catatan khusus / Special requests                    text                               optional

  privacy_consent       Persetujuan privasi / Privacy consent                boolean                            yes
  -------------------------------------------------------------------------------------------------------------------------------------------------

-   Service type values: `airport_pickup`, `airport_dropoff`, `private_tour`, `hourly_charter`, `luggage_transfer`, `vip_concierge`.
-   Timezone: `Asia/Makassar` (WITA, UTC+8). Currency: `IDR`. Languages: `id`, `en`.
-   Airport pickup: default pickup location DPS; nomor penerbangan contoh `GA 402`, `SQ 944` (contoh format saja).
-   Airport drop-off: default destination DPS; pickup dari hotel/villa/alamat.
-   Validasi tanggal, nomor kontak, jumlah penumpang dan bagasi terhadap kapasitas yang sudah disetujui. Jika kapasitas belum disetujui, minta konfirmasi admin. Jangan meminta paspor atau data pembayaran sensitif melalui form umum.
-   Booking status usulan: `pending`, `confirmed`, `driver_assigned`, `in_progress`, `completed`, `cancelled`.
-   Pengiriman formulir adalah permintaan reservasi, bukan konfirmasi otomatis. Jangan tampilkan booking ID atau status pembayaran seolah berhasil jika belum tersimpan di backend.

### WhatsApp message template

``` text
Halo Tourisma Indofranc, saya ingin melakukan reservasi.
Layanan: {{service_type}}
Nama: {{full_name}}
WhatsApp: {{whatsapp}}
Flight number: {{flight_number}}
Terminal: {{terminal}}
Tanggal & jam jemput (WITA): {{pickup_date}} {{pickup_time}}
Jam kedatangan pesawat: {{flight_arrival_time}}
Lokasi jemput: {{pickup_location}}
Destinasi: {{destination_area}} — {{destination_address}}
Kendaraan: {{vehicle_id}}
Zona: {{zone_id}}
Durasi charter / overtime: {{charter_hours}} / {{overtime_hours}}
Tarif dasar IDR: {{base_price_idr}}
Overtime IDR: {{overtime_price_idr}}
Layanan tambahan: {{add_ons_summary}}
Subtotal add-ons IDR: {{add_ons_total_idr}}
Estimasi total IDR: {{estimated_price_idr}}
Penumpang: {{passenger_count}}
Koper: {{luggage_count}}
Catatan: {{notes}}
Mohon konfirmasi ketersediaan dan harga. Terima kasih.
```

URL: `https://wa.me/6287780867880?text=` + URL-encoded message. Hilangkan field yang tidak relevan dengan layanan.

## 8. FAQ copy

  --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Question ID / EN                                                        Jawaban ID                                                                                  Answer EN
  ----------------------------------------------------------------------- ------------------------------------------------------------------------------------------- ------------------------------------------------------------------------------------------
  Bagaimana cara memesan? / How do I book?                                Isi formulir atau hubungi WhatsApp untuk konfirmasi harga dan ketersediaan.                 Complete the booking form or contact us on WhatsApp to confirm pricing and availability.

  Di mana saya dijemput? / Where will I be picked up?                     Tim akan menginformasikan titik temu sesuai terminal kedatangan Anda.                       Our team will provide the meeting point for your arrival terminal.

  Bagaimana jika penerbangan terlambat? / What if my flight is delayed?   Hubungi tim kami untuk mengatur ulang penjemputan sesuai kondisi dan ketentuan reservasi.   Contact our team to rearrange your pick-up subject to booking terms.

  Apakah bisa ke hotel atau villa? / Can I travel to a hotel or villa?    Ya, masukkan nama dan alamat tujuan Anda di Bali.                                           Yes, provide the name and address of your destination in Bali.

  Apakah bisa membawa banyak koper? / Can I bring extra luggage?          Informasikan jumlah koper agar tim dapat merekomendasikan kendaraan atau luggage van.       Tell us how many bags you have so we can recommend a suitable vehicle or luggage van.
  --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

## 9. SEO & footer content

-   Title EN: Bali Airport Transfer & Private Driver \| Tourisma Indofranc
-   Title ID: Airport Transfer Bali & Sewa Mobil dengan Driver \| Tourisma Indofranc
-   Meta EN: Arrange Bali airport transfers, private drivers, premium vehicles and personalized tours with Tourisma Indofranc. Request your booking today.
-   Meta ID: Pesan penjemputan Bandara Ngurah Rai, sewa mobil dengan driver, kendaraan premium dan wisata privat Bali bersama Tourisma Indofranc.
-   Footer: PT Tourisma Indofranc --- Travel & Concierge Services • Bali, Indonesia.
-   Copyright: © {{current_year}} PT Tourisma Indofranc. All rights reserved.
-   Social links: null until confirmed. Privacy policy and booking terms: pending official approval.

## 10. Data publishing checklist

-   [ ] Confirm WhatsApp, email, domain, office address, logo and operating hours.
-   [ ] Confirm fleet, photos, passenger and luggage capacities.
-   [ ] Confirm final commercial approval of user-supplied zone prices; confirm user-supplied charter prices, add-ons and booking terms.
-   [ ] Confirm payment methods, cancellation and delay policies.
-   [ ] Confirm any relationship with Wijas Trans Bali before displaying partner logos, portfolio, operational claims or its company profile.
-   [ ] Publish privacy notice and booking terms before collecting personal data.

## 11. Source notes

- `image(20261202-145239).webp`: latest user-supplied 12-hour charter, additional-hour and add-on tariff table. Supersedes previous reference-only charter/add-on status for implementation; final commercial approval remains pending.

- `image(10).webp`: tabel terbaru dari pengguna, menjadi acuan utama 10 zona dan 5 pilihan kendaraan untuk implementasi airport pickup.

-   Six supplied Tourisma Indofranc visuals: identity, founder, contact, services, brand direction and original mission/vision.
-   User direction: Bali-only travel and airport transfer, vehicle/destination selection and flight/passenger booking details.
-   `trsma.pdf`: company profile of PT Wisesa Jaya Santosa / Wijas Trans Bali, not Tourisma. Pages 7--8 fleet and services, pages 10--11 reference pricing. Do not reuse its founding year (2017), address, contact, partner logos or business history as Tourisma data.
-   Website copy, color hex codes, recommended capacity, booking schema, FAQ and SEO are implementation proposals, not independently verified corporate facts.
