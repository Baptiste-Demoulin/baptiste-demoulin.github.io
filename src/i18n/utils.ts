import { defaultLang, ui, type Lang, languages } from './ui';
import { siteConfig } from '../data/siteConfig';

function getNormalizedBase(): string {
  return import.meta.env.BASE_URL.replace(/\/+$/, '');
}

export function withBase(path: string): string {
  const base = getNormalizedBase();
  const clean = path.replace(/^\/+/, '');
  return clean ? `${base}/${clean}` : `${base || ''}/`;
}

function stripBase(pathname: string): string {
  const base = getNormalizedBase();
  if (base && (pathname === base || pathname.startsWith(`${base}/`))) {
    return pathname.slice(base.length) || '/';
  }
  return pathname;
}

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = stripBase(url.pathname).split('/');
  if (lang in languages) {
    return lang as Lang;
  }
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return ui[lang]?.[key] ?? ui[defaultLang][key] ?? key;
  };
}

export function getLocalizedPath(path: string, lang: Lang): string {
  // Supprime un éventuel préfixe de langue existant
  const segments = path.split('/').filter(Boolean);
  if (segments.length > 0 && segments[0] in languages) {
    segments.shift();
  }
  const cleanPath = segments.join('/');
  const localized = `${lang}/${cleanPath}${cleanPath.length > 0 ? '/' : ''}`;
  return withBase(localized);
}

export function getSwitchLanguageUrl(
  currentUrl: URL,
  targetLang: Lang
): string {
  const pathname = stripBase(currentUrl.pathname);
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) {
    return withBase(`${targetLang}/`);
  }

  // Si le premier segment est une langue connue, on le remplace
  if (segments[0] in languages) {
    segments[0] = targetLang;
  } else {
    segments.unshift(targetLang);
  }

  return withBase(`${segments.join('/')}/`);
}

export function getCvPath(lang: Lang): string {
  const rawPath = lang === 'fr' ? siteConfig.cv.fr.path : siteConfig.cv.en.path;
  return withBase(rawPath);
}
