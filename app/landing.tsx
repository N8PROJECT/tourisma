"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, CarFront, Headset, MapPin, Menu, Pause, Play, Quote, Star, Users } from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState, type ComponentProps, type ReactNode, type RefObject } from "react";
import { Booking, initialTransfer, labels, Modal, QuickBooking, TransferRoutes, whatsappHref, type BookingDraft, type Transfer } from "./booking";
import { airportTransferBenefits, airportTransferCopy, categories, company, faq, fleet, profile, reviews, seo, services, translate, type Category, type Copy, type Language } from "./data";
import { fixedPriceVehicles, formatIdr, meetAndGreet, startingPrice } from "./transfer-pricing";

function airportStartingCopy(language: Language) {
  return translate(language, ["Airport Transfers from", "Airport Transfer Mulai"]) + " " + formatIdr(startingPrice("avanza"), language);
}

const navigation: {label: Copy; href: string}[] = [
  {label: ["Services", "Layanan"], href: "#services"},
  {label: ["Airport Transfer", "Transfer Bandara"], href: "#airport-transfer"},
  {label: ["About Us", "Tentang Kami"], href: "#about"},
  ...(reviews.length ? [{label: ["Reviews", "Ulasan"] as Copy, href: "#reviews"}] : []),
  {label: ["Contact", "Kontak"], href: "#contact"},
];

const WhatsAppContext = createContext<BookingDraft>(() => company.whatsappUrl);

function WhatsAppLink({service, onClick, ...props}: Omit<ComponentProps<"a">, "href" | "target" | "rel"> & {service?: string}) {
  const getWhatsAppUrl = useContext(WhatsAppContext);
  return <a {...props} href={company.whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={event => {
    event.currentTarget.href = getWhatsAppUrl(service);
    onClick?.(event);
  }} />;
}

function Photo({name, alt = "", sizes = "100vw", eager = false}: {name: string; alt?: string; sizes?: string; eager?: boolean}) {
  return <Image src={`/images/${name}.webp`} alt={alt} fill sizes={sizes} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} />;
}

function Header({language, onLanguage}: {language: Language; onLanguage: (value: Language) => void}) {
  const t = (copy: Copy) => translate(language, copy);
  const drawer = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let wasScrolled = false;
    const update = () => {
      const isScrolled = window.scrollY > 0;
      if (isScrolled === wasScrolled) return;
      wasScrolled = isScrolled;
      setScrolled(isScrolled);
    };
    window.addEventListener("scroll", update, {passive: true});
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  return <header className={scrolled ? "header glass" : "header"}>
    <a className="skip" href="#main">{t(["Skip to content", "Lewati ke konten"])}</a>
    <div className="header-inner">
      <a className="wordmark" href="#home">TOURISMA INDOFRANC</a>
      <nav aria-label={t(["Main navigation", "Navigasi utama"])} className="desktop-nav">
        {navigation.map(({label, href}) => <a key={href} href={href}>{t(label)}</a>)}
      </nav>
      <div className="header-actions">
        <WhatsAppLink className="button primary desktop-cta">{t(labels.findDestination)}</WhatsAppLink>
        <button className="button language-toggle" type="button" lang={language === "en" ? "id" : "en"} aria-label={language === "en" ? "Pilih Bahasa Indonesia" : "Switch to English"} onClick={() => onLanguage(language === "en" ? "id" : "en")}>{language === "en" ? "ID" : "EN"}</button>
        <button className="icon menu" aria-label={t(["Open menu", "Buka menu"])} aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}><Menu size={22} /></button>
      </div>
    </div>
    <Modal label={t(["Navigation menu", "Menu navigasi"])} dialogRef={drawer} closeLabel={t(labels.close)}>
      <nav aria-label={t(["Mobile navigation", "Navigasi seluler"])} className="drawer-nav">
        {navigation.map(({label, href}) => <a key={href} href={href} onClick={() => drawer.current?.close()}>{t(label)}</a>)}
        <WhatsAppLink onClick={() => drawer.current?.close()}>{t(labels.findDestination)}</WhatsAppLink>
      </nav>
    </Modal>
  </header>;
}

