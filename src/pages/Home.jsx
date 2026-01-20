import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, MapPin, Calendar, Users, TrendingUp, Shield, Award } from 'lucide-react';
import { getAllAirports } from '../data/mockAirports';
import { getCityName } from '../data/cityTranslations';
import './Home.css';

const Home = () => {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const airports = getAllAirports();

    const [searchParams, setSearchParams] = useState({
        from: '',
        to: '',
        date: '',
        passengers: 1,
    });

    const handleSearch = (e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (searchParams.from) params.set('from', searchParams.from);
        if (searchParams.to) params.set('to', searchParams.to);
        if (searchParams.date) params.set('date', searchParams.date);
        navigate(`/flights?${params.toString()}`);
    };

    const popularRoutes = [
        { from: 'TPE', to: 'NRT', price: 11500, city: '東京' },
        { from: 'TPE', to: 'ICN', price: 8900, city: '首爾' },
        { from: 'TPE', to: 'HKG', price: 6500, city: '香港' },
        { from: 'TPE', to: 'SIN', price: 12800, city: '新加坡' },
    ];

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-overlay"></div>
                <div className="container hero-content">
                    <h1 className="hero-title animate-fadeIn">{t('home.hero.title')}</h1>
                    <p className="hero-subtitle animate-fadeIn">{t('home.hero.subtitle')}</p>

                    {/* Search Form */}
                    <form className="search-form card" onSubmit={handleSearch}>
                        <div className="search-grid">
                            <div className="form-group">
                                <label htmlFor="from">
                                    <MapPin size={16} />
                                    {t('home.search.from')}
                                </label>
                                <select
                                    id="from"
                                    value={searchParams.from}
                                    onChange={(e) => setSearchParams({ ...searchParams, from: e.target.value })}
                                    required
                                >
                                    <option value="">{t('home.search.selectDeparture')}</option>
                                    {airports.map(airport => (
                                        <option key={airport.code} value={airport.code}>
                                            {airport.city} ({airport.code})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="to">
                                    <MapPin size={16} />
                                    {t('home.search.to')}
                                </label>
                                <select
                                    id="to"
                                    value={searchParams.to}
                                    onChange={(e) => setSearchParams({ ...searchParams, to: e.target.value })}
                                    required
                                >
                                    <option value="">{t('home.search.selectDestination')}</option>
                                    {airports.map(airport => (
                                        <option key={airport.code} value={airport.code}>
                                            {airport.city} ({airport.code})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="date">
                                    <Calendar size={16} />
                                    {t('home.search.date')}
                                </label>
                                <input
                                    type="date"
                                    id="date"
                                    value={searchParams.date}
                                    onChange={(e) => setSearchParams({ ...searchParams, date: e.target.value })}
                                    min={new Date().toISOString().split('T')[0]}
                                    placeholder=""
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="passengers">
                                    <Users size={16} />
                                    {t('home.search.passengers')}
                                </label>
                                <select
                                    id="passengers"
                                    value={searchParams.passengers}
                                    onChange={(e) => setSearchParams({ ...searchParams, passengers: e.target.value })}
                                >
                                    {[1, 2, 3, 4, 5, 6].map(num => (
                                        <option key={num} value={num}>{num} {t('home.search.passenger')}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary btn-lg search-btn">
                            <Search size={20} />
                            {t('home.search.searchFlights')}
                        </button>
                    </form>
                </div>
            </section>

            {/* Popular Routes */}
            <section className="popular-routes">
                <div className="container">
                    <h2 className="section-title">
                        <TrendingUp size={28} />
                        {t('home.popularRoutes.title')}
                    </h2>
                    <div className="routes-grid">
                        {popularRoutes.map((route, index) => (
                            <div key={index} className="route-card card">
                                <div className="route-header">
                                    <div className="route-cities">
                                        <span className="route-from">TPE</span>
                                        <span className="route-arrow">→</span>
                                        <span className="route-to">{route.to}</span>
                                    </div>
                                    <div className="route-destination">{getCityName(route.city, i18n.language)}</div>
                                </div>
                                <div className="route-price">
                                    {t('home.popularRoutes.from')} <strong>NT$ {route.price.toLocaleString()}</strong>
                                </div>
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => navigate(`/flights?from=${route.from}&to=${route.to}`)}
                                >
                                    {t('footer.viewFlights')}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="features-section">
                <div className="container">
                    <h2 className="section-title">{t('home.features.title')}</h2>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">
                                <Award size={40} />
                            </div>
                            <h3>{t('home.features.quality.title')}</h3>
                            <p>{t('home.features.quality.desc')}</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">
                                <TrendingUp size={40} />
                            </div>
                            <h3>{t('home.features.price.title')}</h3>
                            <p>{t('home.features.price.desc')}</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">
                                <Shield size={40} />
                            </div>
                            <h3>{t('home.features.security.title')}</h3>
                            <p>{t('home.features.security.desc')}</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
