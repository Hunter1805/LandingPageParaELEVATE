import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router";
import Home from "./Home";
import Servicos from "./Servicos";
import Contato from "./Contato";
import Sobre from "./Sobre";
import NotFound from "./NotFound";
import ScrollToTop from "./ScrollToTop";
import { useSeo } from "../seo/useSeo";
import { WHATSAPP_URL } from "./contact";
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

/** Esconde o botão flutuante quando o rodapé está visível, para não cobrir links e textos. */
function useFooterVisible() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    const footers = document.querySelectorAll("footer");
    if (!footers.length || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => setVisible(entries.some((e) => e.isIntersecting)),
      { rootMargin: "0px 0px 80px 0px" }
    );
    footers.forEach((f) => observer.observe(f));
    return () => observer.disconnect();
  }, [pathname]);

  return visible;
}

export default function App() {
  useSeo();
  const hideFloating = useFooterVisible();

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/servicos" element={<Servicos />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      
      {/* Botão do WhatsApp Flutuante */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 hover:scale-110 transition-all duration-300 ${hideFloating ? "invisible pointer-events-none translate-y-24 opacity-0" : "visible opacity-100"}`}
        aria-label="Fale conosco pelo WhatsApp"
        aria-hidden={hideFloating}
        tabIndex={hideFloating ? -1 : 0}
      >
        <WhatsAppIcon fontSize="large" />
      </a>
    </>
  );
}
