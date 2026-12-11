
import "./Button.css";

function Button({
  children,
  bgColor = "#474B55",
  textColor = "#FFFFFF",
  onClick,
  className = "",
}) {
  return (
    <button
      className={`custom-button ${className}`}
      style={{
        backgroundColor: bgColor,
        color: textColor,
      }}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
