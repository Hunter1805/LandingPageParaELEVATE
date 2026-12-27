import { useState } from "react";
import { Instagram } from "lucide-react";
import { Link } from "react-router";
import Navbar from "./Navbar";
import logoElevate from "../imports/logo-elevate.png";
import contatoMapa from "../imports/contato-mapa.webp";
import { EMAIL, INSTAGRAM_URL, WHATSAPP_URL, openWhatsApp, whatsappLink } from "./contact";
import WhatsAppNotice from "./WhatsAppNotice";

export default function Contato() {
  const [waUrl, setWaUrl] = useState<string | null>(null);
  const [waBlocked, setWaBlocked] = useState(false);

  // O formulário apenas monta a mensagem e abre o WhatsApp.
  // Os dados digitados NÃO são apagados, e nunca mostramos "Enviado!".
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const nome = formData.get("nome");
    const email = formData.get("email");
    const telefone = formData.get("telefone");
    const tipo = formData.get("tipo");
    const mensagem = formData.get("mensagem");

    const text = `*Novo Briefing ELEVATE*
*Nome:* ${nome}
*E-mail:* ${email}
*Telefone:* ${telefone}
*Projeto:* ${tipo}

*Mensagem:*
${mensagem}`;

    const url = whatsappLink(text);
    setWaUrl(url);
    setWaBlocked(!openWhatsApp(url));
  };

  return (
    <div className="font-body-md text-body-md selection:bg-primary selection:text-on-primary bg-[#061426] text-[#e0e3e7] min-h-screen overflow-x-hidden">
      {/* Header / TopAppBar */}
      <Navbar />

      <main className="relative">
        {/* Ambient Background Animation */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-electric-blue/10 blur-[100px] rounded-full"></div>
        </div>

        {/* Hero Section */}
        <section className="px-margin-mobile md:px-margin-desktop pt-20 pb-12 md:pt-32 md:pb-20 max-w-container-max mx-auto">
          <div className="max-w-3xl">
            <span className="inline-block py-1 px-4 rounded-full bg-primary/10 text-primary font-label-md text-label-md mb-6 border border-primary/20">
              CONTATO ESTRATÉGICO
            </span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg mb-8 leading-tight">
              Vamos transformar sua ideia em <span className="text-primary">realidade</span>.
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              Pronto para o próximo nível? Nossa equipe de especialistas está
              preparada para desenhar a solução digital que sua empresa precisa
              para escalar.
            </p>
          </div>
        </section>

        {/* Main Interaction Area (Bento Grid Style) */}
        <section className="px-margin-mobile md:px-margin-desktop pb-32 max-w-container-max mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-gutter-desktop items-start">
            {/* Contact Form Card */}
            <div className="lg:col-span-7 glass-panel p-8 md:p-12 rounded-lg">
              <h2 className="font-headline-md text-headline-md mb-8">
                Envie seu briefing
              </h2>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col space-y-2">
                    <label className="font-label-md text-label-md text-on-surface-variant">
                      Nome Completo
                    </label>
                    <input
                      name="nome"
                      className="bg-surface-dark/50 border border-white/10 rounded-DEFAULT p-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-outline-variant"
                      placeholder="Seu nome"
                      type="text"
                      required
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="font-label-md text-label-md text-on-surface-variant">
                      E-mail Corporativo
                    </label>
                    <input
                      name="email"
                      className="bg-surface-dark/50 border border-white/10 rounded-DEFAULT p-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-outline-variant"
                      placeholder="exemplo@empresa.com.br"
                      type="email"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col space-y-2">
                    <label className="font-label-md text-label-md text-on-surface-variant">
                      WhatsApp / Telefone
                    </label>
                    <input
                      name="telefone"
                      className="bg-surface-dark/50 border border-white/10 rounded-DEFAULT p-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-outline-variant"
                      placeholder="(38) 9 9990-8770"
                      type="tel"
                      required
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="font-label-md text-label-md text-on-surface-variant">
                      Tipo de Projeto
                    </label>
                    <select name="tipo" className="bg-surface-dark/50 border border-white/10 rounded-DEFAULT p-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-on-surface-variant" required>
                      <option value="">Selecione uma opção</option>
                      <option>Conteúdo para saúde</option>
                      <option>Site</option>
                      <option>Loja online</option>
                      <option>Sistema</option>
                      <option>Manutenção de site</option>
                    </select>
                  </div>
                </div>
                <div className="flex flex-col space-y-2">
                  <label className="font-label-md text-label-md text-on-surface-variant">
                    Sua Mensagem
                  </label>
                  <textarea
                    name="mensagem"
                    className="bg-surface-dark/50 border border-white/10 rounded-DEFAULT p-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-outline-variant"
                    placeholder="Conte-nos um pouco sobre seu desafio..."
                    rows={4}
                    required
                  ></textarea>
                </div>
                <button
                  className="w-full md:w-auto bg-primary text-on-primary px-10 py-4 rounded-full font-headline-md text-headline-md font-bold glow-hover transition-all duration-300 active:scale-95 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
                  type="submit"
                >
                  Continuar no WhatsApp
                  <span className="material-symbols-outlined" aria-hidden="true">send</span>
                </button>
                {waUrl && <WhatsAppNotice url={waUrl} blocked={waBlocked} tone="dark" />}
              </form>
            </div>
            {/* Info Column */}
            <div className="lg:col-span-5 space-y-8 lg:space-y-gutter-desktop">
              {/* Direct Contact Card */}
              <div className="glass-panel p-8 rounded-lg">
                <h3 className="font-headline-md text-headline-md mb-6">
                  Contatos Diretos
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <span className="material-symbols-outlined">mail</span>
                    </div>
                    <div>
                      <p className="font-label-md text-label-md text-on-surface-variant">
                        E-mail
                      </p>
                      <a
                        className="font-body-lg text-body-lg text-on-surface hover:text-primary transition-colors break-all"
                        href={`mailto:${EMAIL}`}
                      >
                        elevategerenciamento@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <span className="material-symbols-outlined">
                        location_on
                      </span>
                    </div>
                    <div>
                      <p className="font-label-md text-label-md text-on-surface-variant">
                        Escritório
                      </p>
                      <p className="font-body-lg text-body-lg text-on-surface">
                        Minas Gerais
                      </p>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        Brasil
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Social Proof / Trust Card */}
              <div className="glass-panel p-8 rounded-lg relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 -mr-16 -mt-16 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                <h3 className="font-headline-md text-headline-md mb-4">
                  Autoridade Digital
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                  Fale com quem entende de resultados. Já impactamos mais de 50
                  empresas com tecnologias de ponta e design focado em conversão.
                </p>
              </div>
              {/* Small Map Placeholder */}
              <div className="glass-panel h-64 rounded-lg overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700">
                <div className="absolute inset-0 bg-surface-dark/40 z-10 pointer-events-none"></div>
                <img
                  className="w-full h-full object-cover"
                  alt="A clean, minimalist high-tech 3D map representation of a modern city at night. The map features glowing blue pathways and neon outlines of skyscrapers in a dark navy and deep blue color palette. The aesthetic is futuristic and professional, mirroring a sophisticated corporate digital landscape."
                  data-location="Minas Gerais"
                  width={1280}
                  height={512}
                  loading="lazy"
                  decoding="async"
                  src={contatoMapa}
                />
                <div className="absolute bottom-4 left-4 z-20 glass-panel px-4 py-2 rounded-full flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                  <span className="font-label-md text-[12px] uppercase tracking-widest">
                    Sede Minas Gerais
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-surface-container-low/50 py-24 border-y border-white/5">
          <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center">
            <h2 className="font-display-lg text-display-lg-mobile md:text-headline-xl mb-6">
              Precisa de algo <span className="text-primary italic">urgente</span>?
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-2xl mx-auto">
              Atendimento imediato via WhatsApp para novos parceiros de negócios.
            </p>
            <a
              className="inline-flex items-center gap-4 bg-white/5 hover:bg-white/10 text-on-surface px-12 py-5 rounded-full border border-white/10 transition-all duration-300 font-headline-md text-headline-md"
              href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
            >
              <span
                className="material-symbols-outlined text-green-400"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                chat
              </span>
              Iniciar Conversa no WhatsApp
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-deep-background border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-desktop px-margin-mobile md:px-margin-desktop py-16 max-w-container-max mx-auto">
          <div className="md:col-span-1">
            <Link to="/" className="group inline-flex flex-col leading-none mb-6">
              <img
                src={logoElevate}
                alt="ELEVATE"
                width={708}
                height={158}
                loading="lazy"
                className="h-8 w-auto object-contain transition group-hover:opacity-90 sm:h-10"
              />
            </Link>
            <p className="font-body-md text-body-md text-on-surface-variant mb-8">
              Criamos ecossistemas digitais que elevam o patamar competitivo do
              seu negócio.
            </p>
            <div className="flex gap-4">
              <a className="w-10 h-10 rounded-full flex items-center justify-center hover:text-primary transition-colors text-white" style={{ background: "rgba(255, 255, 255, 0.05)", backdropFilter: "blur(20px)", border: "1px solid rgba(255, 255, 255, 0.1)" }} href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram size={18} />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-label-md text-label-md text-on-surface uppercase tracking-wider mb-6">
              Navegação
            </h4>
            <ul className="space-y-4">
              <li>
                <Link className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-body-md text-body-md" to="/">
                  Início
                </Link>
              </li>
              <li>
                <Link className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-body-md text-body-md" to="/sobre">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-body-md text-body-md" to="/servicos">
                  Serviços
                </Link>
              </li>
              <li>
                <Link className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-body-md text-body-md" to="/contato">
                  Contato
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-label-md text-label-md text-on-surface uppercase tracking-wider mb-6">
              Recursos
            </h4>
            <ul className="space-y-4">
              <li>
                <Link className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-body-md text-body-md" to="/#cases">
                  Cases
                </Link>
              </li>
              <li>
                <a className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-body-md text-body-md" href={`mailto:${EMAIL}`}>
                  E-mail
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-label-md text-label-md text-on-surface uppercase tracking-wider mb-6">
              Social
            </h4>
            <div className="flex gap-4">
              <a
                className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-on-surface hover:text-primary transition-all"
                href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
              >
                <span className="material-symbols-outlined" aria-hidden="true">chat</span>
              </a>
              <a
                className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-on-surface hover:text-primary transition-all"
                href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>
        </div>
        <div className="px-margin-mobile md:px-margin-desktop py-8 border-t border-white/5 max-w-container-max mx-auto text-center">
          <p className="font-caption text-caption text-on-surface-variant">
            © {new Date().getFullYear()} ELEVATE - Desenvolvimento Web Estratégico. Todos os direitos
            reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
