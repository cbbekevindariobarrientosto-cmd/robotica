import React from 'react';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { useCompanyInfo } from '../hooks/useCompanyInfo';
import { useContactInfo } from '../hooks/useContactInfo';
import styles from '../styles/Footer.module.css';

const Footer = () => {
  const { companyInfo } = useCompanyInfo();
  const { contactInfo } = useContactInfo();

  const getContactByType = (type) => {
    if (!contactInfo || contactInfo.length === 0) return null;
    return contactInfo.find(contact => contact.type === type);
  };

  const phone = getContactByType('phone');
  const email = getContactByType('email');
  const address = getContactByType('address');
  const whatsapp = getContactByType('whatsapp');

  return (
    <footer id="contacto" className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.mainGrid}>
          
          {/* Sección de empresa */}
          <div className={styles.companySection}>
            <h3 className={styles.companyName}>
              {companyInfo?.name || 'Logistics Company'}
            </h3>
            <p className={styles.companySlogan}>
              {companyInfo?.slogan || 'Soluciones logísticas profesionales'}
            </p>
            {companyInfo?.about_us && (
              <p className={styles.companyDescription}>
                {companyInfo.about_us.substring(0, 200)}...
              </p>
            )}
          </div>

          {/* Enlaces rápidos */}
          <div className={styles.linksSection}>
            <h4 className={styles.sectionTitle}>Enlaces Rápidos</h4>
            <ul className={styles.linksList}>
              <li>
                <a href="#inicio" className={styles.link}>
                  <span className={styles.linkArrow}>→</span>
                  Inicio
                </a>
              </li>
              <li>
                <a href="#servicios" className={styles.link}>
                  <span className={styles.linkArrow}>→</span>
                  Servicios
                </a>
              </li>
              <li>
                <a href="#nosotros" className={styles.link}>
                  <span className={styles.linkArrow}>→</span>
                  Nosotros
                </a>
              </li>
              <li>
                <a href="#contacto" className={styles.link}>
                  <span className={styles.linkArrow}>→</span>
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Contactos */}
          <div className={styles.contactSection}>
            <h4 className={styles.sectionTitle}>Contacto</h4>
            <ul className={styles.contactList}>
              {phone && (
                <li>
                  <a href={`tel:${phone.value}`} className={styles.contactItem}>
                    <FiPhone className={styles.contactIcon} />
                    <div>
                      <div className={styles.contactLabel}>{phone.label}</div>
                      <div className={styles.contactValue}>{phone.value}</div>
                    </div>
                  </a>
                </li>
              )}

              {email && (
                <li>
                  <a href={`mailto:${email.value}`} className={styles.contactItem}>
                    <FiMail className={styles.contactIcon} />
                    <div>
                      <div className={styles.contactLabel}>{email.label}</div>
                      <div className={styles.contactValue}>{email.value}</div>
                    </div>
                  </a>
                </li>
              )}

              {address && (
                <li className={styles.contactItem}>
                  <FiMapPin className={styles.contactIcon} />
                  <div>
                    <div className={styles.contactLabel}>{address.label}</div>
                    <div className={styles.contactValue}>{address.value}</div>
                  </div>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* WhatsApp */}
        {whatsapp && (
          <div className={styles.whatsappSection}>
            <div className={styles.whatsappCard}>
              <div className={styles.whatsappInfo}>
                <FaWhatsapp className={styles.whatsappIcon} />
                <div>
                  <h4 className={styles.whatsappTitle}>¿Necesitas ayuda?</h4>
                  <p className={styles.whatsappText}>Contáctanos por WhatsApp</p>
                </div>
              </div>

              <a
                href={`https://wa.me/${whatsapp.value.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappButton}
              >
                Chatear Ahora
              </a>
            </div>
          </div>
        )}

        {/* Footer inferior */}
        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()}{' '}
            <span className={styles.copyrightBrand}>
              {companyInfo?.name || 'Logistics Company'}
            </span>
            . Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
