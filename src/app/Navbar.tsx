import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import logoElevate from "../imports/logo-elevate.png";

export function Brand() {
  return (
    <Link to="/" className="group inline-flex flex-col leading-none" aria-label="ELEVATE - início">
      <img
        src={logoElevate}
        alt="ELEVATE"
        className="h-8 w-auto object-contain transition group-hover:opacity-90 sm:h-10"
      />
    </Link>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    if (href.startsWith("/#") && location.pathname === "/") {
      document.querySelector(href.substring(1))?.scrollIntoView({ behavior: "smooth" });
    } else if (href.startsWith("#")) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo(0, 0);
      navigate(href);
    }
  };

  const navLinks = [
    ['Início', '/'], 
    ['Sobre Nós', '/sobre'], 
    ['Serviços', '/servicos'], 
    ['Cases', '/#cases'], 
    ['Contato', '/contato']
  ];

  return (
    <div className="relative mx-auto max-w-[1600px] px-5 pb-4 pt-5 sm:px-8 lg:px-10 xl:px-8">
      <header className="relative z-50 flex items-center justify-between gap-6">
        <Brand />
        <nav className="hidden items-center gap-8 text-[0.73rem] font-bold text-white/90 lg:flex">
          {navLinks.map(([label, href]) => {
            let isMatch = false;
            if (href === '/') isMatch = location.pathname === '/';
            else if (href === '/sobre') isMatch = location.pathname === '/sobre';
            else if (href === '/servicos') isMatch = location.pathname === '/servicos';
            else if (href === '/contato') isMatch = location.pathname === '/contato';
            
            return (
              <button 
                key={label} 
                onClick={() => scrollTo(href)} 
                className={isMatch ? "rounded-full bg-blue-700 px-3.5 py-2 text-white" : "transition hover:text-sky-300"}
              >
                {label}
              </button>
            );
          })}
        </nav>
        <button onClick={() => scrollTo("/contato")} className="hidden items-center gap-2 rounded-full bg-white px-5 py-3 text-[0.66rem] font-extrabold text-blue-600 shadow-lg transition hover:bg-blue-50 sm:inline-flex">
          Fale com um especialista <ArrowRight size={14} className="rounded-full bg-blue-600 p-[2px] text-white" />
        </button>
        <button onClick={() => setMenuOpen(!menuOpen)} className="text-white lg:hidden" aria-label="Abrir menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>
      {menuOpen && (
        <nav className="absolute left-5 right-5 top-20 z-30 grid rounded-2xl border border-white/15 bg-[#07132b]/95 p-4 shadow-2xl lg:hidden">
          {navLinks.map(([label, href]) => (
            <button key={label} onClick={() => scrollTo(href)} className="rounded-lg px-3 py-3 text-left text-sm font-bold hover:bg-white/10 text-white">
              {label}
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
