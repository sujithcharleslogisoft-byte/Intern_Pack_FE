import { TrendingUp, TrendingDown } from "lucide-react";
import './StatCard.css'

export interface StatCardProps {
  title: string;
  value: string;
  change?: string | null;
  isPositive?: boolean;
  icon: React.ReactNode;
  iconBgType?: "blue" | "cyan" | "red" | "orange";
}


export function StatCard({
  title,
  value,
  change,
  isPositive,
  icon,
  iconBgType = "blue",
}: StatCardProps)  {
    return (
    <div className="stat-card">
      <div className="stat-card-header">
        <div className={`icon-container icon-bg-${iconBgType}`}>
          {icon}
        </div>
        {change && (
          <span className={`trend-badge ${isPositive === true ? "trend-up" : isPositive === false ? "trend-down" : "trend-neutral"}`}>
            {isPositive === true && <TrendingUp size={12} />}
            {isPositive === false && <TrendingDown size={12} />}
            {change}
          </span>
        )}
      </div>
      <div className="stat-card-body">
        <span className="stat-label">{title}</span>
        <h2 className="stat-value">{value}</h2>
      </div>
    </div>
  );
    
}