function HeroBackdrop({language}: {language: Language}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;

    function syncPlayback() {
      if (!video) return;
      if (!inView || paused || reducedMotion.matches || document.hidden) {
        video.pause();
        return;
      }
      if (document.readyState !== "complete") return;
      if (!video.hasAttribute("src")) video.src = "/images/bali-hero.mp4";
      if (video.paused) void video.play().catch(() => {});
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(video);
    window.addEventListener("load", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    reducedMotion.addEventListener("change", syncPlayback);
    return () => {
      observer.disconnect();
      window.removeEventListener("load", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      reducedMotion.removeEventListener("change", syncPlayback);
    };
  }, [paused]);

  const label = translate(language, paused
    ? ["Play background video", "Putar video latar"]
    : ["Pause background video", "Jeda video latar"]);
  return <>
    <div className="backdrop" aria-hidden="true">
      <Photo name="bali-coast" eager />
      <video ref={videoRef} className="hero-video" width={1920} height={1080} muted loop playsInline preload="none"
        data-ready={ready} onPlaying={() => setReady(true)} onError={() => setReady(false)} />
    </div>
    {ready && <button className="icon hero-video-toggle" type="button" aria-label={label} onClick={() => setPaused(value => !value)}>
      {paused ? <Play size={17} aria-hidden /> : <Pause size={17} aria-hidden />}
    </button>}
  </>;
}

function Hero({language, onContinue}: {language: Language; onContinue: (transfer: Partial<Transfer>) => void}) {
  const t = (copy: Copy) => translate(language, copy);
  return <section id="home" className="hero photo-section">
    <HeroBackdrop language={language} />
    <div className="container hero-inner">
      <div data-reveal>
        <h1>{t(airportTransferCopy.title)}</h1>
        <p>{airportStartingCopy(language)} · {t(meetAndGreet.label)}<br />{t(airportTransferCopy.comfort)}</p>
      </div>
      <div className="hero-booking" data-reveal><QuickBooking language={language} onContinue={onContinue} /></div>
    </div>
  </section>;
}

function Experiences({language, category, onCategory}: {language: Language; category: Category; onCategory: (category: Category) => void}) {
  const t = (copy: Copy) => translate(language, copy);
  const items = services.filter(item => item.photo && (category === "all" || item.categories.includes(category)));
  const track = useRef<HTMLDivElement>(null);
  const detail = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<typeof services[number] | null>(null);
  const [carousel, setCarousel] = useState({start: true, end: false, position: 1});

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    let frame: number | undefined;
    let previous: typeof carousel | undefined;
    function scheduleUpdate() {
      if (frame !== undefined) return;
      frame = requestAnimationFrame(() => {
        frame = undefined;
        const first = element.children[0] as HTMLElement | undefined;
        const second = element.children[1] as HTMLElement | undefined;
        const step = first && second ? second.offsetLeft - first.offsetLeft : 1;
        const offset = element.scrollLeft;
        const start = offset <= 2;
        const end = offset + element.clientWidth >= element.scrollWidth - 2;
        const position = Math.min(items.length, Math.round(offset / step) + 1);
        if (previous?.start === start && previous.end === end && previous.position === position) return;
        previous = {start, end, position};
        setCarousel(previous);
      });
    }
    element.scrollTo({left: 0, behavior: "instant"});
    scheduleUpdate();
    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(element);
    element.addEventListener("scroll", scheduleUpdate, {passive: true});
    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      element.removeEventListener("scroll", scheduleUpdate);
    };
  }, [category, items.length]);

  function move(direction: number) {
    const element = track.current;
    if (!element || element.children.length < 2) return;
    const step = (element.children[1] as HTMLElement).offsetLeft - (element.children[0] as HTMLElement).offsetLeft;
    element.scrollBy({left: direction * step, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
  }

  return <section id="services" className="experiences" tabIndex={-1} aria-labelledby="experience-heading">
    <div className="container" data-reveal>
      <div className="section-line"><h2 id="experience-heading">{t(["Explore Our Services", "Jelajahi Layanan Kami"])}</h2><p>{t(["Find the right ride for every journey in Bali.", "Temukan kendaraan yang sesuai untuk setiap perjalanan Anda di Bali."])}</p></div>
      <div className="chips" aria-label={t(["Service categories", "Kategori layanan"])}>
        {(Object.keys(categories) as Category[]).map(value => <button className="chip" type="button" aria-pressed={category === value} key={value} onClick={() => onCategory(value)}>{t(categories[value])}</button>)}
      </div>
    </div>
    <div data-reveal>
      <div className="carousel" ref={track} tabIndex={0} role="region" aria-label={t(["Service carousel", "Carousel layanan"])} onKeyDown={event => {
        if (event.target !== event.currentTarget || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }}>
        {items.map(item => <article className="experience-card" key={item.id}>
          <Photo name={item.photo!} sizes="(max-width: 639px) min(82vw, 360px), (max-width: 1023px) min(42vw, 360px), clamp(280px, 25.7vw, 380px)" />
          <div className="card-body"><h3>{t(item.title)}</h3><p className="service-subtitle">{t(item.subtitle)}</p>
            <div className="card-actions">
              <WhatsAppLink className="text-link" service={t(item.title)}><small>{item.id === "airport-transfer" ? t(["From", "Mulai"]) + " " + formatIdr(startingPrice("avanza"), language) : item.id === "meet-greet" ? t(["Included", "Termasuk"]) : t(labels.quote)}</small><span className="sr-only"> · {t(item.title)}</span></WhatsAppLink>
              <button type="button" className="button secondary" onClick={() => {setSelected(item); detail.current?.showModal();}}>{t(["View Details", "Lihat Detail"])}<span className="sr-only"> · {t(item.title)}</span></button>
            </div>
          </div>
        </article>)}
      </div>
    </div>
    <div className="container" data-reveal>
      <div className="carousel-controls">
        <WhatsAppLink className="text-link">{t(labels.book)}</WhatsAppLink>
        <div className="arrows">
          <button className="icon" aria-label={t(["Previous service", "Layanan sebelumnya"])} disabled={carousel.start} onClick={() => move(-1)}><ArrowLeft size={19} /></button>
          <button className="icon filled" aria-label={t(["Next service", "Layanan berikutnya"])} disabled={carousel.end} onClick={() => move(1)}><ArrowRight size={19} /></button>
        </div>
        <p className="sr-only" aria-live="polite">{t(["Service", "Layanan"])} {carousel.position} / {items.length}</p>
      </div>
    </div>
    <Modal label={t(["Service details", "Detail layanan"])} dialogRef={detail} closeLabel={t(labels.close)}>{selected && <>
      <h2>{t(selected.title)}</h2><p>{t(selected.description)}</p>
      {selected.id === "airport-transfer" && <>
        <p>{airportStartingCopy(language)} · {t(meetAndGreet.label)}</p>
        <ul className="detail-list">{airportTransferBenefits.map(benefit => <li key={benefit[0]}>{t(benefit)}</li>)}</ul>
      </>}
      <WhatsAppLink className="button primary" service={t(selected.title)} onClick={() => detail.current?.close()}>{t(labels.quote)}</WhatsAppLink>
      {selected.id === "airport-transfer" && <WhatsAppLink className="text-link" service={t(["airport drop-off at Ngurah Rai", "pengantaran ke Bandara Ngurah Rai"])} onClick={() => detail.current?.close()}>{t(["Request an Airport Drop-off", "Minta Pengantaran ke Bandara"])}</WhatsAppLink>}
      {selected.id === "vip-concierge" && services.filter(item => !item.photo).map(item => <div className="concierge-detail" key={item.id}>
        <h3>{t(item.title)}</h3><p>{t(item.description)}</p>
        <WhatsAppLink className="text-link" service={t(item.title)} onClick={() => detail.current?.close()}>{t(labels.quote)}<span className="sr-only"> · {t(item.title)}</span></WhatsAppLink>
      </div>)}
    </>}</Modal>
  </section>;
}

function AirportTransfer({language, transfer, onChange, draftRef}: {language: Language; transfer: Transfer; onChange: (values: Partial<Transfer>) => void; draftRef: RefObject<BookingDraft | null>}) {
  const t = (copy: Copy) => translate(language, copy);
  return <section className="flight photo-section" id="airport-transfer">
    <div className="backdrop"><Photo name="bali-transfer" /></div>
    <div className="container flight-inner">
      <div className="section-center flight-heading" data-reveal>
        <h2>{t(["Private Airport Transfers Across Bali", "Transfer Bandara Privat ke Seluruh Bali"])}</h2>
        <p>{t(airportTransferCopy.welcome)}<br />{t(airportTransferCopy.fixedPricing)} · {t(airportTransferCopy.includedCosts)}</p>
      </div>
      <div className="flight-grid">
        <div className="flight-booking"><Booking language={language} transfer={transfer} onChange={onChange} draftRef={draftRef} /></div>
        <div className="flight-routes"><TransferRoutes language={language} destination={transfer.trip === "airport_pickup" ? transfer.destination : ""} vehicle={transfer.trip === "airport_pickup" ? transfer.vehicle : ""} onSelect={destination => {
          onChange(transfer.trip === "airport_pickup" ? {destination} : {destination, trip: "airport_pickup", flight: "", time: ""});
          document.getElementById("booking-passengers")?.focus();
        }} /></div>
      </div>
    </div>
  </section>;
}

const features = [
  {title: ["Personalized Meet & Greet", "Penyambutan Personal"], body: airportTransferBenefits[0], icon: Users, photo: "why-meet-greet"},
  {title: ["Comfortable Vehicles", "Kendaraan Nyaman"], body: airportTransferBenefits[4], icon: CarFront},
  {title: ["Professional Drivers", "Pengemudi Profesional"], body: airportTransferBenefits[3], icon: Headset},
  {title: ["Flexible Journeys", "Perjalanan Fleksibel"], body: ["Arrange transfers and private trips around your plans.", "Atur transfer dan wisata privat sesuai rencana Anda."], icon: MapPin, photo: "why-flexible-journeys"},
] satisfies {title: Copy; body: Copy; icon: typeof MapPin; photo?: string}[];

function Benefits({language}: {language: Language}) {
  const t = (copy: Copy) => translate(language, copy);
  return <section className="container benefits" id="about">
    <div className="section-center" data-reveal><h2>{t(["Why Choose Tourisma Indofranc?", "Mengapa Memilih Tourisma Indofranc?"])}</h2></div>
    <div className="bento">{features.map(({title, body, icon: Icon, photo}) => <div className={photo ? "feature-wide" : "feature-narrow"} key={title[0]} data-reveal>
      <article className="feature">
        {photo && <div className="feature-image"><Photo name={photo} sizes="(max-width: 639px) 90vw, (max-width: 1023px) 43vw, min(27vw, 285px)" /></div>}
        <div className="feature-copy"><span className="feature-icon"><Icon size={21} aria-hidden /></span><h3>{t(title)}</h3><p>{t(body)}</p></div>
      </article>
    </div>)}</div>
  </section>;
}

function Reviews({language}: {language: Language}) {
  const t = (copy: Copy) => translate(language, copy);
  const [index, setIndex] = useState(0);
  const review = reviews[index];
  if (!review) return null;
  const title = t(["Guest Reviews", "Ulasan Pelanggan"]);
  return <section id="reviews" className="reviews photo-section">
    <div className="backdrop"><Photo name="bali-coast" /></div>
    <div className="container review-grid">
      <div data-reveal><h2>{title}</h2>{reviews.length > 1 && <div className="arrows">
        <button className="icon" aria-label={t(["Previous review", "Ulasan sebelumnya"])} disabled={index === 0} onClick={() => setIndex(index - 1)}><ArrowLeft size={19} /></button>
        <button className="icon" aria-label={t(["Next review", "Ulasan berikutnya"])} disabled={index === reviews.length - 1} onClick={() => setIndex(index + 1)}><ArrowRight size={19} /></button>
      </div>}</div>
      <div data-reveal><article className="glass review-card" aria-live="polite">
        <div className="review-image"><Photo name={review.photo} sizes="(max-width: 639px) 90vw, 260px" /></div>
        <div className="review-copy">
          <div className="stars" aria-label={review.rating + " / 5"}>{Array.from({length: review.rating}, (_, i) => <Star key={i} size={16} aria-hidden fill="currentColor" />)}</div>
          <blockquote>{t(review.quote)}</blockquote><p className="review-credit"><strong>{review.name}</strong><br />{review.country}</p>
          <Quote className="quote-mark" size={52} aria-hidden />
        </div>
      </article></div>
    </div>
  </section>;
}

function FrequentlyAskedQuestions({language}: {language: Language}) {
  const t = (copy: Copy) => translate(language, copy);
  return <section className="container faq" id="faq" aria-labelledby="faq-heading" tabIndex={-1}>
    <h2 className="section-center" id="faq-heading" data-reveal>{t(["Frequently Asked Questions", "Pertanyaan Umum"])}</h2>
    <div className="faq-list">
      {faq.map(({question, answer}) => <details key={question[0]} data-reveal>
        <summary>{t(question)}</summary>
        <p>{t(answer)}</p>
      </details>)}
    </div>
  </section>;
}

type FooterDetail = "about" | "fleet" | "credits";
const footerDetails = {
  about: ["About Us", "Tentang Kami"],
  fleet: ["Fleet", "Armada"],
  credits: ["Image Credits", "Kredit Foto"],
} satisfies Record<FooterDetail, Copy>;

const credits = [
  ["Uluwatu", "Emma THERY", "Cliff_at_Uluwatu_temple,_Bali.jpg", "4.0"],
  ["Tegallalang", "TMFalkner", "Rice_terraces.jpg", "4.0"],
  ["DPS", "Pinterpandai.com", "Bali_Airport_(DPS)_I_Gusti_Ngurah_Rai_International_Airport.jpg", "3.0"],
  ["Toyota Alphard", "Chanokchon", "2023_Toyota_Alphard_Z.jpg", "4.0"],
  ["Toyota HiAce", "Alex Neman", "2017_Toyota_HiAce_(front),_Batu_City.jpg", "4.0"],
];

function Footer({language, onCategory}: {language: Language; onCategory: (category: Category) => void}) {
  const t = (copy: Copy) => translate(language, copy);
  const dialog = useRef<HTMLDialogElement>(null);
  const [detail, setDetail] = useState<FooterDetail>("about");

  function openDetail(event: React.MouseEvent<HTMLAnchorElement>, value: FooterDetail) {
    event.preventDefault();
    setDetail(value);
    dialog.current?.showModal();
  }

  return <footer className="footer" id="contact">
    <div className="container">
      <div className="footer-panel" data-reveal>
        <div className="footer-grid">
          <div className="footer-brand"><a className="wordmark" href="#home">TOURISMA INDOFRANC</a><p>{t(["Airport transfers, private transportation and personalized travel services in Bali, Indonesia.", "Transfer bandara, transportasi pribadi dan layanan perjalanan personal di Bali, Indonesia."])}</p></div>
          <div><h3>{t(["Services", "Layanan"])}</h3>
            {(["airport", "driver", "luxury", "concierge"] as const).map(category => <a href="#services" key={category} onClick={() => onCategory(category)}>{t(category === "concierge" ? ["VIP Concierge", "Concierge VIP"] : category === "luxury" ? ["Luxury Vehicle", "Kendaraan Premium"] : categories[category])}</a>)}
          </div>
          <div><h3>{t(["Quick Links", "Tautan Cepat"])}</h3>
            <a href="#about" onClick={event => openDetail(event, "about")}>{t(footerDetails.about)}</a>
            <a href="#booking" onClick={event => openDetail(event, "fleet")}>{t(footerDetails.fleet)}</a>
            <a href="#booking">{t(["Destinations", "Destinasi"])}</a>
            <WhatsAppLink>{t(["Contact", "Kontak"])}</WhatsAppLink>
            <a href="#faq">FAQ</a>
          </div>
          <div><h3>{t(["Contact", "Kontak"])}</h3>
            <WhatsAppLink aria-label={"WhatsApp " + company.whatsapp}>{company.whatsapp}</WhatsAppLink>
            <a href={"mailto:" + company.email}>{company.email}</a>
            <p className="footer-location">{company.area}</p>
            <a href="#contact" onClick={event => openDetail(event, "credits")}>{t(footerDetails.credits)}</a>
          </div>
        </div>
        <p className="copyright">© {new Date().getFullYear()} {company.name}. {t(["All rights reserved.", "Hak cipta dilindungi."])}</p>
      </div>
    </div>
    <div className="watermark" aria-hidden="true">TOURISMA</div>
    <Modal label={t(footerDetails[detail])} dialogRef={dialog} closeLabel={t(labels.close)}>
      <h2>{t(footerDetails[detail])}</h2>
      {detail === "about" && <>
        <p>{company.tagline} · {t(["Travel & Concierge Services", "Layanan Perjalanan & Concierge"])}</p>
        <p>{t(profile.about)}</p><h3>{t(["Vision", "Visi"])}</h3><p>{t(profile.vision)}</p>
        <h3>{t(["Mission", "Misi"])}</h3><ul className="detail-list">{profile.mission.map(item => <li key={item[0]}>{t(item)}</li>)}</ul>
        <h3>{company.founder}</h3><p>{t(company.role)}</p>
        {language === "id" && <p>{company.originalTagline}</p>}
        <a className="text-link" href={company.website}>tourismaindofranc.com</a>
        <div className="detail-links">
          <WhatsAppLink className="button primary" onClick={() => dialog.current?.close()}>{t(["Book Now", "Pesan Sekarang"])}</WhatsAppLink>
          <button className="text-link" type="button" onClick={() => setDetail("fleet")}>{t(["Explore Our Fleet", "Lihat Armada"])}</button>
          <WhatsAppLink className="text-link" onClick={() => dialog.current?.close()}>{t(["Contact Us", "Hubungi Kami"])}</WhatsAppLink>
        </div>
      </>}
      {detail === "fleet" && <>
        <p>{t(["Vehicle preferences are subject to confirmation. Share your passenger and luggage counts for a recommendation and quote.", "Pilihan kendaraan perlu dikonfirmasi. Informasikan jumlah penumpang dan koper untuk mendapatkan rekomendasi dan penawaran."])}</p>
        <ul className="detail-list">{fixedPriceVehicles.map(id => <li key={id}>{fleet[id]} · {t(["From", "Mulai"])} {formatIdr(startingPrice(id), language)}</li>)}</ul>
        <WhatsAppLink className="text-link" service={t(["Luggage Van", "Kendaraan Bagasi"])} onClick={() => dialog.current?.close()}>{t(["Luggage Van · Request a Quote", "Kendaraan Bagasi · Minta Penawaran"])}</WhatsAppLink>
        <WhatsAppLink className="button primary" onClick={() => dialog.current?.close()}>{t(labels.book)}</WhatsAppLink>
      </>}
      {detail === "credits" && <>
        <p>{t(["Illustrative photographs from Wikimedia Commons and Unsplash. Images were resized and converted to WebP.", "Foto ilustrasi dari Wikimedia Commons dan Unsplash. Ukuran foto disesuaikan dan formatnya diubah ke WebP."])}</p>
        <ul className="detail-list">{credits.map(([name, author, file, version]) => <li key={file}><a href={"https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(file)}>{name} · {author}</a> · <a href={"https://creativecommons.org/licenses/by-sa/" + version + "/"}>CC BY-SA {version}</a></li>)}</ul>
        <p><a className="text-link" href="https://unsplash.com/photos/gentle-waves-lap-a-tropical-shore-at-sunset-YBNfRRNGsWg">Karang Boma · Tomi Saputra / Unsplash</a></p>
        <p><a className="text-link" href="https://unsplash.com/photos/an-airport-terminal-with-people-waiting-for-their-luggage-s_a5p-7H5z4">KLIA2 · Precious Nnabuike / Unsplash</a></p>
        <p><a className="text-link" href="https://unsplash.com/photos/a-winding-road-in-the-middle-of-a-forest-hqzyUL3M21k">Ubud · Geio Tischler / Unsplash</a></p>
        <p><a className="text-link" href="https://www.pexels.com/video/bird-s-eye-view-video-of-beautiful-ocean-during-daytime-5047532/">Bali Coast Video · Ibrahim Bennett / Pexels</a></p>
      </>}
    </Modal>
  </footer>;
}

function TripContent({language, children, draftRef}: {language: Language; children: ReactNode; draftRef: RefObject<BookingDraft | null>}) {
  const [transfer, setTransfer] = useState(initialTransfer);
  const getWhatsAppUrl = useContext(WhatsAppContext);
  function changeTransfer(values: Partial<Transfer>) {
    setTransfer(current => ({...current, ...values}));
  }
  function contactTourisma({name, date, vehicle}: Partial<Transfer>) {
    changeTransfer({...name && {name}, ...date && {date}, ...vehicle && {vehicle}});
    window.open(getWhatsAppUrl(undefined, true), "_blank", "noopener,noreferrer");
  }
  return <>
    <Hero language={language} onContinue={contactTourisma} />
    {children}
    <AirportTransfer language={language} transfer={transfer} onChange={changeTransfer} draftRef={draftRef} />
  </>;
}

export default function LandingPage({initialLanguage}: {initialLanguage: Language}) {
  const [language, setLanguage] = useState(initialLanguage);
  const [category, setCategory] = useState<Category>("all");
  const draftRef = useRef<BookingDraft>(null);
  function getWhatsAppUrl(service?: string, fromHero?: boolean) {
    return draftRef.current?.(service, fromHero) ?? whatsappHref(language, [], service);
  }
  function changeLanguage(value: Language) {
    const url = new URL(window.location.href);
    if (value === "id") url.searchParams.set("lang", "id");
    else url.searchParams.delete("lang");
    window.history.replaceState(null, "", url);
    setLanguage(value);
  }
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = seo[language].title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", seo[language].description);
  }, [language]);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({target, isIntersecting, intersectionRatio}) => {
        if (!isIntersecting) target.removeAttribute("data-in-view");
        else if (intersectionRatio >= .4) target.setAttribute("data-in-view", "");
      });
    }, {threshold: [0, .4]});
    document.querySelectorAll("[data-reveal]").forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return <WhatsAppContext value={getWhatsAppUrl}>
    <Header language={language} onLanguage={changeLanguage} />
    <main id="main" lang={language}>
      <TripContent language={language} draftRef={draftRef}>
        <Experiences language={language} category={category} onCategory={setCategory} />
      </TripContent>
      <Benefits language={language} />
      <Reviews language={language} />
      <FrequentlyAskedQuestions language={language} />
    </main>
    <Footer language={language} onCategory={setCategory} />
  </WhatsAppContext>;
}
