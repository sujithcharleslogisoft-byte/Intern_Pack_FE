import "./Sidebar.css";

import {
  LayoutDashboard,
  Package,
  Boxes,
  Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <div className="logo-icon">P</div>
        <div className="logo-text">ProductHub</div>
      </div>

      <nav className="sidebar-nav">

        <NavLink to="/dashboard" className="sidebar-item">
          <LayoutDashboard size={20} />
          <p>Dashboard </p>
        </NavLink>

        <NavLink to="/products" className="sidebar-item">
          <Package size={20} />
          <p>Products</p>
        </NavLink>

        <NavLink to="/categories" className="sidebar-item">
          <Boxes size={20} />
          <p>categories</p>
        </NavLink>
      </nav>

      

    </aside>
  );
}

export default Sidebar;