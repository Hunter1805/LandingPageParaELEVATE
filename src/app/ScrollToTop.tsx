import { useEffect } from "react";
import { useLocation } from "react-router";

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Espera a página renderizar e rola até a seção (ex.: /servicos#landing-pages)
      let tries = 0;
      const scrollToHash = () => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (tries++ < 10) {
          setTimeout(scrollToHash, 50);
        }
      };
      scrollToHash();
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
