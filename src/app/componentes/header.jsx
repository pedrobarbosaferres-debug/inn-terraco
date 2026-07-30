



import styles from "../estilizar/header.module.css";

export default function Header({titulo}){
    return(
        <header className={styles.header}>
            <h1 className={styles.brand}>Bem Vindo ao Inn Terraço</h1>
            <nav>
                <ul className={styles.navList}>
                    <li className={styles.navItem}><a className={`${styles.navLink} ${styles.activeLink}`} href="#home">home</a></li>
                    <li className={styles.navItem}><a className={styles.navLink} href="#sobre">sobre</a></li>
                    <li className={styles.navItem}><a className={styles.navLink} href="#reserva">Reserva</a></li>
                </ul>
            </nav>
        </header>
    )
}