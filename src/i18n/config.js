/**
 * Internationalization Configuration
 * Supports English, Arabic, and Turkish
 */

export const defaultLocale = "en";

export const locales = ["en", "ar", "tr"];

export const localeNames = {
  en: "English",
  ar: "العربية",
  tr: "Türkçe",
};

export const localeDirections = {
  en: "ltr",
  ar: "rtl",
  tr: "ltr",
};

/**
 * Get locale direction
 */
export function getLocaleDirection(locale) {
  return localeDirections[locale] || "ltr";
}

/**
 * Get locale name
 */
export function getLocaleName(locale) {
  return localeNames[locale] || locale;
}
