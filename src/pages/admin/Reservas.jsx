import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../services/api';

function AdminReservas() {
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

    const cambiarEstado = async (id, estado) => {
        try {
            await api.put(`/api/reserva/update/${id}`, { estado });
            setReservas(reservas.map(r => r.id === id ? { ...r, estado } : r));
        } catch (err) {
            alert('Error al cambiar estado', err);
        }
    };

    const colores = {
        PENDIENTE: 'bg-yellow-100 text-yellow-700',
        CONFIRMADA: 'bg-green-100 text-green-700',
        CANCELADA: 'bg-red-100 text-red-700',
        COMPLETADA: 'bg-blue-100 text-blue-700'
    };

    if (loading) return <div className="text-center mt-20">Cargando...</div>;

    return (
        <div>
            <Navbar />
            <div className="max-w-6xl mx-auto px-6 py-10">
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Gestionar Reservas</h2>
                <div className="space-y-4">
                    {reservas.map(r => (
                        <div key={r.id} className="bg-white p-6 rounded-lg shadow flex justify-between items-center">
                            <div>
                                <p className="font-bold">{r.nameRoom}</p>
                                <p className="text-gray-500 text-sm">{r.username} — {r.userEmail}</p>
                                <p className="text-gray-500 text-sm">{r.checkIn} → {r.checkOut}</p>
                                <p className="text-blue-600 font-bold">${r.precioTotal}</p>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                                <span className={`px-3 py-1 rounded-full text-sm ${colores[r.estado]}`}>
                                    {r.estado}
                                </span>
                                <div className="flex gap-2">
                                    <button onClick={() => cambiarEstado(r.id, 'CONFIRMADA')}
                                        className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600">
                                        Confirmar
                                    </button>
                                    <button onClick={() => cambiarEstado(r.id, 'CANCELADA')}
                                        className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600">
                                        Cancelar
                                    </button>
                                    <button onClick={() => cambiarEstado(r.id, 'COMPLETADA')}
                                        className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600">
                                        Completar
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default AdminReservas;