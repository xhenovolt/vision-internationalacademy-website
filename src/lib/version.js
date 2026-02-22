/**
 * Vision International Version Configuration
 * Global version variable for Vision International Nursery and Primary School
 */

export const VISION_VERSION = "0.1.05";
// Legacy alias for backwards compatibility
export const HCU_VERSION = VISION_VERSION;

export const VERSION_INFO = {
  version: VISION_VERSION,
  releaseDate: "2025-12-04",
  releaseName: "Vision International School Rebranding",
  features: [
    "Media gallery with photo/video filters",
    "Donation methods and forms",
    "Contact form with info section",
    "Google Maps integration",
    "Social media links",
  ],
};

export function getVersionString() {
  return `v${HCU_VERSION}`;
}

export function getFullVersionInfo() {
  return VERSION_INFO;
}
