import { getRequestConfig } from 'next-intl/server';
import { Locale, locales, defaultLocale } from './i18n.config';

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = (await requestLocale) as string;

  // Validate locale is one of the allowed values
  const validatedLocale: Locale = locales.includes(locale as Locale) ? (locale as Locale) : defaultLocale;

  return {
    locale: validatedLocale, // now correctly typed as Locale
    messages: (await import(`../messages/${validatedLocale}.json`)).default,
  };
});

