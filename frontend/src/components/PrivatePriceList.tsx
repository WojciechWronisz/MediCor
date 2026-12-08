import { useEffect, useState } from 'react';
import { useI18n } from '../i18n/I18nContext';
import './PrivatePriceList.css';

const PRICES = [
  { service: 'Porada', price: '200,00 zł' },
  { service: 'Porada – powtórzenie leków', price: '50,00 zł' },
  { service: 'Badanie echokardiograficzne', price: '300,00 zł' },
  { service: 'Próba wysiłkowa EKG', price: '300,00 zł' },
  { service: 'Holter EKG z opisem i omówieniem', price: '350,00 zł' },
  { service: 'Holter RR z opisem i omówieniem', price: '300,00 zł' },
  { service: 'Zaświadczenie – orzeczenie', price: '100,00 zł' },
  { service: 'EKG spoczynkowe (bez opisu)', price: '70,00 zł' },
  { service: 'EKG spoczynkowe z opisem', price: '100,00 zł' },
  { service: 'Porada + echo', price: '350,00 zł' },
  { service: 'Porada + próba wysiłkowa EKG', price: '350,00 zł' },
];

export default function PrivatePriceList() {
  const { t } = useI18n();
  const [open, setOpen] = useState(() =>
    typeof window !== 'undefined' && window.location.hash === '#cennik-prywatny',
  );

  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === '#cennik-prywatny') setOpen(true);
    };
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);

  const toggle = () => {
    setOpen((current) => {
      const next = !current;
      const nextHash = next ? '#cennik-prywatny' : '#services';
      if (window.location.hash !== nextHash) {
        history.replaceState(null, '', nextHash);
      }
      return next;
    });
  };

  return (
    <div className={`private-prices ${open ? 'is-open' : ''}`} id="cennik-prywatny">
      <button
        type="button"
        className="private-prices-toggle"
        aria-expanded={open}
        aria-controls="cennik-prywatny-panel"
        onClick={toggle}
      >
        <span className="private-prices-badge">{t.services.privateBadge}</span>
        <span className="private-prices-copy">
          <strong>{t.services.privateTitle}</strong>
          <span>lek. Krzysztof Wronisz</span>
        </span>
        <span className="private-prices-action">
          {open ? t.services.privateHide : t.services.privateShow}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6 9l6 6 6-6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      <div className="private-prices-panel" id="cennik-prywatny-panel">
        <div className="private-prices-panel-inner">
          <ul className="private-prices-list">
            {PRICES.map((row, index) => (
              <li key={row.service} style={{ ['--i' as string]: index }}>
                <span>{row.service}</span>
                <strong>{row.price}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
