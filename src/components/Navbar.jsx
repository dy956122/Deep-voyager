import { Link } from 'react-router-dom';
import { Plane, User, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useUser } from '../contexts/UserContext';
import LanguageSwitcher from './LanguageSwitcher';
import './Navbar.css';

const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { user } = useUser();
    const { t } = useTranslation();

    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-content">
                    {/* Logo */}
                    <Link to="/" className="navbar-logo">
                        <Plane className="logo-icon" />
                        <span className="logo-text">{t('common.brand')}</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="navbar-links">
                        <Link to="/" className="nav-link">{t('nav.home')}</Link>
                        <Link to="/flights" className="nav-link">{t('nav.flights')}</Link>
                        <Link to="/orders" className="nav-link">{t('nav.orders')}</Link>
                        {user.isLoggedIn && (
                            <Link to="/profile" className="nav-link">{t('nav.profile')}</Link>
                        )}
                    </div>

                    {/* User Actions */}
                    <div className="navbar-actions">
                        <LanguageSwitcher />

                        {user.isLoggedIn ? (
                            <Link to="/profile" className="user-btn">
                                <User size={20} />
                                <span>{user.name}</span>
                            </Link>
                        ) : (
                            <Link to="/profile" className="btn btn-primary btn-sm">
                                {t('nav.login')}
                            </Link>
                        )}

                        <button
                            className="mobile-menu-btn"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="mobile-menu">
                        <Link to="/" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
                            {t('nav.home')}
                        </Link>
                        <Link to="/flights" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
                            {t('nav.flights')}
                        </Link>
                        <Link to="/orders" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
                            {t('nav.orders')}
                        </Link>
                        {user.isLoggedIn && (
                            <Link to="/profile" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
                                {t('nav.profile')}
                            </Link>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
