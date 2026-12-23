import { titanicBayMedia } from "../project/projectMedia";
import ConcernLogo, { getOfficialConcern } from "../../components/ConcernLogo";
import { useEffect, useState } from "react";
import Spinner from "../../components/Spinner";
import NotFound from "../../components/NotFound";
import NirapadValleyLuxury from "./NirapadValleyLuxury";
import FoundationLuxury from "./FoundationLuxury";
import ConstructionLuxury from "./ConstructionLuxury";
import MayalokResortLuxury from "./MayalokResortLuxury";
import ConcernLuxuryPage from "./ConcernLuxuryPage";
import { DUPLEX_HOME_SLUG, concernArtwork, getDefaultConcern, hasDefaultConcern } from "./defaultConcernData";
import { useConcernStore } from "../../store/concern/concernStore";
import { slugify } from "../../utils/entity";

const normalizeConcernSlug = (value = "") => {
  const decoded = decodeURIComponent(String(value || "").trim());
  return slugify(decoded);
};

const DynamicConcernPage = ({ slug }) => {
  const normalizedSlug = normalizeConcernSlug(slug);
  const lookupSlug = normalizedSlug === "northsouthduplexhome"
    ? DUPLEX_HOME_SLUG
    : normalizedSlug;
  const defaultSlug = lookupSlug || slug;
  const [resolved, setResolved] = useState({
    key: defaultSlug,
    data: null,
    isResolving: true,
    notFound: false,
  });
  const { loadConcernBySlug } = useConcernStore();

  useEffect(() => {
    let mounted = true;
    const fallbackConcern = getDefaultConcern(defaultSlug);

    loadConcernBySlug(lookupSlug === DUPLEX_HOME_SLUG ? lookupSlug : slug || lookupSlug)
      .then((concern) => {
        if (!mounted) return;
        if (concern?.isPublished === false) {
          setResolved({
            key: defaultSlug,
            data: null,
            isResolving: false,
            notFound: true,
          });
          return;
        }
        setResolved({
          key: defaultSlug,
          data: { ...(fallbackConcern || {}), ...concern },
          isResolving: false,
          notFound: false,
        });
      })
      .catch(() => {
        if (!mounted) return;
        if (hasDefaultConcern(defaultSlug)) {
          setResolved({
            key: defaultSlug,
            data: fallbackConcern,
            isResolving: false,
            notFound: false,
          });
        } else {
          setResolved({
            key: defaultSlug,
            data: null,
            isResolving: false,
            notFound: true,
          });
        }
      });

    return () => {
      mounted = false;
    };
  }, [defaultSlug, loadConcernBySlug, lookupSlug, slug]);

  if (resolved.key !== defaultSlug || resolved.isResolving) return <Spinner />;
  if (resolved.notFound || !resolved.data) return <NotFound />;

  const prependArtwork = (src) => ({
    ...resolved.data,
    heroSliderImages: [src, ...(resolved.data.heroSliderImages || [])],
  });

  if (["northsouth-farms-ltd", DUPLEX_HOME_SLUG, "concept-details"].includes(defaultSlug)) {
    const artworkSlug = defaultSlug === "concept-details" ? DUPLEX_HOME_SLUG : defaultSlug;
    const props = prependArtwork(concernArtwork[artworkSlug]);
    if (defaultSlug !== DUPLEX_HOME_SLUG) return <ConcernLuxuryPage {...props} />;
    return (
      <ConcernLuxuryPage
        {...props}
        duplexBackdrop
        heroSliderImages={[props.heroImage, "/images/duplex/homes.webp", ...(resolved.data.heroSliderImages || [])]}
        aboutParagraphs={props.aboutParagraphs?.filter(text => !/^Admin can now/i.test(text)).slice(0, 2)}
        statementEyebrow="North South Duplex Home"
        statementTitle="A view of the neighbourhood"
      />
    );
  }

  if (defaultSlug === "titanic-bay-hotel-resort-ltd") {
    return <ConcernLuxuryPage {...resolved.data} {...titanicBayMedia} curatedMedia />;
  }

  if (defaultSlug === "adin-hidden-eye") {
    const concern = getOfficialConcern(defaultSlug);
    return (
      <main className="mx-auto flex min-h-[60svh] max-w-3xl flex-col items-center justify-center gap-4 px-6 pb-16 pt-32 text-center text-slate-950 [--concern-mark-size:156px]">
        <ConcernLogo concern={concern} alt="" />
        <h1 className="text-3xl font-semibold sm:text-4xl">{resolved.data.title}</h1>
        <p className="text-base text-slate-600">{resolved.data.subtitle}</p>
      </main>
    );
  }

  return (
    <div className="opacity-100 transition-opacity">
      {defaultSlug === "purbachal-nirapad-valley" || /nirapad.*valle/i.test(`${defaultSlug} ${resolved.data.title}`)
        ? <NirapadValleyLuxury {...prependArtwork(concernArtwork["purbachal-nirapad-valley"])} />
        : defaultSlug === "northsouth-foundation" || /humanityaidfoundation|northsouth.*foundation/i.test(`${defaultSlug} ${resolved.data.title}`)
          ? <FoundationLuxury {...resolved.data} />
          : /mayalok.?resort/i.test(`${defaultSlug} ${resolved.data.title}`)
            ? <MayalokResortLuxury {...resolved.data} />
            : /north.?south.?building.?construction/i.test(`${defaultSlug} ${resolved.data.title}`)
            ? <ConstructionLuxury {...resolved.data} />
            : /northsouth.?farms|northsouth.?garments|north.?south.?duplex|north.?south.?consortium/i.test(`${defaultSlug} ${resolved.data.title}`)
            ? <ConcernLuxuryPage {...resolved.data} />
            : <ConcernLuxuryPage {...resolved.data} />}
    </div>
  );
};

export default DynamicConcernPage;
