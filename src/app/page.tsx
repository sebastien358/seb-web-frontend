"use client"

import styles from "./page.module.scss";

import ImgHero from '@/assets/images/img-hero.jpg'
import Image from "next/image";
import Link from "next/link";

import ImgSymfony from '@/assets/images/symfony.png'
import ImgReact from '@/assets/images/React-icon.svg.webp'
import ImgNext from '@/assets/images/nextjs.png'
import ImgGsap from '@/assets/images/gsap.png'

const projects = [
  { slug: "electricien", title: "Site Électricien", text: "Site vitrine sur mesure, demande de devis et gestion autonome des avis.", link: "https://electricity.sebastien-petit.fr" },
  { slug: "pizzéria", title: "Site pizzéria", text: "Commande en ligne, paiement sécurisé Stripe et gestion du catalogue.", link: "https://pizza-earth.sebastien-petit.fr/" },
  { slug: "bien etre", title: "App prise de RDV", text: "Réservation en ligne, gestion des créneaux et suivi des clients.", link: "https://booking.sebastien-petit.fr/" },
];

export default function Home() {
  return (
      <main className={styles["home"]}>

        <section className={styles["hero"]}>
          <div className={styles["hero__content"]}>
            <h1 className={styles["hero__title"]}>
              Penser
              <span className={styles["hero__line"]}>
                <span className={styles["hero__amp"]}>&amp;</span>
                 Développer
              </span>
              Déployer
            </h1>
            <div className={styles["hero__actions"]}>
              <a href="#contact" className={styles["hero__btn"]}>Me contacter</a>
              <span className={styles["hero__status"]}>
                <span className={styles["hero__dot"]} />
                Disponible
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
              Développeur Fullstack Symfony & React, je conçois et déploie des applications web complètes, de l'API à l'interface utilisateur.
            </p>
          </div>
          <div className={styles["intro__visual"]}>
            <div className={styles["screen"]}>
              <p className={styles["screen__path"]}>Github / sebastien358</p>
              <p className={styles["screen__sub"]}>Symfony - React - Next.js</p>
              <div className={styles["screen__bars"]}>
                <span /><span /><span className={styles["screen__bar--active"]} />
              </div>
            </div>
            <div className={styles["stack"]}>
              <p className={styles["stack__title"]}>Tech Stack</p>
              <ul className={styles["stack__list"]}>
                <li className={styles["stack__item"]}><Image src={ImgSymfony} alt={"Logo"} height={38} width={38} /></li>
                <li className={styles["stack__item"]}><Image src={ImgReact} alt={"Logo"} height={29} width={29} /></li>
                <li className={styles["stack__item"]}><Image src={ImgNext} alt={"Logo"} height={38} width={38}  /></li>
                <li className={styles["stack__item"]}><Image src={ImgGsap} alt={"Logo"} height={20} width={100} /></li>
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
                  <Link href={p.link} target="_blank" rel="noreferrer" className={styles["card__arrow"]} aria-label={`Voir ${p.title}`}>↗</Link>
                </article>
            ))}
          </div>
        </section>

        <section className={styles["clients"]}>
          <div className={styles['clients__description']}>
            <h2 className={styles["clients__title"]}>Clients &amp; Entreprises avec qui j&apos;ai travaillé</h2>
            <p className={styles["clients__text"]}>Artisans, PME, indépendants. Sites vitrines et outils de gestion simples et efficaces.</p>
          </div>
          <div className={styles['clients__marquee']}>
            <ul className={styles["clients__list"]}>
              <li className={styles["logo"]}>Artisans</li>
              <li className={styles["logo"]}>PME</li>
              <li className={styles["logo"]}>Électricien</li>
              <li className={styles["logo"]}>Indépendants</li>
              <li className={styles["logo"]}>À vous de jouer ? →</li>
              <li className={styles["logo"]} aria-hidden="true">Artisans</li>
              <li className={styles["logo"]} aria-hidden="true">PME</li>
              <li className={styles["logo"]} aria-hidden="true">Électricien</li>
              <li className={styles["logo"]} aria-hidden="true">Indépendants</li>
              <li className={styles["logo"]} aria-hidden="true">À vous de jouer ? →</li>
            </ul>
          </div>

        </section>

        <blockquote className={styles["quote"]}>
          <div className={styles['quote__content']}>
            <span className={styles["quote__mark"]} aria-hidden="true">“</span>
            <p className={styles["quote__text"]}>Le bon design est un langage, pas un style</p>
            <cite className={styles["quote__author"]}>Massimo Vignelli</cite>
          </div>
        </blockquote>

        <section id="contact" className={styles["contact"]}>
          <h2 className={styles["contact__title"]}>
            Vous avez un projet ?
            <br />
            Travaillons ensemble
          </h2>
        </section>
      </main>
  );
}