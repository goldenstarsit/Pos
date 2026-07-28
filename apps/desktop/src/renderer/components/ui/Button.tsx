import type {
  ReactNode
} from "react";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
}

export default function Button({
  children,
  onClick
}: ButtonProps) {
  return (
    <button
      type="button"
      className="ui-button"
      onClick={onClick}
    >
      {children}
    </button>
  );
}
