// ======================================================
// Proyecto: VotaFácilApp
// Componente: Gestión de Usuarios
// Autor: Rosmery Santana
// Evidencia: GA7-220501096-AA4-EV03
// Descripción:
// Permite registrar usuarios y visualizar los registros
// creados durante la ejecución de la aplicación.
// ======================================================

import { useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Input from "../../components/Input/Input";
import Button from "../../components/Button/Button";

import "./Usuarios.css";

function Usuarios() {

    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    const [documento, setDocumento] = useState("");
    const [correo, setCorreo] = useState("");
    const [telefono, setTelefono] = useState("");
    const [rol, setRol] = useState("Administrador");

    const [usuarios, setUsuarios] = useState([]);

    // Registra un nuevo usuario en la lista temporal.
    
    function registrarUsuario() {

        // Validación básica
        if (
            nombre.trim() === "" ||
            apellido.trim() === "" ||
            documento.trim() === "" ||
            correo.trim() === "" ||
            telefono.trim() === ""
        ) {
            alert("Por favor complete todos los campos.");
            return;
        }

        const nuevoUsuario = {
            nombre,
            apellido,
            documento,
            correo,
            telefono,
            rol
        };

        setUsuarios([...usuarios, nuevoUsuario]);

        // Limpiar formulario
        setNombre("");
        setApellido("");
        setDocumento("");
        setCorreo("");
        setTelefono("");
        setRol("Administrador");

        alert("Usuario registrado correctamente.");
    }

    return (

        <>

            <Navbar />

            <div className="usuarios-container">

                <div className="usuarios-content">

                    <h1>Registro de Usuarios</h1>

                    <Input
                        label="Nombre"
                        placeholder="Ingrese el nombre"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                    />

                    <Input
                        label="Apellido"
                        placeholder="Ingrese el apellido"
                        value={apellido}
                        onChange={(e) => setApellido(e.target.value)}
                    />

                    <Input
                        label="Documento"
                        placeholder="Ingrese el documento"
                        value={documento}
                        onChange={(e) => setDocumento(e.target.value)}
                    />

                    <Input
                        label="Correo"
                        placeholder="Ingrese el correo electrónico"
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}
                    />

                    <Input
                        label="Teléfono"
                        placeholder="Ingrese el teléfono"
                        value={telefono}
                        onChange={(e) => setTelefono(e.target.value)}
                    />

                    <div className="form-group">

                        <label>Rol</label>

                        <select
                            value={rol}
                            onChange={(e) => setRol(e.target.value)}
                        >
                            <option>Administrador</option>
                            <option>Residente</option>
                            <option>Presidente Consejo</option>
                            <option>Revisor Fiscal</option>
                        </select>

                    </div>

                    <Button
                        texto="Registrar Usuario"
                        onClick={registrarUsuario}
                    />

                    <hr />

                    <h2>Usuarios registrados</h2>

                    <table>

                        <thead>

                            <tr>
                                <th>Nombre</th>
                                <th>Apellido</th>
                                <th>Documento</th>
                                <th>Rol</th>
                            </tr>

                        </thead>

                        <tbody>

                            {usuarios.length === 0 ? (

                                <tr>
                                    <td colSpan="4">
                                        No hay usuarios registrados.
                                    </td>
                                </tr>

                            ) : (

                                usuarios.map((usuario, index) => (

                                    <tr key={index}>
                                        <td>{usuario.nombre}</td>
                                        <td>{usuario.apellido}</td>
                                        <td>{usuario.documento}</td>
                                        <td>{usuario.rol}</td>
                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </>

    );

}

export default Usuarios;