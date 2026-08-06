import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import "./Input.css";
import type { InputProps } from "./Input.types";

function PasswordInput({
  label,
  placeholder,
  value,
  onChange,
  error,
  required = false,
}: Omit<InputProps, "type">) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="input-group">
      <label className="input-label">
        {label}
        {required && <span className="required">*</span>}
      </label>

      <div className="password-wrapper">
        <input
          className={`input-field ${error ? "input-error" : ""}`}
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />

        <button
          type="button"
          className="password-toggle"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>

      {error && <p className="error-text">{error}</p>}
    </div>
  );
}

export default PasswordInput;