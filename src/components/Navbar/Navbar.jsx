// ======================================================
// Proyecto: VotaFácilApp
// Componente: Barra de Navegación
// Autor: Rosmery Santana
// Evidencia: GA7-220501096-AA4-EV03
// Descripción:
// Contiene el menú principal y permite navegar entre los
// módulos de la aplicación mediante React Router.
// ======================================================

import "./Navbar.css";

import { useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    return (

        <nav className="navbar">

            <div
                className="logo-app"
                onClick={() => navigate("/dashboard")}
            >
                VotaFácilApp
            </div>

            <ul>

                <li onClick={() => navigate("/dashboard")}>
                    Dashboard
                </li>

                <li onClick={() => navigate("/usuarios")}>
                    Usuarios
                </li>

                <li onClick={() => navigate("/asambleas")}>
                    Asambleas
                </li>

                <li onClick={() => navigate("/votaciones")}>
                    Votaciones
                </li>

                <li onClick={() => navigate("/resultados")}>
                    Resultados
                </li>

                <li onClick={() => navigate("/")}>
                    Salir
                </li>

            </ul>

        </nav>

    );

}

export default Navbar;