import { includeOfficialConcernLinks } from "../components/ConcernLogo";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaGlobe,
  FaChevronRight,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router-dom";
import logo from "../assets/images/logo.png";
import { useEffect } from "react";
import { useContactInfoStore } from "../store/contactInfo/contactInfoStore";
import { useMenuStore } from "../store/menu/menuStore";
import { useFooterStore } from "../store/footer/footerStore";

const fallbackConcerns = [
  { label: "North South Consortium Ltd.", to: "/northSouthConsortiumLtd" },
  { label: "Northsouth Green City Ltd.", to: "/greenCity" },
  { label: "Northsouth Industrial City", to: "/industrialCity" },
  { label: "Northsouth Square City", to: "/squareCity" },
  { label: "Nirapad Valley Condominium Project", to: "/purbachalNirapadValley" },
  { label: "Northsouth Duplex Home", to: "/conceptDetails" },
  { label: "Northsouth Farms Ltd.", to: "/northsouthFarmsLtd" },
  { label: "Northsouth Garments", to: "/northsouthGarments" },
  { label: "Northsouth Foundation", to: "/northsouthFoundation" },
  { label: "Northsouth Butterfly Resort & Park", to: "/northsouthButterfly" },
  { label: "Northsouth Tours & Travels", to: "/northsouthToursTravels" },
  { label: "Titanic Bay Hotel & Resort Ltd.", to: "/titanicBayHotelResort" },
];

const normalizeConcernLabel = (label = "") => {
  const normalizedLabel = String(label || "").trim().replace(/\s+/g, " ");
  const key = normalizedLabel.toLowerCase();
  if (key === "purbachal nirapad valley") return "Nirapad Valley Condominium Project";
  if (key === "dailyadin" || key === "daily adin") return "Daily Adin Press Media Ltd.";
  return normalizedLabel.replace(/\bltd\b\s*\.*$/i, "Ltd.");
};

