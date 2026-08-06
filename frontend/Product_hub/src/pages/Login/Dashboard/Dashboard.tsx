import { Package, Boxes, AlertCircle, DollarSign, Plus, MoreHorizontal } from "lucide-react";
import DashboardLayout from "../../../layouts/DashboardLayout/DashboardLayout";
import { StatCard } from "../../../components/Statcard/StatCard";
import { TopProductItem } from "../../../components/TopProductItem/TopProductItem";
import Button from "../../../components/Button/Button";
import "./Dashboard.css";

function Dashboard() {
  return (
    <DashboardLayout>
      <div className="dashboard-container">
        <header className="dashboard-header">
          <div className="header-text">
            <h1>Dashboard</h1>
            <p>Overview of your product ecosystem.</p>
          </div>
          <button className="add-product-btn" onClick={() => console.log("Add Product Action")}>
            <Plus size={18} />
            <span>Add Product</span>
          </button>
        </header>

        <section className="stats-grid">
          <StatCard
            title="Total Products"
            value="2,405"
            change="+ 12%"
            isPositive={true}
            icon={<Package size={20} />}
            iconBgType="blue"
          />
          <StatCard
            title="Active Categories"
            value="48"
            change="0%"
            icon={<Boxes size={20} />}
            iconBgType="cyan"
          />
          <StatCard
            title="Low Stock Alerts"
            value="12"
            change="- 4%"
            isPositive={false}
            icon={<AlertCircle size={20} />}
            iconBgType="red"
          />
          <StatCard
            title="Hello world"
            value="$124.5k"
            change="+ 24%"
            isPositive={true}
            icon={<DollarSign size={20} />}
            iconBgType="orange"
          />
        </section>

      
        </div>
    </DashboardLayout>
  );
}

export default Dashboard;
