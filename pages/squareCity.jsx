import CatchAllPage from "./[[...slug]]";
import { ROUTE_SEO } from "../src/config/seoConfig";

export default function SquareCityPage() {
  return <CatchAllPage seo={ROUTE_SEO["/squareCity"]} canonical="https://northsouthgroup.com/squareCity" />;
}
