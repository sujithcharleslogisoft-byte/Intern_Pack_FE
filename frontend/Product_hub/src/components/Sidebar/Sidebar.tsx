import "./Sidebar.css";

import {
  LayoutDashboard,
  Package,
  Boxes,
  Settings,
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">


      <div className="sidebar-logo">

        <div className="logo-icon">
          P
        </div>

        <div className="logo-text">
          ProductHub
        </div>

      </div>


      <nav className="sidebar-nav">

        <button className="sidebar-item active">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </button>

        <button className="sidebar-item">
          <Package size={20} />
          <span>Products</span>
        </button>

        <button className="sidebar-item">
          <Boxes size={20} />
          <span>Categories</span>
        </button>

        <button className="sidebar-item">
          <Settings size={20} />
          <span>Settings</span>
        </button>

      </nav>


      <div className="sidebar-user">

        <div className="avatar">
          A
        </div>

        <div>

          <h4>Admin</h4>

          <p>Administrator</p>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;