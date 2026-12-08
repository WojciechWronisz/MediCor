import { useState } from 'react';

const MAP_SRC =
  'https://maps.google.com/maps?q=ul.+Traugutta+7,+11-400+K%C4%99trzyn&z=16&output=embed';

type Props = {
  className: string;
};

export default function ClinicMap({ className }: Props) {
  const [show, setShow] = useState(false);

  return (
    <div className={className}>
      {show ? (
        <iframe
          title="Mapa – ul. Traugutta 7, 11-400 Kętrzyn"
          src={MAP_SRC}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <button type="button" className="map-consent" onClick={() => setShow(true)}>
          <strong>Pokaż mapę Google</strong>
          <span>ul. Traugutta 7, 11-400 Kętrzyn. Mapa ładuje się dopiero po kliknięciu.</span>
        </button>
      )}
    </div>
  );
}
