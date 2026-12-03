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

export const airportTransferCopy = {
  title: ["Private Airport Transfer in Bali", "Layanan Private Airport Transfer Bali"],
  fixedPricing: ["Fixed Prices. No Hidden Fees.", "Harga Fix, Transparan, Tanpa Biaya Tersembunyi"],
  includedCosts: ["Fuel, Driver & Parking Included", "Sudah Termasuk BBM, Driver & Parkir"],
  welcome: ["One World, One Bali, One Service", "Harga Murah, Pelayanan Prima"],
  comfort: ["Luxury, Safe, Comfortable", "Mewah, Aman, Nyaman"],
} satisfies Record<string, Copy>;

export const airportTransferBenefits = [
  ["Your driver waits in the arrivals area with a personalized name sign, helps with your luggage, and waits if your flight is delayed.", "Pengemudi menunggu di area kedatangan dengan papan nama, membantu membawa koper, dan tetap menunggu jika penerbangan terlambat."],
  airportTransferCopy.includedCosts,
  airportTransferCopy.fixedPricing,
  ["24/7 WhatsApp support and Indonesian- and English-speaking drivers.", "Dukungan WhatsApp 24/7 dan pengemudi berbahasa Indonesia dan Inggris."],
  ["Clean, well-maintained vehicles for domestic and international travelers of all nationalities.", "Kendaraan bersih dan terawat untuk wisatawan domestik dan internasional dari semua kewarganegaraan."],
] satisfies Copy[];

type Service = {id: string; title: Copy; subtitle: Copy; description: Copy; categories: Category[]; photo?: string};
export const services: Service[] = [
  {id: "airport-transfer", title: ["Airport Transfer", "Transfer Bandara"], subtitle: airportTransferCopy.includedCosts, description: airportTransferCopy.title, categories: ["airport"], photo: "service-airport-transfer"},
  {id: "hourly-charter", title: ["Private Driver", "Pengemudi Pribadi"], subtitle: ["Flexible journeys across Bali", "Perjalanan fleksibel di Bali"], description: ["Hourly chauffeured vehicle hire for sightseeing, meetings or business needs.", "Sewa kendaraan per jam dengan pengemudi untuk wisata, rapat, atau keperluan bisnis."], categories: ["driver"], photo: "service-hourly-charter"},
  {id: "luxury-vehicle", title: ["Luxury Vehicle", "Kendaraan Premium"], subtitle: ["Travel in comfort and style", "Bepergian dengan nyaman dan bergaya"], description: ["Premium vehicle options with professional drivers.", "Pilihan kendaraan premium dengan pengemudi profesional."], categories: ["luxury", "driver"], photo: "service-luxury-vehicle"},
  {id: "private-tour", title: ["Private Bali Tour", "Wisata Privat Bali"], subtitle: ["Explore Bali at your own pace", "Jelajahi Bali sesuai ritme Anda"], description: ["Private sightseeing with a vehicle and itinerary tailored to your needs.", "Perjalanan wisata dengan kendaraan dan rencana perjalanan sesuai kebutuhan."], categories: ["driver"], photo: "service-private-tour"},
  {id: "meet-greet", title: ["Meet & Greet", "Penyambutan Bandara"], subtitle: ["Free with airport pick-up", "Gratis untuk penjemputan bandara"], description: airportTransferBenefits[0], categories: ["airport", "concierge"], photo: "service-meet-greet"},
  {id: "vip-concierge", title: ["VIP Concierge", "Concierge VIP"], subtitle: ["Personalized travel assistance", "Bantuan perjalanan personal"], description: ["Personalized assistance with reservations, travel and special requests.", "Bantuan personal untuk reservasi, perjalanan, dan kebutuhan khusus."], categories: ["concierge"], photo: "service-vip-concierge"},
  {id: "luggage-van", title: ["Luggage Van", "Kendaraan Bagasi"], subtitle: ["Extra luggage space by quotation", "Ruang bagasi tambahan melalui penawaran"], description: ["Request a custom luggage transport quote for families, groups or corporate events.", "Minta penawaran khusus untuk pengangkutan bagasi keluarga, grup, atau acara perusahaan."], categories: ["airport"], photo: "service-luggage-van"},
  {id: "emergency-ticket", title: ["Emergency Ticket Assistance", "Bantuan Tiket Darurat"], subtitle: ["Urgent travel assistance", "Bantuan perjalanan darurat"], description: ["Assistance with urgent flight tickets and schedule changes.", "Bantuan kebutuhan tiket penerbangan darurat dan perubahan jadwal."], categories: ["concierge"]},
  {id: "voa", title: ["Visa on Arrival Assistance", "Bantuan Visa on Arrival"], subtitle: ["Arrival guidance", "Panduan kedatangan"], description: ["Visa on Arrival guidance and assistance subject to immigration requirements.", "Bantuan informasi dan pengurusan VOA sesuai ketentuan imigrasi."], categories: ["concierge"]},
];

