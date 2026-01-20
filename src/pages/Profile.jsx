import { useState } from 'react';
import { User, Mail, Phone, LogOut, Save } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useUser } from '../contexts/UserContext';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

const Profile = () => {
    const { user, login, logout, updateProfile } = useUser();
    const { t } = useTranslation();
    const navigate = useNavigate();

    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        frequentFlyer: user.frequentFlyer || '',
    });

    const [loginData, setLoginData] = useState({
        email: '',
        name: '',
    });

    const handleLogin = (e) => {
        e.preventDefault();
        login({
            name: loginData.name,
            email: loginData.email,
            phone: '',
            frequentFlyer: '',
        });
    };

    const handleSave = (e) => {
        e.preventDefault();
        updateProfile(formData);
        setIsEditing(false);
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (!user.isLoggedIn) {
        return (
            <div className="profile-page">
                <div className="container">
                    <div className="login-section">
                        <div className="login-card card">
                            <div className="login-header">
                                <User size={48} />
                                <h2>{t('profile.login')}</h2>
                                <p>{t('profile.loginDesc')}</p>
                            </div>

                            <form onSubmit={handleLogin}>
                                <div className="form-group">
                                    <label htmlFor="name">
                                        <User size={16} />
                                        {t('profile.name')}
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        value={loginData.name}
                                        onChange={(e) => setLoginData({ ...loginData, name: e.target.value })}
                                        placeholder={t('profile.name')}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="login-email">
                                        <Mail size={16} />
                                        {t('booking.email')}
                                    </label>
                                    <input
                                        type="email"
                                        id="login-email"
                                        value={loginData.email}
                                        onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                                        placeholder="your@email.com"
                                        required
                                    />
                                </div>

                                <button type="submit" className="btn btn-primary btn-lg">
                                    {t('profile.loginButton')}
                                </button>
                            </form>

                            <div className="login-note">
                                <p>{t('profile.demoNote')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="profile-page">
            <div className="container">
                <div className="page-header">
                    <h1>
                        <User size={36} />
                        {t('profile.title')}
                    </h1>
                    <p>{t('profile.subtitle')}</p>
                </div>

                <div className="profile-content">
                    <div className="profile-card card">
                        <div className="profile-header">
                            <div className="avatar">
                                <User size={40} />
                            </div>
                            <div className="profile-identity">
                                <h2>{user.name}</h2>
                                <p>{user.email}</p>
                            </div>
                        </div>

                        {!isEditing ? (
                            <div className="profile-details">
                                <div className="detail-row">
                                    <span className="detail-label">
                                        <User size={18} />
                                        {t('profile.name')}
                                    </span>
                                    <span className="detail-value">{user.name || t('profile.notSet')}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label">
                                        <Mail size={18} />
                                        {t('booking.email')}
                                    </span>
                                    <span className="detail-value">{user.email || t('profile.notSet')}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label">
                                        <Phone size={18} />
                                        {t('booking.phone')}
                                    </span>
                                    <span className="detail-value">{user.phone || t('profile.notSet')}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label">{t('profile.frequentFlyer')}</span>
                                    <span className="detail-value">{user.frequentFlyer || t('profile.notSet')}</span>
                                </div>

                                <div className="profile-actions">
                                    <button className="btn btn-primary" onClick={() => setIsEditing(true)}>
                                        {t('profile.editProfile')}
                                    </button>
                                    <button className="btn btn-secondary" onClick={handleLogout}>
                                        <LogOut size={18} />
                                        {t('nav.logout')}
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={handleSave} className="edit-form">
                                <div className="form-group">
                                    <label htmlFor="edit-name">{t('profile.name')}</label>
                                    <input
                                        type="text"
                                        id="edit-name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="edit-email">{t('booking.email')}</label>
                                    <input
                                        type="email"
                                        id="edit-email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="edit-phone">{t('booking.phone')}</label>
                                    <input
                                        type="tel"
                                        id="edit-phone"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="edit-frequent">{t('profile.frequentFlyer')}</label>
                                    <input
                                        type="text"
                                        id="edit-frequent"
                                        value={formData.frequentFlyer}
                                        onChange={(e) => setFormData({ ...formData, frequentFlyer: e.target.value })}
                                    />
                                </div>

                                <div className="form-actions">
                                    <button type="button" className="btn btn-secondary" onClick={() => setIsEditing(false)}>
                                        {t('common.cancel')}
                                    </button>
                                    <button type="submit" className="btn btn-primary">
                                        <Save size={18} />
                                        {t('common.save')}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
