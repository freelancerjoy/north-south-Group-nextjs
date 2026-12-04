import { useEffect, useRef } from "react";
import useReveal from "../../components/useReveal";
import { imageSrc } from "../../components/OptimizedImage";
import greenCityImg5 from "../../assets/images/greenCityImg5.jpg";
import { defaultHomeContent } from "../home/defaultHomeContent";

const Testimonials = ({ className = "", content }) => {
  const ref = useReveal();
  const videoRef = useRef(null);
  const videoUrl = content.videoUrl?.trim() || defaultHomeContent.investment.videoUrl;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.5) return;
      observer.disconnect();
      if (video.paused && video.currentTime === 0) {
        video.muted = true;
        video.play().catch(() => {
          // The native controls remain available if autoplay is blocked.
        });
      }
    }, { threshold: 0.5 });

    observer.observe(video);
    return () => observer.disconnect();
  }, [videoUrl]);

  return (
    <section data-aos="fade-up" data-aos-duration="1000" className="bg-white py-10 lg:py-20">
      <div className="container mx-auto">
        <div className="px-4 py-8">
          <p className="p-2 text-base font-bold uppercase leading-relaxed tracking-widest text-gray-500">
            {content.eyebrow}
          </p>
          <h2 ref={ref} className={`slide-title ${className} p-2 text-sm font-bold uppercase text-[#0f7771] md:text-2xl lg:text-4xl`}>
            {content.titleLineOne}
            <br />
            {content.titleLineTwo}
          </h2>
        </div>

        <div className="container mx-auto flex flex-col items-start justify-center gap-12 px-5 lg:flex-row lg:justify-between">
          <div className="w-full overflow-hidden rounded-lg shadow-xl lg:w-1/2">
            <video
              key={videoUrl}
              ref={videoRef}
              src={videoUrl}
              controls
              playsInline
              preload="metadata"
              poster={imageSrc(content.posterUrl || greenCityImg5)}
              className="h-60 w-full object-cover md:h-72 lg:h-80"
            />
          </div>

          <div className="lg:w-1/2">
            <h2 className="text-md mb-6 font-bold text-black md:text-xl lg:text-2xl">
              {content.heading}
            </h2>

            <p className="mb-4 text-black">
              {content.text}
            </p>

            <div className="py-2">
              <p className="text-md font-bold text-gray-900">{content.author}</p>
              <p className="text-md text-gray-900">{content.authorRole}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
