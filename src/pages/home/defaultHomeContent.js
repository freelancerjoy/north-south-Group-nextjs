export const defaultHomeContent = {
  heroButtons: [
    { text: "REAL ESTATE", link: "/realEstate" },
    { text: "PROJECT", link: "/projects" },
    { text: "LAND WANTED", link: "/landWanted" },
  ],
  about: {
    eyebrow: "About Us", title: "Overview of North South",
    text: "North South Group is a pioneering housing and real estate company in Bangladesh, dedicated to addressing the accommodation challenges faced by the residents of Dhaka City and its surrounding regions. With a vision to transform lives through exceptional living spaces, our company takes pride in offering a diverse range of residential, land, industrial, and hospitality projects. The group continues to grow through planned communities, trusted project delivery, and sister concerns that support long-term value for clients and investors.",
    moreLabel: "See More", lessLabel: "See Less", concernsEyebrow: "Our Concerns",
    concernsTitle: "A diversified group built around trust and long-term value",
  },
  featured: { eyebrow: "Featured projects", titleLineOne: "Bespoke Enclaves with finesse", titleLineTwo: "in architecture and design", buttonLabel: "View Project" },
  investment: {
    eyebrow: "Green City · Project Update", titleLineOne: "A quieter place", titleLineTwo: "to call home",
    heading: "Can a peaceful neighbourhood still feel close to the city?",
    text: "Join Aisha Khan on a visit to North South Green City. She explores why families want a safe, well-planned neighbourhood where they can enjoy quiet evenings and still have the conveniences of city life close by.",
    author: "Aisha Khan", authorRole: "Presenter", videoUrl: "https://www.youtube.com/watch?v=pYZ_axuVdwc", posterUrl: "",
  },
  projectOverview: {
    title: "Our Projects Overview", backgroundUrl: "",
    cards: [
      { icon: "hotel", title: "Hotel", text: "Premium hospitality opportunities including Titanic Bay Hotel & Resort Ltd. and future 5 Star Hotel & Resort planning." },
      { icon: "land", title: "Land", text: "Planned land projects focused on secure ownership, future connectivity, and long-term investment value." },
      { icon: "flat", title: "Flat", text: "Residential flat and duplex concepts shaped for family comfort, practical planning, and premium living standards." },
    ],
  },
  gallery: {
    eyebrow: "North South Visual Diary", title: "Company stories in motion", buttonLabel: "View Albums",
    description: "Explore our corporate activities, press coverage, and event memories through a refined album experience.",
    badge: "Auto Changing Gallery", openEyebrow: "Tap to open full album", openTitle: "North South Gallery",
    exploreLabel: "Explore", albumLabel: "Open Gallery",
    albums: [],
  },
  meeting: {
    title: "Schedule a Meeting", imageUrl: "", fullNameLabel: "Full Name*", fullNamePlaceholder: "Enter your full name",
    phoneLabel: "Phone Number*", phonePlaceholder: "Enter your phone number", addressLabel: "Address*",
    addressPlaceholder: "Enter your address", submitLabel: "Submit", sendingLabel: "Sending...",
  },
  partnersTitle: "Our Concern",
  contact: {
    eyebrow: "Contact Us", titleBeforeAccent: "Let's Start a", titleAccent: "Conversation",
    description: "We're open for any suggestion or just to have a chat. Reach out and we'll get back to you as soon as possible.",
    formTitle: "Schedule a Meeting", submitLabel: "Send Message →", sendingLabel: "Sending...",
  },
};

// Replace the old CMS placeholder while preserving editor-written content.
function mergeInvestment(saved = {}) {
  const defaults = defaultHomeContent.investment;
  const videoUrl = saved?.videoUrl?.trim();
  const placeholder = !videoUrl || videoUrl === "/videos/projectVideo.mp4";
  if ((placeholder || videoUrl === defaults.videoUrl) &&
      saved?.titleLineOne === "Why Should You Invest" &&
      saved?.heading === "Invest with a trusted, diversified development group") {
    return { ...defaults, posterUrl: saved.posterUrl || defaults.posterUrl };
  }
  return { ...defaults, ...saved, videoUrl: placeholder ? defaults.videoUrl : videoUrl };
}

export const mergeHomeContent = (saved = {}) => ({
  ...defaultHomeContent,
  ...saved,
  about: { ...defaultHomeContent.about, ...saved.about },
  featured: { ...defaultHomeContent.featured, ...saved.featured },
  investment: mergeInvestment(saved.investment),
  projectOverview: { ...defaultHomeContent.projectOverview, ...saved.projectOverview },
  gallery: { ...defaultHomeContent.gallery, ...saved.gallery },
  meeting: { ...defaultHomeContent.meeting, ...saved.meeting },
  contact: { ...defaultHomeContent.contact, ...saved.contact },
});
