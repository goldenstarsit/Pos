import type {
  ReactNode
} from "react";

interface CardProps {
  children: ReactNode;
}

export default function Card({
  children
}: CardProps) {
  return (
    <section className="ui-card">
      {children}
    </section>
  );
}
