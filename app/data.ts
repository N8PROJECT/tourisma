export type Language = "en" | "id";
export type Copy = readonly [string, string];
export const translate = (language: Language, [en, id]: Copy) => language === "id" ? id : en;

export const company = {
  name: "PT Tourisma Indofranc",
  brand: "Tourisma Indofranc",
  founder: "Mohammad Nurdin",
  role: ["Founder & Principal", "Pendiri & Pimpinan"] as Copy,
  tagline: "Excellence Beyond Borders",
  originalTagline: "Menghubungkan Indonesia ke Seluruh Dunia",
  area: "Bali, Indonesia",
  whatsapp: "+62 877-8086-7880",
  whatsappUrl: "https://wa.me/6287780867880",
  email: "info@tourismaindofranc.com",
  website: "https://www.tourismaindofranc.com",
};

export const seo = {
  en: { title: "Bali Airport Transfer & Private Driver | Tourisma Indofranc", description: "Arrange Bali airport transfers, private drivers, premium vehicles and personalized tours with Tourisma Indofranc. Request your booking today." },
  id: { title: "Airport Transfer Bali & Sewa Mobil dengan Driver | Tourisma Indofranc", description: "Pesan penjemputan Bandara Ngurah Rai, sewa mobil dengan driver, kendaraan premium dan wisata privat Bali bersama Tourisma Indofranc." },
};

export const profile = {
  about: ["PT Tourisma Indofranc is a travel and concierge company providing transportation, airport transfers and personalized travel experiences. In Bali, we help domestic and international travelers arrange journeys from the airport to hotels, villas and tourist destinations, with a focus on comfort, safety, punctuality and professional service.", "PT Tourisma Indofranc adalah perusahaan travel dan concierge yang menyediakan layanan transportasi, penjemputan bandara, serta pengalaman perjalanan personal. Di Bali, kami membantu wisatawan domestik dan internasional mengatur perjalanan dari bandara menuju hotel, villa, maupun destinasi wisata, dengan mengutamakan kenyamanan, keamanan, ketepatan waktu, dan pelayanan profesional."] as Copy,
  vision: ["To become a trusted travel partner in Bali, recognized for professionalism, reliability and service excellence.", "Menjadi mitra perjalanan terpercaya di Bali yang dikenal atas profesionalisme, kepercayaan, dan kualitas pelayanan."] as Copy,
  mission: [
    ["Deliver high-quality, personalized travel services.", "Memberikan layanan perjalanan yang personal dan berkualitas."],
    ["Showcase Bali’s destinations, culture and heritage to travelers.", "Memperkenalkan destinasi, budaya, dan warisan Bali kepada wisatawan."],
    ["Build strong partnerships to create seamless travel experiences.", "Membangun kemitraan yang kuat untuk menciptakan perjalanan yang lancar."],
  ] satisfies Copy[],
};

export const categories = {
  all: ["All", "Semua"],
  airport: ["Airport Transfer", "Transfer Bandara"],
  driver: ["Private Driver", "Pengemudi Pribadi"],
  luxury: ["Luxury Vehicles", "Kendaraan Premium"],
  concierge: ["Concierge", "Concierge"],
} satisfies Record<string, Copy>;
export type Category = keyof typeof categories;

