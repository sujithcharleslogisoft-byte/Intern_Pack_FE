import React, { useState, useEffect } from "react";
import { X, Save, Upload, Info } from "lucide-react";
import { createProduct, getCategories, updateProduct } from "../../services/api";
import type { Category } from "../../services/api";
import "./AddProductModal.css";

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveSuccess: () => void;
  productToEdit?: any | null;
}

export function AddProductModal({ isOpen, onClose, onSaveSuccess, productToEdit }: AddProductModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [sku, setSku] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState("");
  const [imageName, setImageName] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [skuError, setSkuError] = useState("");
  const [categoriesList, setCategoriesList] = useState<Category[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const fetchCategories = async () => {
        try {
          const data = await getCategories();
          setCategoriesList(data);
        } catch (err) {
          console.error("Failed to load categories:", err);
        }
      };
      fetchCategories();

      if (productToEdit) {
        setName(productToEdit.title || "");
        setDescription(productToEdit.description || "");
        setPrice(String(productToEdit.price || ""));
        setStock(String(productToEdit.quantity || ""));
        setCategory(String(productToEdit.category || ""));
        setImageName(productToEdit.image ? "Current Product Image" : "");
        setImageFile(null);
      } else {
        setName("");
        setDescription("");
        setPrice("");
        setSku("");
        setStock("");
        setCategory("");
        setImageName("");
        setImageFile(null);
      }
    }
  }, [isOpen, productToEdit]);

  const handleSkuChange = (val: string) => {
    setSku(val);
    const skuRegex = /^[a-zA-Z0-9-]+$/;
    if (val && !skuRegex.test(val)) {
      setSkuError("SKU format must contain only alphanumeric characters and hyphens.");
    } else {
      setSkuError("");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setImageFile(file);
      setImageName(file.name);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (skuError) {
      alert("Please fix the errors before saving.");
      return;
    }
    if (!category) {
      alert("Please select a category.");
      return;
    }

    try {
      setIsSaving(true);
      const payload = {
        title: name,
        description,
        category: parseInt(category),
        price,
        quantity: parseInt(stock) || 0,
        image: imageFile,
      };

      if (productToEdit) {
        await updateProduct(productToEdit.id, payload);
        alert("Product updated successfully!");
      } else {
        await createProduct(payload);
        alert("Product saved successfully!");
      }
      
      // Reset form states
      setName("");
      setDescription("");
      setPrice("");
      setSku("");
      setStock("");
      setCategory("");
      setImageName("");
      setImageFile(null);
      
      onSaveSuccess();
      onClose();
    } catch (err) {
      alert("Failed to save product: " + (err as Error).message);
    } finally {
      setIsSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="product-modal-overlay">
      <div className="product-modal-content">
        <header className="product-modal-header">
          <h2>{productToEdit ? "Edit Product" : "Add New Product"}</h2>
          <button type="button" className="product-modal-close-btn" onClick={onClose} disabled={isSaving}>
            <X size={20} />
          </button>
        </header>

        <form className="product-modal-form" onSubmit={handleSubmit}>
          <div className="product-modal-scroll-area">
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
                  rows={4}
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

            <div className="form-card">
              <h2>Product Image</h2>
              <div className="upload-dropzone">
                <Upload size={32} className="upload-icon" />
                <span className="upload-text">Click to upload or drag and drop</span>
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
                <label>Category <span className="req">*</span></label>
                <select 
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">Select a category...</option>
                  {categoriesList.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <footer className="product-modal-footer">
            <button type="button" className="cancel-btn" onClick={onClose} disabled={isSaving}>
              Cancel
            </button>
            <button type="submit" className="save-btn" disabled={isSaving}>
              <Save size={16} />
              <span>{isSaving ? "Saving..." : "Save Product"}</span>
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}
