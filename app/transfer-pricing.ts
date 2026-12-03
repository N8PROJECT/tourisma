// Source: tourisma-indofranc-website-content-v4.md, section 6.
// These user-supplied rates are estimates pending commercial confirmation.
export const zones = [
  {id: "I", destinations: ["Tuban Area"], prices: {"avanza":250000,"luggage-van":250000,"innova-reborn":300000,"innova-zenix":400000,"hiace":500000}},
  {id: "II", destinations: ["Kuta","Legian","Kedonganan","Jimbaran"], prices: {"avanza":300000,"luggage-van":300000,"innova-reborn":350000,"innova-zenix":550000,"hiace":600000}},
  {id: "III", destinations: ["Seminyak","Sanur","Nusa Dua","Padma Utara","Ayana","Kutuh","Ungasan"], prices: {"avanza":350000,"luggage-van":350000,"innova-reborn":400000,"innova-zenix":600000,"hiace":650000}},
  {id: "IV", destinations: ["Denpasar","Kerobokan","Pantai Balangan","Uluwatu","Ubung","Batu Belig","Sawangan","Canggu"], prices: {"avanza":400000,"luggage-van":400000,"innova-reborn":450000,"innova-zenix":650000,"hiace":700000}},
  {id: "V", destinations: ["Ubud Center","Tabanan Kota","Tanah Lot","Abiansemal","Kediri","Mengwi","Kapal","Mambal","Pantai Keramas","Batu Bulan","Klungkung"], prices: {"avanza":600000,"luggage-van":600000,"innova-reborn":650000,"innova-zenix":800000,"hiace":850000}},
  {id: "VI", destinations: ["Kerambitan","Taro","Payangan","Gianyar","Tegallalang","Tampak Siring"], prices: {"avanza":650000,"luggage-van":650000,"innova-reborn":750000,"innova-zenix":850000,"hiace":1000000}},
  {id: "VII", destinations: ["Padang Bay","Candi Dasa","Manggis","Sidemen","Bangli"], prices: {"avanza":750000,"luggage-van":750000,"innova-reborn":900000,"innova-zenix":1000000,"hiace":1150000}},
  {id: "VIII", destinations: ["Bedugul","Kintamani","Surabrata"], prices: {"avanza":850000,"luggage-van":850000,"innova-reborn":1050000,"innova-zenix":1150000,"hiace":1200000}},
  {id: "IX", destinations: ["Kota Singaraja","Karangasem","Negara","Lovina","Munduk"], prices: {"avanza":1150000,"luggage-van":1150000,"innova-reborn":1200000,"innova-zenix":1350000,"hiace":1450000}},
  {id: "X", destinations: ["Gilimanuk","Pulaki","Amed","Pemuteran","Tulamben","Buleleng"], prices: {"avanza":1200000,"luggage-van":1200000,"innova-reborn":1300000,"innova-zenix":1450000,"hiace":1550000}},
] as const;

export const charterRates = {
  "avanza": {base: 1550000, extraHour: 155000},
  "luggage-van": {base: 1550000, extraHour: 155000},
  "innova-reborn": {base: 1650000, extraHour: 165000},
  "innova-zenix": {base: 1800000, extraHour: 180000},
  "hiace": {base: 1950000, extraHour: 195000},
};

export const addOns = [
  {id: "baby-car-seat", label: ["Baby Car Seat","Kursi Bayi"], unit: "use", price: 150000},
  {id: "garland", label: ["Garland","Kalung Bunga"], unit: "pax", price: 200000},
  {id: "mineral-water", label: ["Mineral Water 330 ml","Air Mineral 330 ml"], unit: "bottle", price: 10000},
  {id: "vip-service", label: ["VIP Service","Layanan VIP"], unit: "pax", price: 1000000},
] as const;

export const charterBaseHours = 12;

// Planning limits for standard suitcases with the listed passengers on board.
// Tourisma must confirm these estimates for the actual vehicle and luggage.
export const passengerVehicleCapacity = {
  avanza: {passengers: 4, luggage: 2},
  "innova-reborn": {passengers: 5, luggage: 4},
  "innova-zenix": {passengers: 5, luggage: 4},
  hiace: {passengers: 10, luggage: 8},
} as const;

export const findZone = (destination: string) => zones.find(zone => zone.destinations.some(place => place === destination));
export const idr = new Intl.NumberFormat("id-ID", {style: "currency", currency: "IDR", maximumFractionDigits: 0});
