import { useCallback, useEffect, useRef, useState } from "react";
import {
  FiArrowDown,
  FiArrowUpRight,
  FiBriefcase,
  FiChevronLeft,
  FiChevronRight,
  FiHome,
  FiPause,
  FiPlay,
  FiShield,
  FiSun,
  FiTruck,
  FiWind,
  FiX,
} from "react-icons/fi";
import { ContactSection } from "./ConcernPageTemplate";
import DuplexPhotos, { DuplexHighlight, duplexPhotos, PhotoStrip } from "./DuplexPhotos";
import styles from "./NirapadValleyLuxury.module.css";

const palette = {
  darkGradient: "from-[#142b24] via-[#142b24] to-[#213d32]",
  accentText: "text-[#0f7771]",
  accentBg: "bg-[#edf7f4]",
  accentBorder: "border-[#0f7771]/30",
  buttonGradient: "from-[#0f7771] to-[#0b625d]",
};

const icons = [FiShield, FiSun, FiWind, FiBriefcase, FiTruck, FiHome];

export default function ConcernLuxuryPage({
  duplexBackdrop = false,
  title,
  subtitle,
  eyebrow,
  heroImage,
  heroSliderImages = [],
  aboutImage,
  aboutTitle,
  aboutParagraphs = [],
  stats = [],
  services = [],
  features = [],
  featuresTitle,
  featuresDescription,
  servicesTitle,
  servicesDescription,
  highlights = [],
  highlightsTitle,
  highlightsDescription,
  galleryImages = [],
  processItems = [],
  ctaTitle,
  ctaText,
  navLabel,
  locationLabel = "NORTH SOUTH GROUP",
  imageNoteTitle = "THE VISION",
  imageNoteText = "Built with purpose.\nDesigned for trust.",
  statementTitle = "A stronger future.\nBeautifully considered.",
  statementEyebrow = "Purpose, precision, and long-term value",
  galleryTitle,
  curatedMedia = false,
  sections = [],
}) {
  const fallbackHero = heroImage || services[0]?.image || aboutImage;
  const serviceImages = services.map((item) => item.image);
  const heroSources = curatedMedia ? [fallbackHero] : [...heroSliderImages, fallbackHero, aboutImage, ...serviceImages];
  const slides = [...new Set(heroSources.filter(Boolean))].slice(0, 6);
  const gallerySources = curatedMedia ? galleryImages : [...galleryImages, ...slides, ...serviceImages];
  const gallery = [...new Set(gallerySources.filter(Boolean))].slice(0, 8);
  if (duplexBackdrop) {
    for (const { src } of duplexPhotos) {
      if (!gallery.includes(src)) gallery.push(src);
    }
  }
  const openPhoto = (src) => setLightbox(gallery.indexOf(src));
  const PhotoGrid = duplexBackdrop ? PhotoStrip : "div";
  const cards = services.length ? services : highlights.slice(0, 3);
  const detailItems = highlights.length ? highlights : processItems.map((text, index) => ({ title: `Step ${index + 1}`, text }));
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const introVideo = useRef(null);
  const [showIntro, setShowIntro] = useState(() =>
    duplexBackdrop && typeof window !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const slideCount = slides.length;
  const changeSlide = useCallback((direction) => {
    const next = (current + direction + slideCount) % slideCount;
    setShowIntro(duplexBackdrop && next === 0 && !paused && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setCurrent(next);
  }, [current, duplexBackdrop, paused, slideCount]);

  useEffect(() => {
    const video = introVideo.current;
    if (!showIntro || paused || !video) return;
    let cancelled = false;
    const portrait = window.matchMedia("(max-aspect-ratio: 4/5)");
    let resumeAt = video.currentTime;
    const play = () => {
      const src = portrait.matches ? "/videos/duplex-portrait.mp4" : "/videos/duplex-orbit.mp4";
      if (video.getAttribute("src") !== src) {
        resumeAt = video.currentTime;
        video.src = src;
      }
      video.play().catch((error) => {
        if (!cancelled && error.name !== "AbortError") setShowIntro(false);
      });
    };
    const restorePosition = () => { video.currentTime = resumeAt; };
    const fallback = setTimeout(() => setShowIntro(false), 16000);
    video.addEventListener("loadedmetadata", restorePosition);
    portrait.addEventListener("change", play);
    play();
    return () => {
      cancelled = true;
      clearTimeout(fallback);
      portrait.removeEventListener("change", play);
      video.removeEventListener("loadedmetadata", restorePosition);
      video.pause();
    };
  }, [showIntro, paused]);

  useEffect(() => {
    if (showIntro || paused || slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = setTimeout(() => changeSlide(1), duplexBackdrop ? 5200 : 6500);
    return () => clearTimeout(timer);
  }, [changeSlide, duplexBackdrop, paused, slides.length, showIntro]);

  useEffect(() => {
    if (lightbox === null) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowRight") setLightbox((value) => (value + 1) % gallery.length);
      if (event.key === "ArrowLeft") setLightbox((value) => (value - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, gallery.length]);

  const touch = useRef(null);
  const swipe = (move) => duplexBackdrop ? {
    onTouchStart(event) {
      touch.current = event.touches.length === 1 ? event.touches[0] : null;
    },
    onTouchEnd(event) {
      const start = touch.current;
      touch.current = null;
      if (!start) return;
      const end = event.changedTouches[0];
      const dx = end.clientX - start.clientX;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 1.5) {
        move(dx < 0 ? 1 : -1);
      }
    },
  } : {};

  const noteLines = String(imageNoteText).split("\n");

  return (
    <main className={duplexBackdrop ? `${styles.page} ${styles.duplex}` : styles.page}>
      <section {...swipe(changeSlide)} className={styles.hero} aria-label={`${title} visual story`} aria-roledescription="carousel">
        {slides.map((src, index) => (
          <img key={src} src={src} alt={`${title} visual ${index + 1}`} className={`${styles.heroImage} ${index === current ? styles.active : ""}`} aria-hidden={index !== current} fetchPriority={index === 0 ? "high" : "auto"} />
        ))}
        {duplexBackdrop ? (
          <>
            {showIntro && (
              <video
                ref={introVideo}
                className={styles.duplexIntro}
                aria-label="Concept animation of the duplex and gardens"
                muted
                playsInline
                onPlaying={({ currentTarget }) => {
                  if (currentTarget.currentTime < 9) currentTarget.style.opacity = "1";
                }}
                onTimeUpdate={({ currentTarget }) => {
                  if (currentTarget.duration - currentTarget.currentTime < 0.95) currentTarget.style.opacity = "0";
                }}
                onEnded={() => setShowIntro(false)}
                onError={() => setShowIntro(false)}
              />
            )}
            <h1 className={showIntro ? styles.introPending : styles.duplexTitle} aria-label="North South Duplex Home">
              {["North", "South", "Duplex", "Home"].map((word, index) => (
                <span key={word} style={{ animationDelay: index * 0.38 + "s" }}>{word} </span>
              ))}
            </h1>
          </>
        ) : (
          <>
            <div className={styles.shade} />
            <div className={styles.heroTop}><span>NORTH SOUTH GROUP</span><span>{locationLabel}</span></div>
            <div className={styles.heroCopy}>
              <span className={styles.eyebrow}>{eyebrow}</span>
              <h1>{title}</h1>
              <p>{subtitle}</p>
              <a className={styles.heroLink} href="#concern-overview">Explore the vision <FiArrowDown /></a>
            </div>
          </>
        )}
        {duplexBackdrop && (
          <a className={styles.scrollCue} href="#concern-overview" aria-label="Explore the duplex overview">
            <FiArrowDown aria-hidden="true" />
          </a>
        )}
        <div className={styles.sliderControls}>
          {!duplexBackdrop && <span className={styles.slideCount}>{String(current + 1).padStart(2, "0")} <span>/ {String(slides.length).padStart(2, "0")}</span></span>}
          <button onClick={() => changeSlide(-1)} aria-label="Previous slide"><FiChevronLeft /></button>
          <button onClick={() => changeSlide(1)} aria-label="Next slide"><FiChevronRight /></button>
          <button onClick={() => setPaused((value) => !value)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>{paused ? <FiPlay /> : <FiPause />}</button>
        </div>
      </section>

      <nav className={styles.projectNav} aria-label="Concern sections"><span>{navLabel || title} <em>VISION</em></span><div><a href="#concern-overview">Overview</a><a href="#concern-services">{duplexBackdrop ? "Highlights" : "Services"}</a><a href="#concern-features">{duplexBackdrop ? "Neighbourhood" : "Features"}</a>{!duplexBackdrop && <><a href="#concern-highlights">Highlights</a><a href="#concern-process">Process</a></>}<a href="#concern-gallery">Gallery</a></div><a href="#concern-contact" className={styles.enquire}>Enquire now <FiArrowUpRight /></a></nav>

      <section id="concern-overview" className={`${styles.section} ${styles.overview}`}>
        <div className={styles.overviewVisual}><img src={aboutImage || slides[0]} alt={`${title} overview`} loading="lazy" /><div className={styles.imageNote}><span>{imageNoteTitle}</span><p>{noteLines.map((line, index) => <span key={index}>{line}{index < noteLines.length - 1 && <br />}</span>)}</p></div></div>
        <div className={styles.overviewCopy}><span className={styles.eyebrow}>A refined North South concern</span><h2>{aboutTitle}</h2><div className={styles.accentRule} />{aboutParagraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}<a className={styles.textLink} href="#concern-contact">Start a conversation <FiArrowUpRight /></a></div>
      </section>

      {!duplexBackdrop && <div id="concern-stats" className={styles.values}>{stats.map((stat, index) => <div key={index}><span className={styles.valueNumber}>0{index + 1}</span><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div>}

      <section id="concern-services" className={styles.section}>
        <div className={styles.sectionHeading}>
          <div>
            {!duplexBackdrop && <span className={styles.eyebrow}>Focused capabilities</span>}
            <h2>{servicesTitle || "Built around\nmeaningful work."}</h2>
          </div>
          {!duplexBackdrop && <p>{servicesDescription}</p>}
        </div>
        <PhotoGrid label={duplexBackdrop ? "Duplex highlights" : undefined} className={duplexBackdrop ? styles.residenceCards : styles.lifestyleGrid}>
          {cards.slice(0, 3).map((card, index) => duplexBackdrop ? (
            <DuplexHighlight key={index} card={card} src={card.image || slides[index % slides.length]} />
          ) : (
            <article className={styles.lifestyleCard} key={index}>
              <div className={styles.cardImage}>
                <img src={card.image || slides[index % slides.length]} alt={card.title} loading="lazy" />
                <span>0{index + 1}</span>
              </div>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </PhotoGrid>
      </section>

      {duplexBackdrop ? <DuplexPhotos onOpen={openPhoto} /> : features?.length > 0 && <section id="concern-features" className={styles.section}><div className={styles.sectionHeading}><div><span className={styles.eyebrow}>Key features</span><h2>{featuresTitle || "Designed around confidence."}</h2></div><p>{featuresDescription}</p></div><div className={styles.detailGrid}>{features.map((item, index) => <article key={index}><FiShield /><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>}

      <section id="concern-statement" className={styles.statement}><img src={duplexBackdrop ? "/images/duplex/neighbourhood.webp" : slides[1] || slides[0]} alt={`${title} statement`} loading="lazy" /><div><span className={styles.eyebrow}>{statementEyebrow}</span><h2>{statementTitle.split("\n").map((line, index) => <span key={index}>{line}{index < statementTitle.split("\n").length - 1 && <br />}</span>)}</h2><a href="#concern-contact" className={styles.heroLink}>Connect with us <FiArrowUpRight /></a></div></section>

      {!duplexBackdrop &&
      <section id="concern-highlights" className={`${styles.section} ${styles.details}`}><div><span className={styles.eyebrow}>Why it matters</span><h2>{highlightsTitle || "Confidence in\nevery detail."}</h2><p>{highlightsDescription}</p></div><div className={styles.detailGrid}>{detailItems.slice(0, 6).map((item, index) => { const Icon = icons[index % icons.length]; return <article key={index}><Icon /><h3>{item.title}</h3><p>{item.text}</p></article>; })}</div></section>}

      {!duplexBackdrop && processItems?.length > 0 && <section id="concern-process" className={`${styles.section} ${styles.details}`}><div><span className={styles.eyebrow}>How we work</span><h2>Process and delivery.</h2></div><div className={styles.detailGrid}>{processItems.map((item, index) => <article key={index}><span className={styles.valueNumber}>0{index + 1}</span><h3>Step {index + 1}</h3><p>{item}</p></article>)}</div></section>}

      {sections.filter((section) => section && section.type !== "gallery").map((section, sectionIndex) => (
        <section id={`concern-custom-${sectionIndex}`} key={section._id || sectionIndex} className={`${styles.section} ${section.type === "quote" ? styles.statement : ""}`}>
          {section.type === "image-text" ? <div className={styles.overview}>
            <div className={styles.overviewVisual}><img src={section.image || slides[sectionIndex % slides.length]} alt={section.title || title} loading="lazy" /></div>
            <div className={styles.overviewCopy}><span className={styles.eyebrow}>{section.eyebrow}</span><h2>{section.title}</h2><div className={styles.accentRule} /><p>{section.text}</p></div>
          </div> : section.type === "cards" ? <>
            <div className={styles.sectionHeading}><div><span className={styles.eyebrow}>{section.eyebrow}</span><h2>{section.title}</h2></div><p>{section.text}</p></div>
            <div className={styles.lifestyleGrid}>{(section.items || []).map((item, index) => <article className={styles.lifestyleCard} key={index}><div className={styles.cardImage}><img src={item.image || slides[index % slides.length]} alt={item.title} loading="lazy" /></div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
          </> : <div className={styles.overviewCopy}><span className={styles.eyebrow}>{section.eyebrow}</span><h2>{section.title}</h2><div className={styles.accentRule} /><p>{section.text}</p>{section.type === "cta" && <a className={styles.textLink} href={section.buttonUrl || "#concern-contact"}>{section.buttonLabel || "Connect with us"} <FiArrowUpRight /></a>}</div>}
        </section>
      ))}

      <section id="concern-gallery" className={`${styles.section} ${styles.gallerySection}`}><div className={styles.sectionHeading}><div><span className={styles.eyebrow}>{duplexBackdrop ? "Duplex gallery" : "Visual identity"}</span><h2>{galleryTitle || "The collection."}</h2></div>{!duplexBackdrop && <p>Select an image to explore this concern's visual direction.</p>}</div><PhotoGrid label={duplexBackdrop ? "Duplex gallery" : undefined} className={styles.gallery}>{gallery.map((src, index) => <button key={src} onClick={() => setLightbox(index)} aria-label={`Open image ${index + 1}`}><img src={src} alt={duplexPhotos.find(photo => photo.src === src)?.caption || `${title} gallery ${index + 1}`} loading="lazy" /><span>Explore image <FiArrowUpRight /></span></button>)}</PhotoGrid><p className={styles.galleryNote}>{duplexBackdrop ? "Concept images only. Contact us for current project photos." : "Imagery is used to present the concern's visual direction. Contact our team for current project photographs, availability, and specifications."}</p></section>

      <div className={styles.contact}><ContactSection compact={duplexBackdrop} theme={palette} title={ctaTitle} description={ctaText} buttonLabel="Send enquiry" ctaTitle={ctaTitle} ctaText={ctaText} /></div>

      {lightbox !== null && <div {...swipe(direction => setLightbox((lightbox + direction + gallery.length) % gallery.length))} className={styles.lightbox} role="dialog" aria-modal="true" aria-label={`${title} image viewer`} onClick={() => setLightbox(null)}><button autoFocus className={styles.close} onClick={() => setLightbox(null)} aria-label="Close image viewer"><FiX /></button><button onClick={(event) => { event.stopPropagation(); setLightbox((lightbox - 1 + gallery.length) % gallery.length); }} aria-label="Previous image"><FiChevronLeft /></button><img src={gallery[lightbox]} alt={duplexPhotos.find(photo => photo.src === gallery[lightbox])?.caption || `${title} enlarged gallery`} onClick={(event) => event.stopPropagation()} /><button onClick={(event) => { event.stopPropagation(); setLightbox((lightbox + 1) % gallery.length); }} aria-label="Next image"><FiChevronRight /></button></div>}
    </main>
  );
}
