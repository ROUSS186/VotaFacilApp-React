// ======================================================
// Proyecto: VotaFácilApp
// Componente: Login
// Autor: Rosmery Santana
// Evidencia: GA7-220501096-AA4-EV03
// Descripción:
// Este componente muestra la pantalla de inicio de sesión
// y permite acceder al Dashboard del sistema.
// ======================================================

import { useNavigate } from "react-router-dom";
import "./Login.css";

import Button from "../../components/Button/Button";
import Input from "../../components/Input/Input";

import logo from "../../assets/logo/logo.jpeg";

function Login() {

  const navigate = useNavigate();

  return (

    <div className="login-container">

      <div className="login-card">

        <img
          src={logo}
          alt="Logo VotaFácilApp"
          className="logo"
        />

        <h1>VotaFácilApp</h1>

        <Input
          label="Usuario"
          placeholder="Ingrese su usuario"
        />

        <Input
          label="Contraseña"
          type="password"
          placeholder="Ingrese su contraseña"
        />

        <Button
          texto="Iniciar sesión"
          onClick={() => navigate("/dashboard")}
        />

      </div>

    </div>

  );

}

export default Login;