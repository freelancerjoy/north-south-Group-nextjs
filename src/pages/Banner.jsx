import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import OptimizedImage, { imageSrc } from "../components/OptimizedImage";

const heroLogo = "/images/heroLogo.gif";
const slideDuration = 4500;
const cameraMoves = {
  morning: {
    duration: 5200,
    times: [0, 0.18, 0.42, 1],
    position: ["50% 50%", "50% 50%", "50% 90%", "50% 48%"],
    scale: [1, 1, 1.05, 1.1],
  },
  night: {
    duration: 4800,
    times: [0, 0.16, 0.82, 1],
    position: ["50% 96%", "50% 96%", "50% 46%", "50% 46%"],
    scale: [1, 1.015, 1.07, 1.05],
  },
  lobby: {
    duration: 4800,
    times: [0, 0.18, 0.82, 1],
    position: ["52% 62%", "52% 62%", "48% 43%", "48% 43%"],
    scale: [1.015, 1.03, 1.1, 1.1],
  },
};

export default function Banner({ slides, buttons }) {
  const slideItems = useMemo(
    () =>
      slides
        .map((slide) => ({
          src: imageSrc(typeof slide === "string" ? slide : slide.image),
          objectFit: typeof slide === "string" ? "cover" : slide.objectFit || "cover",
          alt: slide.alt || "banner",
          cameraMove: cameraMoves[slide.cameraMove],
        }))
        .filter((slide) => slide.src),
    [slides]
  );
  const [current, setCurrent] = useState(0);
  const reduceMotion = useReducedMotion();
  const slideIndex = current % slideItems.length;
  const activeSlide = slideItems[slideIndex];
  const cameraMove = activeSlide?.cameraMove;
  const hasIntro = Boolean(slideItems[0]?.cameraMove);
  const duration = cameraMove?.duration ?? slideDuration;
  const nextSlide = slideItems[(slideIndex + 1) % slideItems.length];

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
      {cameraMove && nextSlide && nextSlide !== activeSlide && (
        <div aria-hidden="true" className="pointer-events-none invisible absolute inset-0">
          <OptimizedImage src={nextSlide.src} alt="" priority sizes="100vw" />
        </div>
      )}

      <AnimatePresence mode="sync">
        {activeSlide && (
          <motion.div
            key={`${slideIndex}-${activeSlide.src}`}
            initial={{ opacity: 0, scale: cameraMove || reduceMotion ? 1 : 1.025 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: cameraMove ? 0.85 : 1.2, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full max-h-screen"
          >
            <motion.div
              className="absolute inset-0"
              initial={cameraMove && !reduceMotion ? {
                "--intro-position": cameraMove.position[0],
                scale: cameraMove.scale[0],
              } : false}
              animate={cameraMove && !reduceMotion ? {
                "--intro-position": cameraMove.position,
                scale: cameraMove.scale,
              } : undefined}
              transition={{
                duration: duration / 1000,
                times: cameraMove?.times,
                ease: "easeInOut",
              }}
            >
              <OptimizedImage
                src={activeSlide.src}
                alt={activeSlide.alt}
                priority
                sizes="100vw"
                className={cameraMove ? "object-[var(--intro-position,center)]" : ""}
                objectFit={activeSlide.objectFit}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── CENTER LOGO (Original Design Preserved) ── */}
      {!cameraMove && <div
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
            aria-current={slideIndex === i ? "true" : undefined}
          />
        ))}
      </div>
    </div>
  );
}
