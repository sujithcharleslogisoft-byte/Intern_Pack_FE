import "./TopProductItem.css";

export interface TopProductItemProps {
  name: string;
  category: string;
  salesCount: number;
  avatarText: string;
  theme?: "blue" | "green" | "purple" | "orange";
}

export function TopProductItem({
  name,
  category,
  salesCount,
  avatarText,
  theme = "blue",
}: TopProductItemProps) {
  return (
    <li className="product-item">
      <div className={`product-avatar avatar-${theme}`}>
        {avatarText}
      </div>

      <div className="product-details">
        <h4 className="product-name">{name}</h4>
        <span className="product-cat">{category}</span>
      </div>

      <div className="product-sales">
        <span className="sales-num">
          {salesCount.toLocaleString()}
        </span>

        <span className="sales-label">Sales</span>
      </div>
    </li>
  );
}