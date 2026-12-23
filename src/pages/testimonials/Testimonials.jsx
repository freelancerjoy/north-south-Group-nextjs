import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiYoutube } from "react-icons/fi";
import { getYouTubeEmbedUrl } from "../../components/VideoUtility";
import { imageSrc } from "../../components/OptimizedImage";
import greenCityImg5 from "../../assets/images/greenCityImg5.jpg";

function InvestmentVideo({ url, poster }) {
  const frame = useRef(null);
  const video = useRef(null);
  const [visible, setVisible] = useState(false);
  const id = getYouTubeEmbedUrl(url)?.match(/embed\/([\w-]{11})$/)?.[1];
  const autoplay = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      const inView = entry.intersectionRatio >= 0.35;
      setVisible(inView);
      if (!video.current) return;
      if (!inView) video.current.pause();
      else if (autoplay) {
        video.current.muted = true;
        video.current.play().catch(() => {}); // Native controls remain available.
      }
    }, { threshold: [0, 0.35] });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, [autoplay]);

  return (
    <div>
      <div ref={frame} className="relative aspect-video overflow-hidden rounded-2xl bg-[#092c27] shadow-xl">
        {id ? (
          visible ? (
            <iframe
              className="absolute inset-0 h-full w-full border-0"
              title="North South Group project video"
              src={`https://www.youtube.com/embed/${id}?autoplay=${autoplay ? 1 : 0}&mute=1&playsinline=1&loop=1&playlist=${id}&rel=0`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : <img src={poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <video ref={video} src={url} controls playsInline loop muted preload="metadata" poster={poster} className="h-full w-full object-contain" />
        )}
      </div>
      {id && (
        <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#17574d] hover:underline">
          <FiYoutube size={19} /> Watch on YouTube <FiArrowUpRight />
        </a>
      )}
    </div>
  );
}

export default function Testimonials({ content }) {
  const videoUrl = content.videoUrl;

  return (
    <section className="bg-[#f3f8f6] px-5 py-12 sm:px-8 lg:py-20">
      <div className="mx-auto grid max-w-[1440px] items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
        <div className="min-w-0 lg:order-last">
          <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#0f7771]">
            <span className="h-px w-10 bg-current" />{content.eyebrow}
          </p>
          <h2 className="text-balance font-serif text-[clamp(2rem,3.3vw,3.5rem)] leading-[1.12] text-[#103e36]">
            {content.titleLineOne} {content.titleLineTwo}
          </h2>
          <h3 className="mt-6 text-lg font-semibold leading-snug text-[#163d35]">{content.heading}</h3>
          <p className="mt-3 text-base leading-relaxed text-[#39554f]">{content.text}</p>
          {(content.author || content.authorRole) && (
            <p className="mt-4 text-sm text-[#46635b]">
              <strong>{content.author}</strong>{content.author && content.authorRole && " · "}{content.authorRole}
            </p>
          )}
          <Link to="/greenCity" className="mt-6 inline-flex items-center gap-4 rounded-full bg-[#0b675f] px-6 py-3 text-sm font-semibold text-white hover:bg-[#10483e]">
            Explore Green City <FiArrowUpRight size={18} />
          </Link>
        </div>
        <InvestmentVideo key={videoUrl} url={videoUrl} poster={imageSrc(content.posterUrl || greenCityImg5)} />
      </div>
    </section>
  );
}
