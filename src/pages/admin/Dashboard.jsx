import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import api from '../../services/api';

function AdminDashboard() {
    const [reservas, setReservas] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const cargar = async () => {
            try {
                const response = await api.get('/api/reserva/all');
                setReservas(response.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        cargar();
    }, []);

    if (loading) return <div className="text-center mt-20">Cargando...</div>;

    return (
        <div>
            <Navbar />
            <div className="max-w-6xl mx-auto px-6 py-10">
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Panel Admin</h2>

                <div className="grid grid-cols-3 gap-6 mb-10">
                    <div className="bg-white p-6 rounded-lg shadow text-center">
                        <p className="text-gray-500 text-sm">Total reservas</p>
                        <p className="text-3xl font-bold text-blue-600">{reservas.length}</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow text-center">
                        <p className="text-gray-500 text-sm">Pendientes</p>
                        <p className="text-3xl font-bold text-yellow-500">
                            {reservas.filter(r => r.estado === 'PENDIENTE').length}
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow text-center">
                        <p className="text-gray-500 text-sm">Confirmadas</p>
                        <p className="text-3xl font-bold text-green-500">
                            {reservas.filter(r => r.estado === 'CONFIRMADA').length}
                        </p>
                    </div>
                </div>

                <div className="flex gap-4 mb-8">
                    <Link to="/admin/habitaciones"
                        className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600">
                        Gestionar Habitaciones
                    </Link>
                    <Link to="/admin/reservas"
                        className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600">
                        Gestionar Reservas
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;