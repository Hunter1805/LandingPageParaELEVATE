import { Link } from "react-router";
import Navbar from "./Navbar";

export default function NotFound() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#061426] text-[#e0e3e7] flex flex-col">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-5 py-24 text-center">
        <div className="max-w-xl">
          <span className="inline-block rounded-full border border-[#afc6ff]/30 bg-[#afc6ff]/10 px-4 py-1.5 text-[0.875rem] font-semibold tracking-wider text-[#afc6ff]">
            ERRO 404
          </span>
          <h1 className="mt-6 text-[2.25rem] font-extrabold leading-tight sm:text-[3rem]">
            Página não encontrada
          </h1>
          <p className="mt-4 text-[1rem] leading-relaxed text-[#c1c6d7]">
            O endereço que você acessou não existe ou foi movido. Volte para o início para continuar navegando.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-[#0874ff] px-8 py-4 text-[1rem] font-extrabold text-white shadow-[0_12px_35px_rgba(0,105,255,.45)] transition hover:bg-blue-500"
          >
            Voltar para o início
          </Link>
        </div>
      </main>
    </div>
  );
}
