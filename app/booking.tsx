"use client";

import { useEffect, useImperativeHandle, useRef, useState, type FormEvent, type ReactNode, type Ref, type RefObject } from "react";
import { ArrowRight, CalendarDays, CarFront, ChevronDown, MapPin, Search, User, Users, X } from "lucide-react";
import { airportTransferCopy, arrivalServiceCopy, baliNow, company, fleet, routes, translate, type Copy, type Language } from "./data";
import { exchangeRateRefreshMs, formatUsd, type ExchangeRate } from "./exchange-rate";
import { addOns, charterBaseHours, findZone, fixedPriceVehicles, formatIdr, meetAndGreet, passengerVehicleCapacity, quoteOnlyDestinations, startingPrice, tripPrice, zones, type FixedPriceVehicle, type TripType } from "./transfer-pricing";

function Field({label, icon, children}: {label: string; icon?: ReactNode; children: ReactNode}) {
  return <label className="field"><span>{label}</span><span className="input-wrap">{icon && <span className="field-icon" aria-hidden="true">{icon}</span>}{children}</span></label>;
}

export function Modal({label, dialogRef, children, closeLabel, className = ""}: {label: string; dialogRef: RefObject<HTMLDialogElement | null>; children: ReactNode; closeLabel: string; className?: string}) {
  return <dialog ref={dialogRef} aria-label={label} className={`modal ${className}`} onClick={event => {
    if (event.target === event.currentTarget) event.currentTarget.close();
  }}>
    <div className="modal-inner">
      <form method="dialog" className="close"><button autoFocus className="icon" aria-label={closeLabel}><X size={20} /></button></form>
      {children}
    </div>
  </dialog>;
}

export const labels = {
  destination: ["Destination", "Destinasi"],
  date: ["Arrival Date", "Tanggal Kedatangan"],
  time: ["Arrival Time", "Jam Kedatangan"],
  vehicle: ["Vehicle", "Kendaraan"],
  flight: ["Flight Number", "Nomor Penerbangan"],
  passengers: ["Passengers", "Penumpang"],
  book: ["Book Your Transfer", "Pesan Transfer"],
  findDestination: ["Find Your Destination", "Temukan Destinasi Anda"],
  quote: ["Request a Quote", "Minta Penawaran"],
  close: ["Close", "Tutup"],
} satisfies Record<string, Copy>;

const packages = {
  airport_pickup: ["Airport Pick-up", "Jemput di Bandara"],
  airport_dropoff: ["Airport Drop-off", "Antar ke Bandara"],
  private_tour: ["Private Bali Tour", "Tur Privat Bali"],
  hourly_charter: ["Car with Driver", "Sewa Mobil + Sopir"],
} satisfies Record<TripType, Copy>;
type T = (copy: Copy) => string;

const pickupLabels = {
  domestic: ["DPS — Domestic Terminal", "DPS — Terminal Domestik"],
  international: ["DPS — International Terminal", "DPS — Terminal Internasional"],
  unknown: ["DPS — Terminal to be confirmed", "DPS — Terminal menyusul"],
} satisfies Record<string, Copy>;

export const initialTransfer = {trip: "airport_pickup" as TripType, name: "", destination: "", date: "", time: "", flight: "", passengers: "2", vehicle: ""};
export type Transfer = typeof initialTransfer;
type Edit = (values: Partial<Transfer>) => void;

export function whatsappHref(language: Language, fields: (string | false | undefined)[] = [], service?: string) {
  const t = (copy: Copy) => translate(language, copy);
  const greeting = service
    ? t(["Hello Tourisma Indofranc, I’d like to ask about ", "Halo Tourisma Indofranc, saya ingin bertanya tentang "]) + service + "."
    : t(["Hello Tourisma Indofranc, I’d like to arrange a trip in Bali.", "Halo Tourisma Indofranc, saya ingin mengatur perjalanan di Bali."]);
  return company.whatsappUrl + "?text=" + encodeURIComponent([greeting, ...fields].filter(Boolean).join("\n"));
}

function Select({label, icon, value, onChange, children, name, required = true}: {label: string; icon?: ReactNode; value: string; onChange: (value: string) => void; children: ReactNode; name?: string; required?: boolean}) {
  return <Field label={label} icon={icon}><select name={name} required={required} value={value} onChange={event => onChange(event.target.value)}>{children}</select><ChevronDown className="chevron" size={16} aria-hidden /></Field>;
}

function DestinationSelect({t, value, onChange}: {t: T; value: string; onChange: (value: string) => void}) {
  return <Select name="destination" label={t(["Hotel or villa area", "Area hotel atau vila"])} icon={<MapPin size={16} />} value={value} onChange={onChange}>
    <option value="">{t(["Select a destination", "Pilih destinasi"])}</option>
    {zones.map(zone => <optgroup key={zone.id} label={t(["Zone", "Zona"]) + " " + zone.id}>
      {zone.destinations.map(place => <option key={place}>{place}</option>)}
    </optgroup>)}
    <optgroup label={t(labels.quote)}>
      {quoteOnlyDestinations.map(place => <option key={place}>{place}</option>)}
      <option value="other">{t(["Other location in Bali", "Lokasi lain di Bali"])}</option>
    </optgroup>
  </Select>;
}

