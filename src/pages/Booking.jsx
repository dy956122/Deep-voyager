import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { User, CreditCard, CheckCircle, ArrowRight } from 'lucide-react';
import { useBooking } from '../contexts/BookingContext';
import { getAirportByCode } from '../data/mockAirports';
import './Booking.css';

const Booking = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { selectedFlight, addPassenger, createOrder } = useBooking();
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        passport: '',
    });

    if (!selectedFlight) {
        return (
            <div className="booking-page">
                <div className="container">
                    <div className="no-flight-selected">
                        <h2>{t('booking.noFlightSelected')}</h2>
                        <p>{t('booking.pleaseSelectFlight')}</p>
                        <button className="btn btn-primary" onClick={() => navigate('/flights')}>
                            {t('booking.goToFlights')}
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const departureAirport = getAirportByCode(selectedFlight.departure.airport);
    const arrivalAirport = getAirportByCode(selectedFlight.arrival.airport);

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleNext = (e) => {
        e.preventDefault();
        setCurrentStep(2);
    };

    const handleConfirmBooking = () => {
        addPassenger(formData);
        const order = createOrder(selectedFlight, formData);
        navigate('/orders');
    };

    return (
        <div className="booking-page">
            <div className="container">
                <div className="booking-header">
                    <h1>{t('booking.title')}</h1>
                    <div className="progress-steps">
                        <div className={`step ${currentStep >= 1 ? 'active' : ''}`}>
                            <div className="step-number">1</div>
                            <div className="step-label">{t('booking.step1')}</div>
                        </div>
                        <div className="step-connector"></div>
                        <div className={`step ${currentStep >= 2 ? 'active' : ''}`}>
                            <div className="step-number">2</div>
                            <div className="step-label">{t('booking.step2')}</div>
                        </div>
                    </div>
                </div>

                <div className="booking-content">
                    {/* Main Content */}
                    <div className="booking-form-section">
                        {currentStep === 1 ? (
                            <div className="form-card card">
                                <div className="form-header">
                                    <User size={24} />
                                    <h2>{t('booking.passengerInfo')}</h2>
                                </div>
                                <form onSubmit={handleNext}>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label htmlFor="firstName">{t('booking.firstName')}</label>
                                            <input
                                                type="text"
                                                id="firstName"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleInputChange}
                                                placeholder="First Name"
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="lastName">{t('booking.lastName')}</label>
                                            <input
                                                type="text"
                                                id="lastName"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleInputChange}
                                                placeholder="Last Name"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="email">{t('booking.email')}</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            placeholder="your@email.com"
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="phone">{t('booking.phone')}</label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            placeholder="+886 912345678"
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="passport">{t('booking.passport')}</label>
                                        <input
                                            type="text"
                                            id="passport"
                                            name="passport"
                                            value={formData.passport}
                                            onChange={handleInputChange}
                                            placeholder="A123456789"
                                            required
                                        />
                                    </div>

                                    <button type="submit" className="btn btn-primary btn-lg btn-block">
                                        {t('booking.nextPayment')}
                                        <ArrowRight size={20} />
                                    </button>
                                </form>
                            </div>
                        ) : (
                            <div className="form-card card">
                                <div className="form-header">
                                    <CreditCard size={24} />
                                    <h2>{t('booking.paymentInfo')}</h2>
                                </div>

                                <div className="payment-demo">
                                    <div className="demo-notice">
                                        <p>{t('booking.demoNote')}</p>
                                        <p>{t('booking.clickToComplete')}</p>
                                    </div>

                                    <div className="passenger-confirm">
                                        <h3>{t('booking.passengerConfirm')}</h3>
                                        <div className="info-grid">
                                            <div className="info-item">
                                                <span className="label">{t('booking.name')}:</span>
                                                <span className="value">{formData.firstName} {formData.lastName}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="label">{t('booking.email')}:</span>
                                                <span className="value">{formData.email}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="label">{t('booking.phone')}:</span>
                                                <span className="value">{formData.phone}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="form-actions">
                                    <button className="btn btn-secondary" onClick={() => setCurrentStep(1)}>
                                        {t('booking.previousStep')}
                                    </button>
                                    <button className="btn btn-accent btn-lg" onClick={handleConfirmBooking}>
                                        <CheckCircle size={20} />
                                        {t('booking.confirmBooking')}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Order Summary Sidebar */}
                    <aside className="order-summary">
                        <div className="summary-card card">
                            <h3>{t('booking.orderSummary')}</h3>
                            <div className="flight-details">
                                <div className="detail-row">
                                    <span className="label">{t('booking.flight')}</span>
                                    <span className="value">{selectedFlight.flightNumber}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="label">{t('booking.airline')}</span>
                                    <span className="value">{selectedFlight.airline}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="label">{t('booking.departure')}</span>
                                    <span className="value">
                                        {departureAirport?.city} ({selectedFlight.departure.airport})
                                        <br />
                                        <small>{selectedFlight.departure.time}</small>
                                    </span>
                                </div>
                                <div className="detail-row">
                                    <span className="label">{t('booking.arrival')}</span>
                                    <span className="value">
                                        {arrivalAirport?.city} ({selectedFlight.arrival.airport})
                                        <br />
                                        <small>{selectedFlight.arrival.time}</small>
                                    </span>
                                </div>
                                <div className="detail-row total">
                                    <span className="label">{t('booking.total')}</span>
                                    <span className="value">NT$ {selectedFlight.price.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default Booking;
