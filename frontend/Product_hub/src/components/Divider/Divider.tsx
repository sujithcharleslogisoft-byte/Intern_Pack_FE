import "./Divider.css";

interface DividerProps {
  text: string;
}

function Divider({ text }: DividerProps) {
  return (
    <div className="divider">
      <span className="divider-line"></span>

      <span className="divider-text">{text}</span>

      <span className="divider-line"></span>
    </div>
  );
}

export default Divider;