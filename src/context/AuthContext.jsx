/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const name = localStorage.getItem('name');
        const rol = localStorage.getItem('rol');
        return name ? { name, rol } : null;
    });

    const login = (data) => {
        localStorage.setItem('token', data.token);
        localStorage.setItem('refreshToken', data.refreshToken);
        localStorage.setItem('name', data.name);
        localStorage.setItem('rol', data.rol);
        setUser({ name: data.name, rol: data.rol });
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('name');
        localStorage.removeItem('rol');
        setUser(null);
    };

    const isLoggedIn = () => !!localStorage.getItem('token');

    const isAdmin = () => localStorage.getItem('rol') === 'ROLE_ADMIN';

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoggedIn, isAdmin }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}