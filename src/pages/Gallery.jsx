import { useEffect, useMemo, useRef, useState } from "react";
import { FaHandPointer } from "react-icons/fa";
import { FiArrowLeft, FiArrowRight, FiCamera, FiGrid, FiMaximize2, FiX } from "react-icons/fi";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuthStore } from "../store/auth/authStore";
import { useHomeContentStore } from "../store/homeContent/homeContentStore";
import { uploadFiles, getUploadErrorMessage } from "../utils/cloudinaryUpload";
import gallery1 from "../assets/images/gallery1.jpg";
import gallery2 from "../assets/images/gallery2.jpg";
import gallery3 from "../assets/images/gallery3.jpg";
import gallery4 from "../assets/images/gallery4.jpg";
import gallery5 from "../assets/images/gallery5.jpg";
import gallery6 from "../assets/images/gallery6.jpg";
import gallery7 from "../assets/images/gallery7.jpg";
import gallery8 from "../assets/images/gallery8.jpg";

const northSouthImages = [
  "WhatsApp Image 2026-07-25 at 11.39.02 AMwerwerwerwerwerw.jpeg",
  "WhatsApp Image 2026-07-25 at 11.39.01 AMwerewrrrrwerw.jpeg",
  "WhatsApp Image 2026-07-25 at 11.39.01 AMrwerwerwerwq.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.59 AMererw.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.59 AMdasdasd.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.59 AMasdasdsdasda.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.59 AMasdasdasd.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.58 AMdasdasda.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.57 sdasdasd.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.57 AMsdasd.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.56 AMads.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.56 AM.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.55 AM.jpeg",
  "rerererere.jpeg",
  "qweqweqweqweq.jpeg",
  "asdasdasda.jpeg",
  "aasdasdasd.jpeg",
];

const dailyAdinImages = [
  "WhatsApp Image 2026-07-25 at 11.38.38 AM34234234234.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.37 AM34234234.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.37 AM234234.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.33 AM44343.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.32 AM42342342.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.32 AM34t23t23r.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.31 AMt34r23r23r.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.31 AMeerwre.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.30 AMrwer34r3.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.30 AMqeqeqwe.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.30 AMerter.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.29 AM.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.28 AM.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.27 AM.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.26 AM.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.25 AM.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.24 AM.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.23 AM.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.22 AM.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.21 AM.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.20 AM.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.19 AM.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.17 AM.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.15 AM.jpeg",
  "WhatsApp Image 2026-07-25 at 11.38.13 AM.jpeg",
  "rwerwerwerwerw.jpeg",
  "asasdasdasdasda.jpeg",
];

const makeImages = (folder, names) =>
  names.map((name, index) => ({
    id: `${folder}-${index}`,
    src: encodeURI(`/${folder}/${name}`),
    alt: `North South Gallery ${index + 1}`,
  }));

const makeAssetImages = (id, images, altPrefix) =>
  images.map((src, index) => ({
    id: `${id}-${index}`,
    src,
    alt: `${altPrefix} ${index + 1}`,
  }));

export const defaultGalleryAlbums = [
  {
    id: "northsouth",
    title: "Northsouth Group",
    homeTitle: "Corporate Moments",
    label: "Corporate album",
    description: "A curated collection of North South Group activities, moments, and brand presence.",
    folder: "Northsouthgroup",
    images: makeImages("Northsouthgroup", northSouthImages),
  },
  {
    id: "daily-adin",
    title: "Daily Adin News Paper Events",
    homeTitle: "Press & Event Highlights",
    label: "Event album",
    description: "Press, event, and publication moments from Daily Adin news paper activities.",
    folder: "Daily adin",
    images: makeImages("Daily adin", dailyAdinImages),
  },
  {
    id: "projects",
    title: "Projects",
    homeTitle: "Project Highlights",
    label: "Project album",
    description: "A visual collection of North South project locations, architecture, and development highlights.",
    images: makeAssetImages(
      "projects",
      [gallery1, gallery2, gallery3, gallery4, gallery5, gallery6, gallery7, gallery8],
      "North South Projects"
    ),
  },
];

