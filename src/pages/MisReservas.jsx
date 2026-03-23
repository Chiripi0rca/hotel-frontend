import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../services/api';

function MisReservas() {
    const [reservas, setReservas] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const cargar = async () => {
            try {
                const response = await api.get('/api/reserva/mis-reservas');
                setReservas(response.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        cargar();
    }, []);

    const cancelar = async (id) => {
        if (!confirm('¿Cancelar esta reserva?')) return;
        try {
            await api.put(`/api/reserva/cancelar/${id}`);
            setReservas(reservas.map(r => r.id === id ? { ...r, estado: 'CANCELADA' } : r));
        } catch (err) {
            alert(err.response?.data?.message || 'Error al cancelar');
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
            <div className="max-w-4xl mx-auto px-6 py-10">
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Mis Reservas</h2>
                {reservas.length === 0 ? (
                    <p className="text-gray-500">No tienes reservas aun.</p>
                ) : (
                    <div className="space-y-4">
                        {reservas.map(r => (
                            <div key={r.id} className="bg-white p-6 rounded-lg shadow">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-bold text-lg">{r.nameRoom}</h3>
                                        <p className="text-gray-500">{r.checkIn} → {r.checkOut}</p>
                                        <p className="text-blue-600 font-bold">${r.precioTotal}</p>
                                    </div>
                                    <div className="flex flex-col items-end gap-2">
                                        <span className={`px-3 py-1 rounded-full text-sm ${colores[r.estado]}`}>
                                            {r.estado}
                                        </span>
                                        {r.estado === 'PENDIENTE' && (
                                            <button onClick={() => cancelar(r.id)}
                                                className="text-red-500 text-sm hover:underline">
                                                Cancelar
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default MisReservas;