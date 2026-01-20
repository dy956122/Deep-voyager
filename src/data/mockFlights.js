// 模擬航班數據
export const mockFlights = [
    {
        id: 'FL001',
        flightNumber: 'BR189',
        airline: '長榮航空',
        departure: {
            airport: 'TPE',
            time: '08:30',
            date: '2026-01-25',
        },
        arrival: {
            airport: 'NRT',
            time: '12:45',
            date: '2026-01-25',
        },
        duration: '3h 15m',
        price: 12800,
        availableSeats: 45,
        class: 'economy',
    },
    {
        id: 'FL002',
        flightNumber: 'CI100',
        airline: '中華航空',
        departure: {
            airport: 'TPE',
            time: '10:15',
            date: '2026-01-25',
        },
        arrival: {
            airport: 'NRT',
            time: '14:30',
            date: '2026-01-25',
        },
        duration: '3h 15m',
        price: 11500,
        availableSeats: 28,
        class: 'economy',
    },
    {
        id: 'FL003',
        flightNumber: 'BR878',
        airline: '長榮航空',
        departure: {
            airport: 'TPE',
            time: '09:00',
            date: '2026-01-25',
        },
        arrival: {
            airport: 'ICN',
            time: '12:20',
            date: '2026-01-25',
        },
        duration: '2h 20m',
        price: 8900,
        availableSeats: 62,
        class: 'economy',
    },
    {
        id: 'FL004',
        flightNumber: 'KE692',
        airline: '大韓航空',
        departure: {
            airport: 'TPE',
            time: '14:30',
            date: '2026-01-25',
        },
        arrival: {
            airport: 'ICN',
            time: '17:50',
            date: '2026-01-25',
        },
        duration: '2h 20m',
        price: 9200,
        availableSeats: 35,
        class: 'economy',
    },
    {
        id: 'FL005',
        flightNumber: 'BR857',
        airline: '長榮航空',
        departure: {
            airport: 'TPE',
            time: '11:30',
            date: '2026-01-25',
        },
        arrival: {
            airport: 'HKG',
            time: '13:25',
            date: '2026-01-25',
        },
        duration: '1h 55m',
        price: 6500,
        availableSeats: 52,
        class: 'economy',
    },
    {
        id: 'FL006',
        flightNumber: 'CX464',
        airline: '國泰航空',
        departure: {
            airport: 'TPE',
            time: '16:00',
            date: '2026-01-25',
        },
        arrival: {
            airport: 'HKG',
            time: '17:55',
            date: '2026-01-25',
        },
        duration: '1h 55m',
        price: 7200,
        availableSeats: 41,
        class: 'economy',
    },
    {
        id: 'FL007',
        flightNumber: 'BR216',
        airline: '長榮航空',
        departure: {
            airport: 'TPE',
            time: '23:55',
            date: '2026-01-25',
        },
        arrival: {
            airport: 'LAX',
            time: '21:30',
            date: '2026-01-25',
        },
        duration: '13h 35m',
        price: 28900,
        availableSeats: 18,
        class: 'economy',
    },
    {
        id: 'FL008',
        flightNumber: 'CI008',
        airline: '中華航空',
        departure: {
            airport: 'TPE',
            time: '23:50',
            date: '2026-01-25',
        },
        arrival: {
            airport: 'SFO',
            time: '20:15',
            date: '2026-01-25',
        },
        duration: '12h 25m',
        price: 29500,
        availableSeats: 22,
        class: 'economy',
    },
    {
        id: 'FL009',
        flightNumber: 'SQ878',
        airline: '新加坡航空',
        departure: {
            airport: 'TPE',
            time: '07:20',
            date: '2026-01-25',
        },
        arrival: {
            airport: 'SIN',
            time: '12:05',
            date: '2026-01-25',
        },
        duration: '4h 45m',
        price: 13200,
        availableSeats: 38,
        class: 'economy',
    },
    {
        id: 'FL010',
        flightNumber: 'BR205',
        airline: '長榮航空',
        departure: {
            airport: 'TPE',
            time: '18:50',
            date: '2026-01-25',
        },
        arrival: {
            airport: 'SIN',
            time: '23:30',
            date: '2026-01-25',
        },
        duration: '4h 40m',
        price: 12800,
        availableSeats: 44,
        class: 'economy',
    },
    {
        id: 'FL011',
        flightNumber: 'TG633',
        airline: '泰國航空',
        departure: {
            airport: 'TPE',
            time: '13:15',
            date: '2026-01-25',
        },
        arrival: {
            airport: 'BKK',
            time: '16:10',
            date: '2026-01-25',
        },
        duration: '3h 55m',
        price: 10500,
        availableSeats: 56,
        class: 'economy',
    },
    {
        id: 'FL012',
        flightNumber: 'BR061',
        airline: '長榮航空',
        departure: {
            airport: 'TPE',
            time: '20:30',
            date: '2026-01-25',
        },
        arrival: {
            airport: 'BKK',
            time: '23:20',
            date: '2026-01-25',
        },
        duration: '3h 50m',
        price: 11200,
        availableSeats: 31,
        class: 'economy',
    },
];

export const getFlightById = (id) => mockFlights.find(f => f.id === id);

export const searchFlights = (filters) => {
    let results = [...mockFlights];

    if (filters.from) {
        results = results.filter(f => f.departure.airport === filters.from);
    }

    if (filters.to) {
        results = results.filter(f => f.arrival.airport === filters.to);
    }

    if (filters.date) {
        results = results.filter(f => f.departure.date === filters.date);
    }

    if (filters.sortBy === 'price-asc') {
        results.sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === 'price-desc') {
        results.sort((a, b) => b.price - a.price);
    } else if (filters.sortBy === 'time') {
        results.sort((a, b) => a.departure.time.localeCompare(b.departure.time));
    }

    return results;
};
