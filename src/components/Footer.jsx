import { Link } from 'react-router-dom';
import { Plane, Mail, Phone, Facebook, Twitter, Instagram } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import './Footer.css';

const Footer = () => {
    const { t } = useTranslation();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    {/* Brand Section */}
                    <div className="footer-section">
                        <div className="footer-logo">
                            <Plane className="footer-logo-icon" />
                            <span>{t('common.brand')}</span>
                        </div>
                        <p className="footer-description">
                            {t('footer.description')}
                        </p>
                        <div className="social-links">
                            <a href="#" className="social-link" aria-label="Facebook">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="social-link" aria-label="Twitter">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="social-link" aria-label="Instagram">
                                <Instagram size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-section">
                        <h4 className="footer-title">{t('footer.quickLinks')}</h4>
                        <div className="footer-links">
                            <Link to="/">{t('nav.home')}</Link>
                            <Link to="/flights">{t('nav.flights')}</Link>
                            <Link to="/orders">{t('nav.orders')}</Link>
                            <Link to="/profile">{t('nav.profile')}</Link>
                        </div>
                    </div>

                    {/* Legal */}
                    <div className="footer-section">
                        <h4 className="footer-title">{t('footer.legal')}</h4>
                        <div className="footer-links">
                            <Link to="/privacy">{t('footer.privacy')}</Link>
                            <Link to="/terms">{t('footer.terms')}</Link>
                        </div>
                    </div>

                    {/* Contact */}
                    <div className="footer-section">
                        <h4 className="footer-title">{t('footer.contact')}</h4>
                        <div className="footer-contact">
                            <div className="contact-item">
                                <Mail size={18} />
                                <span>support@deepvoyager.com</span>
                            </div>
                            <div className="contact-item">
                                <Phone size={18} />
                                <span>+886-2-1234-5678</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="footer-bottom">
                    <p>&copy; 2026 {t('footer.copyright')}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