const buildConcernItems = (menuItems = []) => {
  if (Array.isArray(menuItems) && menuItems.length > 0) {
    return menuItems
      .filter((item) => item?.isVisible !== false)
      .map((item) => ({
        label: normalizeConcernLabel(item.label),
        to: item.to,
        href: item.href,
        external: item.external,
      }))
      .filter((item) => item.label && (item.to || item.href));
  }

  const items = fallbackConcerns
    .map((item) => ({ ...item, label: normalizeConcernLabel(item.label) }));

  return items;
};

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { contactInfo, loadContactInfo } = useContactInfoStore();
  const { concernMenuItems, loadConcernMenuItems } = useMenuStore();
  const { footer: footerContent, loadFooter } = useFooterStore();

  useEffect(() => {
    loadContactInfo();
    loadConcernMenuItems();
    loadFooter();
  }, [loadContactInfo, loadConcernMenuItems, loadFooter]);

  const footer = footerContent || {};
  const accentColor = footer.accentColor || "#0f7771";

  const socialLinks = [
    {
      icon: <FaFacebookF size={15} />,
      href: "https://www.facebook.com/northsouthgroupbd",
      label: "Facebook",
      hoverColor: "hover:bg-blue-600 hover:border-blue-600",
    },
    {
      icon: <FaXTwitter size={15} />,
      href: "https://x.com/nsgroupbd",
      label: "Twitter / X",
      hoverColor: "hover:bg-slate-600 hover:border-slate-600",
    },
    {
      icon: <FaLinkedinIn size={15} />,
      href: "https://www.linkedin.com/in/northsouthgroupbd/",
      label: "LinkedIn",
      hoverColor: "hover:bg-blue-700 hover:border-blue-700",
    },
    {
      icon: <FaInstagram size={15} />,
      href: "https://www.instagram.com",
      label: "Instagram",
      hoverColor: "hover:bg-pink-600 hover:border-pink-600",
    },
    {
      icon: <FaYoutube size={15} />,
      href: "https://www.youtube.com/channel/UCXFv3Z_4RYqThJIYSU8o85A",
      label: "YouTube",
      hoverColor: "hover:bg-red-600 hover:border-red-600",
    },
  ];

  const socialIcon = (platform) => {
    const key = String(platform || "").toLowerCase();
    if (key.includes("facebook")) return <FaFacebookF size={15} />;
    if (key.includes("linkedin")) return <FaLinkedinIn size={15} />;
    if (key.includes("instagram")) return <FaInstagram size={15} />;
    if (key.includes("youtube")) return <FaYoutube size={15} />;
    if (key === "x" || key.includes("twitter")) return <FaXTwitter size={15} />;
    return <FaGlobe size={15} />;
  };
  const activeSocialLinks = footer.socialLinks?.length
    ? footer.socialLinks.filter((item) => item.isVisible !== false).map((item) => ({ label: item.platform, href: item.url, icon: socialIcon(item.platform), hoverColor: "hover:bg-teal-700 hover:border-teal-700" }))
    : socialLinks;

  const quickLinks = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/aboutUs" },
    { label: "Projects", to: "/projects" },
    { label: "Real Estate", to: "/realEstate" },
    { label: "Land Wanted", to: "/landWanted" },
    { label: "News & Events", to: "/newsEvent" },
    { label: "Career", to: "/career" },
    { label: "Privacy Policy", to: "/privacyPolicy" },
  ];
  const activeQuickLinks = footer.quickLinks?.length
    ? footer.quickLinks.filter((item) => item.isVisible !== false)
    : quickLinks;

  const concerns = includeOfficialConcernLinks(buildConcernItems(concernMenuItems));

  return (
    (!footerContent || footer.isVisible !== false) && (<footer
      className="text-white"
      style={{ background: `linear-gradient(180deg, #0a0f1e 0%, ${footer.backgroundColor || "#040811"} 100%)` }}
    >
      {/* ─── TOP ACCENT BAR ─── */}
      <div
        className="h-1 w-full"
        style={{
          background: "linear-gradient(90deg, #0a2a66 0%, #0f7771 50%, #0a2a66 100%)",
        }}
      />

      {/* ─── MAIN CONTENT ─── */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* ── COLUMN 1 : Brand ── */}
          <div className="flex flex-col gap-6">
            <Link to="/">
              <img src={footer.logoUrl || logo} alt={footer.brandName || "North South Group"} className="h-12 w-auto" />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              {footer.brandDescription || "A pioneering housing & real estate company in Bangladesh, dedicated to transforming lives through exceptional living spaces since 2019."}
            </p>

            {/* Social Icons */}
            {footer.showSocialLinks !== false && <div className="flex flex-wrap gap-3 mt-1">
              {activeSocialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className={`w-9 h-9 flex items-center justify-center rounded-full border border-gray-600 text-gray-300 transition-all duration-300 hover:text-white hover:scale-110 ${item.hoverColor}`}
                >
                  {item.icon}
                </a>
              ))}
            </div>}
          </div>

          {/* ── COLUMN 2 : Quick Links ── */}
          <div>
            <h3
              className="text-base font-bold uppercase tracking-widest mb-6 pb-3 border-b"
              style={{ color: accentColor, borderColor: accentColor }}
            >
              {footer.quickLinksTitle || "Quick Links"}
            </h3>
            <ul className="flex flex-col gap-3">
              {activeQuickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.external || link.href?.startsWith("http") ? "/" : link.to}
                    onClick={link.external || link.href?.startsWith("http") ? (event) => { event.preventDefault(); window.open(link.href, "_blank", "noopener,noreferrer"); } : undefined}
                    className="flex items-center gap-2 text-gray-400 text-sm transition-colors duration-200 hover:text-white group"
                  >
                    <FaChevronRight
                      size={10}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                      style={{ color: accentColor }}
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── COLUMN 3 : Our Concern ── */}
          <div>
            <h3
              className="text-base font-bold uppercase tracking-widest mb-6 pb-3 border-b"
              style={{ color: "#0f7771", borderColor: "#0f7771" }}
            >
              {footer.concernsTitle || "Our Concern"}
            </h3>
            <ul className="list-none flex flex-col gap-3">
              {concerns.map((item) => (
                <li key={item.label}>
                  {item.external || item.href?.startsWith("http") ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-400 text-sm transition-colors duration-200 hover:text-white group"
                    >
                      <FaChevronRight
                        size={10}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                        style={{ color: "#0f7771" }}
                      />
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      to={item.to}
                      className="flex items-center gap-2 text-gray-400 text-sm transition-colors duration-200 hover:text-white group"
                    >
                      <FaChevronRight
                        size={10}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                        style={{ color: "#0f7771" }}
                      />
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* ── COLUMN 4 : Contact Info ── */}
          {footer.showContact !== false && <div>
            <h3
              className="text-base font-bold uppercase tracking-widest mb-6 pb-3 border-b"
              style={{ color: "#0f7771", borderColor: "#0f7771" }}
            >
              {footer.contactTitle || "Contact Us"}
            </h3>
            <ul className="flex flex-col gap-5 text-sm text-gray-400 [overflow-wrap:anywhere]">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt
                  className="mt-1 shrink-0"
                  style={{ color: "#0f7771" }}
                />
                <div>
                  <p className="text-white font-semibold mb-0.5">
                    {contactInfo?.corporateOfficeTitle || "Corporate Office"}
                  </p>
                  {(contactInfo?.corporateOfficeLines || [
                    "16 Tower Hamlet, Level-07, 08 & 11th,",
                    "Kamal Ataturk Avenue, Banani,",
                    "Dhaka-1213, Bangladesh",
                  ]).map((line, i) => (
                    <span key={i}>{line}<br /></span>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt
                  className="mt-1 shrink-0"
                  style={{ color: "#0f7771" }}
                />
                <div>
                  <p className="text-white font-semibold mb-0.5">
                    {contactInfo?.dubaiOfficeTitle || "Dubai Office"}
                  </p>
                  {(contactInfo?.dubaiOfficeLines || [
                    "House-47, Street-12, Hamriya Deira,",
                    "Dubai — POBox: 83129",
                  ]).map((line, i) => (
                    <span key={i}>{line}<br /></span>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaPhoneAlt
                  className="mt-1 shrink-0"
                  style={{ color: "#0f7771" }}
                />
                <div>
                  {(contactInfo?.phones || ["+88 02222 274792", "+88 01894 801923", "+88 09642 801925"]).map((phone, i) => (
                    <a key={i} href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-white transition-colors block">{phone}</a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaEnvelope
                  className="mt-1 shrink-0"
                  style={{ color: "#0f7771" }}
                />
                <div>
                  {(contactInfo?.emails || ["northsouthgroupbd@gmail.com", "info@northsouthgroup.com"]).map((email, i) => (
                    <a key={i} href={`mailto:${email}`} className="hover:text-white transition-colors block">{email}</a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaGlobe
                  className="mt-1 shrink-0"
                  style={{ color: "#0f7771" }}
                />
                <div>
                  {(contactInfo?.websites || ["www.northsouthgroup.com", "www.northsouthgroupbd.com"]).map((site, i) => (
                    <a key={i} href={`https://${site}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors block">{site}</a>
                  ))}
                </div>
              </li>
            </ul>
          </div>}
        </div>
      </div>

      {/* ─── DIVIDER ─── */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="border-t border-gray-800" />
      </div>

      {/* ─── BOTTOM BAR ─── */}
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-gray-500 text-xs">
        <p>
          © {currentYear}{" "}
          <Link to="/" className="font-semibold hover:text-white transition-colors" style={{ color: "#0f7771" }}>
            {footer.brandName || "North South Group"}
          </Link>
          . {footer.copyrightText || "All Rights Reserved."}
        </p>
        <p>
          Designed &amp; Developed with{" "}
          <span style={{ color: "#0f7771" }}>♥</span>{" "}
          by{" "}
          <span className="font-semibold text-gray-400">NS Tech Team</span>
        </p>
      </div>
    </footer>)
  );
};

export default Footer;
