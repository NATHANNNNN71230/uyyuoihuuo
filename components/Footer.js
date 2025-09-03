import styles from '../styles/Footer.module.css';
import { useEffect, useState } from 'react';

/**
 * Simple footer component for the Epione site.  It displays legal
 * information, links to external services (Instagram, Doctolib), and
 * a copyright notice.  Colours are drawn from the client’s palette.
 */
export default function Footer() {
  const [year, setYear] = useState(null);
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return (
    <footer className={styles.footer}>
      <div className={styles.columns}>
        <div className={styles.column}>
          <h4>Mentions légales</h4>
          <p>
            Ce site est édité par le Cabinet Épione.  Les informations
            fournies ici ne constituent pas un avis médical personnalisé.
          </p>
        </div>
        <div className={styles.column}>
          <h4>Réseaux</h4>
          <ul>
            <li>
              <a
                href="https://www.instagram.com/dr_elodie_martle/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://www.doctolib.fr/medecin-generaliste/marmande/elodie-martle"
                target="_blank"
                rel="noopener noreferrer"
              >
                Doctolib
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className={styles.bottomBar}>
        &copy; {year} Dr Élodie Martlé. Tous droits réservés.
      </div>
    </footer>
  );
}