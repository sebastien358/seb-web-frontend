import Link from "next/link";
import styles from './Header.module.scss'

export default function Header() {
    return (
        <main className={styles['page']}>
            <header className={styles["header"]}>
                <Link href="/" className={styles["header__logo"]}>seb.</Link>
                <nav className={styles["header__nav"]}>
                    <Link href="#about" className={styles["header__link"]}>Accueil</Link>
                    <Link href="#projects" className={styles["header__link"]}>Projets</Link>
                    <Link href="#contact" className={styles["header__cta"]}>Contact</Link>
                </nav>
            </header>
        </main>
    )
}
