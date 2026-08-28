import type { ContentDict, Lang } from '../i18n/translations';

const CACHE_KEY = 'medicor-site-content';
const CACHE_VERSION = 1;
const LANGS: Lang[] = ['pl', 'en', 'ru'];

type SiteContentCache = {
  version: number;
  day: string;
  langs: Record<Lang, ContentDict>;
};

function cacheDayKey() {
  return new Date().toISOString().slice(0, 10);
}

function readCache(): SiteContentCache | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const payload = JSON.parse(raw) as SiteContentCache;
    if (payload.version !== CACHE_VERSION || payload.day !== cacheDayKey()) {
      localStorage.removeItem(CACHE_KEY);
      return null;
    }
    return payload;
  } catch {
    localStorage.removeItem(CACHE_KEY);
    return null;
  }
}

function writeCache(payload: SiteContentCache) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // localStorage unavailable or full — ignore
  }
}

/** Zapisuje całą treść statyczną (PL/EN/RU) — reset raz dziennie. */
export function warmAllContentCache(source: Record<Lang, ContentDict>) {
  writeCache({
    version: CACHE_VERSION,
    day: cacheDayKey(),
    langs: {
      pl: source.pl,
      en: source.en,
      ru: source.ru,
    },
  });
}

/** Treść dla wybranego języka z cache lub null po wygaśnięciu. */
export function getCachedContent(lang: Lang): ContentDict | null {
  const payload = readCache();
  return payload?.langs[lang] ?? null;
}

/** Inicjalizacja cache przy starcie aplikacji. */
export function initContentCache(source: Record<Lang, ContentDict>) {
  warmAllContentCache(source);

  if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
    window.requestIdleCallback(() => {
      for (const lang of LANGS) {
        getCachedContent(lang);
      }
    });
  }
}

export function isContentCacheReady() {
  const payload = readCache();
  if (!payload) return false;
  return LANGS.every((lang) => Boolean(payload.langs[lang]));
}
