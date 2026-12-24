import { getYouTubeEmbedUrl } from "../../components/VideoUtility.js";

export const defaultGreenCityVideos = [
  { id: "kobE1ZGqrLc", label: "ভিডিও ০১", url: "https://www.youtube.com/watch?v=kobE1ZGqrLc", preview: "https://www.youtube.com/watch?v=kobE1ZGqrLc", public_id: "", file: null },
  { id: "egArrSojupM", label: "ভিডিও ০২", url: "https://www.youtube.com/watch?v=egArrSojupM", preview: "https://www.youtube.com/watch?v=egArrSojupM", public_id: "", file: null },
  { id: "erghpZwcNGI", label: "ভিডিও ০৩", url: "https://www.youtube.com/watch?v=erghpZwcNGI", preview: "https://www.youtube.com/watch?v=erghpZwcNGI", public_id: "", file: null },
  { id: "h105yN0Ehig", label: "ভিডিও ০৪", url: "https://www.youtube.com/watch?v=h105yN0Ehig", preview: "https://www.youtube.com/watch?v=h105yN0Ehig", public_id: "", file: null },
];

// The old shared form saved these Green City films and location tours on other projects.
const greenCityIds = new Set([
  ...defaultGreenCityVideos.map(video => video.id),
  "TGnQcJx59m4", "hPMLJcHMqds", "pYZ_axuVdwc",
]);

export function cityVideos(item, videoField) {
  const green = videoField === "greenCityVideo";
  const allowed = (value) => {
    const url = typeof value === "string" ? value.trim() : "";
    if (!url || url === "/videos/projectVideo.mp4") return false;
    if (green) return true;
    const id = getYouTubeEmbedUrl(url)?.split("/").pop() || url;
    return !greenCityIds.has(id) && !/\/greenCity\//i.test(url);
  };
  const gallery = Array.isArray(item?.videoGallery) ? item.videoGallery : [];
  const videos = gallery.filter(video => allowed(video?.url || video?.preview || video?.id));
  return {
    overview: allowed(item?.[videoField]) ? item[videoField] : "",
    location: allowed(item?.locationTourVideo) ? item.locationTourVideo : "",
    gallery: green && !videos.length ? defaultGreenCityVideos : videos,
  };
}
