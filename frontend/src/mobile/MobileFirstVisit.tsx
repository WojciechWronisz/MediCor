import { useI18n } from '../i18n/I18nContext';
import './MobileFirstVisit.css';

export default function MobileFirstVisit() {
  const { t } = useI18n();

  return (
    <section className="m-section m-section-surface" id="first-visit">
      <div className="m-header">
        <h2>
          {t.firstVisit.title} <span>{t.firstVisit.titleAccent}</span>
        </h2>
        <p>{t.firstVisit.subtitle}</p>
      </div>

      <ul className="m-prep-list">
        {t.firstVisit.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="m-prep-booking">
        <a href={t.firstVisit.bookingHref}>{t.firstVisit.bookingLabel}</a>
      </p>
    </section>
  );
}
