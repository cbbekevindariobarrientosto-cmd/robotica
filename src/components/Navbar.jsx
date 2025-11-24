import React, { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { useCompanyInfo } from '../hooks/useCompanyInfo';
import { useServices } from '../hooks/useServices';
import styles from '../styles/Navbar.module.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { companyInfo } = useCompanyInfo();
  const { services } = useServices();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  const showServices = services && services.length > 0;
  const showAbout = companyInfo && (companyInfo.about_us || companyInfo.mission || companyInfo.vision);

  const navLinks = [
    { id: 'inicio', label: 'Inicio', show: true },
    { id: 'servicios', label: 'Servicios', show: showServices },
    { id: 'nosotros', label: 'Nosotros', show: showAbout },
    { id: 'contacto', label: 'Contacto', show: true },
    { id: 'chat', label: 'Chat IA', show: true, isChat: true }, // NUEVO

  ].filter(link => link.show);

  // Nombre de la empresa o valor por defecto
  const companyName = companyInfo?.name || 'Logistics Co';
  const firstLetter = companyName.charAt(0).toUpperCase();

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.navbarScrolled : ''}`}>
      <div className={styles.navbarContainer}>
        <div className={styles.logoSection}>
          <button onClick={() => scrollToSection('inicio')} className={styles.logoButton}>
            <div className={styles.logoIcon}>
              <span className={styles.logoText}>{firstLetter}</span>
            </div>
            <span className={styles.companyName}>{companyName}</span>
          </button>
        </div>

        <div className={styles.desktopMenu}>
          <div className={styles.navMenu}>
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={styles.navLink}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.mobileMenuButton}>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={styles.menuToggle}
          >
            {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className={styles.mobileMenu}>
          <div className={styles.mobileMenuContent}>
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={styles.mobileNavLink}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;