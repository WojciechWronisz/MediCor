export const INFO_LINKS = [
  { id: 'dane', label: 'Dane podmiotu' },
  { id: 'zakres', label: 'Zakres świadczeń' },
  { id: 'prawa', label: 'Prawa pacjenta' },
  { id: 'rodo', label: 'RODO' },
  { id: 'cookies', label: 'Polityka cookies' },
  { id: 'dostepnosc', label: 'Dostępność strony' },
  { id: 'rejestracja', label: 'Rejestracja i bezpieczeństwo' },
] as const;

export type InfoPageId = (typeof INFO_LINKS)[number]['id'];

export function infoHref(id: InfoPageId | 'index') {
  return id === 'index' ? '#/info' : `#/info/${id}`;
}

export function InfoArticle({ id }: { id: InfoPageId }) {
  switch (id) {
    case 'dane':
      return (
        <>
          <h1>Dane podmiotu</h1>
          <p>
            <strong>Niepubliczny Zakład Opieki Zdrowotnej MEDICOR Krzysztof Wronisz</strong>
            <br />
            ul. Romualda Traugutta 7, 11-400 Kętrzyn
          </p>
          <ul>
            <li>NIP: 7421024929</li>
            <li>REGON: 510371931</li>
            <li>Numer księgi rejestrowej: 20911</li>
            <li>
              Telefon: <a href="tel:+48897522703">89 752 27 03</a>
            </li>
            <li>
              E-mail: <a href="mailto:medicor2800845@wp.pl">medicor2800845@wp.pl</a>
            </li>
            <li>Lekarz: lek. spec. Krzysztof Wronisz, internista, kardiolog</li>
          </ul>
        </>
      );
    case 'zakres':
      return (
        <>
          <h1>Zakres świadczeń</h1>
          <p>Poradnia udziela świadczeń z zakresu kardiologii:</p>
          <ul>
            <li>konsultacja kardiologiczna,</li>
            <li>badanie echokardiograficzne,</li>
            <li>próba wysiłkowa EKG,</li>
            <li>Holter EKG i Holter ciśnieniowy (RR),</li>
            <li>EKG spoczynkowe,</li>
            <li>zaświadczenia i orzeczenia.</li>
          </ul>
        </>
      );
    case 'prawa':
      return (
        <>
          <h1>Prawa pacjenta</h1>
          <p>
            Prawa pacjenta wynikają z ustawy o prawach pacjenta i Rzeczniku Praw Pacjenta. W
            poradni przysługuje w szczególności:
          </p>
          <ul>
            <li>prawo do świadczeń zdrowotnych odpowiadających stanowi zdrowia,</li>
            <li>prawo do informacji o stanie zdrowia i proponowanym leczeniu,</li>
            <li>prawo do wyrażenia zgody na świadczenie albo do jej odmowy,</li>
            <li>prawo do tajemnicy informacji związanych z leczeniem,</li>
            <li>prawo do poszanowania intymności i godności,</li>
            <li>prawo do dokumentacji medycznej,</li>
            <li>prawo do zgłoszenia sprzeciwu wobec opinii albo orzeczenia lekarza.</li>
          </ul>
          <p>
            Skargę można złożyć do{' '}
            <a href="https://www.gov.pl/web/rpp" target="_blank" rel="noreferrer">
              Rzecznika Praw Pacjenta
            </a>
            .
          </p>
        </>
      );
    case 'rodo':
      return (
        <>
          <h1>RODO</h1>
          <p>
            Administratorem danych jest Niepubliczny Zakład Opieki Zdrowotnej MEDICOR Krzysztof
            Wronisz, ul. Romualda Traugutta 7, 11-400 Kętrzyn, e-mail medicor2800845@wp.pl, tel. 89
            752 27 03. Nie wyznaczono odrębnego inspektora ochrony danych.
          </p>
          <ul>
            <li>
              Dane medyczne przetwarzamy, aby udzielić świadczenia zdrowotnego. Podstawą jest art.
              9 ust. 2 lit. h RODO oraz przepisy o działalności leczniczej i dokumentacji medycznej.
            </li>
            <li>
              Dokumentację medyczną przechowujemy przez okres wymagany ustawą o prawach pacjenta,
              co do zasady 20 lat.
            </li>
            <li>
              Ta strona nie zbiera PESEL-u ani opisu stanu zdrowia. Wiadomość e-mail nie zastępuje
              dokumentacji medycznej.
            </li>
            <li>
              Przysługuje prawo dostępu do danych, sprostowania, ograniczenia przetwarzania,
              sprzeciwu oraz skargi do Prezesa UODO. Prawo do usunięcia dokumentacji medycznej
              jest ograniczone, gdy ustawa nakazuje jej przechowywanie.
            </li>
          </ul>
          <p>
            Skarga:{' '}
            <a href="https://uodo.gov.pl/" target="_blank" rel="noreferrer">
              uodo.gov.pl
            </a>
            .
          </p>
        </>
      );
    case 'cookies':
      return (
        <>
          <h1>Polityka cookies</h1>
          <ul>
            <li>
              Strona nie zakłada własnych plików cookies do reklamy ani do zapisu wizyty. Wybrany
              motyw i język są trzymane lokalnie w przeglądarce i nie wychodzą na serwer poradni.
            </li>
            <li>
              Czcionki są pobierane z Google Fonts. Mapa Google ładuje się dopiero po kliknięciu
              „Pokaż mapę”.
            </li>
          </ul>
        </>
      );
    case 'dostepnosc':
      return (
        <>
          <h1>Dostępność strony</h1>
          <p>
            Deklarację dostępności muszą publikować podmioty publiczne, na podstawie ustawy o
            dostępności cyfrowej stron internetowych i aplikacji mobilnych podmiotów publicznych.
            MediCor jest niepublicznym zakładem opieki zdrowotnej, więc tej deklaracji nie składa.
          </p>
          <p>
            Od 28 czerwca 2025 część usług oferowanych konsumentom przez internet podlega nowym
            wymaganiom dostępności (ustawa o zapewnianiu spełniania wymagań dostępności niektórych
            produktów i usług). Ta strona nie sprzedaje wizyt.
          </p>
          <p>
            Na tej stronie można zmienić język i motyw jasny albo ciemny, treść jest w nagłówkach,
            a mapa nie włącza się bez decyzji użytkownika. Nie składamy oświadczenia o pełnej
            zgodności z WCAG.
          </p>
        </>
      );
    case 'rejestracja':
      return (
        <>
          <h1>Rejestracja i bezpieczeństwo strony</h1>
          <ul>
            <li>
              Wizyta na NFZ: rejestracja telefoniczna, osobista albo przez e-rejestrację w{' '}
              <a href="https://pacjent.gov.pl/" target="_blank" rel="noreferrer">
                IKP (Internetowe Konto Pacjenta)
              </a>
              . Wymagane jest skierowanie.
            </li>
            <li>
              Wizyta prywatna: rejestracja telefoniczna (
              <a href="tel:+48897522703">89 752 27 03</a>) albo osobista. Skierowanie nie jest
              wymagane.
            </li>
            <li>
              Opublikowana strona działa po HTTPS. Nie wysyłaj PESEL-u ani szczegółów o zdrowiu
              e-mailem.
            </li>
          </ul>
        </>
      );
  }
}
