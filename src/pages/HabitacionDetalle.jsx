import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';

function HabitacionDetalle() {
    const { id } = useParams();
    const [habitacion, setHabitacion] = useState(null);
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const cargar = async () => {
            try {
                const response = await api.get(`/api/room/${id}`);
                setHabitacion(response.data);
            } catch (err) {
                console.error(err);
            }
        };
        cargar();
    }, [id]);

const handleReservar = async () => {
    setError('');
    try {
        const response = await api.post('/api/reserva/create', {
            checkIn,
            checkOut,
            roomId: Number(id)
        });
        console.log('Reserva creada:', response.data);  
        navigate('/checkout', { state: { reserva: response.data } });
    } catch (err) {
        setError(err.response?.data?.message || 'Error al crear la reserva');
    }
};

    if (!habitacion) return <div className="text-center mt-20">Cargando...</div>;

    return (
        <div>
            <Navbar />
            <div className="max-w-4xl mx-auto px-6 py-10">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">{habitacion.name}</h2>
                <p className="text-gray-500 mb-6">{habitacion.typeRoom} — Capacidad: {habitacion.capacity} personas</p>

                {habitacion.photoUrls?.length > 0 && (
                    <div className="grid grid-cols-2 gap-4 mb-6">
                        {habitacion.photoUrls.map((url, i) => (
                            <img key={i} src={url} alt={habitacion.name}
                                className="w-full h-48 object-cover rounded-lg" />
                        ))}
                    </div>
                )}

                <p className="text-gray-600 mb-6">{habitacion.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                    {habitacion.amenities?.map(a => (
                        <span key={a} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">{a}</span>
                    ))}
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-xl font-bold mb-4">Reservar — ${habitacion.price}/noche</h3>
                    {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-gray-700 mb-1">Check-in</label>
                            <input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)}
                                className="w-full border rounded px-3 py-2" />
                        </div>
                        <div>
                            <label className="block text-gray-700 mb-1">Check-out</label>
                            <input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)}
                                className="w-full border rounded px-3 py-2" />
                        </div>
                    </div>
                    <button onClick={handleReservar}
                        className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
                        Reservar ahora
                    </button>
                </div>
            </div>
        </div>
    );
}

export default HabitacionDetalle;