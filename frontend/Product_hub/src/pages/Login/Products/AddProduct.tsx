import { useState } from "react";
import { ArrowLeft, Save, Upload, Info } from "lucide-react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../../layouts/DashboardLayout/DashboardLayout";
import "./AddProduct.css";

export function AddProduct() {
  const navigate = useNavigate();
  
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [sku, setSku] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("active");
  const [imageName, setImageName] = useState("");
  const [skuError, setSkuError] = useState("");

  const handleSkuChange = (val: string) => {
    setSku(val);
    const skuRegex = /^[a-zA-Z0-9-]+$/;
    if (val && !skuRegex.test(val)) {
      setSkuError("SKU format must contain only alphanumeric characters and hyphens.");
    } else {
      setSkuError("");
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (skuError) {
      alert("Please fix the errors before saving.");
      return;
    }
    
    alert(`Saving Product:\nName: ${name}\nPrice: $${price}\nSKU: ${sku}\nStock: ${stock}\nCategory: ${category}\nStatus: ${status}`);
    navigate("/products");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setImageName(e.target.files[0].name);
    }
  };

  return (
    <DashboardLayout>
      <form className="add-product-page" onSubmit={handleSave}>
        
        <header className="add-product-header">
          <div className="back-and-title">
            <button type="button" className="back-btn" onClick={() => navigate("/products")}>
              <ArrowLeft size={20} />
            </button>
            <div className="title-text">
              <span className="subtitle-tag">PRODUCTS</span>
              <h1>Add New Product</h1>
            </div>
          </div>
          <div className="header-buttons">
            <button type="button" className="cancel-btn" onClick={() => navigate("/products")}>
              Cancel
            </button>
            <button type="submit" className="save-btn">
              <Save size={16} />
              <span>Save Product</span>
            </button>
          </div>
        </header>

        <div className="add-product-grid">
          
          <div className="left-column">
            
            <div className="form-card">
              <h2>General Information</h2>
              
              <div className="form-group">
                <label>Product Name <span className="req">*</span></label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g., Wireless Noise-Cancelling Headphones"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <div className="label-row">
                  <label>Description</label>
                  <span className="optional-tag">Optional</span>
                </div>
                <textarea 
                  placeholder="Provide a detailed description of the product..."
                  rows={5}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
            </div>

            <div className="form-card">
              <h2>Pricing & Inventory</h2>
              
              <div className="pricing-row">
                <div className="form-group val-input-wrapper">
                  <label>Price <span className="req">*</span></label>
                  <div className="price-input-container">
                    <span className="currency-prefix">$</span>
                    <input 
                      type="number" 
                      step="0.01" 
                      required
                      placeholder="0.00"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group val-input-wrapper">
                  <div className="label-row">
                    <label>SKU (Stock Keeping Unit)</label>
                    <Info size={14} className="info-icon" />
                  </div>
                  <input 
                    type="text" 
                    placeholder="e.g., WH-1000XM4-BLK"
                    value={sku}
                    className={skuError ? "error-border" : ""}
                    onChange={(e) => handleSkuChange(e.target.value)}
                  />
                  {skuError && <span className="field-error-text">{skuError}</span>}
                </div>
              </div>

              <div className="form-group max-half-width">
                <label>Initial Stock</label>
                <input 
                  type="number" 
                  placeholder="0"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                />
              </div>
            </div>

          </div>

          <div className="right-column">
            
            <div className="form-card">
              <h2>Product Image</h2>
              <div className="upload-dropzone">
                <Upload size={32} className="upload-icon" />
                <span className="upload-text">Click to upload or drag and drop</span>
                <span className="upload-subtext">SVG, PNG, JPG or GIF (max. 800x400px)</span>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden-file-input"
                />
                {imageName && <span className="uploaded-file-name">{imageName}</span>}
              </div>
            </div>

            <div className="form-card">
              <h2>Organization</h2>
              
              <div className="form-group">
                <label>Category</label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">Select a category...</option>
                  <option value="electronics">Electronics</option>
                  <option value="furniture">Furniture</option>
                  <option value="accessories">Accessories</option>
                </select>
              </div>

              <div className="form-group">
                <label>Product Status</label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input 
                      type="radio" 
                      name="status" 
                      value="active"
                      checked={status === "active"}
                      onChange={() => setStatus("active")}
                    />
                    <span>Active</span>
                  </label>
                  <label className="radio-label">
                    <input 
                      type="radio" 
                      name="status" 
                      value="draft"
                      checked={status === "draft"}
                      onChange={() => setStatus("draft")}
                    />
                    <span>Draft</span>
                  </label>
                </div>
              </div>
            </div>

          </div>

        </div>
      </form>
    </DashboardLayout>
  );
}

export default AddProduct;
