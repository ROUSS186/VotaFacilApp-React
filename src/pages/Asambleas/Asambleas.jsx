// ======================================================
// Proyecto: VotaFácilApp
// Componente: Asambleas
// Autor: Rosmery Santana
// Evidencia: GA7-220501096-AA4-EV03
// Descripción:
// Presenta el módulo destinado a la gestión de las
// asambleas de propiedad horizontal.
// ======================================================

import Navbar from "../../components/Navbar/Navbar";

function Asambleas() {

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
                    Gestión de Asambleas
                </h1>

                <p>
                    En este módulo se podrán crear, editar y administrar las
                    asambleas de propiedad horizontal.
                </p>

            </div>

        </>

    );

}

export default Asambleas;