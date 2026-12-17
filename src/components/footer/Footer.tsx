"use client"

import styles from "./Footer.module.scss";

import Link from "next/link";
const socials = ["LinkedIn", "【entity-GitHub¦canonical_name=GitHub】", "【entity-Instagram¦canonical_name=Instagram】"];

export default function Footer() {
    return (
        <footer className={styles['footer']}>
            <div className={styles["footer__card"]}>
                <Link href="mailto:contact@sebastien-petit.fr" className={styles["footer__mail"]}>
                    seb-web.sebastien-petit.fr/contact
                    <span className={styles["footer__arrow"]} aria-hidden="true">↗</span>
                </Link>
                <ul className={styles["footer__socials"]}>
                    {socials.map((s) => (
                        <li key={s}><a href="#" className={styles["footer__social"]}>{s}</a></li>
                    ))}
                </ul>
            </div>
        </footer>
    )
}