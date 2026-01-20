import { createContext, useContext, useState } from 'react';

const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
    const [selectedFlight, setSelectedFlight] = useState(null);
    const [passengers, setPassengers] = useState([]);
    const [orders, setOrders] = useState([]);

    const selectFlight = (flight) => {
        setSelectedFlight(flight);
    };

    const addPassenger = (passenger) => {
        setPassengers(prev => [...prev, { ...passenger, id: Date.now() }]);
    };

    const removePassenger = (passengerId) => {
        setPassengers(prev => prev.filter(p => p.id !== passengerId));
    };

    const createOrder = (orderData) => {
        const newOrder = {
            id: `ORD${Date.now()}`,
            ...orderData,
            status: 'confirmed',
            bookingDate: new Date().toISOString(),
        };
        setOrders(prev => [newOrder, ...prev]);
        // 清空選擇
        setSelectedFlight(null);
        setPassengers([]);
        return newOrder;
    };

    const cancelOrder = (orderId) => {
        setOrders(prev =>
            prev.map(order =>
                order.id === orderId ? { ...order, status: 'cancelled' } : order
            )
        );
    };

    return (
        <BookingContext.Provider
            value={{
                selectedFlight,
                selectFlight,
                passengers,
                addPassenger,
                removePassenger,
                orders,
                createOrder,
                cancelOrder,
            }}
        >
            {children}
        </BookingContext.Provider>
    );
};

export const useBooking = () => {
    const context = useContext(BookingContext);
    if (!context) {
        throw new Error('useBooking must be used within a BookingProvider');
    }
    return context;
};