function ArrivalDate({t, value, onChange, name, required = true}: {t: T; value: string; onChange: (value: string) => void; name?: string; required?: boolean}) {
  return <Field label={t(labels.date)} icon={<CalendarDays size={16} />}><input name={name} type="date" min={baliNow().slice(0, 10)} required={required} value={value} onChange={event => onChange(event.target.value)} /></Field>;
}

function VehicleSelect({language, value, onChange}: {language: Language; value: string; onChange: (value: string) => void}) {
  const t = (copy: Copy) => translate(language, copy);
  return <Select label={t(labels.vehicle)} icon={<CarFront size={16} />} value={value} onChange={onChange} name="vehicle" required={false}>
    <option value="">{t(["Select a vehicle", "Pilih kendaraan"])}</option>
    {fixedPriceVehicles.map(id => <option key={id} value={id}>{fleet[id]} · {t(["From", "Mulai"])} {formatIdr(startingPrice(id), language)}</option>)}
    <option value="recommend">{t(["Recommend a vehicle", "Rekomendasikan kendaraan"])}</option>
  </Select>;
}

export function QuickBooking({language, onContinue}: {language: Language; onContinue: (values: Partial<Transfer>) => void}) {
  const t = (copy: Copy) => translate(language, copy);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [vehicle, setVehicle] = useState("");
  return <form id="quick-booking" className="glass experience-form" onSubmit={event => {event.preventDefault(); onContinue({name: name.trim(), date, vehicle});}}>
    <Field label={t(["Name", "Nama"])} icon={<User size={16} />}><input name="name" autoComplete="name" maxLength={100} value={name} onChange={event => setName(event.target.value)} /></Field>
    <ArrivalDate t={t} value={date} onChange={setDate} name="date" required={false} />
    <VehicleSelect language={language} value={vehicle} onChange={setVehicle} />
    <button className="button primary" type="submit">{t(labels.findDestination)}</button>
  </form>;
}

