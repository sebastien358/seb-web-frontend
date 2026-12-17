import Image from "next/image";
import styles from "./page.module.scss";
import Link from "next/link";
import ImgHero from '@/assets/images/img-hero.jpg'

const projects = [
  { slug: "electricien", title: "Site Électricien", text: "Site vitrine + gestion clients. En ligne et à vendre en freelance.", link: "https://electricity.sebastien-petit.fr" },
  { slug: "portfolio", title: "Portfolio Freelance", text: "Ce site. Dark mode, cyan #08D2FF, pensé pour convertir.", link: "#" },
  { slug: "gestion", title: "App de Gestion", text: "Gestion clients, devis, suivi. Next.js + SCSS + Zustand.", link: "#" },
];

const socials = ["LinkedIn", "【entity-GitHub¦canonical_name=GitHub】", "【entity-Instagram¦canonical_name=Instagram】"];

export default function Home() {
  return (
      <main className={styles["home"]}>
        <header className={styles["header"]}>
          <Link href="/" className={styles["header__logo"]}>seb.</Link>
          <nav className={styles["header__nav"]}>
            <Link href="#about" className={styles["header__link"]}>Accueil</Link>
            <Link href="#projects" className={styles["header__link"]}>Projets</Link>
            <Link href="#contact" className={styles["header__cta"]}>Contact</Link>
          </nav>
        </header>

        <section className={styles["hero"]}>
          <div className={styles["hero__content"]}>
            <h1 className={styles["hero__title"]}>Design
              <span className={styles["hero__line"]}>
              <span className={styles["hero__amp"]}>&amp; </span>
                Déployer
            </span>
              Livrer
            </h1>
            <div className={styles["hero__actions"]}>
              <a href="#contact" className={styles["hero__btn"]}>Déployer </a>
              <span className={styles["hero__status"]}>
              <span className={styles["hero__dot"]} />
              Livrer
            </span>
            </div>
          </div>
          <div className={styles["hero__media"]}>
            <Image
                src={ImgHero}
                alt="Sébastien Petit"
                width={1120}
                height={894}
                priority
                className={styles["hero__img"]}
            />
          </div>
        </section>

        <section id="about" className={styles["intro"]}>
          <div className={styles["intro__content"]}>
            <p className={styles["intro__label"]}>Introduction</p>
            <h2 className={styles["intro__title"]}>
              Bonjour, je suis <strong>Sébastien Petit</strong>
              <span className={styles["intro__role"]}>Développeur Web</span>
              basé en Normandie
            </h2>
            <p className={styles["intro__text"]}>
              Développeur web en Normandie, je crée des sites clairs, rapides et faciles à utiliser pour les artisans et les petites entreprises.
            </p>
          </div>
          <div className={styles["intro__visual"]}>
            <div className={styles["screen"]}>
              <p className={styles["screen__path"]}>github / sebastien-petit</p>
              <p className={styles["screen__sub"]}>Next.js - TypeScript - SCSS</p>
              <div className={styles["screen__bars"]}>
                <span /><span /><span className={styles["screen__bar--active"]} />
              </div>
            </div>
            <div className={styles["stack"]}>
              <p className={styles["stack__title"]}>Tech Stack</p>
              <ul className={styles["stack__list"]}>
                <li className={styles["stack__item"]}>Next.js</li>
                <li className={styles["stack__item"]}>TS</li>
                <li className={styles["stack__item"]}>SCSS</li>
                <li className={styles["stack__item"]}>Git</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="projects" className={styles["portfolio"]}>
          <h2 className={styles["portfolio__title"]}>
            <span className={styles["portfolio__select"]}>P</span>ortfolio &amp; Projets
          </h2>
          <Link href="#projects" className={styles["portfolio__all"]}>Voir tous mes projets →</Link>
          <div className={styles["portfolio__grid"]}>
            {projects.map((p) => (
                <article key={p.slug} className={`${styles["card"]} ${styles[`card--${p.slug}`]}`}>
                  <div className={styles["card__body"]}>
                    <h3 className={styles["card__title"]}>{p.title}</h3>
                    <p className={styles["card__text"]}>{p.text}</p>
                  </div>
                  <a href={p.link} target="_blank" rel="noreferrer" className={styles["card__arrow"]} aria-label={`Voir ${p.title}`}>↗</a>
                </article>
            ))}
          </div>
        </section>

        <section className={styles["clients"]}>
          <h2 className={styles["clients__title"]}>Clients &amp; Entreprises avec qui j&apos;ai travaillé</h2>
          <p className={styles["clients__text"]}>Artisans, PME, indépendants. Sites vitrines et outils de gestion simples et efficaces.</p>
          <ul className={styles["clients__list"]}>
            <li className={styles["logo"]}>Artisans</li>
            <li className={styles["logo"]}>PME</li>
            <li className={styles["logo"]}>Électricien</li>
            <li className={styles["logo"]}>Indépendants</li>
            <li className={styles["logo"]}>À vous de jouer ? →</li>
          </ul>
        </section>

        <blockquote className={styles["quote"]}>
          <span className={styles["quote__mark"]} aria-hidden="true">“</span>
          <p className={styles["quote__text"]}>Le bon design est un langage, pas un style</p>
          <cite className={styles["quote__author"]}>Massimo Vignelli</cite>
        </blockquote>

        <section id="contact" className={styles["contact"]}>
          <h2 className={styles["contact__title"]}>
            Vous avez un projet ?
            <br />
            Travaillons ensemble
          </h2>
          <div className={styles["contact__card"]}>
            <Link href="mailto:contact@sebastien-petit.fr" className={styles["contact__mail"]}>
              seb-web.sebastien-petit.fr/contact
              <span className={styles["contact__arrow"]} aria-hidden="true">↗</span>
            </Link>
            <ul className={styles["contact__socials"]}>
              {socials.map((s) => (
                  <li key={s}><a href="#" className={styles["contact__social"]}>{s}</a></li>
              ))}
            </ul>
          </div>
        </section>
      </main>
  );
}