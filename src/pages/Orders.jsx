import { FileText, Calendar, Plane, X, Download } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useBooking } from '../contexts/BookingContext';
import { getAirportByCode } from '../data/mockAirports';
import './Orders.css';

const Orders = () => {
    const { orders, cancelOrder } = useBooking();
    const { t } = useTranslation();

    const getStatusBadge = (status) => {
        const badges = {
            confirmed: { class: 'badge-success', text: t('orders.status.confirmed') },
            cancelled: { class: 'badge-error', text: t('orders.status.cancelled') },
            completed: { class: 'badge-primary', text: t('orders.status.completed') },
        };
        return badges[status] || badges.confirmed;
    };

    return (
        <div className="orders-page">
            <div className="container">
                <div className="page-header">
                    <h1>
                        <FileText size={36} />
                        {t('orders.title')}
                    </h1>
                    <p>{t('orders.subtitle')}</p>
                </div>

                {orders.length === 0 ? (
                    <div className="empty-orders">
                        <Plane size={64} />
                        <h2>{t('orders.noOrders')}</h2>
                        <p>{t('orders.startBooking')}</p>
                        <a href="/flights" className="btn btn-primary">
                            {t('orders.searchFlights')}
                        </a>
                    </div>
                ) : (
                    <div className="orders-list">
                        {orders.map(order => {
                            const departureAirport = getAirportByCode(order.flight.departure.airport);
                            const arrivalAirport = getAirportByCode(order.flight.arrival.airport);
                            const statusBadge = getStatusBadge(order.status);

                            return (
                                <div key={order.id} className="order-card card">
                                    <div className="order-header">
                                        <div className="order-info">
                                            <h3>{t('orders.orderNumber')}：{order.id}</h3>
                                            <div className="order-date">
                                                <Calendar size={16} />
                                                <span>
                                                    {new Date(order.bookingDate).toLocaleDateString(undefined, {
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric',
                                                    })}
                                                </span>
                                            </div>
                                        </div>
                                        <span className={`badge ${statusBadge.class}`}>
                                            {statusBadge.text}
                                        </span>
                                    </div>

                                    <div className="order-body">
                                        <div className="flight-info">
                                            <div className="info-row">
                                                <span className="label">{t('booking.flight')}</span>
                                                <span className="value">
                                                    {order.flight.airline} {order.flight.flightNumber}
                                                </span>
                                            </div>
                                            <div className="info-row">
                                                <span className="label">{t('booking.departure')}</span>
                                                <span className="value">
                                                    {departureAirport?.city} ({order.flight.departure.airport}) - {order.flight.departure.time}
                                                </span>
                                            </div>
                                            <div className="info-row">
                                                <span className="label">{t('booking.arrival')}</span>
                                                <span className="value">
                                                    {arrivalAirport?.city} ({order.flight.arrival.airport}) - {order.flight.arrival.time}
                                                </span>
                                            </div>
                                            <div className="info-row">
                                                <span className="label">{t('orders.passenger')}</span>
                                                <span className="value">
                                                    {order.passenger.firstName} {order.passenger.lastName}
                                                </span>
                                            </div>
                                            <div className="info-row total">
                                                <span className="label">{t('booking.total')}</span>
                                                <span className="value">NT$ {order.totalPrice.toLocaleString()}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="order-actions">
                                        <button className="btn btn-secondary btn-sm">
                                            <Download size={16} />
                                            {t('orders.download')}
                                        </button>
                                        {order.status === 'confirmed' && (
                                            <button
                                                className="btn btn-error btn-sm"
                                                onClick={() => cancelOrder(order.id)}
                                            >
                                                <X size={16} />
                                                {t('orders.cancelOrder')}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Orders;
