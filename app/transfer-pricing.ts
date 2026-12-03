// Official Tourisma IndoFranc 2026 pricelist.
export const zones = [
  {id: "I", destinations: ["Tuban Area"], prices: {avanza: 500000, "innova-reborn": 550000, "innova-zenix": 750000, hiace: 750000}},
  {id: "II", destinations: ["Kuta", "Legian", "Kedonganan", "Jimbaran"], prices: {avanza: 550000, "innova-reborn": 600000, "innova-zenix": 800000, hiace: 850000}},
  {id: "III", destinations: ["Seminyak", "Sanur", "Nusa Dua"], prices: {avanza: 600000, "innova-reborn": 650000, "innova-zenix": 850000, hiace: 900000}},
  {id: "IV", destinations: ["Denpasar", "Kerobokan", "Uluwatu", "Canggu"], prices: {avanza: 650000, "innova-reborn": 700000, "innova-zenix": 950000, hiace: 950000}},
  {id: "V", destinations: ["Kerambitan", "Taro", "Payangan", "Gianyar"], prices: {avanza: 850000, "innova-reborn": 1050000, "innova-zenix": 1200000, hiace: 1250000}},
  {id: "VI", destinations: ["Padang Bai", "Candi Dasa", "Manggis"], prices: {avanza: 1000000, "innova-reborn": 1250000, "innova-zenix": 1250000, hiace: 1400000}},
  {id: "VII", destinations: ["Bedugul", "Kintamani", "Surabrata"], prices: {avanza: 1100000, "innova-reborn": 1300000, "innova-zenix": 1450000, hiace: 1550000}},
  {id: "VIII", destinations: ["Singaraja", "Karangasem", "Negara", "Lovina"], prices: {avanza: 1400000, "innova-reborn": 1450000, "innova-zenix": 1700000, hiace: 1850000}},
  {id: "IX", destinations: ["Amed", "Tulamben"], prices: {avanza: 1500000, "innova-reborn": 1600000, "innova-zenix": 1850000, hiace: 2000000}},
  {id: "X", destinations: ["Gilimanuk"], prices: {avanza: 1600000, "innova-reborn": 1700000, "innova-zenix": 2000000, hiace: 2200000}},
] as const;

export const charterRates = {
  avanza: {base: 1700000, extraHour: 305000},
  "innova-reborn": {base: 1800000, extraHour: 315000},
  "innova-zenix": {base: 1950000, extraHour: 330000},
  hiace: {base: 2100000, extraHour: 345000},
} as const;

export type FixedPriceVehicle = keyof typeof charterRates;
export type TripType = "airport_pickup" | "airport_dropoff" | "hourly_charter" | "private_tour";

export const meetAndGreet = {label: ["Free Meet & Greet Included", "Sudah Termasuk Meet & Greet Gratis"], price: 0} as const;

export const addOns = [
  {id: "baby-car-seat", label: ["Baby Car Seat", "Kursi Bayi"], unit: "use", price: 300000},
  {id: "garland", label: ["Flower Garland", "Kalung Bunga"], unit: "pax", price: 350000},
  {id: "vip-service", label: ["VIP Service", "Layanan VIP"], unit: "pax", price: 2500000},
] as const;

export const charterBaseHours = 12;

// Planning limits for standard suitcases with the listed passengers on board.
export const passengerVehicleCapacity = {
  avanza: {passengers: 4, luggage: 2},
  "innova-reborn": {passengers: 5, luggage: 4},
  "innova-zenix": {passengers: 5, luggage: 4},
  hiace: {passengers: 10, luggage: 8},
} satisfies Record<FixedPriceVehicle, {passengers: number; luggage: number}>;

export const fixedPriceVehicles = Object.keys(charterRates) as FixedPriceVehicle[];
export const quoteOnlyDestinations = ["Ubud"] as const;
export const findZone = (destination: string) => zones.find(zone => zone.destinations.some(place => place === destination));

export function startingPrice(vehicle: FixedPriceVehicle) {
  return Math.min(...zones.map(zone => zone.prices[vehicle]));
}

export function tripPrice(trip: TripType, destination: string, vehicle: string, hours: number) {
  if (!Object.hasOwn(charterRates, vehicle)) return;
  const key = vehicle as FixedPriceVehicle;
  if (trip === "airport_pickup" || trip === "airport_dropoff") {
    const base = findZone(destination)?.prices[key];
    if (base !== undefined) return {base, overtimeHours: 0, overtime: 0};
  }
  if (trip === "hourly_charter" && Number.isFinite(hours) && hours >= charterBaseHours) {
    const {base, extraHour} = charterRates[key];
    const overtimeHours = hours - charterBaseHours;
    const overtime = Math.round(overtimeHours * extraHour);
    if (Number.isSafeInteger(base + overtime)) return {base, overtimeHours, overtime};
  }
}

const currency = {
  en: new Intl.NumberFormat("en-US", {style: "currency", currency: "IDR", currencyDisplay: "code", maximumFractionDigits: 0}),
  id: new Intl.NumberFormat("id-ID", {style: "currency", currency: "IDR", maximumFractionDigits: 0}),
};
export const formatIdr = (price: number, language: keyof typeof currency) => currency[language].format(price).replace(/\s/g, language === "id" ? "" : " ");
