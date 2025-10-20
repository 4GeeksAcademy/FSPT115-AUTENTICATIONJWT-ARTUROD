import React from "react";
import { Link, useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Navbar = () => {
    const { store, dispatch } = useGlobalReducer();
    const navigate = useNavigate();

    const handleLogout = () => {

        dispatch({ type: "LOGOUT" });
        navigate("/");
    };

    return (
        <nav className="navbar navbar-light bg-light mb-3">
            <div className="container">
                <Link to="/">
                    <span className="navbar-brand mb-0 h1">Artureyy</span>
                </Link>
                <div className="ml-auto">

                    {store.token ? (

                        <button onClick={handleLogout} className="btn btn-danger">
                            Cerrar Sesión
                        </button>
                    ) : (

                        <>
                            <Link to="/" className="btn btn-primary me-2">
                                Iniciar Sesión
                            </Link>
                            <Link to="/signup" className="btn btn-success">
                                Registrarse
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};