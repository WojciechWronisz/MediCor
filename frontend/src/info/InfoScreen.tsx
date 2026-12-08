import { useEffect, useLayoutEffect } from 'react';
import Navbar from '../components/Navbar';
import PhoneCta from '../components/PhoneCta';
import MobileNavbar from '../mobile/MobileNavbar';
import MobileFooter from '../mobile/MobileFooter';
import SiteFooter from '../components/SiteFooter';
import { INFO_LINKS, InfoArticle, infoHref, type InfoPageId } from './pages';
import './InfoScreen.css';

function isInfoPageId(id: string): id is InfoPageId {
  return INFO_LINKS.some((item) => item.id === id);
}

export default function InfoScreen({ pageId, mobile }: { pageId: string; mobile: boolean }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pageId]);

  useLayoutEffect(() => {
    if (pageId === 'cennik') window.location.hash = '#cennik-prywatny';
  }, [pageId]);

  const known = isInfoPageId(pageId);

  return (
    <div className={mobile ? 'm-app' : 'app'}>
      {mobile ? <MobileNavbar /> : <Navbar />}
      <main className="info-page">
        <div className="info-wrap">
          <a className="info-back" href="#home">
            Strona główna
          </a>
          {known ? (
            <article className="info-article">
              <InfoArticle id={pageId} />
            </article>
          ) : (
            <article className="info-article">
              <h1>Informacje dla pacjenta</h1>
              <ul className="info-index">
                {INFO_LINKS.map((item) => (
                  <li key={item.id}>
                    <a href={infoHref(item.id)}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </article>
          )}
        </div>
      </main>
      {mobile ? <MobileFooter /> : <SiteFooter />}
      <PhoneCta />
    </div>
  );
}
