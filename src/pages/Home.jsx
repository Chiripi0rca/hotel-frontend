import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

function Home() {
    const navigate = useNavigate();

    return (
        <div>
            <Navbar />
            <div className="min-h-screen bg-gray-50">
                <div className="bg-blue-600 text-white py-24 text-center">
                    <h1 className="text-5xl font-bold mb-4">Bienvenido al Hotel</h1>
                    <p className="text-xl mb-8">Descubre nuestras habitaciones de lujo</p>
                    <button
                        onClick={() => navigate('/habitaciones')}
                        className="bg-white text-blue-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-50">
                        Ver Habitaciones
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Home;