const Gallery = ({ homeContent }) => {
  const { user } = useAuthStore();
  const { content: storedContent, loadHomeContent, updateHomeContent } = useHomeContentStore();
  const isAdmin = user?.role === "admin";
  const albums = useMemo(() => {
    const configured = Array.isArray(homeContent?.albums)
      ? homeContent.albums
      : Array.isArray(storedContent?.gallery?.albums)
        ? storedContent.gallery.albums
        : [];
    return defaultGalleryAlbums.map((defaultAlbum) => {
      const savedAlbum = configured.find((album) => album.id === defaultAlbum.id);
      if (!savedAlbum) return defaultAlbum;
      const savedImages = Array.isArray(savedAlbum.images) ? savedAlbum.images : [];
      const images = [...defaultAlbum.images, ...savedImages].filter((image, index, collection) => {
        const key = image?.src || image?.url || image?.id;
        return key && collection.findIndex((candidate) => (candidate?.src || candidate?.url || candidate?.id) === key) === index;
      });
      return {
        ...defaultAlbum,
        ...savedAlbum,
        images,
      };
    });
  }, [homeContent?.albums, storedContent?.gallery?.albums]);
  const [activeAlbumId, setActiveAlbumId] = useState(defaultGalleryAlbums[0].id);
  const albumHeading = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [homeSlideIndex, setHomeSlideIndex] = useState(0);
  const [uploadAlbumId, setUploadAlbumId] = useState("northsouth");
  const [uploading, setUploading] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isGalleryPage = pathname === "/gallery" || pathname === "/adminDashboard/gallery";
  const isAdminGalleryPage = pathname === "/adminDashboard/gallery";

  useEffect(() => {
    if (isGalleryPage) loadHomeContent().catch(() => {});
  }, [isGalleryPage, loadHomeContent]);
  const homeSlides = useMemo(
    () =>
      albums.flatMap((album) =>
        album.images.slice(0, 5).map((image) => ({
          ...image,
          album: album.title,
          title: album.homeTitle,
        }))
      ),
    [albums]
  );
  const activeHomeSlide = homeSlides[homeSlideIndex];

  useEffect(() => {
    if (isGalleryPage) return undefined;
    const timer = window.setInterval(() => {
      setHomeSlideIndex((current) => (current + 1) % homeSlides.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [homeSlides.length, isGalleryPage]);

  const [slide, setSlide] = useState(0);
  const [previewAlbum, setPreviewAlbum] = useState(null);

  useEffect(() => {
    if (!isGalleryPage || selectedIndex !== null || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setSlide((slide + 1) % albums.length), 4500);
    return () => window.clearTimeout(timer);
  }, [isGalleryPage, slide, albums.length, selectedIndex]);

  const activeAlbum = useMemo(
    () => albums.find((album) => album.id === activeAlbumId) || albums[0],
    [activeAlbumId, albums]
  );

  const selectedImage =
    selectedIndex === null ? null : previewAlbum.images[selectedIndex];

  const preview = useRef(null);
  const openImage = (index, album = activeAlbum) => {
    setPreviewAlbum(album);
    setSelectedIndex(index);
    preview.current.showModal();
  };
  const closeImage = () => preview.current.close();
  const showPrevious = () =>
    setSelectedIndex((current) =>
      current === 0 ? previewAlbum?.images.length - 1 : current - 1
    );
  const showNext = () =>
    setSelectedIndex((current) =>
      current === previewAlbum?.images.length - 1 ? 0 : current + 1
    );
  const selectedSavedAlbum = (storedContent?.gallery?.albums || []).find((album) => album.id === uploadAlbumId);
  const removeUploadedImage = async (image) => {
    if (!isAdmin || !selectedSavedAlbum) return;
    const currentContent = storedContent || {};
    const nextAlbums = (currentContent.gallery?.albums || []).map((album) => {
      if (album.id !== uploadAlbumId) return album;
      return { ...album, images: (album.images || []).filter((item) => item.src !== image.src) };
    });
    try {
      await updateHomeContent({ ...currentContent, gallery: { ...(currentContent.gallery || {}), albums: nextAlbums } });
      toast.success("Image removed from the gallery.");
    } catch (error) {
      toast.error(getUploadErrorMessage(error));
    }
  };

  const galleryContent = (
    <>
      {isGalleryPage && (
      <section aria-label="Gallery slideshow" className="relative overflow-hidden bg-teal-950 pt-20 text-white">
        <div className="relative h-[clamp(250px,49svh,540px)] max-sm:h-[68vw]">
          {albums.map((album, index) => {
            const left = albums[(index + albums.length - 1) % albums.length];
            const right = albums[(index + 1) % albums.length];
            return (
              <div key={album.id} aria-hidden={index !== slide} className={`absolute inset-0 flex gap-0.5 overflow-hidden motion-safe:transition-opacity motion-safe:duration-1000 ${slide === index ? "opacity-100" : "pointer-events-none opacity-0"}`}>
                {[left, album, right].map((source, position) => {
                  const photoIndex = index % source.images.length;
                  const center = position === 1;
                  return (
                    <button
                      key={source.id}
                      type="button"
                      disabled={index !== slide}
                      aria-label={`View ${source.title} photo ${photoIndex + 1}`}
                      onClick={() => openImage(photoIndex, source)}
                      className={`h-full cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white ${center ? "max-w-[76%] shrink-0" : "min-w-0 flex-1"}`}
                    >
                      <img
                        src={source.images[photoIndex].src}
                        alt={source.title}
                        className={`h-full object-cover motion-safe:transition-transform motion-safe:duration-[1500ms] ${center ? "w-auto" : "w-full brightness-75 hover:brightness-100"} ${slide === index || center ? "scale-100" : position === 0 ? "scale-110 -translate-x-[4%]" : "scale-110 translate-x-[4%]"}`}
                      />
                    </button>
                  );
                })}
              </div>
            );
          })}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 to-transparent pt-16">
            <style>{`@keyframes galleryLetter {
              from { opacity: 0; transform: translateY(0.4em); }
              to { opacity: 1; transform: translateY(0); }
            }`}</style>
            <h1 aria-label="North South Gallery" className="mx-auto max-w-7xl px-4 pb-4 text-base font-medium sm:px-6 sm:text-2xl lg:px-8 lg:pb-6">
              {Array.from("North South Gallery", (letter, index) => (
                <span
                  key={index}
                  aria-hidden="true"
                  className="inline-block whitespace-pre motion-safe:animate-[galleryLetter_400ms_ease-out_both]"
                  style={{ animationDelay: index * 75 + "ms" }}
                >{letter}</span>
              ))}
            </h1>
          </div>
        </div>
      </section>
      )}

      {isAdminGalleryPage && (
        <section className="border-b border-emerald-100 bg-emerald-50 px-4 py-5 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-700">Gallery upload</p>
              <p className="mt-1 text-sm text-slate-600">{isAdmin ? "Upload images directly to Cloudinary and save them to this gallery." : "Admin login is required to upload and manage gallery images."}</p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <select value={uploadAlbumId} onChange={(event) => setUploadAlbumId(event.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700">
                {albums.map((album) => <option key={album.id} value={album.id}>{album.title}</option>)}
              </select>
              <label className={`inline-flex cursor-pointer items-center justify-center rounded-lg bg-emerald-700 px-4 py-2 text-xs font-black uppercase tracking-[0.12em] text-white hover:bg-emerald-800 ${uploading ? "pointer-events-none opacity-60" : ""}`}>
                {uploading ? "Uploading..." : isAdmin ? "Upload images" : "Login to upload"}
                <input type="file" accept="image/*" multiple className="hidden" disabled={uploading} onChange={async (event) => {
                  if (!isAdmin) {
                    event.target.value = "";
                    navigate("/login");
                    return;
                  }
                  const files = Array.from(event.target.files || []);
                  if (!files.length) return;
                  setUploading(true);
                  try {
                    const urls = await uploadFiles(files, `home/gallery/${uploadAlbumId}`);
                    const currentContent = storedContent || {};
                    const savedAlbums = Array.isArray(currentContent.gallery?.albums) ? currentContent.gallery.albums : [];
                    const baseAlbum = albums.find((album) => album.id === uploadAlbumId) || defaultGalleryAlbums[0];
                    const existing = savedAlbums.find((album) => album.id === uploadAlbumId);
                    const preservedImages = existing?.images?.length ? existing.images : baseAlbum.images;
                    const nextImages = [...preservedImages, ...urls.map((src, index) => ({ id: `${uploadAlbumId}-cloud-${Date.now()}-${index}`, src, alt: `${baseAlbum.title} ${index + 1}` }))].filter((image, index, collection) => {
                      const key = image?.src || image?.url || image?.id;
                      return key && collection.findIndex((candidate) => (candidate?.src || candidate?.url || candidate?.id) === key) === index;
                    });
                    const nextAlbum = {
                      ...baseAlbum,
                      ...(existing || {}),
                      images: nextImages,
                    };
                    await updateHomeContent({ ...currentContent, gallery: { ...(currentContent.gallery || {}), albums: [...savedAlbums.filter((album) => album.id !== uploadAlbumId), nextAlbum] } });
                    toast.success(`${urls.length} image(s) uploaded successfully.`);
                  } catch (error) {
                    toast.error(getUploadErrorMessage(error));
                  } finally {
                    setUploading(false);
                    event.target.value = "";
                  }
                }} />
              </label>
            </div>
            {isAdmin && selectedSavedAlbum?.images?.length ? (
              <div className="mt-3 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3 sm:grid-cols-4 lg:grid-cols-8">
                {selectedSavedAlbum.images.map((image) => (
                  <div key={image.id || image.src} className="group relative overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                    <img src={image.src} alt={image.alt || "Uploaded gallery image"} className="aspect-square w-full object-cover" />
                    <button type="button" onClick={() => removeUploadedImage(image)} className="absolute inset-x-1 bottom-1 rounded bg-rose-600/95 px-1 py-1 text-[10px] font-bold uppercase text-white opacity-0 transition group-hover:opacity-100">Delete</button>
                  </div>
                ))}
              </div>
            ) : isAdmin ? (
              <p className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-500">No uploaded database images in this album yet. Default static images remain protected.</p>
            ) : null}
          </div>
        </section>
      )}

      {!isGalleryPage && (
        <section className="overflow-hidden bg-[#10130f] px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="mb-3 text-xs font-black uppercase tracking-[0.32em] text-green-300">
                  {homeContent?.eyebrow || "North South Visual Diary"}
                </p>
                <h2 className="max-w-4xl text-3xl font-black uppercase leading-tight text-white md:text-5xl">
                  {homeContent?.title || "Company stories in motion"}
                </h2>
              </div>
              <Link
                to="/gallery"
                className="inline-flex w-fit items-center justify-center bg-white px-6 py-4 text-xs font-black uppercase tracking-[0.2em] text-gray-950 shadow-lg shadow-black/25 transition hover:bg-green-500 hover:text-white"
              >
                {homeContent?.buttonLabel || "View Albums"}
              </Link>
            </div>

            <div className="relative grid gap-6 lg:grid-cols-[0.86fr_1.14fr]">
              <div className="relative z-10 flex flex-col justify-between border border-white/10 bg-white/[0.06] p-6 backdrop-blur md:p-8">
                <div>
                  <div className="mb-8 flex h-14 w-14 items-center justify-center border border-green-300/40 text-green-200">
                    <FiCamera size={22} />
                  </div>
                  <p className="text-xs font-black uppercase tracking-[0.28em] text-green-200">
                    {activeHomeSlide.album}
                  </p>
                  <h3 className="mt-4 text-4xl font-black uppercase leading-none md:text-6xl">
                    {activeHomeSlide.title}
                  </h3>
                  <p className="mt-5 max-w-md text-sm leading-7 text-white/68">
                    {homeContent?.description || "Explore our corporate activities, press coverage, and event memories through a refined album experience."}
                  </p>
                </div>

                <div className="mt-10">
                  <div className="mb-5 h-px w-full bg-white/10">
                    <div
                      className="h-px bg-green-300 transition-all duration-500"
                      style={{
                        width: `${((homeSlideIndex + 1) / homeSlides.length) * 100}%`,
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-[0.22em] text-white/55">
                      {String(homeSlideIndex + 1).padStart(2, "0")} / {String(homeSlides.length).padStart(2, "0")}
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        aria-label="Previous gallery image"
                        onClick={() =>
                          setHomeSlideIndex((current) =>
                            current === 0 ? homeSlides.length - 1 : current - 1
                          )
                        }
                        className="flex h-11 w-11 items-center justify-center border border-white/20 text-white transition hover:border-green-300 hover:bg-green-300 hover:text-gray-950"
                      >
                        <FiArrowLeft />
                      </button>
                      <button
                        type="button"
                        aria-label="Next gallery image"
                        onClick={() =>
                          setHomeSlideIndex((current) => (current + 1) % homeSlides.length)
                        }
                        className="flex h-11 w-11 items-center justify-center border border-white/20 text-white transition hover:border-green-300 hover:bg-green-300 hover:text-gray-950"
                      >
                        <FiArrowRight />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <Link
                to="/gallery"
                className="group relative min-h-[530px] overflow-hidden bg-gray-950 shadow-2xl shadow-black/35 md:min-h-[660px]"
              >
                {homeSlides.map((image, index) => (
                  <img
                    key={image.id}
                    src={image.src}
                    alt={image.alt}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ${
                      index === homeSlideIndex
                        ? "scale-100 opacity-100"
                        : "scale-105 opacity-0"
                    }`}
                  />
                ))}
                <span className="absolute inset-0 bg-linear-to-t from-black/85 via-black/18 to-transparent" />
                <span className="absolute inset-y-0 left-0 w-1/2 bg-linear-to-r from-black/65 to-transparent" />
                <div className="absolute left-5 top-5 border border-white/20 bg-black/25 px-4 py-3 text-xs font-black uppercase tracking-[0.24em] text-white backdrop-blur-md">
                  {homeContent?.badge || "Auto Changing Gallery"}
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                  <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                    <div>
                      <p className="text-xs font-black uppercase tracking-[0.28em] text-green-200">
                        {homeContent?.openEyebrow || "Tap to open full album"}
                      </p>
                      <h4 className="mt-3 max-w-2xl text-3xl font-black uppercase leading-none text-white md:text-5xl">
                        {homeContent?.openTitle || "North South Gallery"}
                      </h4>
                    </div>
                    <span className="inline-flex w-fit items-center gap-2 bg-white px-5 py-3 text-xs font-black uppercase tracking-[0.18em] text-gray-950 transition group-hover:bg-green-400">
                      {homeContent?.exploreLabel || "Explore"}
                      <FiArrowRight />
                    </span>
                  </div>
                </div>

                <div className="absolute right-5 top-1/2 hidden w-28 -translate-y-1/2 flex-col gap-3 lg:flex">
                  {[1, 2, 3].map((offset) => {
                    const index = (homeSlideIndex + offset) % homeSlides.length;
                    return (
                      <button
                        key={homeSlides[index].id}
                        type="button"
                        onClick={(event) => {
                          event.preventDefault();
                          setHomeSlideIndex(index);
                        }}
                        className="h-24 overflow-hidden border border-white/25 bg-white/10 p-1 backdrop-blur transition hover:border-green-300"
                      >
                        <img
                          src={homeSlides[index].src}
                          alt={homeSlides[index].alt}
                          className="h-full w-full object-cover"
                          loading="lazy"
                          decoding="async"
                        />
                      </button>
                    );
                  })}
                </div>
              </Link>

              <div className="lg:col-span-2 grid gap-4 pt-2 md:grid-cols-2">
                {albums.map((album, index) => {
                  const AlbumCard = album.externalUrl ? "a" : Link;
                  const albumLinkProps = album.externalUrl
                    ? { href: album.externalUrl, target: "_blank", rel: "noopener noreferrer" }
                    : { to: "/gallery" };

                  return (
                  <AlbumCard
                    key={album.id}
                    {...albumLinkProps}
                    className="group grid overflow-hidden border border-white/10 bg-white/[0.07] text-white backdrop-blur transition hover:-translate-y-1 hover:border-green-300 hover:bg-white hover:text-gray-950 sm:grid-cols-[156px_1fr]"
                  >
                    <div className="relative h-44 overflow-hidden sm:h-full">
                      <img
                        src={album.images[index + 1]?.src || album.images[0].src}
                        alt={album.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="absolute inset-0 bg-black/15 group-hover:bg-black/0" />
                    </div>
                    <div className="flex min-h-44 flex-col justify-center p-6">
                      <p className="text-xs font-black uppercase tracking-[0.22em] text-green-300 group-hover:text-green-700">
                        {album.images.length} Photos Album
                      </p>
                      <h4 className="mt-3 text-xl font-black uppercase leading-tight md:text-2xl">
                        {album.title}
                      </h4>
                      <p className="mt-3 line-clamp-2 text-sm leading-6 text-white/62 group-hover:text-gray-600">
                        {album.description}
                      </p>
                      <span className="mt-5 inline-flex w-fit items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-white/80 group-hover:text-green-800">
                        {homeContent?.albumLabel || "Open Gallery"}
                        <FiArrowRight />
                      </span>
                    </div>
                  </AlbumCard>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {isGalleryPage && (
      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
        <div className="mb-5 grid gap-2 md:grid-cols-3 lg:gap-4">
          {albums.map((album) => {
            const AlbumButton = album.externalUrl ? "a" : "button";
            const albumButtonProps = album.externalUrl
              ? { href: album.externalUrl, target: "_blank", rel: "noopener noreferrer" }
              : {
                  type: "button",
                  onClick: () => {
                    setActiveAlbumId(album.id);
                    setSelectedIndex(null);
                    requestAnimationFrame(() => {
                      albumHeading.current?.focus({ preventScroll: true });
                      albumHeading.current?.scrollIntoView({
                        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
                        block: "start",
                      });
                    });
                  },
                };

            return (
            <AlbumButton
              key={album.id}
              {...albumButtonProps}
              className={`group cursor-pointer overflow-hidden rounded-xl border bg-white text-left shadow-sm transition-all duration-300 motion-safe:hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 ${
                activeAlbumId === album.id
                  ? "border-green-700 shadow-xl shadow-green-900/10"
                  : "border-gray-200 hover:border-green-400 hover:shadow-lg"
              }`}
            >
              <div className="flex items-center gap-3 p-2">
                <img src={album.images[0].src} alt="" className="size-16 shrink-0 rounded-lg object-cover lg:size-20" />
                <div className="min-w-0 flex-1 pr-1">
                  <h2 className="text-sm font-semibold leading-tight text-gray-950 lg:text-base">
                    {album.title}
                  </h2>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-1 text-[11px] font-semibold">
                    <span className="inline-flex items-center gap-1 uppercase tracking-wide text-gray-600">
                      <FiGrid aria-hidden="true" />
                      {album.images.length} Photos
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-teal-700 px-2 py-1.5 text-white transition-colors group-hover:bg-teal-900 group-focus-visible:bg-teal-900">
                      View Album
                      <FaHandPointer aria-hidden="true" className="size-4 motion-safe:animate-bounce [animation-duration:1.4s]" />
                    </span>
                  </div>
                </div>
              </div>
            </AlbumButton>
            );
          })}
        </div>

        <div ref={albumHeading} tabIndex={-1} className="mb-4 flex scroll-mt-28 flex-col justify-between gap-4 border-y border-gray-200 py-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-green-700">
              {activeAlbum.label}
            </p>
            <h2 className="mt-2 text-xl font-semibold md:text-2xl">
              {activeAlbum.title}
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-gray-600">
            {activeAlbum.description}
          </p>
        </div>

        <div className="columns-2 gap-2 sm:gap-4 lg:columns-3 xl:columns-4">
          {activeAlbum.images.map((image, index) => (
            <button
              key={image.id}
              onClick={() => openImage(index)}
              className="group relative mb-2 block w-full cursor-zoom-in break-inside-avoid overflow-hidden rounded-xl bg-gray-100 shadow-sm sm:mb-4 ring-1 ring-black/5"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                className={`w-full object-cover transition duration-500 group-hover:scale-105 ${
                  index % 5 === 0 ? "h-52 sm:h-80" : index % 3 === 0 ? "h-44 sm:h-64" : "h-36 sm:h-56"
                }`}
              />
              <span className="absolute inset-0 bg-black/0 transition group-hover:bg-black/35" />
              <span className="absolute bottom-2 right-2 flex size-8 items-center justify-center rounded-full bg-black/50 text-white transition sm:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
                <FiMaximize2 />
              </span>
            </button>
          ))}
        </div>
      </section>
      )}

      {isGalleryPage && (
        <dialog
          ref={preview}
          aria-label="Gallery preview"
          onClose={() => { setSelectedIndex(null); setPreviewAlbum(null); }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") showPrevious();
            if (event.key === "ArrowRight") showNext();
          }}
          className="m-auto h-dvh max-h-none w-full max-w-none bg-transparent text-white backdrop:bg-black/95 open:flex open:flex-col open:items-center open:justify-center"
        >
          <button onClick={closeImage} aria-label="Close gallery preview" className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white/15 hover:bg-teal-700">
            <FiX size={21} />
          </button>
          {selectedImage && (
            <img src={selectedImage.src} alt={selectedImage.alt} className="max-h-[calc(100dvh-160px)] max-w-[96vw] object-contain" />
          )}
          <div className="absolute bottom-4 flex items-center gap-4">
            <button onClick={showPrevious} aria-label="Previous image" className="grid size-11 place-items-center rounded-full bg-white/15 hover:bg-teal-700">
              <FiArrowLeft size={21} />
            </button>
            <span aria-live="polite" className="min-w-20 text-center text-sm tabular-nums">
              {selectedIndex + 1} / {previewAlbum?.images.length}
            </span>
            <button onClick={showNext} aria-label="Next image" className="grid size-11 place-items-center rounded-full bg-white/15 hover:bg-teal-700">
              <FiArrowRight size={21} />
            </button>
          </div>
        </dialog>
      )}
    </>
  );

  return isGalleryPage ? (
    <main className="bg-[#f6f5ef] text-gray-950">{galleryContent}</main>
  ) : (
    galleryContent
  );
};

export default Gallery;
