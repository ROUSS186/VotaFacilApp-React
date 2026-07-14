// ======================================================
// Proyecto: VotaFácilApp
// Componente: Votaciones
// Autor: Rosmery Santana
// Evidencia: GA7-220501096-AA4-EV03
// Descripción:
// Muestra el módulo donde se gestionarán los procesos de
// votación de las asambleas.
// ======================================================

import Navbar from "../../components/Navbar/Navbar";

function Votaciones() {

    return (

        <>

            <Navbar />

            <div
                style={{
                    minHeight: "100vh",
                    background: "#111",
                    color: "white",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexDirection: "column"
                }}
            >

                <h1 style={{ color: "#d62828" }}>
                    Módulo de Votaciones
                </h1>

                <p>
                    Aquí se gestionarán las votaciones de las asambleas de
                    VotaFácilApp.
                </p>

            </div>

        </>

    );

}

export default Votaciones;