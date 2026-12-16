import { Link } from "react-router-dom";
import styles from "./ModeCard.module.css";

type ModeCardProps = {
  to: string;
  icon: string;
  title: string;
  description: string;
  variant: "a" | "b";
};

export function ModeCard({ to, icon, title, description, variant }: ModeCardProps) {
  const variantClass = variant === "a" ? styles.variantA : styles.variantB;

  return (
    <Link to={to} className={`${styles.card} ${variantClass}`}>
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
      <span className={styles.title}>{title}</span>
      <span className={styles.description}>{description}</span>
    </Link>
  );
}
