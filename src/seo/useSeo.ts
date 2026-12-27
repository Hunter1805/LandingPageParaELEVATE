import { useEffect } from "react";
import { useLocation } from "react-router";
import { ROUTES_SEO, NOT_FOUND_SEO, canonicalFor } from "./routes";

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function removeMeta(attr: "name" | "property", key: string) {
  document.head.querySelector(`meta[${attr}="${key}"]`)?.remove();
}

function setCanonical(href: string | null) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!href) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/** Atualiza título, descrição, canonical, Open Graph e Twitter Card conforme a rota. */
export function useSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
    const route = ROUTES_SEO.find((r) => r.path === normalized);

    if (route) {
      const url = canonicalFor(route.path);
      document.title = route.title;
      setMeta("name", "description", route.description);
      setCanonical(url);
      setMeta("property", "og:title", route.title);
      setMeta("property", "og:description", route.description);
      setMeta("property", "og:url", url);
      setMeta("name", "twitter:title", route.title);
      setMeta("name", "twitter:description", route.description);
      removeMeta("name", "robots");
    } else {
      document.title = NOT_FOUND_SEO.title;
      setMeta("name", "description", NOT_FOUND_SEO.description);
      setCanonical(null);
      setMeta("name", "robots", "noindex");
    }
  }, [pathname]);
}
