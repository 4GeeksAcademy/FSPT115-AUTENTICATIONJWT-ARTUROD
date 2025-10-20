import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useGlobalReducer from '../hooks/useGlobalReducer';



export const Login = () => {

    const { dispatch } = useGlobalReducer(); 
    
    
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {

            const response = await fetch(import.meta.env.VITE_BACKEND_URL + "/api/login", {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.msg || "Credenciales inválidas");
            }

            const data = await response.json();
            

            dispatch({ type: "LOGIN_SUCCESS", payload: data });
            
            navigate('/private');

        } catch (error) {
            dispatch({ type: "AUTH_ERROR", payload: error.message });
            setError(error.message);
        }
    };

    return (
        <div className="container text-center mt-5" style={{ maxWidth: "400px" }}>
            <h2>Iniciar Sesión</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <input
                        type="email"
                        className="form-control"
                        placeholder="Correo Electrónico"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-3">
                    <input
                        type="password"
                        className="form-control"
                        placeholder="Contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                {error && <div className="alert alert-danger">{error}</div>}
                <button type="submit" className="btn btn-primary w-100">
                    Acceder
                </button>
            </form>
            <p className="mt-3">
                ¿No tienes cuenta? <Link to="/signup">Regístrate aquí</Link>
            </p>
        </div>
    );
};
