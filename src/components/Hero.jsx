import React from 'react';
import { FiArrowDown } from 'react-icons/fi';
import { useCompanyInfo } from '../hooks/useCompanyInfo';
import styles from '../styles/Hero.module.css';

const Hero = () => {
  const { companyInfo, loading } = useCompanyInfo();

  const scrollToServices = () => {
    const element = document.getElementById('servicios');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <section id="inicio" className={styles.heroLoading}>
        <div className={styles.loadingContent}>
          <div className={styles.spinner}></div>
          <p className={styles.loadingText}>Cargando...</p>
        </div>
      </section>
    );
  }

  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.heroBackground}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroImage}></div>
      </div>

      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>
          {companyInfo?.slogan || 'Soluciones Logísticas Profesionales'}
        </h1>
        
        <p className={styles.heroSubtitle}>
          {companyInfo?.about_us?.substring(0, 150) || 'Confiabilidad y seguridad en cada transporte'}
        </p>

        <div className={styles.heroButtons}>
          <button onClick={scrollToServices} className={styles.ctaButton}>
            Conoce nuestros servicios
            <FiArrowDown className={styles.arrowIcon} />
          </button>
        </div>

        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>100%</div>
            <div className={styles.statLabel}>Confiabilidad</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>24/7</div>
            <div className={styles.statLabel}>Disponibilidad</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>+500</div>
            <div className={styles.statLabel}>Envíos Exitosos</div>
          </div>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <div className={styles.scrollMouse}>
          <div className={styles.scrollWheel}></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;