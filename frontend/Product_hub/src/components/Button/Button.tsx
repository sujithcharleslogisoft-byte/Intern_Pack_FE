import "./Button.css";
import { ArrowRight } from "lucide-react";
import type { ButtonProps } from "./Button.types";

function Button({
  children,
  type = "button",
  disabled = false,
  loading = false,
  onClick,
}: ButtonProps) {
  return (
    <button
      type={type}
      className="button"
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading ? (
        "Loading..."
      ) : (
        <>
          <span>{children}</span>
          <ArrowRight size={18} />
        </>
      )}
    </button>
  );
}

export default Button;