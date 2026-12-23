import React, { useState, useRef, useEffect } from "react";
import { FiMinus, FiPlus, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";
import { motion as Motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useCommercialProjectStore } from "../../store/commercialProject/commercialProjectStore";

/* ---------------------------------------------------------
   North South Group Signature Luxury Palette
   Canvas Deep    : #0E231C (Deep Forest Jade)
   Surface Dark   : #15342B (Subtle Pine Stone)
   Surface Raised : #1C4438 (Elevated Moss Container)
   Brand Accent   : #9EBC3A (Signature Olive-Lime Glow)
   Gold Accent    : #C5A869 (Warm Champagne Gold)
   Linen Light    : #F5F2EB (Warm Alabaster Typography)
   Sage Muted     : #B2C0B9 (Soft Cashmere Gray)
----------------------------------------------------------- */

const officeSpaces = [
  {
    image: "office-7377671",
    alt: "Executive office with North South Group wall signage and the homepage on a side screen",
    screen: {
      left: "0.42%", top: "25.4%", width: "40%", height: "23.4%",
      transformOrigin: "left 77%",
      transform: "perspective(51cqw) rotateY(45deg) scaleX(.855)",
    },
    label: "Executive Meeting Suite",
    title: "Private",
    accent: "Consultations",
    copy: "Meet Bangladeshi clients in a sunlit suite overlooking the city. Spread out floor plans on the glass table and explore where their team could work, welcome visitors and grow.",
    topics: ["Client briefings", "Floor plan reviews"],
  },
  {
    image: "office-34823908",
    alt: "North South Group meeting room with the homepage on the central display",
    screen: { left: "33.4%", top: "34%", width: "34.9%", height: "23.2%" },
    label: "Conference Room",
    title: "International",
    accent: "Meetings",
    copy: "Welcome international clients and visiting partners around the conference table. Use the large screen to walk guests through the building design, compare proposals and agree on next steps.",
    topics: ["Presentations", "Partner discussions"],
  },
];

const heroSliderImages = [
  { url: "/images/commercial/business-center-day.webp", caption: "North South Business Center by Day", tag: "Day View" },
  { url: "/images/commercial/business-center-night.webp", caption: "North South Business Center at Night", tag: "Night View" },
];

const floorPlans = [
  {
    level: "Levels 04–12",
    title: "Corporate Enterprise Suites",
    area: "18,500 Sq.Ft",
    ceiling: "4.2m Height",
    layout: "Column-free modular grid",
  },
  {
    level: "Levels 13–20",
    title: "Executive Headquarters",
    area: "22,000 Sq.Ft",
    ceiling: "4.8m Height",
    layout: "360° Panoramic glass perimeter",
  },
  {
    level: "Levels 21–24",
    title: "Crown Penthouse Offices",
    area: "14,200 Sq.Ft",
    ceiling: "6.0m Double Height",
    layout: "Private sky garden & boardroom",
  },
];

const luxuryAmenities = [
  {
    icon: "⚡",
    title: "100% Power Redundancy",
    desc: "Dual-source grid interconnectivity alongside synchronized tier-1 diesel generators.",
  },
  {
    icon: "🛗",
    title: "Destination-Dispatch Lifts",
    desc: "8 high-speed vertical units (4 m/s) with AI floor-optimization algorithms.",
  },
  {
    icon: "🌿",
    title: "LEED Gold Certified",
    desc: "Low-E facade insulation, integrated solar harvesting, and greywater recycling.",
  },
  {
    icon: "🛡️",
    title: "Multi-Tier Access Control",
    desc: "Biometric tourniquets, license-plate recognition, and 24/7 concierge security.",
  },
  {
    icon: "🚗",
    title: "Automated Basement Parking",
    desc: "450+ secure multi-level bays featuring dedicated EV high-power fast charging.",
  },
  {
    icon: "🍸",
    title: "Sky Lounge & Boardrooms",
    desc: "Private level-24 executive meeting facilities with dedicated culinary services.",
  },
];

function GalleryViewer({ image, onClose }) {
  const dialog = useRef(null);
  const viewport = useRef(null);
  const drag = useRef(null);
  const [zoom, setZoom] = useState(100);

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  React.useLayoutEffect(() => {
    const view = viewport.current;
    view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2;
    view.scrollTop = (view.scrollHeight - view.clientHeight) / 2;
  }, [zoom]);

  const changeZoom = (step) => setZoom(value => Math.max(100, Math.min(400, value + step)));
  const control = "grid size-11 place-items-center rounded-full border border-white/30 bg-[#15342B] text-xl hover:border-[#C5A869] disabled:opacity-40";

  return (
    <dialog
      ref={dialog}
      aria-label={image.title}
      onCancel={onClose}
      onKeyDown={event => {
        if (event.ctrlKey || event.metaKey) return;
        if (event.key === "+" || event.key === "=") changeZoom(50);
        if (event.key === "-") changeZoom(-50);
      }}
      className="commercial-viewer m-0 h-dvh max-h-none w-full max-w-none bg-[#071610]/95 p-0 text-[#F5F2EB] backdrop:bg-black/60"
    >
      <div className="flex h-full flex-col gap-4 p-4 md:p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="font-serif-luxury text-xl md:text-3xl">{image.title}</p>
          <button type="button" onClick={onClose} className="flex min-h-11 items-center gap-2 rounded-full border border-[#C5A869] px-4 hover:bg-[#15342B]">
            <FiX aria-hidden="true" size={22} /> Close
          </button>
        </div>
        <div
          ref={viewport}
          className="min-h-0 flex-1 overflow-auto overscroll-contain"
          onPointerDown={event => {
            if (zoom === 100 || event.pointerType !== "mouse" || event.button !== 0) return;
            const view = event.currentTarget;
            view.setPointerCapture(event.pointerId);
            drag.current = [event.clientX + view.scrollLeft, event.clientY + view.scrollTop];
          }}
          onPointerMove={event => {
            if (!drag.current) return;
            event.currentTarget.scrollLeft = drag.current[0] - event.clientX;
            event.currentTarget.scrollTop = drag.current[1] - event.clientY;
          }}
          onLostPointerCapture={() => { drag.current = null; }}
        >
          <img
            src={image.src}
            alt={image.title}
            draggable={false}
            className="max-w-none select-none object-contain"
            style={{ width: zoom + "%", height: zoom + "%", cursor: zoom > 100 ? "grab" : "default" }}
          />
        </div>
        <div className="flex items-center justify-center gap-3">
          <button type="button" className={control} aria-label="Zoom out" disabled={zoom === 100} onClick={() => changeZoom(-50)}><FiMinus /></button>
          <button type="button" className="h-11 w-20 tabular-nums text-[#C5A869]" aria-label="Reset zoom" onClick={() => setZoom(100)}><span aria-live="polite">{zoom}%</span></button>
          <button type="button" className={control} aria-label="Zoom in" disabled={zoom === 400} onClick={() => changeZoom(50)}><FiPlus /></button>
        </div>
      </div>
    </dialog>
  );
}

const CommercialProject = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeFloor, setActiveFloor] = useState(0);

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroContentY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  const { commercialProject: data, loadCommercialProject } =
    useCommercialProjectStore();

  useEffect(() => {
    loadCommercialProject();
  }, [loadCommercialProject]);

  // Fast and smooth auto-slide interval (3.8s)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSliderImages.length);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  const savedHeroTitle = data?.heroTitle?.trim();
  const savedHeroSubtitle = data?.heroSubtitle?.trim();
  const usesLegacyHeroName =
    /^zenith tower$/i.test([savedHeroTitle || "Zenith", savedHeroSubtitle || "Tower"].join(" "));
  const heroTitle = usesLegacyHeroName ? "North South" : savedHeroTitle || "North South";
  const heroSubtitle = usesLegacyHeroName ? "Business Center" : savedHeroSubtitle || "Business Center";
  const isBusinessCenterTitle = /^north south business center$/i.test(`${heroTitle} ${heroSubtitle}`);
  const heroBadge = data?.heroBadge || "Grade A+ Commercial Landmark";

  const [dayImage, nightImage] = heroSliderImages;
  const floorImage = heroSliderImages[activeFloor % heroSliderImages.length];
  const galleryImages = heroSliderImages.map((image) => ({
    src: image.url,
    title: image.caption,
  }));

  const specs =
    data?.specs?.length > 0
      ? data.specs
      : [
          { label: "Site Footprint", value: "45 Katha Prime" },
          { label: "Total Gross Area", value: "500,000 Sq.Ft" },
          { label: "Structure", value: "3B + Ground + 24 Floors" },
          { label: "Floor-to-Ceiling", value: "4.2m Clear Height" },
          { label: "Automated Parking", value: "450 Executive Bays" },
          { label: "Vertical Transit", value: "8 High-Speed (4 m/s)" },
          { label: "Green Standard", value: "LEED Gold Certified" },
          { label: "Project Handover", value: "Q4 2028" },
        ];

  return (
    <div className="isolate bg-[#0E231C] text-[#F5F2EB] min-h-screen selection:bg-[#9EBC3A] selection:text-[#0E231C] font-sans antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&family=Space+Grotesk:wght@400;500;600&display=swap');
        .font-serif-luxury { font-family: 'Cormorant Garamond', serif; }
        .font-tech { font-family: 'Space Grotesk', sans-serif; }
        .ns-gold-text {
          background: linear-gradient(135deg, #F5F2EB 0%, #C5A869 50%, #9EBC3A 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .commercial-plan {
          position: fixed;
          inset: -80px -120px 0 0;
          z-index: -1;
          pointer-events: none;
          background: url('/images/commercial/site-plan.svg') repeat;
          opacity: .105;
        }
        html:has(.commercial-viewer[open]) { overflow: hidden; }
        .commercial-orbs i {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(circle at 32% 26%, #fffbe5, #d4b779 36%, #9ebc3a55 80%);
          box-shadow: 0 0 14px #d4b77955;
          opacity: .42;
        }
        @media (prefers-reduced-motion: no-preference) {
          .commercial-orbs i { animation: orb-float 12s ease-in-out infinite alternate; }
          @keyframes orb-float { to { transform: translate(24px, -86px); } }
          .commercial-plan { animation: plan-drift 24s ease-in-out infinite alternate; }
          @keyframes plan-drift { to { transform: translate3d(-120px, 80px, 0); } }
        }
      `}</style>
      <div aria-hidden="true" className="commercial-plan" />
      <div aria-hidden="true" className="commercial-orbs pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        {Array.from({ length: 18 }, (_, i) => (
          <i key={i} style={{
            left: (i * 37 + 3) % 100 + "%",
            top: (i * 23 + 8) % 100 + "%",
            width: 4 + i % 7, height: 4 + i % 7,
            animationDelay: -i * 2.7 + "s",
            animationDuration: 9 + i % 8 + "s",
          }} />
        ))}
      </div>

      {/* 1. FAST SMOOTH SLIDER WITH CLEAR VIEW & BOTTOM-LEFT HIGHLIGHT */}
      <section
        ref={heroRef}
        className="relative h-screen min-h-[720px] flex items-end justify-start overflow-hidden"
      >
        {/* Crystal Clear Image Container */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence initial={false} mode="sync">
            <Motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <picture>
                <source media="(max-width: 768px)" srcSet={heroSliderImages[currentSlide].url.replace(".webp", "-960.webp")} />
                <img
                  fetchPriority="high"
                  src={heroSliderImages[currentSlide].url}
                  alt={heroSliderImages[currentSlide].caption}
                  className="w-full h-full object-cover object-center"
                />
              </picture>
            </Motion.div>
          </AnimatePresence>

          {/* Targeted Vignette Only at Top and Bottom to Preserve Clear Architecture Center */}
          <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#0E231C]/80 to-transparent pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-72 bg-gradient-to-t from-[#0E231C] via-[#0E231C]/60 to-transparent pointer-events-none" />
        </div>

        {/* Top-Right Badge Indicator */}
        <div className="absolute top-28 right-6 md:right-14 z-20 hidden sm:flex items-center gap-3 px-4 py-2 rounded-full border border-[#9EBC3A]/40 bg-[#0E231C]/70 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-[#9EBC3A] animate-pulse" />
          <span className="font-tech text-xs tracking-[0.25em] uppercase text-[#F5F2EB]/90">
            {heroBadge}
          </span>
        </div>

        {/* Minimal Bottom-Left Highlight */}
        <Motion.div
          style={{ y: heroContentY }}
          className="relative z-10 flex w-full min-w-0 flex-col items-start px-6 pb-14 text-left md:px-14 md:pb-16"
        >
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-px bg-[#9EBC3A]" />
            <span className="font-tech text-xs tracking-[0.3em] uppercase text-[#9EBC3A] font-semibold">
              {heroSliderImages[currentSlide].tag}
            </span>
          </div>

          <h1 className={`font-serif-luxury mb-2 leading-tight text-[#F5F2EB] uppercase ${isBusinessCenterTitle ? "whitespace-nowrap text-[clamp(0.875rem,4.7vw,4.5rem)]" : "text-4xl sm:text-5xl md:text-7xl"}`}>
            {heroTitle}{" "}
            <span className="font-light italic ns-gold-text">
              {heroSubtitle}
            </span>
          </h1>

          <p className="font-tech text-sm md:text-base text-[#B2C0B9] max-w-lg mb-6 tracking-wide">
            {heroSliderImages[currentSlide].caption}
          </p>

          <div className="flex items-center gap-4">
            <a
              href="#inquire"
              className="font-tech px-7 py-3 bg-[#9EBC3A] text-[#0E231C] font-semibold text-xs uppercase tracking-[0.2em] rounded-full hover:bg-[#C5A869] transition duration-300 shadow-[0_0_20px_rgba(158,188,58,0.3)]"
            >
              Acquire Floorplate
            </a>
            <a
              href="#floorplans"
              className="font-tech px-7 py-3 border border-[#9EBC3A]/40 bg-[#15342B]/60 backdrop-blur-md text-[#F5F2EB] text-xs uppercase tracking-[0.2em] rounded-full hover:border-[#9EBC3A] hover:text-[#9EBC3A] transition duration-300"
            >
              Floorplans
            </a>
          </div>
        </Motion.div>

        {/* Bottom-Right Fast Slide Indicators */}
        <div className="absolute bottom-10 right-6 md:right-14 z-20 flex items-center gap-3 bg-[#0E231C]/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
          {heroSliderImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-1.5 transition-all duration-300 rounded-full ${
                currentSlide === idx
                  ? "w-8 bg-[#9EBC3A]"
                  : "w-2.5 bg-[#B2C0B9]/40 hover:bg-[#B2C0B9]"
              }`}
            />
          ))}
           
        </div>
      </section>

      {/* 2. STATS BAR */}
      <div className="border-y border-[#1C4438] bg-[#15342B] py-8">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="font-serif-luxury text-3xl md:text-4xl ns-gold-text">
              25
            </p>
            <p className="font-tech text-xs tracking-widest text-[#B2C0B9] uppercase mt-1">
              Stories Monument
            </p>
          </div>
          <div>
            <p className="font-serif-luxury text-3xl md:text-4xl text-[#F5F2EB]">
              500K
            </p>
            <p className="font-tech text-xs tracking-widest text-[#B2C0B9] uppercase mt-1">
              Sq.Ft Usable Space
            </p>
          </div>
          <div>
            <p className="font-serif-luxury text-3xl md:text-4xl ns-gold-text">
              LEED
            </p>
            <p className="font-tech text-xs tracking-widest text-[#B2C0B9] uppercase mt-1">
              Gold Standard
            </p>
          </div>
          <div>
            <p className="font-serif-luxury text-3xl md:text-4xl text-[#F5F2EB]">
              100%
            </p>
            <p className="font-tech text-xs tracking-widest text-[#B2C0B9] uppercase mt-1">
              Power Redundancy
            </p>
          </div>
        </div>
      </div>

      {/* 3. ARCHITECTURAL OVERVIEW */}
      <section className="py-28 md:py-36 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2">
              <span className="w-8 h-px bg-[#9EBC3A]" />
              <span className="font-tech text-xs tracking-[0.3em] uppercase text-[#9EBC3A]">
                Design Philosophy
              </span>
            </div>
            <h2 className="font-serif-luxury text-4xl md:text-6xl text-[#F5F2EB] leading-tight">
              North South <br />
              <span className="italic font-light ns-gold-text">
                Business Center
              </span>
            </h2>
            <p className="text-[#B2C0B9] leading-relaxed font-light text-base md:text-lg">
              North South Business Center pairs a glass facade with contrasting solid panels. An elevated terrace with greenery breaks up the tower’s profile, while a canopy defines the street-level entrance.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#1C4438]">
              <div>
                <h4 className="font-tech text-sm uppercase tracking-wider text-[#F5F2EB]">
                  Glass Facade
                </h4>
                <p className="text-xs text-[#B2C0B9] mt-1 font-light">
                  Broad bands of glass wrap around the building’s corners.
                </p>
              </div>
              <div>
                <h4 className="font-tech text-sm uppercase tracking-wider text-[#F5F2EB]">
                  Elevated Terrace
                </h4>
                <p className="text-xs text-[#B2C0B9] mt-1 font-light">
                  A planted terrace sits within an open section of the tower.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#1C4438] group">
              <img
                src={dayImage.url}
                alt={dayImage.caption}
                loading="lazy"
                className="w-full h-[520px] object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E231C]/90 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-xl bg-[#15342B]/85 backdrop-blur-md border border-[#1C4438]">
                <p className="font-tech text-xs uppercase tracking-widest text-[#9EBC3A]">
                  Exterior View
                </p>
                <p className="font-serif-luxury text-2xl text-[#F5F2EB] mt-1">
                  North South Business Center
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="rooftop" aria-labelledby="rooftop-title" className="mx-auto grid max-w-7xl gap-9 px-6 pb-24 md:grid-cols-2 md:gap-12 lg:gap-20">
        <img
          src="/images/commercial/rooftop-helipad.jpg"
          alt="Aerial rendering of a helicopter on the rooftop helipad above a tree-lined terrace"
          width={1600}
          height={1600}
          loading="lazy"
          className="h-auto w-full border border-[#C5A869]/30 object-cover md:h-full"
        />
        <div className="flex flex-col justify-between gap-6 md:gap-4 md:py-2 lg:py-4">
          <p className="flex items-center gap-4 text-xs uppercase tracking-[0.22em] text-[#C5A869]">
            <span className="h-px w-12 bg-current" />
            Rooftop Concept
          </p>
          <h2 id="rooftop-title" className="font-serif-luxury text-[clamp(2.5rem,12vw,4rem)] leading-[1.02] md:text-[clamp(2.75rem,6vw,5rem)]">
            An Arrival
            <em className="block font-normal text-[#C5A869]">Above the City</em>
          </h2>
          <p className="text-base leading-relaxed text-[#B2C0B9] lg:text-xl lg:leading-relaxed">
            A raised helipad crowns the building. Just below, a row of trees
            lines the open terrace, offering a quiet place to step outside
            between meetings.
          </p>
          <div className="grid grid-cols-2 divide-x divide-[#C5A869]/35 border-y border-[#C5A869]/35 py-5 lg:py-7">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#C5A869] lg:text-xs">Upper level</p>
              <p className="font-serif-luxury mt-2 text-xl lg:text-3xl">Raised Helipad</p>
            </div>
            <div className="pl-4 lg:pl-8">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#C5A869] lg:text-xs">Lower level</p>
              <p className="font-serif-luxury mt-2 text-xl lg:text-3xl">Open Terrace</p>
            </div>
          </div>
        </div>
      </section>

      <section id="interiors" aria-label="Office interior concepts" className="max-w-7xl mx-auto px-6 pb-24">
        <div className="flex items-center gap-5 mb-10">
          <h2 className="text-xs uppercase tracking-[0.22em] text-[#C5A869]">Office Interior Concepts</h2>
          <span className="h-px flex-1 bg-[#C5A869]/30" />
        </div>
        <div className="space-y-14 lg:space-y-24">
          {officeSpaces.map((space, index) => (
            <article key={space.image} className="mx-auto grid max-w-2xl gap-6 lg:max-w-none lg:grid-cols-12 lg:gap-10 xl:gap-16">
              <div className={`flex flex-col justify-between gap-5 lg:col-span-5 lg:gap-3 lg:py-2 xl:py-5 ${index % 2 ? "lg:order-last" : ""}`}>
                <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.16em] text-[#C5A869] sm:text-xs">
                  0{index + 1}
                  <span className="w-9 h-px bg-[#C5A869]/70" />
                  {space.label}
                </p>
                <h3 className="font-serif-luxury text-[clamp(2.4rem,11vw,3.5rem)] leading-[1.02] text-[#F5F2EB] lg:text-[min(5vw,4.25rem)]">
                  {space.title} <em className="block font-normal text-[#C5A869]">{space.accent}</em>
                </h3>
                <p className="text-base leading-relaxed text-[#C1CEC7] xl:text-lg xl:leading-relaxed">
                  {space.copy}
                </p>
                <ul className="grid grid-cols-2 items-center divide-x divide-[#C5A869]/35 border-y border-[#C5A869]/35 py-4 text-center font-serif-luxury text-lg leading-tight sm:text-xl xl:text-2xl">
                  {space.topics.map(topic => <li key={topic} className="px-2 text-balance">{topic}</li>)}
                </ul>
              </div>
              <div className="relative order-first self-center overflow-hidden rounded-2xl [container-type:inline-size] lg:order-none lg:col-span-7">
                <img
                  src={`/images/commercial/${space.image}.webp`}
                  alt={space.alt}
                  width={1280}
                  height={960}
                  loading="lazy"
                  className="w-full h-auto"
                />
                {space.screen && (
                  <img
                    src="/images/commercial/home-screen.webp"
                    alt=""
                    loading="lazy"
                    className="absolute max-w-none brightness-95"
                    style={space.screen}
                  />
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. EXPANDED FEATURE: AMENITIES & INFRASTRUCTURE */}
      <section className="py-24 bg-[#15342B] border-y border-[#1C4438]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-tech text-xs tracking-[0.3em] uppercase text-[#9EBC3A] block mb-2">
              World-Class Facilities
            </span>
            <h2 className="font-serif-luxury text-4xl md:text-5xl text-[#F5F2EB]">
              Corporate Infrastructure & Services
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {luxuryAmenities.map((amenity, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-[#0E231C] border border-[#1C4438] hover:border-[#9EBC3A]/50 transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-[#15342B] border border-[#1C4438] flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
                  {amenity.icon}
                </div>
                <h3 className="font-serif-luxury text-2xl text-[#F5F2EB] mb-2 group-hover:text-[#9EBC3A] transition-colors">
                  {amenity.title}
                </h3>
                <p className="text-sm text-[#B2C0B9] font-light leading-relaxed">
                  {amenity.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FLOOR PLANS / BLUEPRINTS */}
      <section id="floorplans" className="py-28 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-tech text-xs tracking-[0.3em] uppercase text-[#9EBC3A] block mb-2">
            Space Allocation
          </span>
          <h2 className="font-serif-luxury text-4xl md:text-5xl text-[#F5F2EB]">
            Bespoke Commercial Floorplates
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            {floorPlans.map((plan, idx) => (
              <div
                key={plan.level}
                onClick={() => setActiveFloor(idx)}
                className={`p-6 rounded-xl cursor-pointer border transition-all duration-300 ${
                  activeFloor === idx
                    ? "bg-[#1C4438] border-[#9EBC3A] shadow-[0_0_25px_rgba(158,188,58,0.15)]"
                    : "bg-[#15342B] border-[#1C4438] hover:border-[#9EBC3A]/50"
                }`}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="font-tech text-xs uppercase tracking-widest text-[#9EBC3A]">
                    {plan.level}
                  </span>
                  <span className="font-tech text-xs text-[#B2C0B9]">
                    {plan.area}
                  </span>
                </div>
                <h3 className="font-serif-luxury text-2xl text-[#F5F2EB] mb-2">
                  {plan.title}
                </h3>
                <p className="text-xs text-[#B2C0B9]">
                  {plan.layout} • {plan.ceiling}
                </p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden border border-[#1C4438] bg-[#15342B] p-8 text-center">
              <img
                src={floorImage.url}
                alt={floorImage.caption}
                loading="lazy"
                className="w-full h-[380px] object-cover rounded-lg"
              />
              <div className="mt-6 flex justify-between items-center text-left border-t border-[#1C4438] pt-4">
                <div>
                  <p className="font-tech text-xs uppercase text-[#9EBC3A]">
                    Facade Inspiration
                  </p>
                  <p className="font-serif-luxury text-xl text-[#F5F2EB]">
                    {floorPlans[activeFloor].title}
                  </p>
                </div>
                <a
                  href="#inquire"
                  className="font-tech text-xs uppercase tracking-widest text-[#9EBC3A] hover:underline"
                >
                  Request CAD Files ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. DUAL ARCHITECTURAL SHOWCASE */}
      <section className="grid lg:grid-cols-2 border-y border-[#1C4438]">
        <div className="relative h-[540px] overflow-hidden group">
          <img
            src={nightImage.url}
            alt={nightImage.caption}
            loading="lazy"
            className="w-full h-full object-cover transition duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E231C]/95 via-[#0E231C]/30 to-transparent p-12 flex flex-col justify-end">
            <span className="font-tech text-xs uppercase tracking-[0.3em] text-[#9EBC3A]">
              Material Selection
            </span>
            <h3 className="font-serif-luxury text-3xl md:text-4xl text-[#F5F2EB] mt-1">
              Reflective Glass & Sculpted Lines
            </h3>
            <p className="text-sm text-[#B2C0B9] mt-2 max-w-md font-light">
              Glass surfaces and precise framing create a facade that reflects the light and character of its surroundings.
            </p>
          </div>
        </div>

        <div className="relative h-[540px] overflow-hidden group border-t lg:border-t-0 lg:border-l border-[#1C4438]">
          <img
            src={dayImage.url}
            alt={dayImage.caption}
            loading="lazy"
            className="w-full h-full object-cover transition duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E231C]/95 via-[#0E231C]/30 to-transparent p-12 flex flex-col justify-end">
            <span className="font-tech text-xs uppercase tracking-[0.3em] text-[#9EBC3A]">
              Commercial Architecture
            </span>
            <h3 className="font-serif-luxury text-3xl md:text-4xl text-[#F5F2EB] mt-1">
              A Distinctive Glass Skyline
            </h3>
            <p className="text-sm text-[#B2C0B9] mt-2 max-w-md font-light">
              A collection of contemporary glass-front buildings, exploring scale, reflection and a strong corporate presence.
            </p>
          </div>
        </div>
      </section>

      {/* 7. TECHNICAL SPECIFICATIONS MATRIX */}
      <section className="py-28 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-tech text-xs tracking-[0.3em] uppercase text-[#9EBC3A] block mb-2">
            Technical Dossier
          </span>
          <h2 className="font-serif-luxury text-4xl md:text-5xl text-[#F5F2EB]">
            Engineering Specifications
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {specs.map((spec) => (
            <div
              key={spec.label}
              className="bg-[#15342B] p-8 rounded-xl border border-[#1C4438] hover:border-[#9EBC3A]/50 transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#9EBC3A] block mb-4" />
              <p className="font-tech text-xs uppercase tracking-widest text-[#B2C0B9] mb-2">
                {spec.label}
              </p>
              <p className="font-serif-luxury text-2xl text-[#F5F2EB]">
                {spec.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. CURATED GALLERY */}
      <section className="py-24 bg-[#15342B] border-t border-[#1C4438]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="font-tech text-xs uppercase tracking-[0.3em] text-[#9EBC3A] block mb-2">
                Visual Showcase
              </span>
              <h2 className="font-serif-luxury text-4xl md:text-5xl text-[#F5F2EB]">
                Project Gallery
              </h2>
            </div>
            <span className="font-tech text-xs text-[#B2C0B9] uppercase tracking-widest hidden md:block">
              Click to Expand
            </span>
          </div>

          <p className="text-sm text-[#B2C0B9] mb-8">Architectural inspiration photographs of glass-front commercial buildings.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {galleryImages.map((img, idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => setSelectedImage(img)}
                className={`relative rounded-xl overflow-hidden border border-[#1C4438] cursor-pointer group ${
                  idx === 0
                    ? "md:col-span-2 md:row-span-2 h-[500px]"
                    : "h-[238px]"
                }`}
              >
                <img
                  loading="lazy"
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-[#0E231C]/40 group-hover:bg-transparent transition-colors" />
                <span className="absolute bottom-4 left-4 font-tech text-xs uppercase tracking-widest text-[#F5F2EB] drop-shadow-md">
                    {img.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && <GalleryViewer image={selectedImage} onClose={() => setSelectedImage(null)} />}

      {/* 9. INQUIRY / PRIVATE APPOINTMENT CTA */}
      <section
        id="inquire"
        className="py-32 relative bg-gradient-to-b from-[#15342B] to-[#0E231C] border-t border-[#1C4438] text-center"
      >
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <span className="font-tech text-xs uppercase tracking-[0.35em] text-[#9EBC3A] block mb-4">
            Confidential Allocation
          </span>
          <h2 className="font-serif-luxury text-5xl md:text-7xl text-[#F5F2EB] mb-6">
            Schedule a Private Presentation
          </h2>
          <p className="text-[#B2C0B9] font-light text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Direct discussions for full floorplate acquisition, naming rights, and customized architectural provisions.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="font-tech w-full sm:w-auto px-10 py-4 bg-[#9EBC3A] text-[#0E231C] font-semibold text-xs uppercase tracking-[0.25em] rounded-full hover:bg-[#C5A869] transition duration-300 shadow-[0_0_30px_rgba(158,188,58,0.25)]"
            >
              Contact Sales Advisory
            </Link>
            <a
              href="tel:+8801894801923"
              className="font-tech w-full sm:w-auto px-10 py-4 border border-[#9EBC3A]/40 text-[#F5F2EB] font-medium text-xs uppercase tracking-[0.25em] rounded-full hover:border-[#9EBC3A] hover:text-[#9EBC3A] transition duration-300"
            >
              Direct Line: +880 1894-801-923
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CommercialProject;
