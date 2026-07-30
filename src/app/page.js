import HomePage from "./pages/homePage";
import styles from "./estilizar/page.module.css";

export default function Home() {
  return (
    <div className={styles.pageWrapper}>
      <div className={styles.content}>
        <HomePage />
      </div>
    </div>
  );
}
