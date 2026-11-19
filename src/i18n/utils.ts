import { defaultLang, ui, type Lang, languages } from './ui';

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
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
  return `/${lang}/${cleanPath}${cleanPath.length > 0 ? '/' : ''}`;
}

export function getSwitchLanguageUrl(
  currentUrl: URL,
  targetLang: Lang
): string {
  const pathname = currentUrl.pathname;
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) {
    return `/${targetLang}/`;
  }

  // Si le premier segment est une langue connue, on le remplace
  if (segments[0] in languages) {
    segments[0] = targetLang;
  } else {
    segments.unshift(targetLang);
  }

  return `/${segments.join('/')}/`;
}
