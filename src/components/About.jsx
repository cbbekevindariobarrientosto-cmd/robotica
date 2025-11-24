import React from 'react'; // ← AGREGA ESTA LÍNEA
import { FiTarget, FiEye, FiInfo } from 'react-icons/fi';
import { useCompanyInfo } from '../hooks/useCompanyInfo';
import styles from '../styles/About.module.css';
const About = () => {
  const { companyInfo, loading } = useCompanyInfo();

  if (loading) {
    return (
      <section id="nosotros" className={styles.loadingContainer}>
        <div className={styles.loadingSkeleton}>
          <div className={styles.skeletonTitle}></div>
          <div className={styles.skeletonContent}>
            <div className={styles.skeletonLine}></div>
            <div className={`${styles.skeletonLine} ${styles.skeletonLineShort}`}></div>
          </div>
        </div>
      </section>
    );
  }

  const hasContent = companyInfo && (companyInfo.about_us || companyInfo.mission || companyInfo.vision);

  if (!hasContent) {
    return null;
  }

  return (
    <section id="nosotros" className={styles.aboutSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            Conoce <span className={styles.textGradient}>Nuestra Empresa</span>
          </h2>
          <p className={styles.subtitle}>
            Comprometidos con la excelencia en cada servicio
          </p>
        </div>

        <div className={styles.mainGrid}>
          <div className={styles.imageWrapper}>
            <div className={styles.imageBackground}></div>
            <img
              src="https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=2070"
              alt="Sobre Nosotros"
              className={styles.image}
            />
          </div>

          {companyInfo.about_us && (
            <div className={styles.aboutContent}>
              <div className={styles.contentItem}>
                <div className={styles.iconWrapper}>
                  <FiInfo className={styles.icon} />
                </div>
                <div className={styles.contentText}>
                  <h3>Quiénes Somos</h3>
                  <p>{companyInfo.about_us}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className={styles.cardsGrid}>
          {companyInfo.mission && (
            <div className={styles.missionCard}>
              <div className={styles.cardHeader}>
                <div className={styles.cardIcon}>
                  <FiTarget />
                </div>
                <h3 className={styles.cardTitle}>Nuestra Misión</h3>
              </div>
              <p className={styles.cardText}>
                {companyInfo.mission}
              </p>
            </div>
          )}

          {companyInfo.vision && (
            <div className={styles.visionCard}>
              <div className={styles.cardHeader}>
                <div className={styles.cardIcon}>
                  <FiEye />
                </div>
                <h3 className={styles.cardTitle}>Nuestra Visión</h3>
              </div>
              <p className={styles.cardText}>
                {companyInfo.vision}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default About;
