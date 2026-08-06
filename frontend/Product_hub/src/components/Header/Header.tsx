import "./Header.css";
import { Package } from "lucide-react";

interface HeaderProps {
  title: string;
  subtitle: string;
}

function Header({ title, subtitle }: HeaderProps) {
  return (
    <div className="auth-header">
      <div className="logo-container">
        <Package size={28} strokeWidth={1.5} />
      </div>

      <h1>{title}</h1>

      <p>{subtitle}</p>
    </div>
  );
}

export default Header;