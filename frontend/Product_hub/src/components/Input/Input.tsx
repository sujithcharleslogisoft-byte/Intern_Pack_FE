import "./Input.css";
import type { InputProps } from "./Input.types";

function Input({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  required = false,
}: InputProps) {
  return (
    <div className="input-group">
      <label className="input-label">
        {label}
        {required && <span className="required">*</span>}
      </label>

      <input
        className={`input-field ${error ? "input-error" : ""}`}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />

      {error && <p className="error-text">{error}</p>}
    </div>
  );
}

export default Input;