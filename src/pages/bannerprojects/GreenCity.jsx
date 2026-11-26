import { useEffect } from "react";
import greenCityLogo from "../../assets/images/greenCity.png";
import greenCityBrochure from "../../assets/images/green-city-brochure.png";
import greenCityImg1 from "../../assets/images/greenCityImg1.jpg";
import greenCityImg2 from "../../assets/images/greenCityImg2.jpg";
import greenCityImg3 from "../../assets/images/greenCityImg3.jpg";
import greenCityImg4 from "../../assets/images/greenCityImg4.jpg";
import greenCityImg5 from "../../assets/images/greenCityImg5.jpg";
import greenCityImg6 from "../../assets/images/greenCityImg6.jpg";
import greenCityMap from "../../assets/images/greenCityMap.png";
import { useGreenCityStore } from "../../store/greenCity/greenCityStore";
import { API_BASE_URL } from "../../config/env";
import { getBrochureProjectData } from "./projectBrochureContent";
import ProjectShowcaseTemplate from "./ProjectShowcaseTemplate";
import GreenCityVideoGallery from "./GreenCityVideoGallery";
import {
  greenCityShowcaseConfig,
  industrialCityIconRegistry,
} from "./projectShowcaseData";

const staticGallery = [
  greenCityImg1,
  greenCityImg2,
  greenCityImg3,
  greenCityImg4,
  greenCityImg5,
  greenCityImg6,
];

const textConfigKeys = [
  "heroEyebrow",
  "heroTitle",
  "locationEyebrow",
  "locationTitle",
  "featuresEyebrow",
  "featuresTitle",
  "plotsEyebrow",
  "plotsTitle",
  "goalsEyebrow",
  "goalsTitle",
  "mapEyebrow",
  "mapTitle",
  "bookingEyebrow",
  "bookingTitle",
  "bookingSubtitle",
];

const resolveIcon = (iconKey, fallback) =>
  industrialCityIconRegistry[iconKey] ||
  fallback ||
  industrialCityIconRegistry.FaHome;

const getLatestCityEntry = (items) =>
  Array.isArray(items) && items.length
    ? [...items].sort(
        (a, b) =>
          new Date(b?.updatedAt || b?.createdAt || 0) -
          new Date(a?.updatedAt || a?.createdAt || 0)
      )[0]
    : null;

const buildDynamicConfig = (data) => {
  const config = { ...greenCityShowcaseConfig };

  textConfigKeys.forEach((key) => {
    if (data?.[key]) config[key] = data[key];
  });

  if (Array.isArray(data?.goals) && data.goals.some(Boolean)) {
    config.goals = data.goals.filter(Boolean);
  }

  if (Array.isArray(data?.locationHighlights) && data.locationHighlights.length) {
    const highlights = data.locationHighlights
      .filter((item) => item?.title || item?.detail)
      .map((item, index) => ({
        ...item,
        icon: resolveIcon(item.iconKey, greenCityShowcaseConfig.locationHighlights[index]?.icon),
      }));
    if (highlights.length) config.locationHighlights = highlights;
  }

  if (Array.isArray(data?.plotTabs) && data.plotTabs.length) {
    const tabs = data.plotTabs
      .filter((tab) => tab?.label || tab?.cards?.length)
      .map((tab, tabIndex) => {
        const fallbackTab = greenCityShowcaseConfig.plotTabs[tabIndex] || {};
        return {
          key: tab.key || fallbackTab.key || `tab-${tabIndex + 1}`,
          label: tab.label || fallbackTab.label || `Tab ${tabIndex + 1}`,
          cards: (tab.cards || [])
            .filter((card) => card?.title || card?.description)
            .map((card, cardIndex) => ({
              ...card,
              icon: resolveIcon(card.iconKey, fallbackTab.cards?.[cardIndex]?.icon),
            })),
        };
      });
    if (tabs.length) config.plotTabs = tabs;
  }

  return config;
};

const GreenCity = () => {
  const { greenCity, loadGreenCity } = useGreenCityStore();

  useEffect(() => {
    loadGreenCity();
  }, [loadGreenCity]);

  const data = getBrochureProjectData("greenCity", getLatestCityEntry(greenCity));

  const overviewParagraphs = [
    data.overviewParagraph1,
    data.overviewParagraph2,
  ].filter(Boolean);

  const specificationsParagraphs = [
    data.specificationsParagraph1,
    data.specificationsParagraph2,
    data.specificationsParagraph3,
  ].filter(Boolean);

  const galleryImages = data?.galleryImages?.length
    ? data.galleryImages.map((image) => image.url).filter(Boolean)
    : staticGallery;
  const dynamicConfig = buildDynamicConfig(data);
  const apiBaseUrl = API_BASE_URL.replace(/\/$/, "");
  const hasBrochurePdf = Boolean(data?.brochurePdf?.public_id || data?.brochurePdf?.url);
  const hasBookingPdf = Boolean(data?.bookingPdf?.public_id || data?.bookingPdf?.url);
  const brochurePdfHref = data?._id && hasBrochurePdf
    ? `${apiBaseUrl}/greenCity/${data._id}/pdf/brochure`
    : "/green-city-brochure.pdf";
  const bookingPdfHref = data?._id && hasBookingPdf
    ? `${apiBaseUrl}/greenCity/${data._id}/pdf/booking`
    : brochurePdfHref;

  return (
    <ProjectShowcaseTemplate
      projectName="নর্থ সাউথ গ্রিন সিটি"
      config={dynamicConfig}
      logoSrc={greenCityLogo}
      videoSrc={data?.greenCityVideo || "https://res.cloudinary.com/dhchj00vt/video/upload/v1777280352/squareCity/j1y6ogs76gifnyqn8l6a.mp4"}
      locationVideoSrc={data?.locationTourVideo || "/videos/projectVideo.mp4"}
      brochureImageSrc={data?.brochureImage?.url || greenCityBrochure}
      brochurePdfHref={brochurePdfHref}
      bookingPdfHref={bookingPdfHref}
      mapImageSrc={data?.mapImage?.url || greenCityMap}
      sectionImages={data?.sectionImages}
      galleryImages={galleryImages}
      videoGallery={<GreenCityVideoGallery videos={data?.videoGallery} />}
      overviewParagraphs={overviewParagraphs}
      specificationsParagraphs={specificationsParagraphs}
      plotIntroText={data.plotIntroText}
      locationText={data.locationBenefitsText}
      rulesText={data.rulesRegulationText}
      modalPreviewSrc={greenCityBrochure}
    />
  );
};

export default GreenCity;
