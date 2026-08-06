import "./AuthCard.css";

interface AuthCardProps {
  children: React.ReactNode;
}

function AuthCard({ children }: AuthCardProps) {
  return <div className="auth-card">{children}</div>;
}

export default AuthCard;