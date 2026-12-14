"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, CarFront, Headset, MapPin, Menu, Pause, Play, Quote, Star, Users } from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState, type ComponentProps, type PointerEvent, type ReactNode, type RefObject } from "react";
import { Booking, initialTransfer, labels, Modal, QuickBooking, TransferRoutes, whatsappHref, type BookingDraft, type Transfer } from "./booking";
import { airportTransferBenefits, airportTransferCopy, arrivalServiceCopy, categories, company, faq, fleet, profile, reviews, seo, services, translate, travelerCopy, travelerOrigins, type Category, type Copy, type Language } from "./data";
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
  return <Image src={`/images/${name}.webp`} alt={alt} fill sizes={sizes} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} draggable={false} />;
}

function Logo({footer = false}: {footer?: boolean}) {
  const size = footer ? 104 : 60;
  return <a className="site-logo" href="#home">
    <Image src="/images/logo.png" alt="Tourisma IndoFranc" width={size} height={size} loading={footer ? "lazy" : "eager"} />
  </a>;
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
      <Logo />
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
  const [motionEnabled, setMotionEnabled] = useState(false);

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
    <button className="button secondary hero-motion-toggle" type="button" aria-pressed={motionEnabled} onClick={() => {
      const enabled = !motionEnabled;
      document.documentElement.toggleAttribute("data-motion-enabled", enabled);
      setMotionEnabled(enabled);
    }}>{translate(language, motionEnabled ? ["Disable Animations", "Matikan Animasi"] : ["Enable Animations", "Aktifkan Animasi"])}</button>
  </>;
}

function Hero({language, onContinue}: {language: Language; onContinue: (transfer: Partial<Transfer>) => void}) {
  const t = (copy: Copy) => translate(language, copy);
  return <section id="home" className="hero photo-section">
    <HeroBackdrop language={language} />
    <div className="container hero-inner">
      <div className="hero-copy" data-reveal>
        <h1><span>{t(["One World, One Bali,", "Satu Dunia, Satu Bali,"])}</span><br /><span>{t(["One Service", "Satu Layanan"])}</span></h1>
        <p className="hero-values">{t(airportTransferCopy.comfort)}</p>
        <p className="hero-invitation">
          <strong>{t(["We Are Waiting For You.", "Kami Menanti Anda."])}</strong>
          <span>{t(["Beyond Transport, We Create Journeys.", "Lebih dari Transportasi, Kami Merancang Perjalanan."])}</span>
        </p>
      </div>
      <div className="hero-booking" data-reveal><QuickBooking language={language} onContinue={onContinue} /></div>
    </div>
  </section>;
}

function carouselStep(element: HTMLElement) {
  const first = element.children[0] as HTMLElement | undefined;
  const second = element.children[1] as HTMLElement | undefined;
  return first && second ? second.offsetLeft - first.offsetLeft : 0;
}

function carouselMotion(): ScrollBehavior {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    && !document.documentElement.hasAttribute("data-motion-enabled");
  return reduced ? "instant" : "smooth";
}

function observeReveals(elements: Iterable<Element>) {
  if (!("IntersectionObserver" in window)) return;
  const enter = new IntersectionObserver(entries => {
    for (const {isIntersecting, target, boundingClientRect, rootBounds} of entries) {
      if (!isIntersecting || target.hasAttribute("data-in-view")) continue;
      if (rootBounds && boundingClientRect.top < rootBounds.top) target.setAttribute("data-from-top", "");
      target.setAttribute("data-in-view", "");
    }
  });
  const reset = new IntersectionObserver(entries => {
    for (const {isIntersecting, target} of entries) {
      if (isIntersecting) continue;
      target.removeAttribute("data-in-view");
      target.removeAttribute("data-from-top");
    }
  }, {rootMargin: "110px"});

  for (const element of elements) {
    enter.observe(element);
    reset.observe(element);
  }
  return () => {
    enter.disconnect();
    reset.disconnect();
  };
}

