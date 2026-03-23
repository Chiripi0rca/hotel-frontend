import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute({ children, admin }) {
    const { isLoggedIn, isAdmin } = useAuth();

    if (!isLoggedIn()) {
        return <Navigate to="/login" />;
    }

    if (admin && !isAdmin()) {
        return <Navigate to="/" />;
    }

    return children;
}

export default ProtectedRoute;