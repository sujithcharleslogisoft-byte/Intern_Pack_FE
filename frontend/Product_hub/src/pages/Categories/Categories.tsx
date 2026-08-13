import { useState, useEffect } from "react";
import { Sparkles, Laptop, Sofa, Shirt } from "lucide-react";
import DashboardLayout from "../../layouts/DashboardLayout/DashboardLayout";
import { getCategories, createCategory, updateCategory } from "../../services/api";
import "./Categories.css";

interface Category {
  id: string;
  name: string;
  description: string;
  itemCount: number;
  iconName: string;
}

function CategoryCard({ 
  category,
  onEdit, 
  onDelete
}: { 
  category: Category; 
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const getIcon = (name: string) => {
    if (name === "laptop") return <Laptop size={24} />;
    if (name === "sofa") return <Sofa size={24} />;
    if (name === "shirt") return <Shirt size={24} />;
    if (name === "sparkles") return <Sparkles size={24} />;
    return null;
  };

  return (
    <div className="student-category-card">
      <div className="card-top">
        <div className="card-icon">{getIcon(category.iconName)}</div>
        <div className="card-actions">
          <button className="edit-btn" onClick={() => onEdit(category.id)}>Edit</button>
          <button className="delete-btn" onClick={() => onDelete(category.id)}>Delete</button>
        </div>
      </div>

      <div className="card-middle">
        <h3>{category.name}</h3>
        <p>{category.description}</p>
      </div>

      <div className="card-bottom">
        <span className="item-count-text">{category.itemCount} items</span>
      </div>
    </div>
  );
}

export function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [categoryImage, setCategoryImage] = useState<File | null>(null);
  const [categoryToEdit, setCategoryToEdit] = useState<any | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const data = await getCategories();
      
      const getIconName = (name: string) => {
        const lowercaseName = name.toLowerCase();
        if (lowercaseName.includes("elec") || lowercaseName.includes("phone") || lowercaseName.includes("mobile") || lowercaseName.includes("laptop")) return "laptop";
        if (lowercaseName.includes("furn") || lowercaseName.includes("sofa") || lowercaseName.includes("chair")) return "sofa";
        if (lowercaseName.includes("apparel") || lowercaseName.includes("cloth") || lowercaseName.includes("shirt")) return "shirt";
        return "sparkles";
      };

      const mapped = data.map((cat: any) => ({
        id: String(cat.id),
        name: cat.name,
        description: `Product category for ${cat.name}`,
        itemCount: 0,
        iconName: getIconName(cat.name),
      }));
      setCategories(mapped);
    } catch (err) {
      console.error("Failed to load categories:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // handleEdit and handleDelete Functions
  const handleEdit = (id: string) => {
    const cat = categories.find(c => c.id === id);
    if (cat) {
      setCategoryToEdit(cat);
      setNewCategoryName(cat.name);
      setCategoryImage(null);
      setIsModalOpen(true);
    }
  };
  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      const filtered = categories.filter(c => c.id !== id);
      setCategories(filtered);
    }
  };
  // handleAdd Function
  const handleAdd = () => {
    setCategoryToEdit(null);
    setNewCategoryName("");
    setCategoryImage(null);
    setIsModalOpen(true);
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) {
      alert("Please enter a category name.");
      return;
    }

    try {
      setIsSaving(true);
      if (categoryToEdit) {
        await updateCategory(parseInt(categoryToEdit.id), newCategoryName, categoryImage);
        alert("Category updated successfully!");
      } else {
        await createCategory(newCategoryName, categoryImage);
        alert("Category added successfully!");
      }
      setIsModalOpen(false);
      setNewCategoryName("");
      setCategoryImage(null);
      setCategoryToEdit(null);
      fetchCategories();
    } catch (err) {
      alert("Failed to save category: " + (err as Error).message);
    } finally {
      setIsSaving(false);
    }
  };

  const filteredCategories = categories.filter(c => 
    c.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="categories-page">
        <div className="page-header">
          <div>
            <h1>Categories</h1>
            <p className="subtitle">Manage and organize your product taxonomy.</p>
          </div>
          <button className="add-button" onClick={handleAdd}>
            + Add Category
          </button>
        </div>

        <div className="search-box-container">
          <input 
            type="text"
            placeholder="Search categories..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="categories-grid">
          {loading ? (
            <p style={{ gridColumn: "1 / -1", textAlign: "center", color: "#666", padding: "32px" }}>
              Loading categories...
            </p>
          ) : filteredCategories.length > 0 ? (
            filteredCategories.map(cat => (
              <CategoryCard 
                key={cat.id} 
                category={cat} 
                onEdit={handleEdit} 
                onDelete={handleDelete}
              />
            ))
          ) : (
            <p className="no-results">No categories found matching your search.</p>
          )}
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>{categoryToEdit ? "Edit Category" : "Add New Category"}</h2>
            <form onSubmit={handleSaveCategory} className="modal-form">
              <div className="modal-form-group">
                <label htmlFor="catName">Category Name *</label>
                <input 
                  id="catName"
                  type="text" 
                  required
                  placeholder="e.g. Health & Fitness"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                />
              </div>

              <div className="modal-form-group">
                <label htmlFor="catImage">Category Image (Optional)</label>
                <input 
                  id="catImage"
                  type="file" 
                  accept="image/*"
                  onChange={(e) => {
                    if (e.target.files && e.target.files.length > 0) {
                      setCategoryImage(e.target.files[0]);
                    }
                  }}
                />
              </div>

              <div className="modal-actions">
                <button 
                  type="button" 
                  className="modal-cancel-btn" 
                  onClick={() => {
                    setIsModalOpen(false);
                    setNewCategoryName("");
                    setCategoryImage(null);
                    setCategoryToEdit(null);
                  }}
                  disabled={isSaving}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="modal-submit-btn"
                  disabled={isSaving}
                >
                  {isSaving ? "Saving..." : categoryToEdit ? "Save Changes" : "Save Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

export default Categories;
