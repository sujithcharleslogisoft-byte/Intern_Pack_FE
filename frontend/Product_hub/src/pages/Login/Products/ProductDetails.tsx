import { useState } from "react";
import { ArrowLeft, Edit, Copy, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../../layouts/DashboardLayout/DashboardLayout";
import "./ProductDetails.css";

export function ProductDetails() {
  const navigate = useNavigate();
  
  const [selectedColor, setSelectedColor] = useState("black");
  
  const [selectedImage, setSelectedImage] = useState("main");

  const handleDuplicate = () => {
    alert("Duplicating product...");
  };

  return (
    <DashboardLayout>
      <div className="details-page-container">
        
        <nav className="breadcrumb-nav">
          <button onClick={() => navigate("/products")} className="breadcrumb-btn">
            <ArrowLeft size={16} />
            <span>Back to Products</span>
          </button>
          <span className="breadcrumb-divider">/</span>
          <span className="breadcrumb-current">Premium Wireless Headphones</span>
        </nav>

        <header className="details-header">
          <div>
            <h1>Premium Wireless Headphones</h1>
            <p className="sku-subtitle">SKU: WH-1000XM5-BLK</p>
          </div>
          <div className="header-actions">
            <button className="duplicate-btn" onClick={handleDuplicate}>
              <Copy size={16} />
              <span>Duplicate</span>
            </button>
            <button className="edit-product-btn" onClick={() => navigate("/products/add")}>
              <Edit size={16} />
              <span>Edit Product</span>
            </button>
          </div>
        </header>

        <div className="details-grid">
          
          <div className="left-column">
            
            <div className="details-card gallery-card">
              <div className="main-image-display">
                <div className="image-placeholder">
                  <span>Product Image Display</span>
                </div>
              </div>
              <div className="thumbnails-row">
                <button 
                  className={`thumb-btn ${selectedImage === "main" ? "active-thumb" : ""}`}
                  onClick={() => setSelectedImage("main")}
                >
                  Img 1
                </button>
                <button 
                  className={`thumb-btn ${selectedImage === "sub1" ? "active-thumb" : ""}`}
                  onClick={() => setSelectedImage("sub1")}
                >
                  Img 2
                </button>
                <button 
                  className={`thumb-btn ${selectedImage === "sub2" ? "active-thumb" : ""}`}
                  onClick={() => setSelectedImage("sub2")}
                >
                  Img 3
                </button>
                <button className="thumb-add-btn">
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <div className="details-card description-card">
              <h2>Product Description</h2>
              <p className="desc-paragraph">
                Industry-leading noise cancellation optimized for you. The newly developed 
                processors work together to deliver the most immersive sound experience 
                possible. Perfect for travel, work, or pure listening enjoyment.
              </p>
              <ul className="features-list">
                <li>Magnificent Sound, engineered to perfection.</li>
                <li>Crystal clear hands-free calling with precise voice pickup.</li>
                <li>Up to 30-hour battery life with quick charging (3 min charge for 3 hours of playback).</li>
                <li>Ultra-comfortable, lightweight design with soft fit leather.</li>
              </ul>
            </div>

            <div className="details-card history-card">
              <div className="section-header">
                <h2>Recent Stock History</h2>
                <a href="#history" className="view-log-link">View Full Log</a>
              </div>
              <table className="history-table">
                <thead>
                  <tr>
                    <th>DATE</th>
                    <th>TYPE</th>
                    <th>QUANTITY</th>
                    <th>USER</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Nov 02, 2023</td>
                    <td className="type-received">+ Received</td>
                    <td>500</td>
                    <td>System API</td>
                  </tr>
                  <tr>
                    <td>Oct 28, 2023</td>
                    <td className="type-shipped">- Shipped</td>
                    <td>120</td>
                    <td>Order Fulfillment</td>
                  </tr>
                  <tr>
                    <td>Oct 15, 2023</td>
                    <td className="type-adj">Adjustment</td>
                    <td>-5</td>
                    <td>Sarah Jenkins</td>
                  </tr>
                </tbody>
              </table>
            </div>

          </div>

          <div className="right-column">
            
            <div className="details-card pricing-status-card">
              <div className="status-header">
                <span className="label-tag">CURRENT PRICE</span>
                <span className="status-badge">In Stock</span>
              </div>
              <h2 className="price-tag">$349.99</h2>
              
              <div className="info-stats-grid">
                <div className="info-stat">
                  <span className="stat-name">Inventory</span>
                  <span className="stat-val">1,245 units</span>
                </div>
                <div className="info-stat">
                  <span className="stat-name">Category</span>
                  <span className="stat-val category-link">Electronics</span>
                </div>
                <div className="info-stat">
                  <span className="stat-name">Supplier</span>
                  <span className="stat-val">AudioTech Inc.</span>
                </div>
                <div className="info-stat">
                  <span className="stat-name">Added</span>
                  <span className="stat-val">Oct 12, 2023</span>
                </div>
              </div>
            </div>

            <div className="details-card variants-card">
              <h2>Variants</h2>
              <span className="variant-label">Color</span>
              <div className="color-swatches">
                <button 
                  className={`color-btn swatch-black ${selectedColor === "black" ? "selected-swatch" : ""}`}
                  onClick={() => setSelectedColor("black")}
                  title="Black"
                />
                <button 
                  className={`color-btn swatch-grey ${selectedColor === "grey" ? "selected-swatch" : ""}`}
                  onClick={() => setSelectedColor("grey")}
                  title="Grey"
                />
                <button 
                  className={`color-btn swatch-blue ${selectedColor === "blue" ? "selected-swatch" : ""}`}
                  onClick={() => setSelectedColor("blue")}
                  title="Blue"
                />
              </div>
            </div>

          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}

export default ProductDetails;
