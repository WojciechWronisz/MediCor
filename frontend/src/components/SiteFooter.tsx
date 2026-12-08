import { useI18n } from '../i18n/I18nContext';
import { useTheme } from '../theme/ThemeContext';
import { INFO_LINKS, infoHref } from '../info/pages';

export default function SiteFooter() {
  const { t } = useI18n();
  const { theme } = useTheme();
  const logoSrc = theme === 'dark' ? '/medicor-logo-dark.png' : '/medicor-logo.png';

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <img src={logoSrc} alt="MediCor" className="footer-logo" />
        <div className="footer-copy">
          <p>&copy; 2026 {t.footer.rights}</p>
          <p className="footer-address">ul. Traugutta 7, 11-400 Kętrzyn</p>
          <p className="footer-contact">
            Tel. <a href="tel:+48897522703">89 752 27 03</a>
            {' · '}
            E-mail: <a href={`mailto:${t.footer.emailSoon}`}>{t.footer.emailSoon}</a>
          </p>
          <nav className="footer-links" aria-label="Informacje dla pacjenta">
            {INFO_LINKS.map((item) => (
              <a key={item.id} href={infoHref(item.id)}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
