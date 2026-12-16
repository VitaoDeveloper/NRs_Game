import { HazardStripe } from "../../components/HazardStripe/HazardStripe";
import { ModeCard } from "../../components/ModeCard/ModeCard";
import styles from "./Home.module.css";

export function Home() {
  return (
    <main className={styles.page}>
      <HazardStripe />
      <h1 className={styles.title}>
        <span className={styles.titleLine}>NR em</span>
        <span className={styles.titleLine}>Jogo</span>
      </h1>
      <p className={styles.subtitle}>
        Aprenda as normas de segurança do trabalho encontrando o que está errado.
      </p>
      <div className={styles.grid}>
        <ModeCard
          to="/desafio"
          icon="🔍"
          title="Achar violações"
          description="Veja o cenário, aponte o que está errado e diga qual NR foi violada."
          variant="a"
        />
        <ModeCard
          to="/criativo"
          icon="🏗️"
          title="Montar cenário"
          description="Arraste os elementos e descubra se o seu cenário respeita as normas."
          variant="b"
        />
      </div>
      <footer className={styles.footer}>
        Protótipo da tela inicial. O nome do jogo é provisório.
      </footer>
    </main>
  );
}
