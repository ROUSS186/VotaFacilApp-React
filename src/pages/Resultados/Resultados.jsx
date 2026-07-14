// ======================================================
// Proyecto: VotaFácilApp
// Componente: Resultados
// Autor: Rosmery Santana
// Evidencia: GA7-220501096-AA4-EV03
// Descripción:
// Permite visualizar los resultados obtenidos en las
// votaciones realizadas.
// ======================================================

import Navbar from "../../components/Navbar/Navbar";

function Resultados() {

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
                    Resultados de Votaciones
                </h1>

                <p>
                    En este módulo se visualizarán los resultados de las
                    votaciones realizadas.
                </p>

            </div>

        </>

    );

}

export default Resultados;