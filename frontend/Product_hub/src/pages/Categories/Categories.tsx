import { useState } from "react";
import { Laptop, Sofa, Shirt } from "lucide-react";
import DashboardLayout from "../../layouts/DashboardLayout/DashboardLayout";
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
  const [categories, setCategories] = useState<Category[]>([
    {
      id: "1",
      name: "Electronics",
      description: "Smartphones, laptops, and smart home devices.",
      itemCount: 1248,
      iconName: "laptop",
    },
    {
      id: "2",
      name: "Furniture",
      description: "Seating, tables, beds, and storage solutions.",
      itemCount: 856,
      iconName: "sofa",
    },
    {
      id: "3",
      name: "Apparel",
      description: "Men's, women's, and children's clothing.",
      itemCount: 3102,
      iconName: "shirt",
    },
  ]);

  const [searchText, setSearchText] = useState("");

  const handleEdit = (id: string) => {
    alert("Editing category: " + id);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      const filtered = categories.filter(c => c.id !== id);
      setCategories(filtered);
    }
  };

  const handleAdd = () => {
    alert("Add new category clicked!");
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
          {filteredCategories.length > 0 ? (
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
    </DashboardLayout>
  );
}

export default Categories;
