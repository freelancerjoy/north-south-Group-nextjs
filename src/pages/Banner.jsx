import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import OptimizedImage, { imageSrc } from "../components/OptimizedImage";

const heroLogo = "/images/heroLogo.gif";
const introDuration = 9000;
const heldIntroDuration = 12000;
const slideDuration = 4500;

export default function Banner({ slides, buttons }) {
  const slideItems = useMemo(
    () =>
      slides
        .map((slide) => ({
          src: imageSrc(typeof slide === "string" ? slide : slide.image),
          objectFit: typeof slide === "string" ? "cover" : slide.objectFit || "cover",
          alt: slide.alt || "banner",
          introMotion: slide.introMotion === true,
          holdIntroFrame: slide.holdIntroFrame === true,
        }))
        .filter((slide) => slide.src),
    [slides]
  );
  const [current, setCurrent] = useState(0);
  const reduceMotion = useReducedMotion();
  const slideIndex = current % slideItems.length;
  const activeSlide = slideItems[slideIndex];
  const isIntro = activeSlide?.introMotion;
  const hasIntro = slideItems[0]?.introMotion;
  const holdsIntroFrame = isIntro && activeSlide.holdIntroFrame;
  const duration = isIntro ? (holdsIntroFrame ? heldIntroDuration : introDuration) : slideDuration;

  useEffect(() => {
    if (slideItems.length < 2) return;
    const nextIndex = (slideIndex + 1) % slideItems.length;
    const timer = setTimeout(
      () => setCurrent(nextIndex),
      duration,
    );
    return () => clearTimeout(timer);
  }, [duration, slideIndex, slideItems.length]);

  return (
    <div
      data-aos="fade-up"
      data-aos-duration="3000"
      className={`
        relative w-full
        ${hasIntro ? "h-svh" : "h-[40vh] md:h-[70vh] lg:h-screen"}
        overflow-hidden
        flex items-center justify-center
        bg-black
      `}
    >
      {/* ── SMOOTH TRANSITION SLIDES (Exact smooth crossfade & gentle scale as in AboutUs) ── */}
      <AnimatePresence mode="sync">
        {activeSlide && (
          <motion.div
            key={`${slideIndex}-${activeSlide.src}`}
            initial={{ opacity: 0, scale: holdsIntroFrame ? 1 : 1.025 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full max-h-screen"
          >
            <motion.div
              className="absolute inset-0"
              initial={isIntro && !reduceMotion ? { "--intro-position": holdsIntroFrame ? "50%" : "96%" } : false}
              animate={isIntro && !reduceMotion ? {
                "--intro-position": holdsIntroFrame ? ["50%", "50%", "96%", "96%", "48%", "48%"] : ["96%", "96%", "48%", "48%"],
                scale: holdsIntroFrame ? [1, 1, 1.02, 1.04, 1.055, 1] : [1, 1.02, 1.055, 1],
                rotate: holdsIntroFrame ? [0, 0, 0, 0, 0.45, 0] : [0, 0, 0.45, 0],
              } : undefined}
              transition={{
                duration: duration / 1000,
                times: holdsIntroFrame ? [0, 0.21, 0.35, 0.45, 0.85, 1] : [0, 0.22, 0.8, 1],
                ease: "easeInOut",
              }}
            >
              <OptimizedImage
                src={activeSlide.src}
                alt={activeSlide.alt}
                priority
                sizes="100vw"
                className={isIntro ? "object-[50%_var(--intro-position,48%)]" : ""}
                objectFit={activeSlide.objectFit}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── CENTER LOGO (Original Design Preserved) ── */}
      {!isIntro && <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          h-24 w-24 sm:h-32 sm:w-32 md:h-48 md:w-48 lg:h-60 lg:w-60
          p-3 sm:p-4 md:p-6 lg:p-7 z-50 bg-white/70 border-4 border-dotted
          border-gray-500 rounded-full pointer-events-none"
      >
        <img
          src={heroLogo}
          alt="Centered"
          className="
            h-full w-full
            object-contain
          "
        />
      </div>}

      {/* ── ACTION BUTTONS (Original Design Preserved) ── */}
      <div
        className="absolute bottom-10 sm:bottom-14 left-1/2 -translate-x-1/2
          z-30 flex flex-nowrap justify-center gap-3 sm:gap-5"
      >
        {buttons.map((btn, i) => (
          <Link key={i} to={btn.link}>
            <button
              className="bg-black/70 border-2 border-green-500 text-white
                font-semibold px-4 py-2
                whitespace-nowrap
                text-xs sm:text-sm md:text-lg lg:text-lg
                rounded-lg shadow-lg hover:scale-110 transition-all"
            >
              {btn.text}
            </button>
          </Link>
        ))}
      </div>

      {/* ── RIGHT SLIDE DOT INDICATORS (Original Design Preserved) ── */}
      <div className="absolute right-4 top-1/2 z-40 flex -translate-y-1/2 flex-col gap-3 sm:right-8">
        {slideItems.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300
              ${slideIndex === i ? "bg-white scale-125 shadow-md" : "bg-gray-400 hover:bg-white/80"}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
