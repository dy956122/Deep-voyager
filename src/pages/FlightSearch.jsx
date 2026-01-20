import { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Filter, ArrowRight, Clock, DollarSign, Plane, Calendar } from 'lucide-react';
import { searchFlights } from '../data/mockFlights';
import { getAllAirports } from '../data/mockAirports';
import { useBooking } from '../contexts/BookingContext';
import './FlightSearch.css';

const FlightSearch = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { selectFlight } = useBooking();
    const airports = getAllAirports();

    const currentFilters = {
        from: searchParams.get('from') || '',
        to: searchParams.get('to') || '',
        date: searchParams.get('date') || '',
    };

    const [sortBy, setSortBy] = useState('price_asc');

    const flights = useMemo(() => {
        return searchFlights(currentFilters);
    }, [currentFilters.from, currentFilters.to, currentFilters.date]);

    const sortedFlights = useMemo(() => {
        if (!flights) return [];
        return [...flights].sort((a, b) => {
            if (sortBy === 'price_asc') return (a.price || 0) - (b.price || 0);
            if (sortBy === 'price_desc') return (b.price || 0) - (a.price || 0);
            if (sortBy === 'time') {
                const timeA = a.departure?.time || '';
                const timeB = b.departure?.time || '';
                return timeA.localeCompare(timeB);
            }
            return 0;
        });
    }, [flights, sortBy]);

    const handleFilterChange = (key, value) => {
        const newParams = new URLSearchParams(searchParams);
        if (value) {
            newParams.set(key, value);
        } else {
            newParams.delete(key);
        }
        setSearchParams(newParams);
    };

    const handleBook = (flight) => {
        selectFlight(flight);
        navigate('/booking');
    };

    return (
        <div className="flight-search-page">
            <div className="container">
                <div className="search-header">
                    <h1>{t('flights.title')}</h1>
                    <p>{t('flights.subtitle')}</p>
                </div>

                <div className="search-layout">
                    {/* Sidebar Filters */}
                    <aside className="filters-sidebar card">
                        <div className="filters-header">
                            <Filter size={20} />
                            <h3>{t('flights.filters')}</h3>
                        </div>

                        <div className="filter-group">
                            <label>{t('home.search.from')}</label>
                            <select
                                value={currentFilters.from}
                                onChange={(e) => handleFilterChange('from', e.target.value)}
                            >
                                <option value="">{t('flights.all')}</option>
                                {airports.map(airport => (
                                    <option key={airport.code} value={airport.code}>
                                        {airport.city} ({airport.code})
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="filter-group">
                            <label>{t('home.search.to')}</label>
                            <select
                                value={currentFilters.to}
                                onChange={(e) => handleFilterChange('to', e.target.value)}
                            >
                                <option value="">{t('flights.all')}</option>
                                {airports.map(airport => (
                                    <option key={airport.code} value={airport.code}>
                                        {airport.city} ({airport.code})
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="filter-group">
                            <label>{t('home.search.date')}</label>
                            <input
                                type="date"
                                value={currentFilters.date}
                                onChange={(e) => handleFilterChange('date', e.target.value)}
                            />
                        </div>

                        <div className="filter-group">
                            <label>{t('flights.sortBy')}</label>
                            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                                <option value="time">{t('flights.sortTime')}</option>
                                <option value="price_asc">{t('flights.sortPriceAsc')}</option>
                                <option value="price_desc">{t('flights.sortPriceDesc')}</option>
                            </select>
                        </div>
                    </aside>

                    {/* Search Results */}
                    <main className="search-results">
                        <div className="results-header">
                            <h2>{t('flights.found')} {sortedFlights.length} {t('flights.flightsCount')}</h2>
                        </div>

                        {sortedFlights.length > 0 ? (
                            <div className="flights-list">
                                {sortedFlights.map(flight => (
                                    <div key={flight.id} className="flight-card-item card">
                                        <div className="flight-main-info">
                                            <div className="airline-info">
                                                <h3>{flight.airline}</h3>
                                                <span className="flight-number">{flight.flightNumber}</span>
                                            </div>
                                            <div className="price-info">
                                                <span className="currency">NT$</span>
                                                <span className="amount">{(flight.price || 0).toLocaleString()}</span>
                                                <span className="seats-left">{flight.availableSeats} {t('flights.availableSeats')}</span>
                                            </div>
                                        </div>

                                        <div className="flight-route-info">
                                            <div className="route-point">
                                                <span className="time">{flight.departure?.time}</span>
                                                <span className="code">{flight.departure?.airport}</span>
                                                <span className="city">{flight.departure?.city}</span>
                                            </div>

                                            <div className="flight-duration">
                                                <span className="duration-badge">
                                                    <Clock size={14} />
                                                    {flight.duration}
                                                </span>
                                                <div className="route-line">
                                                    <Plane size={16} className="plane-icon" />
                                                </div>
                                                <span className="date">{flight.departure?.date}</span>
                                            </div>

                                            <div className="route-point">
                                                <span className="time">{flight.arrival?.time}</span>
                                                <span className="code">{flight.arrival?.airport}</span>
                                                <span className="city">{flight.arrival?.city}</span>
                                            </div>
                                        </div>

                                        <div className="flight-actions">
                                            <div className="flight-details-link">
                                                <span className="date"> <Calendar size={14} /> {flight.departure?.date}</span>
                                            </div>
                                            <button className="btn btn-primary" onClick={() => handleBook(flight)}>
                                                {t('flights.bookNow')} <ArrowRight size={18} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="no-results card">
                                <h3>{t('flights.noFlights')}</h3>
                                <p>{t('flights.adjustFilters')}</p>
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => {
                                        setSearchParams({});
                                        setSortBy('price_asc');
                                    }}
                                >
                                    Clear Filters
                                </button>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default FlightSearch;
