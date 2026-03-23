import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

function Navbar() {
    const { user, logout, isAdmin, isLoggedIn } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await api.post('/api/auth/logout');
        } catch (err) {
            console.error(err);
        } finally {
            logout();
            navigate('/login');
        }
    };

    return (
        <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
            <Link to="/" className="text-xl font-bold">Hotel</Link>
            <div className="flex gap-6 items-center">
                <Link to="/habitaciones" className="hover:underline">Habitaciones</Link>
                {isLoggedIn() && (
                    <>
                        <Link to="/mis-reservas" className="hover:underline">Mis Reservas</Link>
                        <Link to="/perfil" className="hover:underline">Perfil</Link>
                        {isAdmin() && (
                            <Link to="/admin" className="hover:underline">Admin</Link>
                        )}
                        <span className="text-blue-200">Hola, {user?.name}</span>
                        <button onClick={handleLogout} className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-blue-100">
                            Cerrar sesion
                        </button>
                    </>
                )}
                {!isLoggedIn() && (
                    <>
                        <Link to="/login" className="hover:underline">Login</Link>
                        <Link to="/register" className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-blue-100">Registrarse</Link>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;