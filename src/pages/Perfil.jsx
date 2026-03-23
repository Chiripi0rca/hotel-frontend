import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../services/api';

function Perfil() {
    const [perfil, setPerfil] = useState(null);
    const [formData, setFormData] = useState({ name: '', lastName: '', numberPhone: '' });
    const [loading, setLoading] = useState(true);
    const [mensaje, setMensaje] = useState('');

    useEffect(() => {
        const cargar = async () => {
            try {
                const response = await api.get('/api/user/perfil');
                setPerfil(response.data);
                setFormData({
                    name: response.data.name,
                    lastName: response.data.lastName,
                    numberPhone: response.data.numberPhone
                });
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        cargar();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleActualizar = async (e) => {
        e.preventDefault();
        try {
            await api.put('/api/user/perfil', formData);
            setMensaje('Perfil actualizado correctamente');
        } catch (err) {
            setMensaje('Error al actualizar', err);
        }
    };

    const handleFoto = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const form = new FormData();
        form.append('foto', file);
        try {
            const response = await api.post('/api/user/perfil/foto', form);
            setPerfil(response.data);
            setMensaje('Foto actualizada');
        } catch (err) {
            setMensaje('Error al subir foto', err);
        }
    };

    if (loading) return <div className="text-center mt-20">Cargando...</div>;

    return (
        <div>
            <Navbar />
            <div className="max-w-lg mx-auto px-6 py-10">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Mi Perfil</h2>

                <div className="bg-white p-6 rounded-lg shadow mb-6 text-center">
                    {perfil?.profilePictureUrl ? (
                        <img src={perfil.profilePictureUrl} alt="Foto"
                            className="w-24 h-24 rounded-full mx-auto mb-4 object-cover" />
                    ) : (
                        <div className="w-24 h-24 rounded-full bg-blue-100 mx-auto mb-4 flex items-center justify-center text-blue-500 text-2xl font-bold">
                            {perfil?.name?.[0]}
                        </div>
                    )}
                    <label className="cursor-pointer text-blue-500 hover:underline text-sm">
                        Cambiar foto
                        <input type="file" accept="image/*" onChange={handleFoto} className="hidden" />
                    </label>
                </div>

                {mensaje && <div className="bg-green-100 text-green-700 p-3 rounded mb-4">{mensaje}</div>}

                <form onSubmit={handleActualizar} className="bg-white p-6 rounded-lg shadow space-y-4">
                    <div>
                        <label className="block text-gray-700 mb-1">Nombre</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange}
                            className="w-full border rounded px-3 py-2" />
                    </div>
                    <div>
                        <label className="block text-gray-700 mb-1">Apellido</label>
                        <input type="text" name="lastName" value={formData.lastName} onChange={handleChange}
                            className="w-full border rounded px-3 py-2" />
                    </div>
                    <div>
                        <label className="block text-gray-700 mb-1">Telefono</label>
                        <input type="text" name="numberPhone" value={formData.numberPhone} onChange={handleChange}
                            className="w-full border rounded px-3 py-2" />
                    </div>
                    <button type="submit"
                        className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
                        Guardar cambios
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Perfil;