import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { useEffect } from "react";

export const Private = () => {

    const { store, dispatch } = useGlobalReducer();
    const navigate = useNavigate();

    useEffect(() => {
        if (!store.token) {
            navigate('/');
        }
    }, [store.token, navigate]);

    useEffect(() => {
        const fetchProfileData = async () => {
            try {
                const response = await fetch(import.meta.env.VITE_BACKEND_URL + "/api/profile", {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${store.token}`
                    }
                });

                if (!response.ok) {
                    dispatch({ type: "LOGOUT" });
                    navigate('/');
                    throw new Error("Token inválido");
                }

                const userData = await response.json();
                
                dispatch({ type: "SET_USER_PROFILE", payload: userData });

            } catch (error) {
                console.error("Error al cargar el perfil:", error.message);
            }
        };

        if (store.token) {
            fetchProfileData();
        }
    }, [store.token, dispatch, navigate]);

    if (!store.token) {
        return <div className="text-center mt-5">Redirigiendo...</div>;
    }

    if (!store.user) {
        return <div className="text-center mt-5">Cargando perfil...</div>;
    }

    return (
        <div className="container text-center mt-5">
            <h2>Lo He Logrado Bro</h2>
            <h3>Hola, {store.user.email}!</h3>
            <p>
                Si logras ver esto es porque el token funciona correctamente. <br/> Pude haber hecho esto mejor pero se me borro el codespaces asi que me toco hacerlo de 0

            </p>
        </div>
    );
};