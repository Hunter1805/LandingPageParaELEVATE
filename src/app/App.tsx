import { Routes, Route } from "react-router";
import Home from "./Home";
import Servicos from "./Servicos";
import Contato from "./Contato";
import Sobre from "./Sobre";
import ScrollToTop from "./ScrollToTop";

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
    </>
  );
}
