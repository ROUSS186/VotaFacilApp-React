// ======================================================
// Componente reutilizable Input
// Proyecto: VotaFácilApp
// Descripción:
// Campo de entrada reutilizable para formularios de la
// aplicación.
// ======================================================

import "./Input.css";

function Input({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
}) {
  return (
    <div className="input-group">

      <label>{label}</label>

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />

    </div>
  );
}

export default Input;