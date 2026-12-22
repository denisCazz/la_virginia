import { getRelativeLocaleUrl } from 'astro:i18n';
import { copy } from './copy';
import { extra } from './extra';
import { shop } from './shop';

export const locales = ['it', 'en', 'fr'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'it';

export const languageLabels: Record<Lang, string> = {
  it: 'Italiano',
  en: 'English',
  fr: 'Français',
};

export function isLang(value: string | undefined): value is Lang {
  return value === 'it' || value === 'en' || value === 'fr';
}

export function getLang(locale: string | undefined): Lang {
  return isLang(locale) ? locale : defaultLang;
}

export function localePath(lang: Lang, path = '/') {
  const [withoutHash, hash] = path.split('#');
  const [pathname, query] = withoutHash.split('?');
  const clean = !pathname || pathname === '/' ? '' : pathname.replace(/^\//, '');
  const url = getRelativeLocaleUrl(lang, clean);
  return `${url}${query ? `?${query}` : ''}${hash ? `#${hash}` : ''}`;
}

export function switchLocalePath(pathname: string, current: Lang, target: Lang) {
  let rest = pathname;
  if (current !== defaultLang) {
    const prefix = `/${current}`;
    if (rest === prefix || rest === `${prefix}/`) rest = '/';
    else if (rest.startsWith(`${prefix}/`)) rest = rest.slice(prefix.length);
  }
  return localePath(target, rest || '/');
}

export function useI18n(locale: string | undefined) {
  const lang = getLang(locale);
  return {
    lang,
    t: { ...copy[lang], ...extra[lang], shop: shop[lang] },
    href: (path = '/') => localePath(lang, path),
  };
}
