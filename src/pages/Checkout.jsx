import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';

function Checkout() {
    const { state } = useLocation();
    const reserva = state?.reserva;
    const navigate = useNavigate();

const handlePagar = async () => {
    try {
        const response = await api.post(`/api/pago/crear/${reserva.id}`);
        const clientSecret = response.data;
        const paymentIntentId = clientSecret.split('_secret_')[0];
        console.log('PaymentIntentId:', paymentIntentId);
        
        await api.post('/api/pago/confirmar', { paymentIntentId });
        
        navigate('/mis-reservas');
    } catch (err) {
        alert(err.response?.data?.message || 'Error al procesar el pago');
    }
};
    if (!reserva) return <div className="text-center mt-20">No hay reserva</div>;

    return (
        <div>
            <Navbar />
            <div className="max-w-lg mx-auto px-6 py-10">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Checkout</h2>
                <div className="bg-white p-6 rounded-lg shadow mb-6">
                    <h3 className="font-bold text-lg mb-4">Resumen de reserva</h3>
                    <div className="space-y-2 text-gray-600">
                        <p>Habitacion: <span className="font-semibold text-gray-800">{reserva.nameRoom}</span></p>
                        <p>Check-in: <span className="font-semibold text-gray-800">{reserva.checkIn}</span></p>
                        <p>Check-out: <span className="font-semibold text-gray-800">{reserva.checkOut}</span></p>
                        <p>Noches: <span className="font-semibold text-gray-800">{reserva.totalNoche}</span></p>
                        <p className="text-xl font-bold text-blue-600 mt-4">Total: ${reserva.precioTotal}</p>
                    </div>
                </div>
                <button onClick={handlePagar}
                    className="w-full bg-blue-500 text-white py-3 rounded-lg text-lg hover:bg-blue-600">
                    Confirmar y Pagar
                </button>
            </div>
        </div>
    );
}

export default Checkout;