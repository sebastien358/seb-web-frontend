"use client"

import styles from "./Footer.module.scss";

import ImgLinkedin from '@/assets/images/LinkedIn_logo_initials.png'
import ImgGithub from '@/assets/images/github.png'
import ImgX from '@/assets/images/Twitter_new_X_logo.png'
import ImgFacebook from '@/assets/images/Facebook_Logo_2023.png'

import Link from "next/link";
import Image from "next/image";

const socials = [
    { id: 1, url: 'https://www.linkedin.com/in/sebastien-petit-pro', img: ImgLinkedin, alt: 'logo linkedin' },
    { id: 2, url: 'https://github.com/sebastien358', img: ImgGithub, alt: 'logo github' },
    { id: 3, url: 'https://www.facebook.com', img: ImgFacebook, alt: 'logo facebook' },
    { id: 4, url: 'https://x.com', img: ImgX, alt: 'logo x' }
];

export default function Footer() {
    return (
        <footer className={styles['footer']}>
            <div className={styles["footer__card"]}>
                <div className={styles["footer__email"]}>
                    <span>www.sebastien-petit.fr/contact</span>
                    <Link href="/contact" className={styles["footer__arrow"]}>↗</Link>
                </div>
                <div className={styles['footer__bottom']}>
                    <ul className={styles["footer__socials"]}>
                        {socials.map((s) => (
                            <Link key={s.id} href={s.url} className={styles["footer__social"]}>
                                <Image src={s.img} alt={s.alt} height={20} width={20} className={styles['footer__logo']} />
                            </Link>
                        ))}
                    </ul>
                    <div className={styles['footer__legals']}>
                        <span>© Sébastien Petit. Tous droits réservés.</span>
                        <Link href={"#"}> Mentions légales</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}