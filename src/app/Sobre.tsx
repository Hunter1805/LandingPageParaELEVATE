import { useEffect } from "react";
import Navbar from "./Navbar";
import logoElevate from "../imports/logo-elevate.png";
import { Link } from "react-router";
import { Instagram } from "lucide-react";

export default function Sobre() {
  useEffect(() => {
    // Smooth reveal interaction
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('opacity-100', 'translate-y-0');
                entry.target.classList.remove('opacity-0', 'translate-y-10');
            }
        });
    }, observerOptions);

    const elements = document.querySelectorAll('section > div');
    elements.forEach(el => {
        el.classList.add('transition-all', 'duration-1000', 'opacity-0', 'translate-y-10');
        observer.observe(el);
    });

    return () => {
      observer.disconnect();
    }
  }, []);

  return (
    <div className="bg-background text-on-surface font-body-md overflow-x-hidden">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[819px] flex items-center justify-center overflow-hidden bg-[#061426]" style={{
            backgroundImage: "radial-gradient(at 0% 0%, rgba(14, 165, 233, 0.15) 0px, transparent 50%), radial-gradient(at 100% 0%, rgba(175, 198, 255, 0.1) 0px, transparent 50%)"
        }}>

        <div className="absolute inset-0" style={{
            background: "radial-gradient(circle at center, rgba(14, 165, 233, 0.2) 0%, transparent 70%)"
        }}></div>
        <div className="relative z-10 text-center max-w-4xl px-margin-mobile mx-auto">
        <span className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary font-label-md text-label-md tracking-wider">
                            SOBRE NÓS
                        </span>
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-8 leading-tight">
                            Muito mais que uma agência, somos seu <span className="text-primary">braço tecnológico</span>.
                        </h1>
        <p className="text-on-surface-variant font-body-lg text-body-lg max-w-2xl mx-auto mb-12">
                            ELEVATE - Desenvolvimento Web Estratégico. Combinamos inteligência de dados, design centrado no usuário e engenharia de ponta para elevar o patamar do seu negócio digital.
                        </p>
        <div className="mt-8 flex justify-center">
            <div className="w-14 h-14 rounded-full border border-white/20 bg-white/5 backdrop-blur-md flex items-center justify-center animate-bounce shadow-[0_0_20px_rgba(14,165,233,0.2)]">
                <span className="material-symbols-outlined text-primary text-3xl">arrow_downward</span>
            </div>
        </div>
        </div>
        </section>
        
        {/* 10 Years History & Philosophy Section (Clean Background Transition) */}
        <section className="bg-white text-text-on-light py-16 md:py-20">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
        <div>
        <h2 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl text-surface-dark mb-8">
                                    Transformamos visão em <span className="text-secondary-container">soluções digitais de valor.</span>
        </h2>
        <div className="font-body-lg text-body-lg text-on-tertiary-fixed-variant mb-10 leading-relaxed space-y-4">
                                    <p>A ELEVATE nasceu com um propósito claro: ir além da criação de sites comuns para desenvolver soluções digitais estratégicas, modernas e pensadas para gerar resultado.</p>
                                    <p>Entendemos que tecnologia não é apenas aparência. É ferramenta para vender melhor, organizar processos, fortalecer marcas e criar experiências digitais que realmente fazem sentido para cada negócio.</p>
                                </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div className="p-6 bg-secondary-fixed/10 rounded-lg border border-secondary-fixed/20">
        <span className="material-symbols-outlined text-secondary-container mb-4 text-4xl">target</span>
        <h3 className="font-headline-md text-headline-md mb-2 text-surface-dark">Missão</h3>
        <p className="text-on-tertiary-fixed-variant text-body-md">Potencializar o crescimento de grandes empresas através de soluções web sob medida e estratégicas.</p>
        </div>
        <div className="p-6 bg-primary-fixed/10 rounded-lg border border-primary-fixed/20">
        <span className="material-symbols-outlined text-primary-container mb-4 text-4xl">visibility</span>
        <h3 className="font-headline-md text-headline-md mb-2 text-surface-dark">Visão</h3>
        <p className="text-on-tertiary-fixed-variant text-body-md">Ser a principal parceira de tecnologia para o mercado corporativo brasileiro em transformação digital.</p>
        </div>
        </div>
        </div>
        <div className="relative group">
        <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-secondary/20 blur-3xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
        <div className="relative rounded-xl overflow-hidden shadow-2xl">
        <img className="w-full h-auto object-cover" alt="Sleek high-end web development dashboard mockup" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4VeLdIBmCN4ZZSTZn6tu5ywZwAJ-7qwbRcaPgxCLuTCQ0l2xNqVzqLJo_UBwWHJqugTUMqZXHF8BV1GSDA55NDJRcsac2tgfFEpcva_S44G0nIX4NOIXfTA9kqlfIdmninyWSmpOa8LjqBraIhCODuLTGaCrGf9lMf8oHVV7SzelIjwTR063H95VyPr7UbGnNRrmrCTvWEco1RAkrIsJJrvVKLdZg-xGeVExxw3zVwtiQucCgUf5IUd-g5qMCKbJv1xJ5BiqSwRo" />
        </div>
        </div>
        </div>
        </div>
        </section>

        {/* Bento Grid: Culture & Strategy */}
        <section className="py-16 md:py-32 bg-surface-container-lowest">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="text-center mb-12 md:mb-20">
        <h2 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl mb-6">Nossa Cultura Estratégica</h2>
        <p className="text-on-surface-variant max-w-2xl mx-auto text-body-lg">Não somos apenas executores. Somos consultores de tecnologia que mergulham no seu modelo de negócio.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 md:gap-gutter-desktop h-auto md:h-[800px]">
        {/* Large Card: Professional Approach */}
        <div className="md:col-span-2 md:row-span-2 rounded-lg p-10 flex flex-col justify-between overflow-hidden relative group" style={{ background: "rgba(255, 255, 255, 0.05)", backdropFilter: "blur(20px)", border: "1px solid rgba(255, 255, 255, 0.1)" }}>
        <div className="relative z-10">
        <h3 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl mb-6">Abordagem de Elite</h3>
        <p className="text-on-surface-variant text-body-lg mb-8 max-w-md leading-relaxed">
                                        Nossos processos são pautados pela transparência total e metodologias ágeis de nível internacional. Cada linha de código é escrita pensando em escalabilidade e segurança.
                                    </p>
        <ul className="space-y-4">
        <li className="flex items-center gap-4">
        <span className="material-symbols-outlined text-primary">check_circle</span>
        <span className="font-label-md text-label-md">Planejamento focado em ROI</span>
        </li>
        <li className="flex items-center gap-4">
        <span className="material-symbols-outlined text-primary">check_circle</span>
        <span className="font-label-md text-label-md">Arquitetura de dados robusta</span>
        </li>
        <li className="flex items-center gap-4">
        <span className="material-symbols-outlined text-primary">check_circle</span>
        <span className="font-label-md text-label-md">Design System escalável</span>
        </li>
        </ul>
        </div>
        <div className="mt-8 md:mt-12 relative z-10 hidden sm:block">
        <img className="rounded-lg shadow-xl w-full h-64 object-cover" alt="Professional team of Brazilian digital strategists" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_le3P_7I5PhYrs9ZOxTSBAWQw8qTnOUfnwBWjzQ_K5yUSjhxsELjP8CLqCdYRjpy_IddZAjq1Qwyeu9XJJDr2We_tV-vAYeL2KhBQV6ePl7DMosf7YX5HbxNjXmNwFqPKVlORZGKmQFGJcnIDA7coN25jsihDtep2xe-06OcQNw3ok3jqI4WAi9QnL6AII82HefiB3cuMvIuYQEts0ieZkZZjeaqKClDbWXkFw8p59Xyly4Ipbhv44sYHv22BCfyInjbJhNU3Zec" />
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] -mr-32 -mt-32 rounded-full"></div>
        </div>
        {/* Small Card 1: Data Driven */}
        <div className="rounded-lg p-8 flex flex-col justify-center text-center" style={{ background: "rgba(255, 255, 255, 0.05)", backdropFilter: "blur(20px)", border: "1px solid rgba(255, 255, 255, 0.1)" }}>
        <span className="material-symbols-outlined text-secondary-container text-5xl mb-6">analytics</span>
        <h4 className="font-headline-md text-headline-md mb-3 text-on-surface">Dados &amp; Inteligência</h4>
        <p className="text-on-surface-variant text-body-md">Decisões baseadas em evidências e métricas de conversão reais.</p>
        </div>
        {/* Small Card 2: Strategic Vision */}
        <div className="rounded-lg p-8 flex flex-col justify-center text-center border-t-2 border-primary" style={{ background: "rgba(255, 255, 255, 0.05)", backdropFilter: "blur(20px)", border: "1px solid rgba(255, 255, 255, 0.1)" }}>
        <span className="material-symbols-outlined text-primary text-5xl mb-6">military_tech</span>
        <h4 className="font-headline-md text-headline-md mb-3 text-on-surface">Selo de Qualidade</h4>
        <p className="text-on-surface-variant text-body-md">ELEVATE é sinônimo de excelência técnica e design de classe mundial.</p>
        </div>
        </div>
        </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-primary-fixed text-on-primary-fixed overflow-hidden relative">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-2xl">
        <h2 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl mb-6">Pronto para elevar o patamar da sua presença digital?</h2>
        <p className="font-body-lg text-body-lg text-on-primary-fixed-variant">Nossos estrategistas estão prontos para desenhar seu próximo grande salto tecnológico.</p>
        </div>
        <button onClick={() => window.open('https://wa.me/5538999908770?text=Olá,%20gostaria%20de%20iniciar%20uma%20consultoria%20com%20a%20ELEVATE!', '_blank')} className="bg-on-primary-fixed text-primary-fixed-dim px-10 py-5 rounded-full font-headline-md text-headline-md hover:scale-105 transition-transform cursor-pointer">
                                Iniciar Consultoria
                            </button>
        </div>
        </div>
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-white/20 blur-[120px] rounded-full -translate-y-1/2 -translate-x-1/2"></div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-deep-background border-t border-white/5 py-16">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-4 gap-gutter-desktop">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="group inline-flex flex-col leading-none mb-6">
              <img
                src={logoElevate}
                alt="ELEVATE"
                className="h-8 w-auto object-contain transition group-hover:opacity-90 sm:h-10"
              />
            </Link>
            <p className="text-on-surface-variant text-body-md mb-8">Transformando o cenário digital brasileiro com estratégia e tecnologia de ponta.</p>
            <div className="flex gap-4">
              <a className="w-10 h-10 rounded-full flex items-center justify-center hover:text-primary transition-colors text-white" style={{ background: "rgba(255, 255, 255, 0.05)", backdropFilter: "blur(20px)", border: "1px solid rgba(255, 255, 255, 0.1)" }} href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram size={18} />
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-primary font-label-md text-label-md mb-6 uppercase tracking-widest">Navegação</h4>
            <ul className="space-y-4">
              <li><Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md" to="/">Início</Link></li>
              <li><Link className="text-primary text-body-md" to="/sobre">Sobre Nós</Link></li>
              <li><Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md" to="/servicos">Serviços</Link></li>
              <li><Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md" to="/contato">Contato</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-primary font-label-md text-label-md mb-6 uppercase tracking-widest">Legal</h4>
            <ul className="space-y-4">
              <li><Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md" to="/">Termos de Uso</Link></li>
              <li><Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md" to="/">Privacidade</Link></li>
              <li><Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md" to="/">Compliance</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-primary font-label-md text-label-md mb-6 uppercase tracking-widest">Contato</h4>
            <p className="text-on-surface-variant text-body-md mb-4">elevategerenciamento@gmail.com</p>
            <p className="text-on-surface-variant text-body-md">+55 38 9 9990-8770</p>
            <p className="text-on-surface-variant text-body-md">Minas Gerais - Brasil</p>
          </div>
        </div>
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mt-16 pt-8 border-t border-white/5 text-center">
          <p className="text-on-surface-variant text-caption">© 2024 ELEVATE - Desenvolvimento Web Estratégico. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
