import { useState, useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import styles from '../styles/Home.module.css';

/**
 * Component that reveals its text with a staggered blur animation.  Each
 * character is wrapped in a span with a progressively increasing
 * transition delay.  When the parent element gains the `.visible`
 * class (via IntersectionObserver), the CSS rules defined in
 * `Home.module.css` remove the blur and fade the characters in.
 */
function BlurText({ text }) {
  return (
    <>
      {text.split('').map((char, index) => (
        <span
          key={index}
          className={styles.blurLetter}
          style={{ transitionDelay: `${index * 30}ms` }}
        >
          {char === ' ' ? '\u00a0' : char}
        </span>
      ))}
    </>
  );
}

/**
 * Home page for the Epione website.  
 *
 * The page uses a full‑screen background image defined in the
 * global stylesheet. A glassmorphism navigation bar is layered on
 * top of the background and anchored at the top of the viewport.
 */
export default function Home() {
  // Blur amount applied to the hero section. It increases as you scroll down.
  const [blur, setBlur] = useState(0);

  // Track whether the service section has entered the viewport.  When
  // true, additional classes are applied to trigger animations and fade‑ins.
  const [bodyVisible, setBodyVisible] = useState(false);
  const bodyRef = useRef(null);

  // Track visibility of the second service section.  When true,
  // animations and fade‑ins trigger for the second illustration.
  const [body2Visible, setBody2Visible] = useState(false);
  const body2Ref = useRef(null);

  // Track visibility of the third service section (face illustration).  It
  // becomes visible when scrolled into view and triggers its
  // animation.  A separate ref and state prevent the previous
  // observers from re‑running once triggered.
  const [body3Visible, setBody3Visible] = useState(false);
  const body3Ref = useRef(null);

  // Track visibility of the doctor profile section.  This final
  // section appears before the footer and reveals the doctor’s
  // portrait and credentials with the same slide and hover effects.
  const [profileVisible, setProfileVisible] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    // Update the blur based on scroll position relative to the viewport height
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const ratio = Math.min(scrollY / vh, 1);
      // Max blur of 8px when the next section is fully reached
      setBlur(ratio * 8);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Observer for the doctor profile section.
    const observerProfile = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setProfileVisible(true);
          observerProfile.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );
    if (profileRef.current) observerProfile.observe(profileRef.current);
    return () => observerProfile.disconnect();
  }, []);

  useEffect(() => {
    // Use an intersection observer to start animations when the body
    // section becomes visible. Disconnect after first trigger to avoid
    // unnecessary updates.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBodyVisible(true);
          observer.disconnect();
        }
      },
      {
        // Lower threshold so the animation triggers as soon as any part of
        // the section enters the viewport.  A value of 0.1 means 10 %
        // visibility is enough to mark it visible.
        threshold: 0.1,
      }
    );
    if (bodyRef.current) observer.observe(bodyRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Observer for the third illustration.  It parallels the first two
    // observers but targets the third section only.  Once the
    // illustration enters the viewport the observer disconnects.
    const observer3 = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBody3Visible(true);
          observer3.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );
    if (body3Ref.current) observer3.observe(body3Ref.current);
    return () => observer3.disconnect();
  }, []);

  useEffect(() => {
    // Intersection observer for the second service.  It mirrors the
    // behaviour of the first observer but targets the second
    // reference and state variables.  Once the section becomes
    // visible the observer disconnects itself.
    const observer2 = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBody2Visible(true);
          observer2.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );
    if (body2Ref.current) observer2.observe(body2Ref.current);
    return () => observer2.disconnect();
  }, []);

  return (
    <>
      {/* Glassmorphism navigation bar remains fixed at the top */}
      <Navbar />
      {/* Hero section with the background image.  */}
      <section
        className={styles.hero}
        style={{ filter: `blur(${blur}px)` }}
      >
        {/* The hero doesn’t need additional content for now. */}
      </section>
      {/* A white section following the hero. It introduces the clinic’s services
          with an elegant animation: a blurred silhouette slides in from the
          right and reveals a sharp version on hover. Below the illustration
          sits placeholder text for each service offered by the salon. */}
      <section className={styles.whiteSection}>
        <div
          ref={bodyRef}
          className={`${styles.bodySection} ${bodyVisible ? styles.visible : ''}`}
        >
          {/* Animated container: starts off‑screen and slides into view from the right */}
          <div className={styles.bodyImageContainer}>
            {/* Blurry silhouette shown by default */}
            <img
              src="/femme-blur.png"
              alt="Illustration floue du corps"
              className={styles.blur}
              loading="eager"
            />
            {/* Sharp version appears on hover */}
            <img
              src="/femme-net.png"
              alt="Illustration nette du corps"
              className={styles.net}
              loading="eager"
            />
          </div>
          {/* Service title and description fade in once the section becomes visible */}
          <div className={styles.serviceTexts}>
            <h2>
              <BlurText text="carboxithérapie" />
            </h2>
            <p>
              <BlurText text="Elle consiste à injecter du gaz carbonique sous la peau, pour traiter tout un ensemble d'imperfections du corps et du visage." />
            </p>
          </div>
        </div>
        {/* Second service: illustration comes in from the left and reveals on hover */}
        <div
          ref={body2Ref}
          className={`${styles.bodySection} ${
            body2Visible ? styles.visible : ''
          } ${styles.left}`}
        >
          <div className={styles.bodyImageContainer}>
            {/* Blurry silhouette for the second illustration */}
            <img
              src="/femme2-blur.png"
              alt="Illustration floue du corps pour le second service"
              className={styles.blur}
              loading="eager"
            />
            {/* Sharp version appears on hover */}
            <img
              src="/femme2-net.png"
              alt="Illustration nette du corps pour le second service"
              className={styles.net}
              loading="eager"
            />
          </div>
          {/* Service description for the second service.  A concise
              explanation followed by a list of benefits per colour
              ensures the copy remains digestible and pleasant to
              read. */}
          <div className={styles.serviceTexts}>
            <h2>
              <BlurText text="LA PHOTOTHÉRAPIE LED" />
            </h2>
            <p>
              <BlurText text="La photothérapie par LED est une technique médicale non invasive reposant sur l’émission de lumières de différentes longueurs d’onde (bleue, rouge, jaune, infrarouge). En pénétrant les tissus cutanés, ces lumières stimulent des réactions biologiques selon la couleur utilisée :" />
            </p>
            <ul>
              <li>
                <strong>LED bleues</strong> :
                <BlurText text=" agissent comme anti‑bactériens et anti‑mycoses, notamment contre l’acné." />
              </li>
              <li>
                <strong>LED rouges</strong> :
                <BlurText text=" stimulent la production de collagène, sont anti‑inflammatoires et favorisent la cicatrisation." />
              </li>
              <li>
                <strong>LED jaunes</strong> :
                <BlurText text=" améliorent la circulation sanguine, réduisent les rougeurs et ravivent l’éclat du teint." />
              </li>
              <li>
                <strong>LED infrarouges</strong> :
                <BlurText text=" apaisent la douleur." />
              </li>
            </ul>
            <p>
              <BlurText text="Indiquée pour traiter l’acné, le psoriasis, la rosacée, les vergetures, la chute de cheveux ou les signes du vieillissement, cette méthode douce et indolore s’intègre facilement à une routine de soins. Elle se combine avantageusement à d’autres traitements au sein d’un protocole personnalisé." />
            </p>
          </div>
        </div>

        {/* Third service: a facial illustration that enters from the right.  */}
        <div
          ref={body3Ref}
          className={`${styles.bodySection} ${
            body3Visible ? styles.visible : ''
          } ${styles.face}`}
        >
          <div className={styles.bodyImageContainer}>
            {/* Blurred face shown initially */}
            <img
              src="/face-blur.png"
              alt="Illustration floue du visage"
              className={styles.blur}
              loading="eager"
            />
            {/* Sharp face reveals on hover */}
            <img
              src="/face-net.png"
              alt="Illustration nette du visage"
              className={styles.net}
              loading="eager"
            />
          </div>
        </div>

        {/* Doctor profile section: slide in from the left and reveal on
            hover.  This final section introduces Dr Élodie Martlé and
            lists ses diplômes et formations. */}
        <div
          ref={profileRef}
          className={`${styles.bodySection} ${
            profileVisible ? styles.visible : ''
          } ${styles.left} ${styles.profile}`}
        >
          <div className={styles.bodyImageContainer}>
            {/* Blurred portrait */}
            <img
              src="/doctor-blur.png"
              alt="Portrait flou du docteur Martlé"
              className={styles.blur}
              loading="eager"
            />
            {/* Sharp portrait */}
            <img
              src="/doctor-net.png"
              alt="Portrait net du docteur Martlé"
              className={styles.net}
              loading="eager"
            />
          </div>
          <div className={styles.serviceTexts}>
            <h2>
              <BlurText text="Dr Élodie Martlé" />
            </h2>
            <p>
              <BlurText text="Médecin esthétique – Experte anti âge, laser médicaux et médecine gynécologique esthétique." />
            </p>
            <ul>
              <li>
                <BlurText text="Diplômée de la Faculté de Médecine d’Amiens" />
              </li>
              <li>
                <BlurText text="DU d’anatomie et morphologie – Faculté de Médecine d’Amiens" />
              </li>
              <li>
                <BlurText text="Formée aux techniques de Mésothérapie à La Pitié-Salpêtrière" />
              </li>
              <li>
                <BlurText text="DU Laser – Paris Descartes" />
              </li>
              <li>
                <BlurText text="DU gynécologie esthétique et injections – Henri Mondor" />
              </li>
            </ul>
          </div>
        </div>
      </section>
      {/* Site footer with legal and social information */}
      <Footer />
    </>
  );
}