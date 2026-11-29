import { readdirSync, readFileSync } from "node:fs";
import { basename, dirname, join, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { SEO_PAGES, pageMetadata } from "./seo";
import { SITE_NAME } from "./site";
import sitemap from "../app/sitemap";

describe("pageMetadata", () => {
  const meta = pageMetadata("/test-gratuit");
  const { title, description } = SEO_PAGES["/test-gratuit"];

  it("déclare la page elle-même comme URL canonique", () => {
    expect(meta.alternates?.canonical).toBe("/test-gratuit");
  });

  it("pose le titre complet, sans repasser par le gabarit du layout", () => {
    expect(meta.title).toEqual({ absolute: title });
    expect(meta.description).toBe(description);
  });

  it("donne à Open Graph l'URL, le titre et la description de la page", () => {
    expect(meta.openGraph).toMatchObject({
      url: "/test-gratuit",
      title,
      description,
      siteName: SITE_NAME,
      locale: "fr_FR",
      type: "website",
    });
    expect(meta.openGraph?.images).toBeDefined();
  });

  it("donne à Twitter le titre et la description de la page", () => {
    expect(meta.twitter).toMatchObject({ card: "summary_large_image", title, description });
    expect(meta.twitter?.images).toBeDefined();
  });

  it("déclare l'accueil comme sa propre URL canonique", () => {
    expect(pageMetadata("/").alternates?.canonical).toBe("/");
  });
});

describe("SEO_PAGES", () => {
  it.each(Object.entries(SEO_PAGES))("%s : « La vie en HD » au plus une fois dans le titre", (_, { title }) => {
    expect(title.split(SITE_NAME).length - 1).toBeLessThanOrEqual(1);
  });

  it("couvre chaque page du sitemap", () => {
    const paths = sitemap().map(({ url }) => new URL(url).pathname);
    expect(paths.filter((path) => !(path in SEO_PAGES))).toEqual([]);
  });
});

describe("pages du site", () => {
  /** Chaque `page.tsx` de app/(site), avec la route qu'il sert. */
  const SITE_DIR = fileURLToPath(new URL("../app/(site)/", import.meta.url));
  const pages = readdirSync(SITE_DIR, { recursive: true, encoding: "utf8" })
    .filter((file) => basename(file) === "page.tsx")
    .map((file) => {
      const dir = dirname(file).split(sep).join("/");
      return { file, route: dir === "." ? "/" : `/${dir}` };
    });

  it("trouve les pages", () => {
    expect(pages.length).toBeGreaterThan(0);
  });

  it.each(pages)("$route déclare ses métadonnées avec pageMetadata", ({ file, route }) => {
    const source = readFileSync(join(SITE_DIR, file), "utf8");
    expect(source).toContain(`export const metadata: Metadata = pageMetadata("${route}");`);
  });
});