export const fleet = {
  avanza: "Toyota Avanza",
  "innova-reborn": "Toyota Innova Reborn",
  "innova-zenix": "Toyota Innova Zenix",
  hiace: "Toyota Hiace",
};
export const airport: Copy = ["I Gusti Ngurah Rai International Airport (DPS)", "Bandara Internasional I Gusti Ngurah Rai (DPS)"];
export const routes = ["Kuta", "Seminyak", "Canggu", "Ubud"];

export const faq: {question: Copy; answer: Copy}[] = [
  {question: ["How do I book?", "Bagaimana cara memesan?"], answer: ["Use the booking form to check prices and confirm availability with us on WhatsApp. We offer 24/7 WhatsApp support for domestic and international travelers of all nationalities.", "Cek tarif di formulir dan konfirmasi ketersediaan melalui WhatsApp. Dukungan WhatsApp tersedia 24/7 untuk wisatawan domestik dan internasional dari semua kewarganegaraan."]},
  {question: ["Where will I be picked up?", "Di mana saya dijemput?"], answer: ["Free Meet & Greet is included with airport pick-up. Your driver will wait in the arrivals area with a sign bearing your name and help with your luggage.", "Penjemputan bandara sudah termasuk Meet & Greet gratis. Pengemudi menunggu di area kedatangan dengan papan nama Anda dan membantu membawa koper."]},
  {question: ["What if my flight is delayed?", "Bagaimana jika penerbangan terlambat?"], answer: ["Your driver will wait if your flight is delayed. You can reach us on WhatsApp 24/7.", "Pengemudi tetap menunggu jika penerbangan terlambat. Anda bisa menghubungi kami melalui WhatsApp 24/7."]},
  {question: ["Can I travel to a hotel or villa?", "Apakah bisa ke hotel atau vila?"], answer: ["Yes. Enter the name and address of your hotel or villa. Request a quote for destinations without a listed rate, including Ubud.", "Ya. Masukkan nama dan alamat hotel atau vila. Minta penawaran untuk destinasi tanpa tarif tercantum, termasuk Ubud."]},
  {question: ["Can I bring extra luggage?", "Apakah bisa membawa banyak koper?"], answer: ["Tell us how many bags you have so we can recommend a suitable vehicle or luggage van.", "Informasikan jumlah koper agar tim dapat merekomendasikan kendaraan atau kendaraan bagasi."]},
  {question: ["What is included in the airport transfer price?", "Apa yang sudah termasuk dalam tarif transfer bandara?"], answer: ["Fixed airport transfer rates include fuel, driver and parking, with no hidden fees. You’ll travel in a clean, well-maintained vehicle with an Indonesian- and English-speaking driver.", "Tarif tetap transfer bandara sudah termasuk BBM, pengemudi, dan parkir tanpa biaya tersembunyi. Kendaraan bersih dan terawat dengan pengemudi berbahasa Indonesia dan Inggris."]},
];

export const reviews: {quote: Copy; name: string; country: string; rating: number; photo: string}[] = [];

const baliClock = new Intl.DateTimeFormat("sv-SE", {timeZone: "Asia/Makassar", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23"});
export const baliNow = () => baliClock.format(new Date()).replace(" ", "T");
