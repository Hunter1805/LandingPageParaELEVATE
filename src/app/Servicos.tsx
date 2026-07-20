import { useEffect } from "react";
import { Link } from "react-router";
import { Instagram } from "lucide-react";
import Navbar from "./Navbar";
import dashboardMockup from "../imports/vorix_dashboard.png";
import logoElevate from "../imports/logo-elevate.png";

export default function Servicos() {
  useEffect(() => {
    // Micro-interactions and subtle effects
    const handleMouseMove = (e: MouseEvent) => {
      const mouseX = e.clientX / window.innerWidth;
      const mouseY = e.clientY / window.innerHeight;
      const mesh = document.querySelector(".mesh-bg") as HTMLElement;
      if (mesh) {
        mesh.style.transform = `translate(${mouseX * 10}px, ${mouseY * 10}px)`;
      }
    };
    document.addEventListener("mousemove", handleMouseMove);

    // Simple scroll reveal for sections
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-10");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll("section").forEach((section) => {
      section.classList.add(
        "transition-all",
        "duration-1000",
        "opacity-0",
        "translate-y-10"
      );
      observer.observe(section);
    });

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="font-body-md selection:bg-primary selection:text-on-primary bg-[#061426] text-[#e0e3e7] min-h-screen">
      <div className="mesh-bg"></div>
      
      {/* TopNavBar */}
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center relative z-10">
            <span className="inline-block px-4 py-1.5 rounded-full glass-panel text-primary font-label-md text-label-md mb-6 animate-fade-in">
              NOSSAS SOLUÇÕES
            </span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-gradient mb-8 max-w-4xl mx-auto">
              Soluções inteligentes para elevar sua presença digital.
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-12">
              Combinamos design de alta performance com engenharia de software de
              ponta para transformar empresas brasileiras em líderes digitais.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <div 
                className="w-14 h-14 mt-4 rounded-full glass-panel flex items-center justify-center animate-bounce cursor-pointer hover:bg-white/10 transition-colors shadow-lg shadow-primary/20" 
                onClick={() => window.scrollBy({top: 600, behavior: 'smooth'})}
              >
                <span className="material-symbols-outlined text-primary text-3xl">
                  arrow_downward
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Service Sections (Detailed Bento Grid/Alternate Layout) */}
        <section className="py-24 md:py-32">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            {/* Sites Institucionais */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16 md:mb-32">
              <div className="order-2 lg:order-1">
                <div className="flex items-center gap-3 mb-6">
                  <span
                    className="material-symbols-outlined text-primary text-4xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    corporate_fare
                  </span>
                  <h2 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl">
                    Sites Institucionais
                  </h2>
                </div>
                <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
                  Estabeleça autoridade máxima no seu mercado com uma presença
                  digital robusta. Desenvolvemos sites que não apenas apresentam
                  sua empresa, mas contam sua história com sofisticação.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3 text-on-surface">
                    <span className="material-symbols-outlined text-primary text-xl">
                      check_circle
                    </span>
                    <span>Arquitetura de informação estratégica</span>
                  </li>
                  <li className="flex items-center gap-3 text-on-surface">
                    <span className="material-symbols-outlined text-primary text-xl">
                      check_circle
                    </span>
                    <span>SEO técnico de alto nível</span>
                  </li>
                  <li className="flex items-center gap-3 text-on-surface">
                    <span className="material-symbols-outlined text-primary text-xl">
                      check_circle
                    </span>
                    <span>Performance excepcional (Core Web Vitals)</span>
                  </li>
                </ul>
              </div>
              <div className="order-1 lg:order-2 relative">
                <div className="aspect-video glass-panel rounded-lg overflow-hidden group">
                  <img
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    alt="Mockup corporate website"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2bhLcmsxrdL2ypDN9TsLd4p1dV3AZmdisz7JT-OVs31dITwb8GYS04uqc65Jbyno7ee2EjRRd72bH9iy2b8fbcib_SXheTDq8esRQYBwbtuGXAv9s_sUOMxvHXfbA8N7NeMmQZjdNqAXMxbxpKMsevqdN8ilhqMUXmj0Pv3L19THLHOSDUPEAgTihtQWzqFvcVO9PANrqnRnT8M3O5g9tNQ3HnIHzGch9koVeCAo1mu8r9Pg9TVP3C2R9LY_N6zW3h4g5Ea1Rm9g"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 glass-panel p-6 rounded-lg hidden md:block">
                  <p className="font-headline-md text-headline-md text-primary">
                    +150%
                  </p>
                  <p className="font-caption text-caption text-on-surface-variant">
                    Aumento em Credibilidade
                  </p>
                </div>
              </div>
            </div>

            {/* Landing Pages & E-commerce */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-gutter-desktop mb-16 md:mb-32">
              <div className="glass-panel glass-panel-hover p-8 md:p-12 rounded-lg flex flex-col justify-between h-full">
                <div>
                  <span
                    className="material-symbols-outlined text-primary text-5xl mb-6"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    rocket_launch
                  </span>
                  <h3 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl mb-4">
                    Landing Pages
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                    Focadas em conversão absoluta. Criamos funis de venda
                    digitais com design persuasivo e carregamento instantâneo.
                  </p>
                </div>
                <div className="aspect-video rounded-lg overflow-hidden border border-white/5">
                  <img
                    className="w-full h-full object-cover"
                    alt="Landing page design"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjEE94pJDT9dP1bvOD0v1jyTtQeqQ-pOGiA3Bi31iu59d5t72HNEJZgCaCqu4DoKz0rSoYL3MwPhvlbtQzwoMnLV-kZKTe_wNd9EQFFlTom0LcanwHihUf6GrrQY_E4PJ5Wq4adLJ1B0e9JqH9v3aERM-cw7n97i5ZN3j8YMyMyUs5c-EzlY-8qOMrlxpXU6RKjYL5FXwf1G_SloVyBUjX-3mwS8Iov3fb0FLnGVyVYHCyqLokWTv7macSccIkhTvwaXaISkPownM"
                  />
                </div>
              </div>
              <div className="glass-panel glass-panel-hover p-8 md:p-12 rounded-lg flex flex-col justify-between h-full">
                <div>
                  <span
                    className="material-symbols-outlined text-primary text-5xl mb-6"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    shopping_cart
                  </span>
                  <h3 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl mb-4">
                    E-commerce
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                    Lojas virtuais escaláveis e seguras. Experiências de compra
                    fluídas que transformam visitantes em clientes recorrentes.
                  </p>
                </div>
                <div className="aspect-video rounded-lg overflow-hidden border border-white/5">
                  <img
                    className="w-full h-full object-cover"
                    alt="E-commerce platform interface"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAujzaK49CsK95iMpAZkHI8toRFlA9XnfW1Yn6qaZEAhQwCY3VMdmWACdViBvgAp4hYzjaoUzENuUW_6Bgqam_28gnjoaZLQrylMBpcvQA_lONhVS9zBlhzDrzXOXyALs7DhtL7m8MyT_THBfYaeqXRG0vs12X5wDzjP57kO2BgZ4d71q2LB6IXuJ_LwReLumuaJF44q9zGhRN-8ANVQvciF0BpkY_Gf0WFrM9kbBdKvvb9WshpOgw1bG6fdUs84XS_ixlhV2PmkX8"
                  />
                </div>
              </div>
            </div>

            {/* Sistemas Personalizados */}
            <div className="glass-panel p-8 md:p-16 rounded-lg relative overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                <div>
                  <span
                    className="material-symbols-outlined text-primary text-5xl mb-6"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    terminal
                  </span>
                  <h2 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl mb-6">
                    Sistemas Personalizados
                  </h2>
                  <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
                    Resolvemos problemas complexos com tecnologia sob medida.
                    Desde dashboards internos até plataformas SaaS completas,
                    construímos o motor do seu negócio.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-surface-dark/50 p-4 rounded-lg border border-white/5">
                      <h4 className="font-label-md text-label-md text-primary mb-1">
                        Escalabilidade
                      </h4>
                      <p className="font-caption text-caption text-on-surface-variant">
                        Pronto para o crescimento.
                      </p>
                    </div>
                    <div className="bg-surface-dark/50 p-4 rounded-lg border border-white/5">
                      <h4 className="font-label-md text-label-md text-primary mb-1">
                        Segurança
                      </h4>
                      <p className="font-caption text-caption text-on-surface-variant">
                        Proteção de dados total.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="relative mt-8 lg:mt-0">
                  <div className="aspect-[16/10] rounded-xl overflow-hidden border border-white/5 glass-panel shadow-2xl">
                    <img
                      className="w-full h-full object-cover"
                      alt="Dashboard Mockup"
                      src={dashboardMockup}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Methodology / Features */}
        <section className="py-16 md:py-24 bg-surface-dark/40 border-y border-white/5">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="text-center mb-20">
              <h2 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl mb-4">
                Nossa Metodologia
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
                Um processo rigoroso focado em resultados tangíveis e
                transparência total.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-desktop">
              {/* Step 1 */}
              <div className="text-center group">
                <div className="w-20 h-20 glass-panel rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-primary text-3xl">
                    lightbulb
                  </span>
                </div>
                <h4 className="font-headline-md text-headline-md mb-2">
                  Planejamento
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Imersão no negócio e definição de KPIs estratégicos.
                </p>
              </div>
              {/* Step 2 */}
              <div className="text-center group">
                <div className="w-20 h-20 glass-panel rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-primary text-3xl">
                    draw
                  </span>
                </div>
                <h4 className="font-headline-md text-headline-md mb-2">
                  UX/UI Design
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Criação de interfaces intuitivas e visualmente impactantes.
                </p>
              </div>
              {/* Step 3 */}
              <div className="text-center group">
                <div className="w-20 h-20 glass-panel rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-primary text-3xl">
                    code
                  </span>
                </div>
                <h4 className="font-headline-md text-headline-md mb-2">
                  Desenvolvimento
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Codificação limpa, rápida e otimizada para o futuro.
                </p>
              </div>
              {/* Step 4 */}
              <div className="text-center group">
                <div className="w-20 h-20 glass-panel rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-primary text-3xl">
                    support_agent
                  </span>
                </div>
                <h4 className="font-headline-md text-headline-md mb-2">
                  Suporte
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Acompanhamento contínuo e evolução constante.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 md:py-40">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="primary-gradient p-12 md:p-24 rounded-lg relative overflow-hidden shadow-2xl">
              <div className="relative z-10 text-center">
                <h2 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white mb-8">
                  Pronto para começar seu projeto?
                </h2>
                <p className="font-body-lg text-body-lg text-blue-100 max-w-2xl mx-auto mb-12">
                  Agende uma consultoria gratuita com nossos especialistas e
                  descubra como podemos elevar o patamar do seu negócio digital
                  hoje mesmo.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                  <button onClick={() => window.open('https://wa.me/5538999908770?text=Olá,%20gostaria%20de%20falar%20no%20WhatsApp%20sobre%20a%20ELEVATE!', '_blank')} className="bg-white text-on-primary-container px-10 py-5 rounded-full font-headline-md text-headline-md hover:bg-opacity-90 transition-all cursor-pointer">
                    Fale no WhatsApp
                  </button>
                  <button onClick={() => window.open('https://wa.me/5538999908770?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento%20com%20a%20ELEVATE!', '_blank')} className="border-2 border-white/30 text-white px-10 py-5 rounded-full font-headline-md text-headline-md hover:bg-white/10 transition-all cursor-pointer">
                    Solicitar Orçamento
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-deep-background border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-desktop px-margin-mobile md:px-margin-desktop py-16 max-w-container-max mx-auto">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="group inline-flex flex-col leading-none mb-6">
              <img
                src={logoElevate}
                alt="ELEVATE"
                className="h-8 w-auto object-contain transition group-hover:opacity-90 sm:h-10"
              />
            </Link>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6">
              Transformando visões em realidade digital através de design
              estratégico e tecnologia avançada.
            </p>
            <div className="flex gap-4">
              <a className="w-10 h-10 rounded-full flex items-center justify-center hover:text-primary transition-colors text-white" style={{ background: "rgba(255, 255, 255, 0.05)", backdropFilter: "blur(20px)", border: "1px solid rgba(255, 255, 255, 0.1)" }} href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram size={18} />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-label-md text-label-md text-primary mb-6 uppercase tracking-wider">
              Navegação
            </h4>
            <ul className="space-y-4">
              <li>
                <Link
                  className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-200"
                  to="/"
                >
                  Início
                </Link>
              </li>
              <li>
                <Link
                  className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-200"
                  to="/"
                >
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link
                  className="font-body-md text-body-md text-primary transition-colors duration-200"
                  to="/servicos"
                >
                  Serviços
                </Link>
              </li>
              <li>
                <Link
                  className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-200"
                  to="/"
                >
                  Cases
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-label-md text-label-md text-primary mb-6 uppercase tracking-wider">
              Serviços
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-200"
                  href="https://wa.me/5538999908770" target="_blank"
                >
                  Sites Corporativos
                </a>
              </li>
              <li>
                <a
                  className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-200"
                  href="https://wa.me/5538999908770" target="_blank"
                >
                  E-commerce Profissional
                </a>
              </li>
              <li>
                <a
                  className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-200"
                  href="https://wa.me/5538999908770" target="_blank"
                >
                  Sistemas sob medida
                </a>
              </li>
              <li>
                <a
                  className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-200"
                  href="https://wa.me/5538999908770" target="_blank"
                >
                  Landing Pages
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-label-md text-label-md text-primary mb-6 uppercase tracking-wider">
              Newsletter
            </h4>
            <p className="font-body-md text-body-md text-on-surface-variant mb-4">
              Receba insights sobre o mercado digital.
            </p>
            <form className="flex flex-col gap-3">
              <input
                className="bg-[#0B1B33] border border-white/10 rounded-lg px-4 py-3 text-on-surface focus:outline-none focus:border-primary transition-all"
                placeholder="Seu melhor e-mail"
                type="email"
              />
              <button className="primary-gradient text-white py-3 rounded-lg font-label-md text-label-md hover:opacity-90 transition-all">
                Inscrever
              </button>
            </form>
          </div>
        </div>
        <div className="px-margin-mobile md:px-margin-desktop py-8 border-t border-white/5 text-center">
          <p className="font-caption text-caption text-on-surface-variant">
            © 2024 ELEVATE - Desenvolvimento Web Estratégico. Todos os direitos
            reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