export function TransferRoutes({language, destination, vehicle, onSelect}: {language: Language; destination: string; vehicle: string; onSelect: (place: string) => void}) {
  const t = (copy: Copy) => translate(language, copy);
  const catalog = useRef<HTMLDialogElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const [catalogReady, setCatalogReady] = useState(false);
  const [query, setQuery] = useState("");
  const [zoneFilter, setZoneFilter] = useState("");
  const heading = t(["Explore All Destinations", "Lihat Semua Destinasi"]);
  const catalogVehicle = Object.hasOwn(fleet, vehicle) ? vehicle as FixedPriceVehicle : "avanza";
  const words = query.trim().toLowerCase().split(/\s+/);
  const matchesQuery = (place: string) => words.every(word => place.toLowerCase().includes(word));
  const results = catalogReady ? zones
    .filter(zone => !zoneFilter || zone.id === zoneFilter)
    .map(zone => ({...zone, matches: zone.destinations.filter(matchesQuery)}))
    .filter(zone => zone.matches.length > 0) : [];
  const quoteMatches = catalogReady && !zoneFilter ? quoteOnlyDestinations.filter(matchesQuery) : [];
  const count = results.reduce((total, zone) => total + zone.matches.length, quoteMatches.length);

  useEffect(() => {
    if (catalogReady && window.matchMedia("(pointer: fine)").matches) searchInput.current?.focus();
  }, [catalogReady]);

  function selectDestination(place: string) {
    catalog.current?.close();
    onSelect(place);
  }

  function priceLabel(place: string) {
    const price = findZone(place)?.prices[catalogVehicle];
    if (price === undefined) return t(labels.quote);
    return (vehicle === catalogVehicle ? "" : t(["From", "Mulai"]) + " ") + formatIdr(price, language);
  }

  return <>
    <h3 className="routes-heading" data-reveal>{t(["Popular airport pick-up routes", "Rute jemput bandara populer"])}</h3>
    <div className="routes">
      {routes.map(route => <button key={route} type="button" className="glass route" data-reveal aria-pressed={destination === route} onClick={() => onSelect(route)}>
        <span className="route-line"><strong>DPS</strong><span aria-hidden="true" className="route-path"><ArrowRight size={19} /></span><strong>{route}</strong></span>
        <span className="route-caption">{priceLabel(route)}</span>
      </button>)}
    </div>
    <button className="button secondary explore" type="button" onClick={() => {
      setQuery("");
      setZoneFilter("");
      setCatalogReady(true);
      catalog.current?.showModal();
      if (window.matchMedia("(pointer: fine)").matches) searchInput.current?.focus();
    }} data-reveal>{heading}</button>
    <Modal label={heading} dialogRef={catalog} closeLabel={t(labels.close)} className="destination-modal">
      {catalogReady && <>
      <div className="destination-modal-header">
        <h2>{heading}</h2>
        <p>{t(["Choose one hotel or villa area. Each zone groups areas with the same pick-up fare from DPS.", "Pilih satu area hotel atau vila. Setiap zona mengelompokkan area dengan tarif jemput yang sama dari DPS."])}</p>
        <div className="destination-filters">
          <Field label={t(["Search areas", "Cari area"])} icon={<Search size={17} />}>
            <input ref={searchInput} type="search" placeholder={t(["e.g. Ubud or Amed", "mis. Ubud atau Amed"])} value={query} onChange={event => setQuery(event.target.value)} />
          </Field>
          <Field label={t(["Filter by zone", "Filter berdasarkan zona"])}>
            <select value={zoneFilter} onChange={event => setZoneFilter(event.target.value)}>
              <option value="">{t(["All zones", "Semua zona"])}</option>
              {zones.map(zone => <option key={zone.id} value={zone.id}>{t(["Zone", "Zona"])} {zone.id}</option>)}
            </select>
            <ChevronDown className="chevron" size={16} aria-hidden />
          </Field>
        </div>
        <div className="destination-results-label">
          <span role="status">{count} {t(count === 1 ? ["area", "area"] : ["areas", "area"])}</span>
          <span>{t(["One-way fare", "Tarif satu arah"])} · {fleet[catalogVehicle]}</span>
        </div>
      </div>
      <div className="destination-catalog">
        {count === 0 && <div className="destination-empty">
          <p>{t(["No areas match. Try another name or clear the filters.", "Area tidak ditemukan. Coba nama lain atau hapus filter."])}</p>
          <button className="text-link" type="button" onClick={() => {setQuery(""); setZoneFilter(""); searchInput.current?.focus();}}>{t(["Clear filters", "Hapus filter"])}</button>
        </div>}
        {results.map(zone => <section className="destination-zone" key={zone.id}>
          <h3>{t(["Zone", "Zona"])} {zone.id}<span>{formatIdr(zone.prices[catalogVehicle], language)}</span></h3>
          <ul>{zone.matches.map(place => <li key={place}>
            <button type="button" className="destination-choice" onClick={() => selectDestination(place)}>
              <span>{place}</span>
              {destination === place && <small>{t(["Selected", "Dipilih"])}</small>}
              <ArrowRight size={17} aria-hidden />
            </button>
          </li>)}</ul>
        </section>)}
        {quoteMatches.length > 0 && <section className="destination-zone">
          <h3>{t(labels.quote)}</h3>
          <ul>{quoteMatches.map(place => <li key={place}><button type="button" className="destination-choice" onClick={() => selectDestination(place)}>
            <span>{place}</span><ArrowRight size={17} aria-hidden />
          </button></li>)}</ul>
        </section>}
      </div>
      <div className="destination-modal-footer">
        <p>{t(airportTransferCopy.fixedPricing)}</p>
        <button className="text-link" type="button" onClick={() => selectDestination("other")}>{t(["Choose another area", "Pilih area lain"])}</button>
      </div>
      </>}
    </Modal>
  </>;
}

const fullName: Copy = ["Full Name", "Nama Lengkap"];
const pickupLocation: Copy = ["Pick-up Location", "Lokasi Jemput"];
const qtyLabels = {
  use: ["use", "kali"],
  pax: ["person", "orang"],
} satisfies Record<string, Copy>;

export type BookingDraft = (service?: string) => string;

function formValue(form: FormData | undefined, name: string) {
  return String(form?.get(name) ?? "").trim();
}

type DisplayCurrency = "IDR" | "USD";

function CurrencyPicker({language, currency, onChange, rate, unavailable}: {
  language: Language;
  currency: DisplayCurrency;
  onChange: (value: DisplayCurrency) => void;
  rate: ExchangeRate | null;
  unavailable: boolean;
}) {
  const t = (copy: Copy) => translate(language, copy);
  const label = t(["Display currency", "Mata uang tampilan"]);
  const quoteTime = rate?.source === "biquote" ? new Intl.DateTimeFormat(language === "id" ? "id-ID" : "en-GB", {
    timeZone: "Asia/Makassar", dateStyle: "short", timeStyle: "medium", hourCycle: "h23",
  }).format(new Date(rate.quotedAt)) + " WITA" : null;

  return <div className="booking-currency">
    <div className="booking-currency-controls">
      <span>{label}</span>
      <div role="group" aria-label={label}>
        {(["IDR", "USD"] as const).map(option => <button key={option} type="button" className="chip" aria-pressed={currency === option} onClick={() => onChange(option)}>{option}</button>)}
      </div>
    </div>
    {currency === "USD" && <p className="booking-currency-note">
      {rate ? <>
        {t(["USD estimates. Booking prices are in IDR.", "Estimasi USD. Harga pemesanan dalam IDR."])}<br />
        USD 1 = {formatIdr(Math.round(rate.idrPerUsd), language)} · {rate.source === "biquote"
          ? <><a href="https://biquote.io/" target="_blank" rel="noreferrer">Biquote</a> · {quoteTime}</>
          : <><a href="https://frankfurter.dev/" target="_blank" rel="noreferrer">Frankfurter</a> · {t(["Reference rate", "Kurs acuan"])} {rate.rateDate}</>}
      </> : unavailable
        ? t(["USD rate temporarily unavailable. Prices are shown in IDR.", "Kurs USD sedang tidak tersedia. Harga ditampilkan dalam IDR."])
        : t(["Checking the USD rate. Prices are shown in IDR for now.", "Sedang mengecek kurs USD. Untuk sementara harga ditampilkan dalam IDR."])}
    </p>}
  </div>;
}

