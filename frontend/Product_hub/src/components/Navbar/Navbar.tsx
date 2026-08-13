import { useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    navigate("/");
  };

  return (
    <div>
      <header className="navbar">
        Welcome to ProductHub
        <button className="logout-btn" onClick={handleLogout}> Logout</button>
      </header>
    </div>
  );
}

export default Navbar;