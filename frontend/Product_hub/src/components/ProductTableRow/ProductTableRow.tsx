import { Edit2, Trash2 } from "lucide-react";
import { Badge } from "../Badge/Badge";
import "./ProductTableRow.css";

export interface Product {
  id: string;
  name: string;
  category: string;
  categoryVariant: "primary" | "secondary" | "neutral";
  price: number;
  stock: number;
  avatarInitials: string;
  avatarColor: string;
}

export interface ProductTableRowProps {
  product: Product;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function ProductTableRow({
  product,
  isSelected,
  onSelect,
  onEdit,
  onDelete,
}: ProductTableRowProps) {
  const isLowStock = product.stock <= 5;

  return (
    <tr className={`product-table-row ${isSelected ? "row-selected" : ""}`}>
      <td className="cell-checkbox">
        <input 
          type="checkbox" 
          checked={isSelected}
          onChange={() => onSelect(product.id)}
        />
      </td>

      <td className="cell-product">
        <div className="product-row-info">
          <div className={`product-row-avatar bg-${product.avatarColor}`}>
            {product.avatarInitials}
          </div>
          <span className="product-row-name">{product.name}</span>
        </div>
      </td>

      <td className="cell-category">
        <Badge variant={product.categoryVariant}>{product.category}</Badge>
      </td>

      <td className="cell-price">
        ${product.price.toFixed(2)}
      </td>

      <td className="cell-stock">
        <div className="stock-level-wrapper">
          <span className={isLowStock ? "text-danger" : ""}>{product.stock}</span>
          {isLowStock && <Badge variant="danger">LOW</Badge>}
        </div>
      </td>

      <td className="cell-actions">
        <div className="actions-wrapper">
          <button className="action-btn-edit" onClick={() => onEdit?.(product.id)} title="Edit">
            <Edit2 size={16} />
          </button>
          <button className="action-btn-delete" onClick={() => onDelete?.(product.id)} title="Delete">
            <Trash2 size={16} />
          </button>
        </div>
      </td>
    </tr>
  );
}