function Experiences({category, onCategory}: {category: Category; onCategory: (category: Category) => void}) {
  const items = services.filter(item => category === "all" || item.categories.includes(category));
  const track = useRef<HTMLDivElement>(null);
  const detail = useRef<HTMLDialogElement>(null);
  const drag = useRef<{pointer: number; x: number; offset: number; active: boolean; lastX: number; lastTime: number; velocity: number} | null>(null);
  const dragged = useRef(false);
  const glideFrame = useRef<number | null>(null);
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
        const step = carouselStep(element) || 1;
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
    const stopReveals = observeReveals(element.querySelectorAll(".experience-card"));
    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      if (glideFrame.current !== null) cancelAnimationFrame(glideFrame.current);
      glideFrame.current = null;
      drag.current = null;
      element.removeAttribute("data-gliding");
      element.removeAttribute("data-dragging");
      resizeObserver.disconnect();
      element.removeEventListener("scroll", scheduleUpdate);
      stopReveals?.();
    };
  }, [category, items.length]);

  function stopGlide(element: HTMLElement) {
    if (glideFrame.current !== null) cancelAnimationFrame(glideFrame.current);
    glideFrame.current = null;
    element.removeAttribute("data-gliding");
  }

  function move(direction: number) {
    const element = track.current;
    if (!element) return;
    stopGlide(element);
    element.scrollBy({left: direction * carouselStep(element), behavior: carouselMotion()});
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    dragged.current = false;
    const element = event.currentTarget;
    stopGlide(element);
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    if (element.scrollWidth <= element.clientWidth) return;
    drag.current = {pointer: event.pointerId, x: event.clientX, offset: element.scrollLeft, active: false,
      lastX: event.clientX, lastTime: event.timeStamp, velocity: 0};
  }

  function dragCarousel(event: PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    if (!state || state.pointer !== event.pointerId) return;
    const elapsed = Math.max(1, event.timeStamp - state.lastTime);
    const speed = (state.lastX - event.clientX) / elapsed;
    state.velocity = elapsed > 90 ? speed : state.velocity * .35 + speed * .65;
    state.lastTime = event.timeStamp;
    state.lastX = event.clientX;
    const distance = state.x - event.clientX;
    const element = event.currentTarget;
    if (!state.active) {
      if (Math.abs(distance) < 7) return;
      state.active = true;
      dragged.current = true;
      element.setAttribute("data-dragging", "");
      element.setPointerCapture(event.pointerId);
    }
    element.scrollLeft = state.offset + distance;
    event.preventDefault();
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    if (!state || state.pointer !== event.pointerId) return;
    drag.current = null;
    if (!state.active) return;
    const element = event.currentTarget;
    const step = carouselStep(element);
    const current = element.scrollLeft;
    const motion = carouselMotion();
    const velocity = event.type === "pointerup" && event.timeStamp - state.lastTime < 90 ? state.velocity : 0;
    const momentum = motion === "smooth" ? Math.max(-step * 2, Math.min(step * 2, velocity * 240)) : 0;
    const startIndex = step ? Math.round(state.offset / step) : 0;
    let targetIndex = step ? Math.round((current + momentum) / step) : 0;
    const dragDistance = current - state.offset;
    if (motion === "instant" && targetIndex === startIndex && Math.abs(dragDistance) >= 35) targetIndex += Math.sign(dragDistance);
    const target = Math.max(0, Math.min(element.scrollWidth - element.clientWidth, targetIndex * step));
    const distance = target - current;
    if (Math.abs(distance) < 1 || motion === "instant") {
      element.scrollTo({left: target, behavior: "instant"});
      element.removeAttribute("data-dragging");
      return;
    }
    element.setAttribute("data-gliding", "");
    element.removeAttribute("data-dragging");
    const duration = Math.min(750, 270 + Math.abs(distance) * .65);
    const started = performance.now();
    function glide(now: number) {
      const progress = Math.min(1, (now - started) / duration);
      element.scrollLeft = current + distance * (1 - (1 - progress) ** 3);
      if (progress < 1) glideFrame.current = requestAnimationFrame(glide);
      else stopGlide(element);
    }
    glideFrame.current = requestAnimationFrame(glide);
  }

  return <section id="services" className="experiences" lang="en" tabIndex={-1} aria-labelledby="experience-heading">
    <div className="container" data-reveal>
      <div className="section-line"><h2 id="experience-heading">Explore Our Services</h2><p>Find the right ride for every journey in Bali.</p></div>
      <div className="chips" aria-label="Service categories">
        {(Object.keys(categories) as Category[]).map(value => <button className="chip" type="button" aria-pressed={category === value} key={value} onClick={() => onCategory(value)}>{value === "driver" ? "Hourly Charter" : categories[value][0]}</button>)}
      </div>
    </div>
    <div>
      <div className="carousel" ref={track} tabIndex={0} role="region" aria-label="Service carousel"
        onPointerDown={startDrag} onPointerMove={dragCarousel} onPointerUp={finishDrag}
        onPointerCancel={finishDrag} onLostPointerCapture={finishDrag} onWheel={event => stopGlide(event.currentTarget)}
        onPointerLeave={event => {if (!drag.current?.active) finishDrag(event);}}
        onDragStart={event => event.preventDefault()} onClickCapture={event => {
          if (!dragged.current || event.detail === 0) return;
          dragged.current = false;
          event.preventDefault();
          event.stopPropagation();
        }} onKeyDown={event => {
        if (event.target !== event.currentTarget || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }}>
        {items.map(item => <article className="experience-card" key={item.id}>
          <Photo name={item.photo} sizes="(max-width: 639px) min(82vw, 360px), (max-width: 1023px) min(42vw, 360px), clamp(280px, 25.7vw, 380px)" />
          <div className="card-body"><h3>{item.title}</h3><p className="service-subtitle">{item.subtitle}</p>
            <div className="card-actions">
              <WhatsAppLink className="text-link" service={item.title}><small>{item.id === "airport-transfer" ? "From " + formatIdr(startingPrice("avanza"), "en") : labels.quote[0]}</small><span className="sr-only"> · {item.title}</span></WhatsAppLink>
              <button type="button" className="button secondary" onClick={() => {setSelected(item); detail.current?.showModal();}}>View Details<span className="sr-only"> · {item.title}</span></button>
            </div>
          </div>
        </article>)}
      </div>
    </div>
    <div className="container" data-reveal>
      <div className="carousel-controls">
        <WhatsAppLink className="text-link">{labels.book[0]}</WhatsAppLink>
        <div className="arrows">
          <button className="icon" aria-label="Previous service" disabled={carousel.start} onClick={() => move(-1)}><ArrowLeft size={19} /></button>
          <button className="icon filled" aria-label="Next service" disabled={carousel.end} onClick={() => move(1)}><ArrowRight size={19} /></button>
        </div>
        <p className="sr-only" aria-live="polite">Service {carousel.position} / {items.length}</p>
      </div>
    </div>
    <Modal label="Service details" dialogRef={detail} closeLabel={labels.close[0]}>{selected && <>
      <h2>{selected.title}</h2><p>{selected.description}</p>
      {selected.id === "airport-transfer" && <>
        <p>{airportStartingCopy("en")} · {meetAndGreet.label[0]}</p>
        <ul className="detail-list">{airportTransferBenefits.map(([benefit]) => <li key={benefit}>{benefit}</li>)}</ul>
      </>}
      {selected.id === "luxury-vehicle" && <ul className="detail-list">{fixedPriceVehicles.map(id => <li key={id}>{fleet[id]}</li>)}</ul>}
      <WhatsAppLink className="button primary" service={selected.title} onClick={() => detail.current?.close()}>{labels.quote[0]}</WhatsAppLink>
      {selected.id === "airport-transfer" && <WhatsAppLink className="text-link" service="airport drop-off at Ngurah Rai" onClick={() => detail.current?.close()}>Request an Airport Drop-off</WhatsAppLink>}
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
        <p>{t(airportTransferCopy.welcome)}<br />{t(airportTransferCopy.fixedPricing)} · {t(airportTransferCopy.includedCosts)}<br />{t(arrivalServiceCopy.heading)} · {t(arrivalServiceCopy.currency)}<br />{t(arrivalServiceCopy.payment)}</p>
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
  {title: arrivalServiceCopy.heading, body: arrivalServiceCopy.meeting, detail: arrivalServiceCopy.extras, icon: Users, photo: "why-meet-greet"},
  {title: ["Comfortable Vehicles", "Kendaraan Nyaman"], body: ["Clean, fresh, well-maintained vehicles for solo travelers, families, and groups.", "Kendaraan bersih, segar, dan terawat untuk wisatawan solo, keluarga, dan rombongan."], icon: CarFront},
  {title: ["Professional Drivers", "Pengemudi Profesional"], body: travelerCopy.languages, detail: ["24/7 WhatsApp support.", "Dukungan WhatsApp 24/7."], icon: Headset},
  {title: ["Flexible Journeys", "Perjalanan Fleksibel"], body: ["Arrange transfers and private trips around your plans.", "Atur transfer dan wisata privat sesuai rencana Anda."], icon: MapPin, photo: "why-flexible-journeys"},
] satisfies {title: Copy; body: Copy; icon: typeof MapPin; photo?: string; detail?: Copy}[];

function Benefits({language}: {language: Language}) {
  const t = (copy: Copy) => translate(language, copy);
  return <section className="container benefits" id="about">
    <div className="section-center" data-reveal><h2>{t(["Why Choose Tourisma Indofranc?", "Mengapa Memilih Tourisma Indofranc?"])}</h2></div>
    <div className="bento">{features.map(({title, body, icon: Icon, photo, detail}) => <div className={photo ? "feature-wide" : "feature-narrow"} key={title[0]} data-reveal>
      <article className="feature">
        {photo && <div className="feature-image"><Photo name={photo} sizes="(max-width: 639px) 90vw, (max-width: 1023px) 43vw, min(27vw, 285px)" /></div>}
        <div className="feature-copy"><span className="feature-icon"><Icon size={21} aria-hidden /></span><h3>{t(title)}</h3><p>{t(body)}</p>{detail && <p>{t(detail)}</p>}</div>
      </article>
    </div>)}
      <div className="feature-full" data-reveal><article className="feature feature-compact">
        <div className="feature-copy"><h3>{t(arrivalServiceCopy.delayHeading)}</h3><p>{t(arrivalServiceCopy.delays)}</p></div>
      </article></div>
    </div>
  </section>;
}

function WelcomeTheWorld({language}: {language: Language}) {
  const t = (copy: Copy) => translate(language, copy);
  return <section id="welcome-the-world" className="container section-center traveler-welcome" aria-labelledby="traveler-welcome-heading" data-reveal>
    <h2 id="traveler-welcome-heading">{t(travelerCopy.title)}</h2>
    <p>{t(travelerCopy.welcome)}</p>
    <ul className="traveler-origins">
      {travelerOrigins.map(({flag, name}) => <li key={flag}>
        <Image src={`/flags/${flag}.png`} alt="" width={48} height={48} unoptimized />
        <span className="sr-only">{t(name)}</span>
      </li>)}
    </ul>
    <p>{t(travelerCopy.preferences)}</p>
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

function BookingCallout({language}: {language: Language}) {
  const t = (copy: Copy) => translate(language, copy);
  const phone = company.whatsapp.replace(/[\s-]/g, "");
  return <section className="booking-callout" aria-labelledby="booking-callout-title">
    <div className="container section-center booking-callout-panel" data-reveal>
      <h2 id="booking-callout-title">{t(["Your Journey Begins With Us.", "Perjalanan Anda Dimulai Bersama Kami."])}</h2>
      <p>{t(["In Bali, You Are Not Alone.", "Di Bali, Anda Tidak Sendiri."])}</p>
      <div className="booking-callout-actions">
        <WhatsAppLink className="button primary">{t(["Book via WhatsApp Now", "Pesan Sekarang via WhatsApp"])}</WhatsAppLink>
        <a className="button secondary" href={`tel:${phone}`}>{t(["Call", "Telepon"])} {phone}</a>
      </div>
      <p>{t(["Limited slots today. Confirm availability with us on WhatsApp.", "Slot hari ini terbatas. Konfirmasi ketersediaannya melalui WhatsApp."])}</p>
      <p className="booking-callout-tagline">{t(airportTransferCopy.comfort)} · Go Green, Go Elegant</p>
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
          <div className="footer-brand"><Logo footer /><p>{t(["Airport transfers, private transportation and personalized travel services in Bali, Indonesia.", "Transfer bandara, transportasi pribadi dan layanan perjalanan personal di Bali, Indonesia."])}</p></div>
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
        <p><a className="text-link" href="https://unsplash.com/photos/passport-and-ticket-ready-for-a-trip-Z0qtgIl25ow">Emergency Ticket · Unsplash</a></p>
        <p><a className="text-link" href="https://unsplash.com/photos/open-passport-with-colorful-stamps-and-travel-accessories-xzy0G_SsZDU">Visa on Arrival · Unsplash</a></p>
        <p><a className="text-link" href="https://unsplash.com/photos/airplane-at-airport-gate-with-jet-bridge-attached-B0BwL1EcIIY">VIP Concierge Jet Bridge · Unsplash</a></p>
      </>}
    </Modal>
  </footer>;
}

function TripContent({language, children, draftRef}: {language: Language; children: ReactNode; draftRef: RefObject<BookingDraft | null>}) {
  const [transfer, setTransfer] = useState(initialTransfer);
  function changeTransfer(values: Partial<Transfer>) {
    setTransfer(current => ({...current, ...values}));
  }
  function goToBooking({name, date, vehicle}: Partial<Transfer>) {
    setTransfer(current => ({
      ...current,
      ...(current.trip !== "airport_pickup" && {trip: "airport_pickup" as const, flight: "", time: ""}),
      ...(name && {name}),
      ...(date && {date}),
      ...(vehicle && {vehicle}),
    }));
    requestAnimationFrame(() => {
      const booking = document.getElementById("booking");
      booking?.scrollIntoView();
      booking?.querySelector<HTMLSelectElement>('select[name="destination"]')?.focus({preventScroll: true});
    });
  }
  return <>
    <Hero language={language} onContinue={goToBooking} />
    {children}
    <AirportTransfer language={language} transfer={transfer} onChange={changeTransfer} draftRef={draftRef} />
  </>;
}

export default function LandingPage({initialLanguage}: {initialLanguage: Language}) {
  const [language, setLanguage] = useState(initialLanguage);
  const [category, setCategory] = useState<Category>("all");
  const draftRef = useRef<BookingDraft>(null);
  function getWhatsAppUrl(service?: string) {
    return draftRef.current?.(service) ?? whatsappHref(language, [], service);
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
  useEffect(() => observeReveals(document.querySelectorAll("[data-reveal]")), []);

  return <WhatsAppContext value={getWhatsAppUrl}>
    <Header language={language} onLanguage={changeLanguage} />
    <main id="main" lang={language}>
      <TripContent language={language} draftRef={draftRef}>
        <Experiences category={category} onCategory={setCategory} />
      </TripContent>
      <Benefits language={language} />
      <WelcomeTheWorld language={language} />
      <Reviews language={language} />
      <FrequentlyAskedQuestions language={language} />
      <BookingCallout language={language} />
    </main>
    <Footer language={language} onCategory={setCategory} />
  </WhatsAppContext>;
}
