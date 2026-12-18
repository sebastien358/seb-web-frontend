import Link from "next/link";
import styles from './Header.module.scss'
import {usePathname} from "next/navigation";

export default function Header() {
    const pathname = usePathname()

    return (
        <main className={styles['page']}>
            <header className={styles["header"]}>
                <Link href="/" className={styles["header__logo"]}>seb.</Link>
                <nav className={styles["header__nav"]}>
                    <Link href="/" className={`${styles["header__link"]} ${pathname ? styles["header__link--active"] : ""}`}>Accueil</Link>
                    <Link href="#projects" className={styles["header__link"]}>Projets</Link>
                    <Link href="#contact" className={styles["header__cta"]}>Contact</Link>
                </nav>
            </header>
        </main>
    )
}
