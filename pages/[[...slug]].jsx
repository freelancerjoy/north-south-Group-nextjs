import dynamic from "next/dynamic";
import Head from "next/head";
import Script from "next/script";
import { DEFAULT_SEO } from "../src/config/seoConfig";

const ClientApp = dynamic(() => import("../src/ClientApp.jsx"), {
  ssr: false,
});

export default function CatchAllPage({ seo, canonical }) {
  return (
    <>
      <Head>
        <title>{seo?.title || DEFAULT_SEO.defaultTitle}</title>
        <meta name="description" content={seo?.description || DEFAULT_SEO.defaultDescription} />
        {canonical && <link rel="canonical" href={canonical} />}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta
          name="google-site-verification"
          content="FuywbTv4q4kaMhYh6YFI4ZvtVyN2jUfnh7FMCYhacKY"
        />
      </Head>
      <Script id="disable-scroll-restoration" strategy="beforeInteractive">
        {`
          if ("scrollRestoration" in history) {
            history.scrollRestoration = "manual";
          }
          window.scrollTo(0, 0);
          if (["/commercial-project", "/commercial-project/"].includes(location.pathname)) {
            const hero = document.createElement("link");
            hero.rel = "preload";
            hero.as = "image";
            hero.fetchPriority = "high";
            hero.href = matchMedia("(max-width: 768px)").matches
              ? "/images/commercial/business-center-day-960.webp"
              : "/images/commercial/business-center-day.webp";
            document.head.appendChild(hero);
          }
        `}
      </Script>
      <ClientApp />
    </>
  );
}
