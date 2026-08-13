  import { useState, useEffect } from "react";
  import {
    Package,
    Boxes,
    AlertCircle,
    DollarSign,
    Plus,
  } from "lucide-react";

  import DashboardLayout from "../../../layouts/DashboardLayout/DashboardLayout";
  import { StatCard } from "../../../components/Statcard/StatCard";
  import { TopProductItem } from "../../../components/TopProductItem/TopProductItem";
  import { AddProductModal } from "../../../components/AddProductModal/AddProductModal";
  import { getProducts, getCategories } from "../../../services/api";
  import "./Dashboard.css";

  interface Stat {
    title: string;
    value: string;
    change: string;
    isPositive: boolean;
    icon: React.ReactNode;
    iconBgType: "blue" | "cyan" | "red" | "orange";
  }

  interface Product {
    id: number;
    name: string;
    category: string;
    salesCount: number;
    avatarText: string;
    theme: "blue" | "green" | "purple" | "orange";
  }

  function Dashboard() {
    const [stats, setStats] = useState<Stat[]>([]);
    const [topProducts, setTopProducts] = useState<Product[]>([]);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    const loadDashboardData = async () => {
      try {
        const [productsData, categoriesData] = await Promise.all([
          getProducts({ pageSize: 100 }),
          getCategories(),
        ]);

        const totalProductsCount = productsData.count || productsData.results.length;
        const totalCategoriesCount = categoriesData.length;
        
        const lowStockCount = productsData.results.filter(
          (p) => p.quantity <= 5
        ).length;

        const totalValue = productsData.results.reduce(
          (sum, p) => sum + (parseFloat(p.price) || 0) * (p.quantity || 0),
          0
        );
        const formattedValue = totalValue >= 1000 
          ? `$${(totalValue / 1000).toFixed(1)}K` 
          : `$${totalValue.toFixed(0)}`;

        setStats([
          {
            title: "Total Products",
            value: String(totalProductsCount),
            change: "+12%",
            isPositive: true,
            icon: <Package size={20} />,
            iconBgType: "blue",
          },
          {
            title: "Categories",
            value: String(totalCategoriesCount),
            change: "+6%",
            isPositive: true,
            icon: <Boxes size={20} />,
            iconBgType: "cyan",
          },
          {
            title: "Low Stock",
            value: String(lowStockCount),
            change: "-4%",
            isPositive: false,
            icon: <AlertCircle size={20} />,
            iconBgType: "red",
          },
          {
            title: "Revenue",
            value: formattedValue,
            change: "+18%",
            isPositive: true,
            icon: <DollarSign size={20} />,
            iconBgType: "orange",
          },
        ]);

        const topList = productsData.results.slice(0, 4).map((p, idx) => ({
          id: p.id,
          name: p.title,
          category: p.category_name || "Uncategorized",
          salesCount: p.quantity * 3,
          avatarText: p.title.substring(0, 2).toUpperCase(),
          theme: (idx % 4 === 0 ? "blue" : idx % 4 === 1 ? "green" : idx % 4 === 2 ? "purple" : "orange") as "blue" | "green" | "purple" | "orange",
        }));
        setTopProducts(topList);

      } catch (err) {
        console.error("Failed to load dashboard data:", err);
      }
    };

    useEffect(() => {
      loadDashboardData();
    }, []);

    return (
      <DashboardLayout>
        <div className="dashboard-container">
          <header className="dashboard-header">
            <div className="header-text">
              <h1>Dashboard</h1>
              <p>Overview of your product ecosystem.</p>
            </div>

            <button className="add-product-btn" onClick={() => setIsAddModalOpen(true)}>
              <Plus size={18} />
              <h1>Add Product</h1>
            </button>
          </header>

        
          <div className="stats-grid">
            {stats.map((item) => (
              <StatCard
                key={item.title}
                title={item.title}
                value={item.value}
                change={item.change}
                isPositive={item.isPositive}
                icon={item.icon}
                iconBgType={item.iconBgType}
              />
            ))}
          </div>

          <div className="card-container">
            <div className="card-header">
              <h3>Top Products</h3>
            </div>

            <ul className="products-list">
              {topProducts.map((product) => (
                <TopProductItem
                  key={product.id}
                  name={product.name}
                  category={product.category}
                  salesCount={product.salesCount}
                  avatarText={product.avatarText}
                  theme={product.theme}
                />
              ))}
            </ul>
          </div>
        </div>
        <AddProductModal 
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onSaveSuccess={loadDashboardData}
        />
      </DashboardLayout>
    );
  }

  export default Dashboard;