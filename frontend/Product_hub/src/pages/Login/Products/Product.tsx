import { useState, useEffect } from "react";
import { Plus, Search, ChevronDown } from "lucide-react";

import DashboardLayout from "../../../layouts/DashboardLayout/DashboardLayout";
import { ProductTableRow } from "../../../components/ProductTableRow/ProductTableRow";
import type { Product as TableProduct } from "../../../components/ProductTableRow/ProductTableRow";
import { AddProductModal } from "../../../components/AddProductModal/AddProductModal";
import { getProduct } from "../../../services/api";
import "./Products.css";

interface Product {
  id: number;
  title: string;
  price: string;
  quantity: number;
  category: number;
  category_name: string;
}

export function Products() {
  const [products, setProducts] = useState<TableProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState<any | null>(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `/api/products/?search=${encodeURIComponent(searchQuery)}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await response.json();

      const mappedProducts = data.results.map((product: Product) => ({
        id: String(product.id),
        name: product.title,
        category: product.category_name || "Uncategorized",

        categoryVariant:
          product.category % 3 === 0
            ? "primary"
            : product.category % 3 === 1
              ? "secondary"
              : "neutral",

        price: parseFloat(product.price) || 0,
        stock: product.quantity,

        avatarInitials: product.title
          .substring(0, 2)
          .toUpperCase(),

        avatarColor:
          product.id % 3 === 0
            ? "blue"
            : product.id % 3 === 1
              ? "purple"
              : "grey",
      }));

      setProducts(mappedProducts);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [searchQuery]);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(products.map((product) => product.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const handleEdit = async (id: string) => {
    try {
      const prod = await getProduct(parseInt(id));
      setProductToEdit(prod);
      setIsAddModalOpen(true);
    } catch (err) {
      alert("Failed to load product details: " + (err as Error).message);
    }
  };

  const handleDelete = (id: string) => {
    setProducts((prev) =>
      prev.filter((product) => product.id !== id)
    );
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

            <button
              className="add-product-btn"
              onClick={() => setIsAddModalOpen(true)}
            >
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
                    checked={
                      products.length > 0 &&
                      selectedIds.length === products.length
                    }
                    onChange={(e) =>
                      handleSelectAll(e.target.checked)
                    }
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
              {loading ? (
                <tr>
                  <td
                    colSpan={6}
                    style={{
                      textAlign: "center",
                      padding: "32px",
                      color: "#666",
                    }}
                  >
                    Loading products...
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    style={{
                      textAlign: "center",
                      padding: "32px",
                      color: "#666",
                    }}
                  >
                    No products found.
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <ProductTableRow
                    key={product.id}
                    product={product}
                    isSelected={selectedIds.includes(product.id)}
                    onSelect={handleSelectRow}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))
              )}
            </tbody>
          </table>

          <footer className="table-footer">
            <span className="results-count">
              Showing 1 to {products.length} of {products.length} results
            </span>

            <div className="pagination-buttons">
              <button className="pagination-btn" disabled>
                Previous
              </button>

              <button className="pagination-btn" disabled>
                Next
              </button>
            </div>
          </footer>
        </div>
      </div>
      <AddProductModal 
        isOpen={isAddModalOpen} 
        onClose={() => {
          setIsAddModalOpen(false);
          setProductToEdit(null);
        }} 
        onSaveSuccess={fetchProducts} 
        productToEdit={productToEdit}
      />
    </DashboardLayout>
  );
}

