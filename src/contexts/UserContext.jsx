import { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState({
        isLoggedIn: false,
        name: '',
        email: '',
        phone: '',
        frequentFlyer: '',
        preferences: {
            seatPreference: 'window',
            mealPreference: 'regular',
        },
    });

    const login = (userData) => {
        setUser({
            ...userData,
            isLoggedIn: true,
        });
    };

    const logout = () => {
        setUser({
            isLoggedIn: false,
            name: '',
            email: '',
            phone: '',
            frequentFlyer: '',
            preferences: {
                seatPreference: 'window',
                mealPreference: 'regular',
            },
        });
    };

    const updateProfile = (updates) => {
        setUser(prev => ({
            ...prev,
            ...updates,
        }));
    };

    return (
        <UserContext.Provider value={{ user, login, logout, updateProfile }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};
