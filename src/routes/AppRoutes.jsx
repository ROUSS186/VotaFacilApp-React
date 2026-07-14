// ======================================================
// Configuración de rutas
// Proyecto: VotaFácilApp
// Descripción:
// Define las rutas de navegación de la aplicación
// utilizando React Router.
// ======================================================

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/Login/Login";
import Dashboard from "../pages/Dashboard/Dashboard";
import Usuarios from "../pages/Usuarios/Usuarios";
import Asambleas from "../pages/Asambleas/Asambleas";
import Votaciones from "../pages/Votaciones/Votaciones";
import Resultados from "../pages/Resultados/Resultados";

function AppRoutes() {

    return (

        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Login />} />

                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/usuarios" element={<Usuarios />} />

                <Route path="/asambleas" element={<Asambleas />} />

                <Route path="/votaciones" element={<Votaciones />} />

                <Route path="/resultados" element={<Resultados />} />

            </Routes>

        </BrowserRouter>

    );

}

export default AppRoutes;