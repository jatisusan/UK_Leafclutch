import { ApiError } from "@/lib/api/errors";
import { cacheLife } from "next/cache";
import {
  getLandingPage as getApiLandingPage,
  getSettings as getApiSettings,
  mapLanding,
  mapSiteSettings,
} from "./mapper";
import type { LandingPage, SiteSettings } from "@/types/content";
import { mockLanding, mockLegalPages, mockSettings } from "./mock";
import {
  getLegalPage as getApiLegalPage,
  getSite as getApiSite,
} from "@/lib/api/public";
import type { LegalPage } from "@/lib/api/types";

export async function getLandingPage(): Promise<LandingPage> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 3600 });

  try {
    return await getApiLandingPage();
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;

    console.warn(
      "Unable to load landing page from the API; using mock content.",
      error,
    );
    return mapLanding(mockLanding);
  }
}

export async function getSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 3600 });

  try {
    const settings = await getApiSettings();
    if (settings) return settings;

    console.warn("Site settings are not published; using mock content.");
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;

    console.warn(
      "Unable to load site settings from the API; using mock content.",
      error,
    );
  }

  return mapSiteSettings(mockSettings);
}

export async function getPublishedLegalPage(
  path: string,
): Promise<LegalPage | null> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 3600 });

  let page: LegalPage | null;

  try {
    const settings = await getApiSite();
    if (!settings) {
      console.warn("Site settings are not published; using mock legal content.");
      return (
        mockLegalPages.find((legalPage) => `/${legalPage.slug}` === path) ?? null
      );
    }

    const legalPage = settings.legal_pages.find(
      (legalPage) => legalPage.path === path,
    );
    if (!legalPage) return null;

    page = await getApiLegalPage(legalPage.key);
    if (page) return page;

    console.warn("Legal page is not published; using mock content.");
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;

    console.warn(
      "Unable to load legal page from the API; using mock content.",
      error,
    );
  }

  return (
    mockLegalPages.find((legalPage) => `/${legalPage.slug}` === path) ?? null
  );
}
