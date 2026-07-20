import { Routes, Route } from "react-router";
import Home from "./Home";
import Servicos from "./Servicos";
import Contato from "./Contato";
import Sobre from "./Sobre";
import ScrollToTop from "./ScrollToTop";
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/servicos" element={<Servicos />} />
        <Route path="/contato" element={<Contato />} />
      </Routes>
      
      {/* Botão do WhatsApp Flutuante */}
      <a
        href="https://wa.me/5538999908770"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 hover:scale-110 transition-all duration-300"
        aria-label="Fale conosco pelo WhatsApp"
      >
        <WhatsAppIcon fontSize="large" />
      </a>
    </>
  );
}
