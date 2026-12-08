import { useEffect, useState } from 'react';

export function readInfoPage(): string | null {
  const hash = window.location.hash;
  if (hash === '#/info') return 'index';
  if (hash.startsWith('#/info/')) return hash.slice('#/info/'.length) || 'index';
  return null;
}

export function useInfoPage() {
  const [pageId, setPageId] = useState<string | null>(() =>
    typeof window === 'undefined' ? null : readInfoPage(),
  );

  useEffect(() => {
    const sync = () => setPageId(readInfoPage());
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  return pageId;
}
