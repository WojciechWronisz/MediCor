import Reveal from './Reveal';
import { useI18n } from '../i18n/I18nContext';
import './FirstVisit.css';

export default function FirstVisit() {
  const { t } = useI18n();

  return (
    <section id="first-visit" className="first-visit">
      <div className="container">
        <Reveal className="section-header">
          <h2>
            {t.firstVisit.title} <span>{t.firstVisit.titleAccent}</span>
          </h2>
          <p>{t.firstVisit.subtitle}</p>
        </Reveal>

        <Reveal>
          <ul className="first-visit-list">
            {t.firstVisit.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="first-visit-booking">
            <a href={t.firstVisit.bookingHref}>{t.firstVisit.bookingLabel}</a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
