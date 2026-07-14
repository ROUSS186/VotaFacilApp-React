// ======================================================
// Proyecto: VotaFácilApp
// Componente: Dashboard
// Autor: Rosmery Santana
// Evidencia: GA7-220501096-AA4-EV03
// Descripción:
// Muestra el panel principal de la aplicación con acceso
// a los diferentes módulos del sistema.
// ======================================================

import "./Dashboard.css";
import Navbar from "../../components/Navbar/Navbar";

function Dashboard() {

    return (

        <>

            <Navbar />

            <div className="dashboard-container">

                <div className="dashboard-header">

                    <div>

                        <div className="dashboard-title">
                            Panel Principal
                        </div>

                        <div className="dashboard-user">
                            Bienvenido a VotaFácilApp
                        </div>

                    </div>

                </div>

                <div className="cards">

                    <div className="card">
                        <h2>Usuarios</h2>
                        <p>Administrar usuarios registrados.</p>
                    </div>

                    <div className="card">
                        <h2>Asambleas</h2>
                        <p>Crear y gestionar asambleas.</p>
                    </div>

                    <div className="card">
                        <h2>Votaciones</h2>
                        <p>Consultar procesos de votación.</p>
                    </div>

                    <div className="card">
                        <h2>Resultados</h2>
                        <p>Visualizar resultados en tiempo real.</p>
                    </div>

                </div>

            </div>

        </>

    );

}

export default Dashboard;