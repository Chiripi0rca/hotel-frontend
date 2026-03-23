import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../services/api';

function AdminHabitaciones() {
    const [habitaciones, setHabitaciones] = useState([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        roomName: '', description: '', typeRoom: 'SIMPLE',
        roomPrice: '', capacity: '', amenities: []
    });
    const [fotoId, setFotoId] = useState('');

    useEffect(() => {
        cargar();
    }, []);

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

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCrear = async (e) => {
        e.preventDefault();
        try {
            await api.post('/api/room/create', {
                ...formData,
                roomPrice: Number(formData.roomPrice),
                capacity: Number(formData.capacity)
            });
            alert('Habitacion creada');
            cargar();
        } catch (err) {
            alert(err.response?.data?.message || 'Error al crear');
        }
    };

const handleFoto = async (e) => {
    const files = e.target.files;
    if (!files.length || !fotoId) return;
    
    for (const file of files) {
        const form = new FormData();
        form.append('foto', file);
        try {
            await api.post(`/api/room/${fotoId}/fotos`, form);
        } catch (err) {
            alert('Error al subir foto', err);
            return;
        }
    }
    alert('Fotos subidas correctamente');
    cargar();
};

    if (loading) return <div className="text-center mt-20">Cargando...</div>;

    return (
        <div>
            <Navbar />
            <div className="max-w-6xl mx-auto px-6 py-10">
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Gestionar Habitaciones</h2>

                <form onSubmit={handleCrear} className="bg-white p-6 rounded-lg shadow mb-10 grid grid-cols-2 gap-4">
                    <h3 className="col-span-2 font-bold text-lg">Nueva Habitacion</h3>
                    <div>
                        <label className="block text-gray-700 mb-1">Nombre</label>
                        <input type="text" name="roomName" value={formData.roomName} onChange={handleChange}
                            className="w-full border rounded px-3 py-2" />
                    </div>
                    <div>
                        <label className="block text-gray-700 mb-1">Tipo</label>
                        <select name="typeRoom" value={formData.typeRoom} onChange={handleChange}
                            className="w-full border rounded px-3 py-2">
                            <option value="SIMPLE">Simple</option>
                            <option value="DOBLE">Doble</option>
                            <option value="SUITE">Suite</option>
                            <option value="FAMILIAR">Familiar</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-gray-700 mb-1">Precio por noche</label>
                        <input type="number" name="roomPrice" value={formData.roomPrice} onChange={handleChange}
                            className="w-full border rounded px-3 py-2" />
                    </div>
                    <div>
                        <label className="block text-gray-700 mb-1">Capacidad</label>
                        <input type="number" name="capacity" value={formData.capacity} onChange={handleChange}
                            className="w-full border rounded px-3 py-2" />
                    </div>
                    <div className="col-span-2">
                        <label className="block text-gray-700 mb-1">Descripcion</label>
                        <textarea name="description" value={formData.description} onChange={handleChange}
                            className="w-full border rounded px-3 py-2" rows={3} />
                    </div>
                    <button type="submit"
                        className="col-span-2 bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
                        Crear Habitacion
                    </button>
                </form>

                <div className="bg-white p-6 rounded-lg shadow mb-10">
                    <h3 className="font-bold text-lg mb-4">Subir foto a habitacion</h3>
                    <div className="flex gap-4 items-center">
                        <input type="number" placeholder="ID de habitacion" value={fotoId}
                            onChange={e => setFotoId(e.target.value)}
                            className="border rounded px-3 py-2 w-40" />
                        <label className="cursor-pointer bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                            Seleccionar foto
                            <input type="file" accept="image/*" multiple onChange={handleFoto} className="hidden" />
                        </label>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {habitaciones.map(hab => (
                        <div key={hab.id} className="bg-white rounded-lg shadow">
                            {hab.photoUrls?.length > 0 && (
                                <img src={hab.photoUrls[0]} alt={hab.name}
                                    className="w-full h-40 object-cover rounded-t-lg" />
                            )}
                            <div className="p-4">
                                <p className="font-bold">{hab.name}</p>
                                <p className="text-gray-500 text-sm">{hab.typeRoom} — {hab.capacity} personas</p>
                                <p className="text-blue-600 font-bold">${hab.price}/noche</p>
                                <p className="text-xs text-gray-400">ID: {hab.id}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default AdminHabitaciones;