import { useState } from "react";
import { Plus, Search, ChevronDown } from "lucide-react";
import DashboardLayout from "../../../layouts/DashboardLayout/DashboardLayout";
import { ProductTableRow } from "../../../components/ProductTableRow/ProductTableRow";
import type { Product } from "../../../components/ProductTableRow/ProductTableRow";
import "./Products.css";

const initialProducts: Product[] = [
  {
    id: "1",
    name: "Echo Pro Headphones",
    category: "Electronics",
    categoryVariant: "primary",
    price: 299.00,
    stock: 42,
    avatarInitials: "EP",
    avatarColor: "blue"
  },
  {
    id: "2",
    name: "ErgoTask Chair",
    category: "Furniture",
    categoryVariant: "secondary",
    price: 149.50,
    stock: 3,
    avatarInitials: "EC",
    avatarColor: "purple"
  },
  {
    id: "3",
    name: "Minimalist Desk Lamp",
    category: "Accessories",
    categoryVariant: "neutral",
    price: 85.00,
    stock: 128,
    avatarInitials: "ML",
    avatarColor: "grey"
  }
];

export function Products() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(products.map(p => p.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectRow = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleEdit = (id: string) => {
    console.log("Edit product ID:", id);
  };

  const handleDelete = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <DashboardLayout>
      <div className="products-container">
        <header className="products-header">
          <div className="header-text">
            <h1>Products</h1>
            <p>Manage your inventory and product listings.</p>
          </div>
          
          <div className="header-actions">
            <div className="search-bar-wrapper">
              <Search size={16} />
              <input 
                type="text" 
                placeholder="Search products..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <button className="filter-dropdown-btn">
              <span>All Categories</span>
              <ChevronDown size={16} />
            </button>
            
            <button className="add-product-btn">
              <Plus size={16} />
              <span>Add Product</span>
            </button>
          </div>
        </header>

        <div className="table-card">
          <table className="products-table">
            <thead>
              <tr>
                <th className="cell-checkbox">
                  <input 
                    type="checkbox"
                    checked={selectedIds.length === products.length && products.length > 0}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                  />
                </th>
                <th>PRODUCT</th>
                <th>CATEGORY</th>
                <th>PRICE</th>
                <th>STOCK</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {products
                .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
                .map(product => (
                  <ProductTableRow
                    key={product.id}
                    product={product}
                    isSelected={selectedIds.includes(product.id)}
                    onSelect={handleSelectRow}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))
              }
            </tbody>
          </table>
          
          <footer className="table-footer">
            <span className="results-count">
              Showing 1 to {products.length} of {products.length} results
            </span>
            <div className="pagination-buttons">
              <button className="pagination-btn" disabled>Previous</button>
              <button className="pagination-btn" disabled>Next</button>
            </div>
          </footer>
        </div>
      </div>
    </DashboardLayout>
  );
}
