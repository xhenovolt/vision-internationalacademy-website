/**
 * CMS Configuration
 * Configure your headless CMS connection here
 */

// CMS Provider: Choose one (Strapi, Contentful, Sanity, etc.)
export const CMS_PROVIDER = process.env.NEXT_PUBLIC_CMS_PROVIDER || "strapi";

// API Configuration
export const CMS_CONFIG = {
  strapi: {
    apiUrl: process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337/api",
    apiToken: process.env.STRAPI_API_TOKEN,
  },
  contentful: {
    spaceId: process.env.CONTENTFUL_SPACE_ID,
    accessToken: process.env.CONTENTFUL_ACCESS_TOKEN,
    environment: process.env.CONTENTFUL_ENVIRONMENT || "master",
  },
  sanity: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
    apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01",
  },
};

// Get current CMS config
export function getCMSConfig() {
  return CMS_CONFIG[CMS_PROVIDER] || CMS_CONFIG.strapi;
}

// Content Type Mappings
export const CONTENT_TYPE_MAPPINGS = {
  programs: "programs",
  events: "events",
  stories: "stories",
  media: "media-library",
  huffaadh: "huffaadh",
  donations: "donation-campaigns",
  partners: "partners",
  "team-members": "team-members",
  pages: "pages",
};
