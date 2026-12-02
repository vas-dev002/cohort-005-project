import { db } from "~/db";
import { getLandingPage, type Db } from "./lib/landing-page";

export type {
  CatalogueStats,
  FeaturedCourse,
  LandingPage,
} from "./lib/landing-page";

/**
 * The landing page's data bound to a database. The app uses `landingPage`,
 * which reads the app database; tests build their own against a test
 * database.
 */
export function createLandingPage(database: Db) {
  return {
    /**
     * The three newest published courses, each with its lesson count, and
     * the size of the published catalogue: courses, lessons, instructors and
     * categories. Drafts and archived courses count nowhere.
     */
    get() {
      return getLandingPage(database);
    },
  };
}

// Pure so a route importing this only for its loader doesn't pull the
// database into the client bundle (see `~/db`).
export const landingPage = /* @__PURE__ */ createLandingPage(db);
