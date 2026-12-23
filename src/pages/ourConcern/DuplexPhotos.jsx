import { useEffect, useRef } from "react";
import { FiMaximize2, FiArrowLeft, FiArrowRight } from "react-icons/fi";
import styles from "./NirapadValleyLuxury.module.css";

const highlights = {
  "Spacious Planning": {
    label: "The interior",
    title: "Room to gather",
    text: "The dining table sits between the kitchen and the open staircase. Light filters through the timber screen, making this a natural spot for a family breakfast.",
  },
  "Premium Living": {
    label: "The garden",
    title: "A view of the water",
    text: "A curved pool winds through the lawn. From the ground-floor windows, you can follow its edge past the trees and out into the garden.",
  },
  "Parking Support": {
    label: "The site plan",
    title: "The approach home",
    text: "A paved drive leads from the street to the house. Alongside it, a separate garden path curves around the lawn, away from the parking area.",
  },
};

export function DuplexHighlight({ card, src }) {
  const { label, title, text } = highlights[card.title] || card;
  return (
    <article className={styles.residenceCard}>
      <div className={styles.residenceCopy}>
        {label && <span className={styles.eyebrow}>{label}</span>}
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <div className={styles.cardImage}>
        <img src={src} alt={title} loading="lazy" decoding="async" />
      </div>
    </article>
  );
}

// Concept renders and interior references from public/duplex.pdf.
const neighbourhood = [
  ["homes", "A tree-lined approach"],
  ["avenue", "The residential avenue"],
  ["garden", "Garden views"],
];

export const duplexPhotos = [
  ...neighbourhood,
  ["stairs", "The staircase"],
  ["kitchen", "A warm timber kitchen"],
  ["bedroom", "The main bedroom"],
  ["vanity", "Bathroom details"],
  ["lounge", "A quiet corner"],
  ["neighbourhood", "The neighbourhood from above"],
  ["facade", "Front elevation"],
  ["entry", "The entrance stairs"],
].map(([name, caption]) => ({ src: "/images/duplex/" + name + ".webp", caption }));

export function PhotoStrip({ className, label, children }) {
  const track = useRef(null);
  const progress = useRef(null);
  useEffect(() => {
    const el = track.current;
    const bar = progress.current;
    function update() {
      if (!el.clientWidth) return;
      bar.style.setProperty("--visible", (100 * el.clientWidth / el.scrollWidth) + "%");
      bar.style.setProperty("--offset", (100 * el.scrollLeft / el.clientWidth) + "%");
    }
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);

  function move(direction) {
    const el = track.current;
    const distance = el.clientWidth + parseFloat(getComputedStyle(el).columnGap);
    const end = el.scrollWidth - el.clientWidth;
    const left = direction > 0 && el.scrollLeft >= end - 2 ? 0
      : direction < 0 && el.scrollLeft <= 2 ? end
      : el.scrollLeft + direction * distance;
    el.scrollTo({ left });
  }
  return (
    <>
      <div ref={track} className={className} aria-label={label} role="group">{children}</div>
      <div className={styles.stripControls}>
        <button type="button" aria-label={`Previous: ${label}`} onClick={() => move(-1)}><FiArrowLeft /></button>
        <span ref={progress} className={styles.stripProgress} aria-hidden="true" />
        <button type="button" aria-label={`Next: ${label}`} onClick={() => move(1)}><FiArrowRight /></button>
      </div>
    </>
  );
}

export default function DuplexPhotos({ onOpen }) {
  return (
    <section id="concern-features" className={styles.section}>
      <span className={styles.eyebrow}>Rupganj, Narayanganj</span>
      <h2>Around the neighbourhood</h2>
      <PhotoStrip className={styles.photoTour} label="Neighbourhood">
        {neighbourhood.map(([name, caption]) => {
          const src = "/images/duplex/" + name + ".webp";
          return (
            <button key={name} type="button" onClick={() => onOpen(src)}>
              <img src={src} alt="" loading="lazy" decoding="async" />
              <span>{caption}<FiMaximize2 aria-hidden="true" /></span>
            </button>
          );
        })}
      </PhotoStrip>
    </section>
  );
}
