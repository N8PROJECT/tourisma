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
  about: ["TOURISMA IndoFranc is a premium transport company in Bali. We are here to be your hope in Bali, offering safe, comfortable rides and support from your first arrival to your last flight.", "TOURISMA IndoFranc adalah perusahaan transportasi premium di Bali. Kami hadir sebagai harapan Anda di Bali, dengan perjalanan yang aman dan nyaman serta dukungan sejak pertama tiba hingga penerbangan terakhir."] as Copy,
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
  fixedPricing: ["Fixed Price. No Hidden Fees.", "Harga Tetap, Tanpa Biaya Tersembunyi"],
  includedCosts: ["Fuel, Driver & Parking Included", "Sudah Termasuk BBM, Driver & Parkir"],
  welcome: ["One World, One Bali, One Service", "Harga Murah, Pelayanan Prima"],
  comfort: ["Luxury, Safe, Comfortable", "Mewah, Aman, Nyaman"],
} satisfies Record<string, Copy>;

export const arrivalServiceCopy = {
  heading: ["Meet & Greet on Arrival — Free", "Meet & Greet Gratis Saat Tiba"],
  meeting: ["Your driver waits at the arrival gate with a sign bearing your name.", "Pengemudi menunggu di pintu kedatangan dengan papan nama Anda."],
  extras: ["Luggage assistance, a welcome drink, and a free 15-minute stop for a SIM card or currency exchange.", "Bantuan membawa bagasi, minuman selamat datang, dan singgah gratis 15 menit untuk membeli kartu SIM atau menukar uang."],
  delayHeading: ["Flight Delay? We Still Wait.", "Penerbangan Terlambat? Kami Tetap Menunggu."],
  delays: ["Delayed by an hour, three hours, or until early morning? Your driver will still wait at no extra charge.", "Terlambat satu jam, tiga jam, atau sampai dini hari? Pengemudi tetap menunggu tanpa biaya tambahan."],
  payment: ["Pay after arrival. No deposit required to book.", "Bayar setelah tiba. Pemesanan tanpa uang muka."],
  currency: ["Prices are in Indonesian rupiah (IDR).", "Harga dalam rupiah Indonesia (IDR)."],
} satisfies Record<string, Copy>;

export const travelerCopy = {
  title: ["Welcome the World", "Selamat Datang, Dunia"],
  welcome: ["Travelers of all nationalities are welcome in Bali.", "Wisatawan dari semua negara disambut di Bali."],
  languages: ["Our drivers speak Bahasa Indonesia and English.", "Pengemudi kami berbahasa Indonesia dan Inggris."],
  preferences: ["Halal, vegetarian, and family-friendly options.", "Pilihan halal, vegetarian, dan ramah keluarga."],
} satisfies Record<string, Copy>;

export const travelerOrigins = [
  {flag: "eu", name: ["Europe", "Eropa"]},
  {flag: "us", name: ["USA", "Amerika Serikat"]},
  {flag: "au", name: ["Australia", "Australia"]},
  {flag: "ru", name: ["Russia", "Rusia"]},
  {flag: "cn", name: ["China", "Tiongkok"]},
  {flag: "in", name: ["India", "India"]},
  {flag: "tw", name: ["Taiwan", "Taiwan"]},
] satisfies {flag: string; name: Copy}[];

export const airportTransferBenefits = [
  arrivalServiceCopy.meeting,
  arrivalServiceCopy.extras,
  arrivalServiceCopy.delays,
  airportTransferCopy.includedCosts,
  airportTransferCopy.fixedPricing,
  arrivalServiceCopy.currency,
  arrivalServiceCopy.payment,
] satisfies Copy[];

type Service = {id: string; title: string; subtitle: string; description: string; categories: Category[]; photo: string};
export const services: Service[] = [
  {id: "airport-transfer", title: "Airport Transfer", subtitle: "On-time airport pick-ups and drop-offs.", description: "Book a private ride between Ngurah Rai International Airport and your hotel or villa.", categories: ["airport"], photo: "service-airport-transfer"},
  {id: "hourly-charter", title: "Hourly Charter", subtitle: "Hourly car hire tailored to your plans.", description: "Hire a car with a driver by the hour or book a 12-hour private tour around Bali.", categories: ["driver"], photo: "service-hourly-charter"},
  {id: "luxury-vehicle", title: "Luxury Vehicle", subtitle: "A premium fleet for a comfortable private ride.", description: "Choose a clean, well-maintained vehicle with a professional driver.", categories: ["luxury", "driver"], photo: "service-luxury-vehicle"},
  {id: "vip-concierge", title: "VIP Concierge", subtitle: "A personal welcome at the aircraft’s jet bridge.", description: "Meet your VIP concierge at the jet bridge after disembarking and get priority assistance through your arrival.", categories: ["concierge"], photo: "service-vip-jet-bridge"},
  {id: "luggage-van", title: "Luggage Van", subtitle: "Safe, professional baggage transport.", description: "Request a custom luggage transport quote for families, groups, or corporate events.", categories: ["airport"], photo: "service-luggage-van"},
  {id: "emergency-ticket", title: "Emergency Ticket", subtitle: "Fast, 24/7 help with urgent tickets.", description: "Get help around the clock with last-minute flight tickets and urgent schedule changes.", categories: ["concierge"], photo: "service-emergency-ticket"},
  {id: "voa", title: "Visa on Arrival (VOA)", subtitle: "Help with a quick, straightforward VOA process.", description: "Get guidance on the Visa on Arrival process. Eligibility and approval follow immigration requirements.", categories: ["concierge"], photo: "service-voa"},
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
  {question: ["Where will I be picked up?", "Di mana saya dijemput?"], answer: arrivalServiceCopy.meeting},
  {question: ["What if my flight is delayed?", "Bagaimana jika penerbangan terlambat?"], answer: arrivalServiceCopy.delays},
  {question: ["Can I travel to a hotel or villa?", "Apakah bisa ke hotel atau vila?"], answer: ["Yes. Enter the name and address of your hotel or villa. Request a quote for destinations without a listed rate, including Ubud.", "Ya. Masukkan nama dan alamat hotel atau vila. Minta penawaran untuk destinasi tanpa tarif tercantum, termasuk Ubud."]},
  {question: ["Can I bring extra luggage?", "Apakah bisa membawa banyak koper?"], answer: ["Tell us how many bags you have so we can recommend a suitable vehicle or luggage van.", "Informasikan jumlah koper agar tim dapat merekomendasikan kendaraan atau kendaraan bagasi."]},
  {question: ["What is included in the airport transfer price?", "Apa yang sudah termasuk dalam tarif transfer bandara?"], answer: ["Fixed airport transfer rates include fuel, driver and parking, with no hidden fees. You’ll travel in a clean, well-maintained vehicle with an Indonesian- and English-speaking driver.", "Tarif tetap transfer bandara sudah termasuk BBM, pengemudi, dan parkir tanpa biaya tersembunyi. Kendaraan bersih dan terawat dengan pengemudi berbahasa Indonesia dan Inggris."]},
  {question: ["What does free Meet & Greet include?", "Apa saja yang termasuk Meet & Greet gratis?"], answer: arrivalServiceCopy.extras},
  {question: ["When do I pay for my airport pick-up?", "Kapan saya membayar penjemputan bandara?"], answer: arrivalServiceCopy.payment},
];

export const reviews: {quote: Copy; name: string; country: string; rating: number; photo: string}[] = [];

const baliClock = new Intl.DateTimeFormat("sv-SE", {timeZone: "Asia/Makassar", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23"});
export const baliNow = () => baliClock.format(new Date()).replace(" ", "T");
