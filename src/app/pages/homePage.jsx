import Header from "../componentes/header";
import Footer from "../componentes/footer";
import Image from "next/image";
import Hotel from '../img/images.jpg'
import styles from "../estilizar/homePage.module.css";

export default function HomePage(){
    return(
        <>
            <Header titulo='hotel Inn Terraço'/>
            <main className={styles.main}>
                <section className={`${styles.section} ${styles.hero}`} id="home">
                    <h2 className={styles.sectionTitle}>Bem-vindo ao Inn Terraço</h2>
                    <p className={styles.heroText}>Desfrute de conforto, hospitalidade e uma experiência única no coração da cidade. Sua melhor estadia começa aqui.</p>
                    <div className={styles.imageWrapper}>
                        <Image src={Hotel} width={650} height={400} alt="Hotel Inn Terraço" />
                    </div>
                </section>

                <section className={styles.section} id="sobre">
                    <h2 className={styles.sectionTitle}>Sobre</h2>
                    <p className={styles.sectionText}>O Inn Terraço oferece quartos acolhedores, serviço cordial e ambiente elegante para viajantes a negócios ou lazer. Venha conhecer nossas instalações e sentir-se em casa.</p>
                </section>

                <section className={`${styles.section} ${styles.reserveBox}`} id="reserva">
                    <div>
                        <h2 className={styles.sectionTitle}>Reserva</h2>
                        <p className={styles.sectionText}>Garanta já sua reserva online e escolha o melhor quarto para sua estadia. Fácil, rápido e seguro.</p>
                    </div>
                    <button className={styles.reserveButton}>Reservar agora</button>
                </section>
            </main>
            <Footer/>
        </>
    )
}