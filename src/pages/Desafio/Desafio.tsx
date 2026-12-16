import { Link } from "react-router-dom";
import { HazardStripe } from "../../components/HazardStripe/HazardStripe";
import styles from "../Placeholder.module.css";

export function Desafio() {
  return (
    <main className={styles.page}>
      <HazardStripe />
      <h1 className={styles.title}>Achar violações</h1>
      <p className={styles.message}>Esta tela ainda está em construção.</p>
      <Link to="/" className={styles.backLink}>
        Voltar ao início
      </Link>
    </main>
  );
}