export function Booking({language, transfer, onChange, draftRef}: {language: Language; transfer: Transfer; onChange: Edit; draftRef: Ref<BookingDraft>}) {
  const t = (copy: Copy) => translate(language, copy);
  const resultsHeading = useRef<HTMLHeadingElement>(null);
  const detailsHeading = useRef<HTMLHeadingElement>(null);
  const detailsForm = useRef<HTMLFormElement>(null);
  const [error, setError] = useState<Copy | null>(null);
  const [searched, setSearched] = useState(false);
  const [preferredVehicle, setPreferredVehicle] = useState("");
  const [chosenVehicle, setChosenVehicle] = useState("");
  const [detailsStarted, setDetailsStarted] = useState(false);
  const [luggage, setLuggage] = useState("0");
  const [hours, setHours] = useState(String(charterBaseHours));
  const [stops, setStops] = useState(["", ""]);
  const [quantities, setQuantities] = useState<Record<string, string>>({});
  const [currency, setCurrency] = useState<DisplayCurrency>("IDR");
  const [rate, setRate] = useState<ExchangeRate | null>(null);
  const [rateUnavailable, setRateUnavailable] = useState(false);
  const passengers = Number(transfer.passengers);
  const suitcaseCount = Number(luggage);
  const charterHours = Number(hours);
  const matchingVehicles = fixedPriceVehicles.filter(key => {
    const capacity = passengerVehicleCapacity[key];
    return passengers <= capacity.passengers && suitcaseCount <= capacity.luggage;
  });
  const recommendedVehicle = matchingVehicles[0];
  const otherVehicles = fixedPriceVehicles.filter(key => !matchingVehicles.includes(key));
  const {trip} = transfer;
  const airportPickup = trip === "airport_pickup";
  const dropoff = trip === "airport_dropoff";
  const direct = airportPickup || dropoff;
  const charter = trip === "hourly_charter";
  const zone = direct ? findZone(transfer.destination) : undefined;
  const validInputs = Number.isSafeInteger(passengers) && passengers >= 1
    && luggage !== "" && Number.isSafeInteger(suitcaseCount) && suitcaseCount >= 0
    && (direct ? Boolean(transfer.destination) : stops.every(stop => stop.trim()))
    && (!charter || (Number.isFinite(charterHours) && charterHours >= 1));
  const showResults = searched && validInputs;
  const showDetails = showResults && chosenVehicle === transfer.vehicle
    && (transfer.vehicle === "recommend" || matchingVehicles.some(key => key === transfer.vehicle));
  const vehicle = transfer.vehicle as FixedPriceVehicle;
  const pricing = tripPrice(trip, transfer.destination, vehicle, charterHours);
  const {base, overtime, overtimeHours} = pricing ?? {base: undefined, overtime: 0, overtimeHours: 0};
  const extras = addOns.map(addOn => ({...addOn, quantity: Number(quantities[addOn.id] ?? 0)}))
    .filter(addOn => Number.isSafeInteger(addOn.quantity * addOn.price) && Number.isSafeInteger(addOn.quantity)
      && addOn.quantity > 0 && (addOn.unit !== "pax" || addOn.quantity <= passengers));
  const extrasTotal = extras.reduce((sum, addOn) => sum + addOn.price * addOn.quantity, 0);
  const total = pricing && Number.isSafeInteger(pricing.base + overtime + extrasTotal) ? pricing.base + overtime + extrasTotal : undefined;
  const usdRate = currency === "USD" ? rate : null;
  const idrMoney = (price: number) => formatIdr(price, language);
  const money = (price: number) => usdRate ? formatUsd(price, usdRate.idrPerUsd, language) : idrMoney(price);
  const currencyPickerProps = {language, currency, onChange: changeCurrency, rate: usdRate, unavailable: rateUnavailable};

  function changeCurrency(value: DisplayCurrency) {
    if (value === currency) return;
    setRate(null);
    setRateUnavailable(false);
    setCurrency(value);
  }

  useEffect(() => {
    if (!showResults || currency !== "USD") return;
    const controller = new AbortController();
    let inFlight = false;

    async function refreshRate() {
      if (document.hidden || inFlight) return;
      inFlight = true;
      try {
        const response = await fetch("/api/exchange-rate", {cache: "no-store", signal: controller.signal});
        if (!response.ok) throw new Error("Rate unavailable");
        const quote: ExchangeRate = await response.json();
        if (!Number.isFinite(quote.idrPerUsd) || quote.idrPerUsd <= 0) throw new Error("Invalid rate");
        if (controller.signal.aborted) return;
        setRate(quote);
        setRateUnavailable(false);
      } catch {
        if (controller.signal.aborted) return;
        setRate(null);
        setRateUnavailable(true);
      } finally {
        inFlight = false;
      }
    }

    void refreshRate();
    const timer = window.setInterval(refreshRate, exchangeRateRefreshMs);
    document.addEventListener("visibilitychange", refreshRate);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refreshRate);
    };
  }, [currency, showResults]);

  useEffect(() => {
    if (searched) resultsHeading.current?.focus();
  }, [searched]);
  useEffect(() => {
    if (showDetails) detailsHeading.current?.focus();
  }, [showDetails]);

  function requestBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!showDetails) return;
    const form = new FormData(event.currentTarget);
    const contact = formValue(form, "whatsapp");
    const pickup = formValue(form, "pickup_date") + "T" + formValue(form, "pickup_time");
    const arrival = transfer.date + "T" + transfer.time;
    if (!/^\+[1-9][0-9]{6,14}$/.test(contact.replace(/[\s()-]/g, ""))) {
      setError(["Enter a WhatsApp number with its international country code.", "Masukkan nomor WhatsApp dengan kode negara internasional."]);
      return;
    }
    const now = baliNow();
    if (!transfer.name.trim() || (airportPickup && !transfer.flight.trim())) {
      setError(["Enter your name and, for airport pick-up, your flight number.", "Masukkan nama dan, untuk jemput di bandara, nomor penerbangan."]);
      return;
    }
    if (pickup < now || (airportPickup && (arrival < now || pickup < arrival))) {
      setError(["Choose a future pick-up in Bali time. For airport pick-up, choose a future arrival and a pick-up at or after arrival.", "Pilih jadwal jemput mendatang dalam WITA. Untuk jemput di bandara, pilih kedatangan mendatang dan jadwal jemput pada atau setelah kedatangan."]);
      return;
    }
    if (!formValue(form, "address") || (direct && !formValue(form, "hotel_name")) || (direct && transfer.destination === "other" && !formValue(form, "area_name"))) {
      setError(["Enter the full hotel, villa or pick-up address.", "Masukkan alamat lengkap hotel, vila, atau titik jemput."]);
      return;
    }

    setError(null);
    window.open(whatsappHref(language, bookingFields(form)), "_blank", "noopener,noreferrer");
  }

  function bookingFields(form?: FormData, quick?: FormData) {
    const value = (field: string) => formValue(form, field);
    const line = (label: Copy, content: string) => content && t(label) + ": " + content;
    const destination = transfer.destination === "other" ? value("area_name") || t(["Other location in Bali", "Lokasi lain di Bali"]) : transfer.destination;
    const terminal = pickupLabels[value("terminal") as keyof typeof pickupLabels];
    const selectedVehicle = form ? transfer.vehicle : formValue(quick, "vehicle") || transfer.vehicle;
    const vehicleName = selectedVehicle === "recommend"
      ? t(["Please recommend a vehicle", "Mohon rekomendasikan kendaraan"])
      : fleet[selectedVehicle as FixedPriceVehicle] ?? "";
    const orderedStops = stops.map(stop => stop.trim()).filter(Boolean);
    const hasBookingCriteria = Boolean(form || transfer.destination || transfer.passengers !== initialTransfer.passengers || luggage !== "0" || !airportPickup);
    const quickDate = formValue(quick, "date");
    const quickName = formValue(quick, "name");
    const date = form ? transfer.date || quickDate : quickDate || transfer.date;
    const name = form ? transfer.name.trim() || quickName : quickName || transfer.name.trim();
    const includeEstimate = Boolean(form) && showDetails;
    return [
      hasBookingCriteria && line(["Service Type", "Jenis Layanan"], t(packages[trip])),
      line(fullName, name),
      line(["WhatsApp", "WhatsApp"], value("whatsapp")),
      line(["Email", "Email"], value("email")),
      direct && line(labels.flight, transfer.flight.trim()),
      line(pickupLocation, airportPickup ? (terminal ? t(terminal) : "") : value("address")),
      airportPickup && line(["Flight arrival (WITA)", "Kedatangan pesawat (WITA)"], [date, transfer.time].filter(Boolean).join(" ")),
      !airportPickup && !form && line(["Travel Date", "Tanggal Perjalanan"], date),
      line(["Pick-up date and time (WITA)", "Tanggal dan jam jemput (WITA)"], [value("pickup_date"), value("pickup_time")].filter(Boolean).join(" ")),
      airportPickup && line(labels.destination, [destination, value("address")].filter(Boolean).join(" — ")),
      dropoff && line(["Pick-up Area", "Area Jemput"], destination),
      dropoff && terminal && line(labels.destination, t(terminal)),
      direct && line(["Hotel or Villa Name", "Nama Hotel atau Vila"], value("hotel_name")),
      !direct && line(["Stops in order", "Urutan perhentian"], orderedStops.map((stop, index) => (index + 1) + ". " + stop).join("; ")),
      line(labels.vehicle, vehicleName),
      hasBookingCriteria && line(labels.passengers, transfer.passengers),
      hasBookingCriteria && line(["Luggage", "Koper"], luggage),
      zone && line(["Zone", "Zona"], zone.id),
      charter && line(["Charter hours", "Durasi sewa (jam)"], hours),
      includeEstimate && charter && base !== undefined && line(["Overtime hours", "Jam tambahan"], String(overtimeHours)),
      includeEstimate && base !== undefined && line(["Base rate", "Tarif dasar"], idrMoney(base)),
      includeEstimate && overtime > 0 && line(["Overtime", "Biaya jam tambahan"], idrMoney(overtime)),
      includeEstimate && airportPickup && t(meetAndGreet.label),
      includeEstimate && direct && t(airportTransferCopy.includedCosts),
      includeEstimate && line(["Add-ons", "Layanan tambahan"], extras.map(addOn => addOn.quantity + " × " + t(addOn.label) + " (" + idrMoney(addOn.quantity * addOn.price) + ")").join(", ")),
      includeEstimate && line(["Add-ons subtotal", "Subtotal layanan tambahan"], idrMoney(extrasTotal)),
      includeEstimate && line(["Total booking price", "Total harga pemesanan"], total === undefined ? t(labels.quote) : idrMoney(total)),
      includeEstimate && usdRate !== null && total !== undefined && line(["Approximate USD total", "Perkiraan total USD"], money(total)),
      line(["Special requests", "Catatan khusus"], value("notes")),
      Boolean(form) && (total === undefined ? t(["Please confirm availability and provide a quote. Thank you.", "Mohon konfirmasi ketersediaan dan berikan penawaran. Terima kasih."]) : t(["Please confirm availability. Thank you.", "Mohon konfirmasi ketersediaan. Terima kasih."])),
    ];
  }

  useImperativeHandle(draftRef, () => service => {
    const quickForm = document.querySelector<HTMLFormElement>("#quick-booking");
    const quick = quickForm ? new FormData(quickForm) : undefined;
    const details = showDetails && detailsForm.current ? new FormData(detailsForm.current) : undefined;
    return whatsappHref(language, bookingFields(details, quick), service);
  });

  function capacityLabel(key: FixedPriceVehicle) {
    const {passengers, luggage} = passengerVehicleCapacity[key];
    return t(["Max", "Maks."]) + " " + passengers + " " + t(["passengers", "penumpang"])
      + " · " + luggage + " " + t(["standard suitcases", "koper standar"]);
  }

  function chooseVehicle(key: FixedPriceVehicle | "recommend") {
    setError(null);
    setDetailsStarted(true);
    setChosenVehicle(key);
    onChange({vehicle: key});
    if (showDetails) detailsHeading.current?.focus();
  }

  return <div className="booking-flow" id="booking" tabIndex={-1}>
    <form className="glass flight-form" data-reveal onSubmit={event => {
      event.preventDefault();
      setError(null);
      setSearched(true);
      setPreferredVehicle(transfer.vehicle);
      if (showResults && !showDetails) resultsHeading.current?.focus();
    }}>
      <h3>{t(["1. Check vehicles and pricing", "1. Cek kendaraan dan harga"])}</h3>
      <Select label={t(["Trip type", "Jenis perjalanan"])} value={trip} onChange={value => {
        onChange({trip: value as TripType, flight: "", time: ""});
        if (value === "private_tour") setStops(current => current.length < 2 ? [...current, ""] : current);
      }}>
        <optgroup label={t(["Airport Transfer", "Transfer Bandara"])}>
          <option value="airport_pickup">{t(packages.airport_pickup)}</option>
          <option value="airport_dropoff">{t(packages.airport_dropoff)}</option>
        </optgroup>
        <option value="hourly_charter">{t(packages.hourly_charter)}</option>
        <option value="private_tour">{t(packages.private_tour)}</option>
      </Select>
      {direct ? <DestinationSelect t={t} value={transfer.destination} onChange={destination => onChange({destination})} /> : <>
          <fieldset className="package-stops">
            <legend>{t(["Stops in travel order", "Perhentian sesuai urutan perjalanan"])}</legend>
            {stops.map((stop, index) => <div className="stop-row" key={index}>
              <Field label={t(["Stop", "Perhentian"]) + " " + (index + 1)}><input required pattern={".*\\S.*"} maxLength={160} value={stop} onChange={event => {
                const next = event.target.value;
                setStops(current => current.map((place, position) => position === index ? next : place));
              }} /></Field>
              {stops.length > (charter ? 1 : 2) && <button type="button" className="icon" aria-label={t(["Remove stop", "Hapus perhentian"]) + " " + (index + 1)} onClick={() => setStops(current => current.filter((_, position) => position !== index))}><X size={18} /></button>}
            </div>)}
            <button className="text-link" type="button" onClick={() => setStops(current => [...current, ""])}>{t(["Add a stop", "Tambah perhentian"])}</button>
          </fieldset>
          {charter && <Field label={t(["Charter Hours", "Durasi Sewa (jam)"])}><input type="number" min={1} step="any" required value={hours} onChange={event => setHours(event.target.value)} /></Field>}
      </>}
      <div className="flight-fields">
        <Field label={t(labels.passengers)} icon={<Users size={16} />}><input id="booking-passengers" type="number" min={1} step={1} required value={transfer.passengers} onChange={event => {
          const value = event.target.value;
          const count = Number(value);
          onChange({passengers: value});
          if (Number.isSafeInteger(count) && count >= 1) {
            setQuantities(current => Object.fromEntries(Object.entries(current).map(([id, qty]) =>
              [id, addOns.some(addOn => addOn.id === id && addOn.unit === "pax") && Number(qty) > count ? String(count) : qty])));
          }
        }} /></Field>
        <Field label={t(["Standard Suitcases", "Koper Standar"])}><input type="number" min={0} step={1} required value={luggage} onChange={event => setLuggage(event.target.value)} /></Field>
      </div>
      <button className="button primary" type="submit">{t(["See Vehicle Options", "Lihat Pilihan Kendaraan"])}</button>
    </form>

    {showResults && <section className="glass flight-form booking-enter" aria-labelledby="vehicle-options">
      <h3 id="vehicle-options" ref={resultsHeading} tabIndex={-1}>{t(["Vehicle options", "Pilihan kendaraan"])}</h3>
      <p>{t(["Capacity is estimated with passengers and standard suitcases on board. Tourisma confirms vehicle availability.", "Kapasitas adalah perkiraan saat penumpang dan koper standar dibawa bersamaan. Tourisma mengonfirmasi ketersediaan kendaraan."])}</p>
      <CurrencyPicker {...currencyPickerProps} />
      {!recommendedVehicle && <p>{t(["Your group exceeds the estimated capacity of one vehicle. Ask Tourisma about additional vehicles or a separate luggage van.", "Rombongan Anda melebihi estimasi kapasitas satu kendaraan. Tanyakan ke Tourisma tentang kendaraan tambahan atau van bagasi terpisah."])}</p>}
      {matchingVehicles.map(key => {
        const rate = tripPrice(trip, transfer.destination, key, charterHours);
        const price = rate ? money(rate.base + rate.overtime) : t(labels.quote);
        return <button className="glass route vehicle-option" key={key} type="button" aria-pressed={showDetails && key === vehicle} onClick={() => chooseVehicle(key)}>
          <span className="vehicle-option-info">
            <strong>{fleet[key]}</strong>
            <small>{capacityLabel(key)}</small>
            {key === recommendedVehicle && <small className="vehicle-recommendation">{t(["Recommended", "Direkomendasikan"])}</small>}
            {key === preferredVehicle && key !== recommendedVehicle && <small>{t(["Your preference", "Preferensi Anda"])}</small>}
          </span>
          <span>{price}</span>
        </button>;
      })}
      <button className="glass route vehicle-option" type="button" aria-pressed={showDetails && transfer.vehicle === "recommend"} onClick={() => chooseVehicle("recommend")}>
        <strong>{t(["Help me choose a vehicle", "Bantu pilih kendaraan"])}</strong><span>{t(labels.quote)}</span>
      </button>
      {otherVehicles.length > 0 && <details className="vehicle-capacity-details">
        <summary>{t(["Vehicles below your capacity needs", "Kendaraan yang kapasitasnya kurang"])}</summary>
        <ul>{otherVehicles.map(key => <li key={key}><strong>{fleet[key]}</strong><small>{capacityLabel(key)}</small></li>)}</ul>
      </details>}
    </section>}

    {detailsStarted && <div hidden={!showDetails}>
      <form ref={detailsForm} className="glass flight-form booking-details booking-enter" onSubmit={requestBooking}>
        <h3 ref={detailsHeading} tabIndex={-1}>{t(["2. Complete your booking details", "2. Lengkapi detail pemesanan"])}</h3>
        <p>{[t(packages[trip]), direct ? (transfer.destination === "other" ? t(["Other location in Bali", "Lokasi lain di Bali"]) : transfer.destination) : stops.filter(Boolean).join(" ? "), fleet[vehicle] ?? t(["Vehicle recommendation", "Rekomendasi kendaraan"]), transfer.passengers + " " + t(["passengers", "penumpang"]), luggage + " " + t(["bags", "koper"])].filter(Boolean).join(" ? ")}</p>
        <div className="flight-fields">
          <Field label={t(fullName)}><input autoComplete="name" required maxLength={100} value={transfer.name} onChange={event => onChange({name: event.target.value})} /></Field>
          <Field label={t(["WhatsApp Number", "Nomor WhatsApp"])}><input type="tel" name="whatsapp" autoComplete="tel" placeholder="+62" required maxLength={25} /></Field>
          {direct && <>
            <Field label={t(airportPickup ? labels.flight : ["Flight Number (optional)", "Nomor Penerbangan (opsional)"])}><input required={airportPickup} maxLength={16} placeholder="GA 402" value={transfer.flight} onChange={event => onChange({flight: event.target.value})} /></Field>
            <Field label={t(airportPickup ? pickupLocation : ["Departure Terminal", "Terminal Keberangkatan"])} icon={<MapPin size={16} />}>
              <select key={trip} name="terminal" required defaultValue="">
                <option value="">{t(["Select a terminal", "Pilih terminal"])}</option>
                {Object.entries(pickupLabels).map(([key, label]) => <option key={key} value={key}>{t(label)}</option>)}
              </select>
              <ChevronDown className="chevron" size={16} aria-hidden />
            </Field>
          </>}
          {airportPickup && <>
            <ArrivalDate t={t} value={transfer.date} onChange={date => onChange({date})} />
            <Field label={t(["Arrival Time (WITA)", "Jam Kedatangan (WITA)"])}><input type="time" required value={transfer.time} onChange={event => onChange({time: event.target.value})} /></Field>
          </>}
          <Field label={t(["Pick-up Date", "Tanggal Jemput"])}>{airportPickup
            ? <input name="pickup_date" type="date" defaultValue={transfer.date} min={transfer.date || baliNow().slice(0, 10)} required key={transfer.date} />
            : <input name="pickup_date" type="date" value={transfer.date} min={baliNow().slice(0, 10)} required onChange={event => onChange({date: event.target.value})} />}
          </Field>
          <Field label={t(["Pick-up Time (WITA)", "Jam Jemput (WITA)"])}><input key={trip} name="pickup_time" type="time" required /></Field>
        </div>
        {direct && transfer.destination === "other" && <Field label={t(["Area Name", "Nama Area"])}><input key={trip} name="area_name" required maxLength={100} /></Field>}
        {direct && <Field label={t(["Hotel, Villa or Place Name", "Nama Hotel, Vila, atau Lokasi"])}><input key={trip} name="hotel_name" required maxLength={120} /></Field>}
        <Field label={t(airportPickup ? ["Destination Address", "Alamat Tujuan"] : ["Pick-up Address", "Alamat Jemput"])}><input key={trip} name="address" required maxLength={240} /></Field>
        <Field label={t(["Email (optional)", "Email (opsional)"])}><input type="email" name="email" autoComplete="email" maxLength={160} /></Field>
        <CurrencyPicker {...currencyPickerProps} />
        <details onInvalidCapture={event => {event.currentTarget.open = true;}}>
          <summary className="text-link">{t(["Optional Add-ons", "Layanan Tambahan Opsional"])}</summary>
          <div className="flight-fields">
            {addOns.map(addOn => <Field key={addOn.id} label={t(addOn.label) + " · " + money(addOn.price) + "/" + t(qtyLabels[addOn.unit])}>
              <input type="number" min={0} max={addOn.unit === "pax" ? passengers : undefined} step={1} value={quantities[addOn.id] ?? "0"} onChange={event => {
                const input = event.target.value;
                const quantity = addOn.unit === "pax" && Number(input) > passengers ? String(passengers) : input;
                setQuantities(current => ({...current, [addOn.id]: quantity}));
              }} />
            </Field>)}
          </div>
        </details>
        <dl className="booking-estimate" aria-live="polite">
          {zone && <div><dt>{t(["Zone", "Zona"])}</dt><dd>{zone.id}</dd></div>}
          {base !== undefined && <div><dt>{t(["Base Rate", "Tarif Dasar"])}</dt><dd>{money(base)}</dd></div>}
          {overtime > 0 && <div><dt>{t(["Overtime", "Jam Tambahan"])} · {overtimeHours} h</dt><dd>{money(overtime)}</dd></div>}
          {airportPickup && <div><dt>{t(meetAndGreet.label)}</dt><dd>{money(meetAndGreet.price)}</dd></div>}
          {direct && <div><dt>{t(airportTransferCopy.includedCosts)}</dt><dd>{t(["Included", "Termasuk"])}</dd></div>}
          {extras.map(addOn => <div key={addOn.id}><dt>{addOn.quantity} × {t(addOn.label)}</dt><dd>{money(addOn.price * addOn.quantity)}</dd></div>)}
          <div><dt>{t(["Add-ons Subtotal", "Subtotal Layanan Tambahan"])}</dt><dd>{money(extrasTotal)}</dd></div>
          <div><dt>{t(["Total Booking Price", "Total Harga Pemesanan"])}</dt><dd>{total === undefined ? t(labels.quote) : money(total)}</dd></div>
        </dl>
        {airportPickup && <p>{t(arrivalServiceCopy.payment)}</p>}
        <Field label={t(["Special Requests (optional)", "Catatan Khusus (opsional)"])}><textarea name="notes" rows={3} maxLength={500} /></Field>
        <label className="booking-consent"><input type="checkbox" required name="privacy_consent" />{t(["I agree to share these details with Tourisma Indofranc via WhatsApp.", "Saya setuju membagikan detail ini kepada Tourisma Indofranc melalui WhatsApp."])}</label>
        {error && <p className="form-error" role="alert">{t(error)}</p>}
        <button className="button primary" type="submit">{t(["Continue to WhatsApp", "Lanjutkan ke WhatsApp"])}</button>
      </form>
    </div>}
  </div>;
}
