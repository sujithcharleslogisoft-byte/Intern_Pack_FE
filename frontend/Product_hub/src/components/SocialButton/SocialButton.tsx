import "./SocialButton.css";

interface SocialButtonProps {
  icon: React.ReactNode;
  text: string;
  onClick?: () => void;
}

function SocialButton({
  icon,
  text,
  onClick,
}: SocialButtonProps) {
  return (
    <button
      className="social-button"
      onClick={onClick}
      type="button"
    >
      <span>{icon}</span>

      <span>{text}</span>
    </button>
  );
}

export default SocialButton;