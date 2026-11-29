import type { Metadata } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "./site";

/** Image de partage par défaut (Open Graph, Twitter). */
export const SHARE_IMAGE = { url: "/assets/marion_home.png", alt: "Marion Chartier · La vie en HD" };

/**
 * Titre et description de chaque page, au même endroit. Le titre est la balise
 * <title> COMPLÈTE : il n'est pas complété par le gabarit du layout, donc pas de
 * « La vie en HD » à ajouter en double. Il sert aussi aux partages (Open Graph,
 * Twitter).
 */
export const SEO_PAGES = {
  "/": {
    title: `${SITE_NAME} · ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
  },
  "/mes-offres": {
    title: `Mes offres · ${SITE_NAME}`,
    description:
      "3 portes pour ouvrir la voie à ce qui te ressemble : ta vie pro, ton business, ton Human Design. Les offres de Marion Chartier.",
  },
  "/mes-offres/blooming": {
    title: `Blooming — Ta Fleur de Talents Innés™ · ${SITE_NAME}`,
    description:
      "Révèle tes talents innés et ta zone de génie grâce à une analyse croisée de ton Human Design, ta Numérologie et tes Gene Keys.",
  },
  "/mes-offres/inside": {
    title: `INSIDE · Le Guide d’Immersion dans ton Design Unique · ${SITE_NAME}`,
    description:
      "Un Guide personnalisé + 1h de coaching individuel pour décrypter les bases de TON Human Design, et poser les premières pierres d’une vraie connaissance de toi.",
  },
  "/mes-offres/reveal": {
    title: `REVEAL · La Séance Clarté HD Pro - Spécial Business · ${SITE_NAME}`,
    description:
      "Explore ton Business à la lumière de TON Human Design, pour éclairer ce qui te questionne, ce qui coince ou ce que tu veux faire évoluer, et revenir à TA façon unique d’entreprendre.",
  },
  "/mes-offres/the-place-to-be": {
    title: `THE PLACE to be · Le Guide d’Exploration de ton Environnement HD · ${SITE_NAME}`,
    description:
      "Découvre ton Environnement idéal en Human Design, et apprends à reconnaître les espaces qui soutiennent naturellement ton corps, ton énergie & ton bien-être.",
  },
  "/mes-offres/soin-energetique": {
    title: `SOIN ÉNERGÉTIQUE · Notre rendez-vous mensuel · ${SITE_NAME}`,
    description:
      "Chaque dernier dimanche du mois à 21h, un soin collectif à distance pour ralentir, te recentrer et prendre soin de ton énergie.",
  },
  "/mes-offres/body-bloom": {
    title: `BODY Bloom · Le Guide d’Initiation à ton Intelligence Digestive · ${SITE_NAME}`,
    description:
      "Découvre ton Intelligence Digestive en Human Design, et reconnecte-toi à TA façon naturelle de digérer, d’assimiler et de te nourrir.",
  },
  "/mes-offres/reconnect": {
    title: `RECONNECT · Ton Parcours Guidé de Transformation Professionnelle · ${SITE_NAME}`,
    description:
      "Un parcours guidé de 13 semaines pour te reconnecter à toi, clarifier ta direction et remettre du mouvement vers une vie professionnelle qui te ressemble et qui a du sens pour toi.",
  },
  "/test-gratuit": {
    title: `Test HD gratuit · ${SITE_NAME}`,
    description:
      "À partir de ta date, ton heure et ton lieu de naissance, génère ton schéma de Human Design complet en quelques secondes, gratuitement.",
  },
  "/qui-je-suis": {
    title: `Qui suis-je ? · ${SITE_NAME}`,
    description:
      "Marion Chartier, Manifesting Generator 2/4, accompagne celles et ceux qui veulent se révéler grâce au Human Design.",
  },
  "/quiz": {
    title: `Quiz gratuits · ${SITE_NAME}`,
    description:
      "Trois quiz gratuits et ludiques pour mieux te connaître : ton alignement dans ta vie pro, ta façon d'entreprendre et ton lieu de vie/de travail idéal.",
  },
  "/mentions-legales": {
    title: `Mentions légales · ${SITE_NAME}`,
    description: "Mentions légales du site La vie en HD, édité par Marion Chartier.",
  },
  "/confidentialite": {
    title: `Politique de confidentialité · ${SITE_NAME}`,
    description:
      "Comment tes données personnelles sont collectées, utilisées et protégées sur le site La vie en HD.",
  },
  "/cgv": {
    title: `Conditions générales de vente · ${SITE_NAME}`,
    description:
      "Conditions générales de vente des produits numériques, prestations et accompagnements proposés par Marion Chartier, La vie en HD.",
  },
} as const satisfies Record<string, { title: string; description: string }>;

export type SeoPath = keyof typeof SEO_PAGES;

/**
 * Métadonnées d'une page : sa propre URL canonique, son titre et ses partages.
 * Next fusionne les métadonnées des segments en SURFACE : un `openGraph` de page
 * remplace celui du layout en entier, d'où les champs communs répétés ici.
 */
export function pageMetadata(path: SeoPath): Metadata {
  const { title, description } = SEO_PAGES[path];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: SITE_NAME,
      url: path,
      title,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SHARE_IMAGE.url],
    },
  };
}