type Service = {id: string; title: Copy; subtitle: Copy; description: Copy; categories: Category[]; photo?: string};
export const services: Service[] = [
  {id: "airport-transfer", title: ["Airport Transfer", "Transfer Bandara"], subtitle: ["From DPS airport to your hotel or villa", "Dari Bandara DPS ke hotel atau villa Anda"], description: ["Pick-up and drop-off between the airport and your destination in Bali.", "Penjemputan dan pengantaran antara bandara dan destinasi Anda di Bali."], categories: ["airport"], photo: "service-airport-transfer"},
  {id: "hourly-charter", title: ["Private Driver", "Pengemudi Pribadi"], subtitle: ["Flexible journeys across Bali", "Perjalanan fleksibel di Bali"], description: ["Hourly chauffeured vehicle hire for sightseeing, meetings or business needs.", "Sewa kendaraan per jam dengan pengemudi untuk wisata, rapat, atau keperluan bisnis."], categories: ["driver"], photo: "service-hourly-charter"},
  {id: "luxury-vehicle", title: ["Luxury Vehicle", "Kendaraan Premium"], subtitle: ["Travel in comfort and style", "Bepergian dengan nyaman dan bergaya"], description: ["Premium vehicle options with professional drivers.", "Pilihan kendaraan premium dengan pengemudi profesional."], categories: ["luxury", "driver"], photo: "service-luxury-vehicle"},
  {id: "private-tour", title: ["Private Bali Tour", "Wisata Privat Bali"], subtitle: ["Explore Bali at your own pace", "Jelajahi Bali sesuai ritme Anda"], description: ["Private sightseeing with a vehicle and itinerary tailored to your needs.", "Perjalanan wisata dengan kendaraan dan rencana perjalanan sesuai kebutuhan."], categories: ["driver"], photo: "service-private-tour"},
  {id: "meet-greet", title: ["Meet & Greet", "Penyambutan Bandara"], subtitle: ["Personalized arrival assistance", "Bantuan kedatangan personal"], description: ["Airport arrival welcome with a name sign and luggage assistance.", "Penyambutan di pintu kedatangan bandara dengan papan nama dan pendampingan bagasi."], categories: ["airport", "concierge"], photo: "service-meet-greet"},
  {id: "vip-concierge", title: ["VIP Concierge", "Concierge VIP"], subtitle: ["Personalized travel assistance", "Bantuan perjalanan personal"], description: ["Personalized assistance with reservations, travel and special requests.", "Bantuan personal untuk reservasi, perjalanan, dan kebutuhan khusus."], categories: ["concierge"], photo: "service-vip-concierge"},
  {id: "luggage-van", title: ["Luggage Van", "Kendaraan Bagasi"], subtitle: ["Extra space for your luggage", "Ruang tambahan untuk bagasi Anda"], description: ["Luggage transportation for families, groups and corporate events.", "Pengangkutan koper dan barang untuk keluarga, grup, dan acara korporat."], categories: ["airport"], photo: "service-luggage-van"},
  {id: "emergency-ticket", title: ["Emergency Ticket Assistance", "Bantuan Tiket Darurat"], subtitle: ["Urgent travel assistance", "Bantuan perjalanan darurat"], description: ["Assistance with urgent flight tickets and schedule changes.", "Bantuan kebutuhan tiket penerbangan darurat dan perubahan jadwal."], categories: ["concierge"]},
  {id: "voa", title: ["Visa on Arrival Assistance", "Bantuan Visa on Arrival"], subtitle: ["Arrival guidance", "Panduan kedatangan"], description: ["Visa on Arrival guidance and assistance subject to immigration requirements.", "Bantuan informasi dan pengurusan VOA sesuai ketentuan imigrasi."], categories: ["concierge"]},
];

export const fleet = {
  avanza: "Toyota Avanza",
  "innova-reborn": "Toyota Innova Reborn",
  "innova-zenix": "Toyota Innova Zenix",
  hiace: "Toyota Hiace",
  "luggage-van": "Luggage Van",
};
export const airport: Copy = ["I Gusti Ngurah Rai International Airport (DPS)", "Bandara Internasional I Gusti Ngurah Rai (DPS)"];
export const routes = ["Kuta", "Seminyak", "Canggu", "Ubud Center"];

export const faq: {question: Copy; answer: Copy}[] = [
  {question: ["How do I book?", "Bagaimana cara memesan?"], answer: ["Complete the booking form or contact us on WhatsApp to confirm pricing and availability.", "Isi formulir atau hubungi WhatsApp untuk konfirmasi harga dan ketersediaan."]},
  {question: ["Where will I be picked up?", "Di mana saya dijemput?"], answer: ["Our team will provide the meeting point for your arrival terminal.", "Tim akan menginformasikan titik temu sesuai terminal kedatangan Anda."]},
  {question: ["What if my flight is delayed?", "Bagaimana jika penerbangan terlambat?"], answer: ["Contact our team to rearrange your pick-up subject to booking terms.", "Hubungi tim kami untuk mengatur ulang penjemputan sesuai kondisi dan ketentuan reservasi."]},
  {question: ["Can I travel to a hotel or villa?", "Apakah bisa ke hotel atau villa?"], answer: ["Yes, provide the name and address of your destination in Bali.", "Ya, masukkan nama dan alamat tujuan Anda di Bali."]},
  {question: ["Can I bring extra luggage?", "Apakah bisa membawa banyak koper?"], answer: ["Tell us how many bags you have so we can recommend a suitable vehicle or luggage van.", "Informasikan jumlah koper agar tim dapat merekomendasikan kendaraan atau kendaraan bagasi."]},
];

export const reviews: {quote: Copy; name: string; country: string; rating: number; photo: string}[] = [];

const baliClock = new Intl.DateTimeFormat("sv-SE", {timeZone: "Asia/Makassar", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23"});
export const baliNow = () => baliClock.format(new Date()).replace(" ", "T");
