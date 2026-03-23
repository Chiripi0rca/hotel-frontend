import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';

function Habitaciones() {
    const [habitaciones, setHabitaciones] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const cargar = async () => {
            try {
                const response = await api.get('/api/room/all');
                setHabitaciones(response.data);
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
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Nuestras Habitaciones</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {habitaciones.map(hab => (
                        <div key={hab.id} className="bg-white rounded-lg shadow hover:shadow-lg transition">
                            {hab.photoUrls?.length > 0 && (
                                <img src={hab.photoUrls[0]} alt={hab.name}
                                    className="w-full h-48 object-cover rounded-t-lg" />
                            )}
                            <div className="p-4">
                                <h3 className="text-xl font-bold text-gray-800">{hab.name}</h3>
                                <p className="text-gray-500 text-sm mb-2">{hab.typeRoom}</p>
                                <p className="text-gray-600 text-sm mb-4">{hab.description}</p>
                                <div className="flex justify-between items-center">
                                    <span className="text-blue-600 font-bold text-lg">${hab.price}/noche</span>
                                    <button
                                        onClick={() => navigate(`/habitaciones/${hab.id}`)}
                                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                                        Ver detalle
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

export default Habitaciones;