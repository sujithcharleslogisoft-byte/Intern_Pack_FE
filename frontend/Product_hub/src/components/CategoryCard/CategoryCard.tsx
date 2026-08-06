import { Package, MoreVertical, Edit2, Trash2 } from "lucide-react";
import { useState } from "react";
import "./CategoryCard.css";

export interface Category {
  id: string;
  name: string;
  description: string;
  itemCount: number;
  icon: React.ReactNode;
}

export interface CategoryCardProps {
  category: Category;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function CategoryCard({ category, onEdit, onDelete }: CategoryCardProps) {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="category-card">
      {/* 1. Header & Dropdown Actions Menu */}
      <div className="cat-card-header">
        <div className="cat-icon-wrapper">
          {category.icon}
        </div>
        <div className="menu-container">
          <button className="menu-btn" onClick={() => setShowMenu(prev => !prev)}>
            <MoreVertical size={18} />
          </button>
          
          {showMenu && (
            <>
              <div className="menu-backdrop" onClick={() => setShowMenu(false)} />
              <ul className="dropdown-menu">
                <li onClick={() => { onEdit(category.id); setShowMenu(false); }}>
                  <Edit2 size={14} />
                  <span>Edit</span>
                </li>
                <li className="delete-item" onClick={() => { onDelete(category.id); setShowMenu(false); }}>
                  <Trash2 size={14} />
                  <span>Delete</span>
                </li>
              </ul>
            </>
          )}
        </div>
      </div>

      {/* 2. Title and Description */}
      <div className="cat-card-body">
        <h3 className="cat-title">{category.name}</h3>
        <p className="cat-description">{category.description}</p>
      </div>

      {/* 3. Footer */}
      <footer className="cat-card-footer">
        <div className="item-count">
          <Package size={16} />
          <span>{category.itemCount.toLocaleString()} items</span>
        </div>
        <button className="edit-text-btn" onClick={() => onEdit(category.id)}>
          EDIT
        </button>
      </footer>
    </div>
  );
}
