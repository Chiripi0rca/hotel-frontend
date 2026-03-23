import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Habitaciones from './pages/Habitaciones';
import HabitacionDetalle from './pages/HabitacionDetalle';
import Checkout from './pages/Checkout';
import MisReservas from './pages/MisReservas';
import Perfil from './pages/Perfil';
import AdminDashboard from './pages/admin/Dashboard';
import AdminHabitaciones from './pages/admin/Habitaciones';
import AdminReservas from './pages/admin/Reservas';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/habitaciones" element={<Habitaciones />} />
          <Route path="/habitaciones/:id" element={<HabitacionDetalle />} />

          <Route path="/checkout" element={
            <ProtectedRoute><Checkout /></ProtectedRoute>
          } />
          <Route path="/mis-reservas" element={
            <ProtectedRoute><MisReservas /></ProtectedRoute>
          } />
          <Route path="/perfil" element={
            <ProtectedRoute><Perfil /></ProtectedRoute>
          } />

          <Route path="/admin" element={
            <ProtectedRoute admin><AdminDashboard /></ProtectedRoute>
          } />
          <Route path="/admin/habitaciones" element={
            <ProtectedRoute admin><AdminHabitaciones /></ProtectedRoute>
          } />
          <Route path="/admin/reservas" element={
            <ProtectedRoute admin><AdminReservas /></ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;