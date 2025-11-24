import React from 'react';
import { useServices } from '../hooks/useServices';
import { FiPackage, FiTruck, FiGlobe, FiShield, FiClock, FiMapPin } from 'react-icons/fi';
import styles from '../styles/Services.module.css';

const Services = () => {
  const { services, loading, error } = useServices();

  const getIconComponent = (iconName) => {
    const icons = {
      FiPackage,
      FiTruck,
      FiGlobe,
      FiShield,
      FiClock,
      FiMapPin,
    };
    return icons[iconName] || FiPackage;
  };

  if (loading) {
    return (
      <section id="servicios" className={styles.loadingContainer}>
        <div className={styles.loadingContent}>
          <div className={styles.loadingSkeleton}>
            <div className={styles.skeletonTitle}></div>
            <div className={styles.skeletonSubtitle}></div>
          </div>
        </div>
      </section>
    );
  }

  if (error || !services || services.length === 0) {
    return null;
  }

  return (
    <section id="servicios" className={styles.services}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            Nuestros <span className={styles.titleGradient}>Servicios</span>
          </h2>
          <p className={styles.subtitle}>
            Soluciones logísticas integrales diseñadas para tu negocio
          </p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((service) => {
            const Icon = getIconComponent(service.icon);
            
            return (
              <div key={service.id} className={styles.serviceCard}>
                <div className={styles.cardContent}>
                  <div className={styles.iconWrapper}>
                    <Icon className={styles.icon} />
                  </div>

                  <h3 className={styles.serviceTitle}>{service.title}</h3>

                  <p className={styles.serviceDescription}>{service.description}</p>

                  <div className={styles.cardDivider}></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;