import CatchAllPage from "./[[...slug]]";
import { ROUTE_SEO } from "../src/config/seoConfig";

export default function GreenCityPage() {
  return <CatchAllPage seo={ROUTE_SEO["/greenCity"]} canonical="https://northsouthgroup.com/greenCity" />;
}
