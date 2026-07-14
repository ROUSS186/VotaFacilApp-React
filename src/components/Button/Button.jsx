// ======================================================
// Componente reutilizable Button
// Proyecto: VotaFácilApp
// Descripción:
// Botón reutilizable utilizado en los diferentes módulos
// del sistema.
// ======================================================

import "./Button.css";

function Button({ texto, onClick, type = "button" }) {
  return (
    <button
      className="btn"
      type={type}
      onClick={onClick}
    >
      {texto}
    </button>
  );
}

export default Button;