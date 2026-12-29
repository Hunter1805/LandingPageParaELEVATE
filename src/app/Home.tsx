import { useState, useRef, type ReactNode } from "react";
import { useNavigate } from "react-router";
import Navbar from "./Navbar";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bot,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CirclePlay,
  Code2,
  Headphones,
  HeartHandshake,
  Instagram,
  LayoutTemplate,
  Linkedin,
  Mail,
  Menu,
  MessageSquare,
  Monitor,
  PackageCheck,
  Phone,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Target,
  X,
  Zap,
} from "lucide-react";
import logoElevate from "../imports/logo-elevate.png";
import tableEscritorio from "../imports/table-escritorio.webp";
import imagemSobreNos from "../imports/banner-maior.webp";
import { EMAIL, INSTAGRAM_URL, WHATSAPP_URL, openWhatsApp, whatsappLink } from "./contact";
import WhatsAppNotice from "./WhatsAppNotice";

const services = [
  { icon: LayoutTemplate, slug: "sites-institucionais", title: "Sites Institucionais", text: "Sites profissionais, modernos e responsivos para fortalecer a presença digital da sua empresa." },
  { icon: Monitor, slug: "landing-pages", title: "Landing Pages", text: "Páginas estratégicas para apresentar ofertas, captar leads e aumentar conversões." },
  { icon: ShoppingCart, slug: "e-commerce", title: "E-commerce", text: "Lojas online completas para vender com mais praticidade, segurança e integração com WhatsApp." },
  { icon: HeartHandshake, slug: "sistemas-personalizados", title: "Sistemas Personalizados", text: "Soluções sob medida para gestão, automação, relatórios e controle da operação." },
];

const projects = [
  { name: "Fisiovida", type: "Landing Page", desc: "Página mobile criada para facilitar agendamentos, localização e contato direto com a recepção.", tone: "from-emerald-950 via-emerald-800 to-lime-200", mark: "F", image: "/cases/fisiovida.webp" },
  { name: "Femme", type: "Loja Online", desc: "E-commerce desenvolvido para transformar o Instagram em uma loja profissional conectada ao WhatsApp.", tone: "from-rose-950 via-pink-800 to-rose-200", mark: "F", image: "/cases/femme.webp" },
  { name: "Vorix", type: "Sistema Financeiro", desc: "Fintech B2C com gestão financeira, dashboard, gamificação, metas e inteligência artificial.", tone: "from-blue-950 via-indigo-800 to-blue-200", mark: "V", image: "/cases/vorix.webp" },
  { name: "Carbonize", type: "Sistema Industrial", desc: "Sistema para gestão de produção, logística, custos, nuvem fiscal e relatórios automáticos.", tone: "from-slate-900 via-stone-800 to-neutral-400", mark: "C", image: "/cases/carbonize.webp" },
  { name: "Bastidor", type: "Sistema SaaS", desc: "Sistema de gestão para ateliês e bordadeiras controlarem pedidos, prazos, estoque e finanças.", tone: "from-purple-950 via-fuchsia-800 to-pink-200", mark: "B", image: "/cases/bastidor.webp" },
  { name: "Portal Religioso", type: "Portal Institucional", desc: "Site institucional com TV online, rádio web, localizador de unidades, pedidos de oração e contribuições.", tone: "from-amber-950 via-yellow-700 to-orange-200", mark: "P", image: "/cases/portal.webp" },
  { name: "Ebook Financeiro", type: "Landing Page de Venda", desc: "Página estratégica desenvolvida para validação de oferta e venda de produto digital.", tone: "from-emerald-950 via-teal-800 to-cyan-200", mark: "E", image: "/cases/ebook.webp" },
];

const faqs = [
  { q: "Quanto custa um projeto?", a: "O valor varia de acordo com a complexidade e as funcionalidades necessárias. Fazemos um orçamento personalizado após entender os objetivos do seu negócio." },
  { q: "Quanto tempo leva para ficar pronto?", a: "Em média, projetos institucionais e landing pages levam de 2 a 4 semanas. Sistemas mais complexos ou e-commerces podem levar de 6 a 12 semanas, dependendo do escopo." },
  { q: "Posso fazer alterações depois de pronto?", a: "Sim! Oferecemos um período de garantia e suporte após a entrega. Além disso, os projetos contam com painéis administrativos intuitivos para facilitar a edição do seu conteúdo." },
  { q: "Por que focar em WhatsApp?", a: "O WhatsApp é a ferramenta de comunicação mais utilizada no Brasil. Integrar seu site ou loja ao WhatsApp acelera o atendimento, aproxima o cliente e aumenta drasticamente as conversões." },
  { q: "Qual tecnologia vocês usam?", a: "Utilizamos o que há de mais moderno no mercado: React, Next.js, Node.js e Tailwind CSS. Isso garante plataformas rápidas, seguras e muito bem ranqueadas no Google (SEO)." },
  { q: "Vocês oferecem suporte após o lançamento?", a: "Sim, temos planos de suporte e manutenção contínua para garantir que sua solução digital continue atualizada, segura e operando com excelência o tempo todo." },
];

function Brand() {
  return (
    <a href="#inicio" className="group inline-flex flex-col leading-none" aria-label="ELEVATE - início">
      <img
        src={logoElevate}
        alt="ELEVATE"
        className="h-8 w-auto object-contain transition group-hover:opacity-90 sm:h-10"
      />
    </a>
  );
}

function Pill({ children }: { children: ReactNode }) {
  return <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[0.75rem] font-extrabold uppercase tracking-[0.06em] text-blue-600">{children}</span>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollCases = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = direction === 'left' ? -clientWidth / 1.5 : clientWidth / 1.5;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const navigate = useNavigate();
  const [waUrl, setWaUrl] = useState<string | null>(null);
  const [waBlocked, setWaBlocked] = useState(false);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    if (href.startsWith("#")) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo(0, 0);
      navigate(href);
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f7faff] font-[Manrope] text-[#09142c]">
      <section id="inicio" className="relative isolate overflow-hidden bg-[#020617] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_57%_61%,rgba(0,112,255,.66),transparent_25%),radial-gradient(circle_at_75%_84%,rgba(132,202,255,.7),transparent_24%),linear-gradient(180deg,#01040d_0%,#031637_58%,#dceeff_100%)]" />
        <div className="absolute -left-[10%] top-[55%] w-[120%] lg:left-[44%] lg:top-[38%] lg:w-[46%] h-px rotate-[-30deg] bg-cyan-300 shadow-[0_0_20px_8px_rgba(65,170,255,.78)]" />
        <div className="relative mx-auto max-w-[1600px] px-5 pb-10 pt-5 sm:px-8 lg:px-10 xl:px-8">
          <Navbar />

          <div className="grid min-h-[420px] items-center gap-4 pt-14 sm:min-h-[480px] lg:grid-cols-[.92fr_1.08fr] lg:pt-10">
            <div className="relative z-10 mx-auto max-w-[540px] text-center lg:mx-0 lg:text-left lg:pb-6">
              <h1 className="mt-5 text-[2.2rem] font-extrabold leading-[1.1] tracking-[-0.04em] sm:text-[3.8rem] lg:text-[4.2rem]">Soluções digitais que <span className="text-[#0874ff]">elevam</span> seu negócio.</h1>
              <p className="mt-5 mx-auto max-w-[500px] text-[0.9rem] leading-relaxed text-slate-200 sm:text-[1.05rem] lg:mx-0">Desenvolvemos sites, sistemas e soluções inteligentes que geram resultado, automatizam processos e profissionalizam sua presença digital.</p>
              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start"><button onClick={() => scrollTo("/contato")} className="inline-flex w-full justify-center sm:w-auto items-center gap-4 rounded-full bg-[#0874ff] px-7 py-4 text-[0.85rem] sm:text-[0.95rem] font-extrabold shadow-[0_12px_35px_rgba(0,105,255,.45)] transition-all hover:bg-blue-500 hover:scale-105">Quero transformar meu negócio <ArrowRight size={18} /></button><button onClick={() => scrollTo("#cases")} className="inline-flex w-full justify-center sm:w-auto items-center gap-4 rounded-full border border-white/50 px-7 py-4 text-[0.85rem] sm:text-[0.95rem] font-extrabold transition-all hover:bg-white/10 hover:border-white/80">Ver nossos cases <ArrowUpRight size={18} /></button></div>
            </div>
            <div className="relative mt-8 flex h-[320px] items-center justify-center sm:h-[400px] lg:mt-0 lg:h-[420px]">
              <div className="grid grid-cols-3 items-end gap-3 sm:gap-4 w-full max-w-[640px]">
                <img
                  src="/cases/fisiovida.webp"
                  alt="Case Fisiovida"
                  width={1000}
                  height={1250}
                  {...{ fetchpriority: "high" }}
                  className="w-full rounded-2xl object-cover shadow-2xl border border-white/10 -translate-y-2"
                />
                <img
                  src="/cases/vorix.webp"
                  alt="Case Vorix"
                  width={1000}
                  height={1250}
                  {...{ fetchpriority: "high" }}
                  className="w-full rounded-2xl object-cover shadow-2xl border border-white/15 -translate-y-6 scale-105 z-10"
                />
                <img
                  src="/cases/femme.webp"
                  alt="Case Femme"
                  width={1000}
                  height={1250}
                  {...{ fetchpriority: "high" }}
                  className="w-full rounded-2xl object-cover shadow-2xl border border-white/10 -translate-y-2"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-3 lg:grid-cols-[1fr_1.08fr]">
            <div className="rounded-2xl border border-white/10 bg-[#071b3a]/90 p-3 shadow-2xl sm:flex sm:items-center sm:gap-5"><div className="relative h-28 overflow-hidden rounded-xl sm:h-36 sm:w-[42%]"><img src={tableEscritorio} alt="Equipe em reunião" width={800} height={450} className="h-full w-full object-cover" /><span aria-hidden="true" className="absolute inset-0 m-auto grid h-10 w-10 place-items-center rounded-full bg-[#0874ff] text-white shadow-lg"><CirclePlay size={20} fill="currentColor" /></span></div><div className="pt-3 sm:pt-0"><span className="text-[0.75rem] font-bold tracking-wide text-blue-300">QUEM SOMOS</span><h2 className="mt-1.5 text-lg font-extrabold leading-[1.15] sm:text-xl lg:text-[1.35rem]">Transformamos ideias<br />em soluções digitais<br />que geram resultados.</h2><button onClick={() => scrollTo("/sobre")} className="mt-4 inline-flex items-center gap-2 text-[0.75rem] font-bold text-blue-100 transition hover:text-white">Conheça a ELEVATE <ArrowRight size={13} /></button></div></div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 rounded-2xl border border-white/10 bg-[#071b3a]/90 p-4 shadow-2xl sm:p-5">{[[BadgeCheck,"Estratégia","Digital","Planejamento sob medida para transformar presença digital em resultado."],[Monitor,"Desenvolvimento","Web","Sites, sistemas e plataformas modernas para empresas que querem crescer."],[Headphones,"Suporte","próximo","Acompanhamento próximo para evoluir sua solução após o lançamento."]].map(([Icon, first, second, text]) => { const I = Icon as typeof BadgeCheck; return <div key={String(first)} className="flex items-center gap-4 sm:block sm:px-4"><span className="grid shrink-0 h-12 w-12 place-items-center rounded-full bg-[#0c4d9f] text-sky-300 sm:h-11 sm:w-11"><I size={20} className="sm:h-5 sm:w-5" /></span><div><h3 className="text-sm font-extrabold leading-tight sm:mt-3 sm:text-base">{String(first)}<span className="sm:hidden"> </span><br className="hidden sm:block" />{String(second)}</h3><p className="mt-1 text-[0.875rem] leading-relaxed text-slate-300 sm:mt-2 sm:block">{String(text)}</p></div></div>; })}</div>
          </div>
        </div>
      </section>

      <main className="bg-[radial-gradient(circle_at_12%_16%,#e1f0ff,transparent_18%),linear-gradient(180deg,#f9fcff_0%,#f4f8fe_100%)]">
        <section id="resumo-sobre" className="mx-auto grid max-w-[1600px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:px-10 xl:px-8 lg:py-20 xl:gap-24"><div className="relative overflow-hidden rounded-2xl"><img src={imagemSobreNos} alt="Profissionais ELEVATE colaborando" width={1200} height={536} loading="lazy" decoding="async" className="w-full h-auto" /><span aria-hidden="true" className="absolute inset-0 m-auto grid h-16 w-16 place-items-center rounded-full bg-[#0874ff] text-white shadow-xl"><CirclePlay size={28} fill="currentColor" /></span></div><div className="self-center"><Pill>SOBRE A ELEVATE</Pill><h2 className="mt-4 max-w-[540px] text-3xl font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-[2.45rem] xl:text-[3rem]">Muito mais que<br />um site. Uma solução<br />para o seu crescimento.</h2><div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3 text-[0.75rem] sm:text-[0.8rem] font-semibold text-slate-600 sm:grid-cols-3 xl:text-sm"><span><Check className="mr-1.5 inline rounded-full bg-blue-100 p-[3px] text-blue-600" size={18} />Foco em resultados</span><span><Check className="mr-1.5 inline rounded-full bg-blue-100 p-[3px] text-blue-600" size={18} />Tecnologia sob medida</span><span><Check className="mr-1.5 inline rounded-full bg-blue-100 p-[3px] text-blue-600" size={18} />Atendimento próximo</span></div><p className="mt-6 max-w-[580px] text-sm leading-6 text-slate-500 xl:text-[0.95rem] xl:leading-relaxed">A ELEVATE desenvolve soluções digitais estratégicas para empresas que querem vender melhor, organizar processos e transmitir mais profissionalismo no digital.</p><button onClick={() => scrollTo("/sobre")} className="mt-6 inline-flex items-center gap-4 rounded-xl bg-[#0874ff] px-6 py-3.5 text-[0.85rem] sm:text-[0.95rem] font-extrabold text-white shadow-lg transition-transform hover:-translate-y-1 hover:shadow-xl hover:bg-blue-500">Saiba mais sobre nós <ArrowRight size={18} /></button></div></section>

        <section id="processo" className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-10 xl:px-8 lg:py-24">
          <div className="max-w-[700px]">
            <Pill>NOSSO PROCESSO</Pill>
            <h2 className="mt-5 text-[2.2rem] sm:text-[2.8rem] font-extrabold leading-[1.05] tracking-[-.03em] text-[#09142c]">
              Como a ELEVATE transforma<br className="hidden sm:block" /> ideias em resultado
            </h2>
            <p className="mt-4 text-[0.875rem] sm:text-[0.95rem] leading-relaxed text-slate-500">
              Um processo claro, estratégico e bem executado para criar sites,<br className="hidden sm:block" /> sistemas e experiências digitais que geram valor real para o seu negócio.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-10 lg:flex lg:flex-row lg:gap-0 relative">
            {[
              { num: "01", icon: Search, title: "Diagnóstico", text: "Entendemos o seu negócio, objetivo e público." },
              { num: "02", icon: Target, title: "Estratégia", text: "Definimos estrutura, posicionamento e experiência ideal." },
              { num: "03", icon: Code2, title: "Design & Desenvolvimento", text: "Criamos uma solução moderna, responsiva e funcional." },
              { num: "04", icon: Rocket, title: "Lançamento & Evolução", text: "Publicamos, refinamos e acompanhamos resultados." }
            ].map((step, index) => (
              <div key={index} className="flex-1 relative">
                {index < 3 && (
                  <div className="hidden lg:flex absolute top-8 left-[130px] right-6 items-center z-0">
                    <div className="h-[2px] w-full bg-blue-400 shadow-[0_0_12px_2px_rgba(96,165,250,0.8)] animate-pulse"></div>
                    <ArrowRight size={18} strokeWidth={3} className="text-blue-400 shrink-0 -ml-1 drop-shadow-[0_0_10px_rgba(96,165,250,0.9)] animate-pulse" />
                  </div>
                )}
                <div className="flex items-center gap-2 sm:gap-4 relative z-10">
                  <span className="text-[1.6rem] sm:text-[2.2rem] font-extrabold text-[#0874ff]">{step.num}</span>
                  <div className="grid h-12 w-12 sm:h-16 sm:w-16 place-items-center rounded-full bg-white shadow-[0_10px_30px_rgba(42,89,145,.12)]">
                    <step.icon size={22} strokeWidth={2} className="text-[#0874ff] sm:h-[26px] sm:w-[26px]" />
                  </div>
                </div>
                <div className="mt-4 sm:mt-6 lg:mt-8 lg:pr-8">
                  <h3 className="text-[0.95rem] sm:text-[1.05rem] font-extrabold text-[#09142c] leading-tight">{step.title}</h3>
                  <p className="mt-1 sm:mt-2 text-[0.875rem] leading-[1.4] sm:leading-[1.6] text-slate-500">{step.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 lg:mt-24 mx-auto max-w-[850px] flex flex-col sm:flex-row items-center gap-6 rounded-[2rem] bg-white p-6 sm:p-8 shadow-[0_15px_40px_rgba(42,89,145,.08)]">
            <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#5293ff] to-[#0874ff] shadow-[0_8px_25px_rgba(8,116,255,.4)]">
              <BadgeCheck size={30} strokeWidth={1.5} className="text-white" />
            </div>
            <div className="hidden sm:block h-10 w-[1px] bg-slate-200"></div>
            <div className="text-center sm:text-left">
              <h3 className="text-[1.1rem] font-extrabold text-[#09142c]">Clareza no processo. Qualidade na entrega.</h3>
              <p className="mt-1.5 text-[0.875rem] text-slate-500">Menos improviso, mais resultado.</p>
            </div>
          </div>
        </section>

        <section id="servicos" className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-10 xl:px-8"><div className="flex flex-wrap items-end justify-between gap-5"><div><Pill>NOSSOS SERVIÇOS</Pill><h2 className="mt-3 text-2xl font-extrabold leading-[1.08] tracking-[-.04em] sm:text-3xl">Soluções completas para<br />levar seu negócio ao próximo nível.</h2></div><button onClick={() => scrollTo("/servicos")} className="inline-flex items-center gap-3 rounded-xl border border-blue-300 px-5 py-3.5 text-[0.8rem] sm:text-[0.9rem] font-extrabold text-blue-600 transition hover:bg-blue-50">Ver todos os serviços <ArrowRight size={16} /></button></div><div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{services.map(({ icon: Icon, slug, title, text }) => <article key={title} className="rounded-xl bg-white p-6 shadow-[0_7px_22px_rgba(28,74,130,.08)] transition-transform hover:-translate-y-1"><span className="grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-blue-600"><Icon size={22} /></span><h3 className="mt-6 text-base sm:text-lg font-extrabold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-slate-500">{text}</p><button onClick={() => navigate(`/servicos#${slug}`)} aria-label={`Saiba mais sobre ${title}`} className="mt-5 inline-flex items-center gap-2 text-[0.8rem] font-extrabold text-blue-600 hover:text-blue-700 group">Saiba mais <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></button></article>)}</div></section>

        <section id="cases" className="mx-auto max-w-[1600px] px-5 pb-14 sm:px-8 lg:px-10 xl:px-8">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <Pill>CASES DE SUCESSO</Pill>
              <h2 className="mt-3 text-2xl font-extrabold leading-[1.08] tracking-[-.04em] sm:text-3xl">Projetos desenvolvidos<br />pela Elevate.</h2>
            </div>
          </div>
          <div className="mt-8 flex items-center relative group">
            <button onClick={() => scrollCases('left')} className="absolute left-2 sm:left-0 z-10 flex sm:grid h-10 w-10 sm:h-12 sm:w-12 sm:-translate-x-1/2 items-center justify-center rounded-full bg-white/90 sm:bg-white text-blue-600 shadow-[0_8px_20px_rgba(0,0,0,0.12)] transition hover:bg-blue-50 hover:scale-105 opacity-100 sm:opacity-0 group-hover:opacity-100 backdrop-blur-sm"><ChevronLeft size={24} /></button>
            <div ref={scrollRef} className="flex w-full gap-6 overflow-x-auto snap-x snap-mandatory pb-8 pt-4 hide-scrollbar scroll-smooth px-2" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              {projects.map((p) => (
                <article key={p.name} className="group/card w-[80vw] sm:w-[320px] lg:w-[420px] shrink-0 snap-start overflow-hidden rounded-[1.25rem] bg-white shadow-[0_10px_35px_rgba(28,74,130,.06)] transition-all hover:shadow-[0_15px_45px_rgba(28,74,130,.12)] hover:-translate-y-1 border border-slate-100 flex flex-col cursor-pointer">
                  <div className={`relative flex h-[320px] items-center justify-center bg-gradient-to-br overflow-hidden ${p.tone}`}>
                    <span className="relative z-10 grid h-16 w-16 place-items-center rounded-2xl border border-white/20 bg-black/25 text-2xl font-extrabold text-white shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover/card:scale-110">{p.mark}</span>
                    {p.image && (
                      <img src={p.image} alt={p.name} width={640} height={800} loading="lazy" decoding="async" className="absolute inset-0 z-20 h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-105" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                    )}
                  </div>
                  <div className="p-7 flex-1">
                    <p className="text-[0.75rem] font-extrabold uppercase tracking-widest text-slate-400">{p.type}</p>
                    <h3 className="mt-2.5 text-xl font-extrabold text-[#09142c]">{p.name}</h3>
                    <p className="mt-3 text-[0.875rem] text-slate-500 leading-relaxed">{p.desc}</p>
                  </div>
                </article>
              ))}
            </div>
            <button onClick={() => scrollCases('right')} className="absolute right-2 sm:right-0 z-10 flex sm:grid h-10 w-10 sm:h-12 sm:w-12 sm:translate-x-1/2 items-center justify-center rounded-full bg-white/90 sm:bg-white text-blue-600 shadow-[0_8px_20px_rgba(0,0,0,0.12)] transition hover:bg-blue-50 hover:scale-105 opacity-100 sm:opacity-0 group-hover:opacity-100 backdrop-blur-sm"><ChevronRight size={24} /></button>
          </div>
        </section>

        <section id="cta" className="relative border-y border-[#0f2347] bg-[#030914] py-12 sm:py-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,116,255,.12),transparent_70%)]"></div>
          <div className="relative z-10 mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:px-10 xl:px-8">
            <div className="max-w-[700px] text-center lg:text-left">
              <h2 className="text-[1.5rem] font-extrabold leading-[1.1] tracking-[-.03em] text-white sm:text-[2rem] lg:text-[2.2rem]">Vamos desenhar a melhor estrutura para o seu negócio?</h2>
              <p className="mt-3 text-[0.875rem] leading-relaxed text-blue-100/70">Se você sente que sua empresa é melhor do que o seu site atual mostra, está na hora de elevar o nível.</p>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-4 sm:w-auto sm:flex-row">
              <button onClick={() => { if (!openWhatsApp(WHATSAPP_URL)) window.location.href = WHATSAPP_URL; }} className="group inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#0055ff] to-[#0099ff] px-8 py-4 text-[0.8rem] font-extrabold text-white shadow-[0_8px_30px_rgba(0,136,255,.4)] transition-all hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,136,255,.6)] sm:w-auto sm:text-[0.85rem]"><MessageSquare size={19} className="transition-transform group-hover:scale-110" /> Falar pelo WhatsApp</button>
              <button onClick={() => scrollTo("#contato-rapido")} className="inline-flex w-full items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/5 px-8 py-4 text-[0.8rem] font-extrabold text-white backdrop-blur-sm transition-all hover:-translate-y-1 hover:bg-white/10 hover:border-white/30 sm:w-auto sm:text-[0.85rem]">Enviar mensagem</button>
            </div>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 lg:px-10 xl:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            <div className="lg:col-span-5 lg:sticky lg:top-32 text-center lg:text-left">
              <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[0.75rem] font-extrabold uppercase tracking-wide text-blue-600">Dúvidas Frequentes</span>
              <h2 className="mt-4 text-[2.1rem] font-extrabold leading-[1.08] tracking-[-.03em] text-[#09142c] sm:text-[2.8rem]">Perguntas Frequentes</h2>
              <p className="mt-4 text-[0.875rem] text-slate-500 sm:text-[0.95rem] leading-relaxed">Não encontrou a resposta que procurava? Nossa equipe está pronta para te ajudar a entender cada detalhe.</p>
              
              <div className="mt-8 hidden lg:block">
                <button onClick={() => scrollTo("#contato-rapido")} className="inline-flex rounded-xl bg-gradient-to-r from-[#0055ff] to-[#0099ff] px-8 py-4 text-[0.9rem] sm:text-[1rem] font-extrabold text-white shadow-[0_8px_30px_rgba(0,136,255,.4)] transition-all hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,136,255,.6)]">Falar com Especialista</button>
              </div>
            </div>
            
            <div className="lg:col-span-7 space-y-4">
              {faqs.map((faq, i) => (
                <details key={i} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-blue-200 open:border-blue-300 open:bg-blue-50/30 open:ring-1 open:ring-blue-100 sm:p-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-[0.9rem] font-bold text-[#09142c] [&::-webkit-details-marker]:hidden sm:text-[1rem]">
                    {faq.q}
                    <ChevronDown size={22} className="shrink-0 text-blue-600 transition duration-300 group-open:rotate-180" />
                  </summary>
                  <div className="mt-4 text-[0.875rem] leading-relaxed text-slate-600 sm:text-[0.95rem]">
                    {faq.a}
                  </div>
                </details>
              ))}
              
              <div className="mt-10 text-center lg:hidden">
                <p className="text-[0.875rem] text-slate-500 mb-4">Ainda tem dúvidas? Vamos conversar!</p>
                <button onClick={() => scrollTo("#contato-rapido")} className="inline-flex rounded-xl bg-gradient-to-r from-[#0055ff] to-[#0099ff] px-8 py-4 text-[0.9rem] sm:text-[1rem] font-extrabold text-white shadow-[0_8px_30px_rgba(0,136,255,.4)] transition-all hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,136,255,.6)]">Falar com Especialista</button>
              </div>
            </div>
          </div>
        </section>

        <section id="contato-rapido" className="mx-auto max-w-[1200px] px-5 py-12 sm:py-24 sm:px-8 lg:px-10 xl:px-8">
          <div className="grid grid-cols-1 overflow-hidden rounded-[2rem] border border-blue-100 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] lg:grid-cols-2">
            
            {/* Left Side - Info */}
            <div className="relative bg-[#020816] p-8 sm:p-14 lg:p-16 text-white overflow-hidden flex flex-col justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,85,255,0.2),transparent_60%)]"></div>
              <div className="absolute bottom-0 left-0 right-0 h-[400px] bg-gradient-to-t from-[#0055ff]/10 to-transparent"></div>
              
              <div className="relative z-10">
                <h2 className="text-[1.8rem] font-extrabold leading-[1.05] tracking-[-.03em] sm:text-[2.8rem]">
                  Vamos acelerar <br />suas vendas?
                </h2>
                <p className="mt-4 sm:mt-6 text-[0.875rem] leading-relaxed text-blue-100/70 sm:text-[1rem] max-w-md">
                  Preencha o formulário ao lado ou entre em contato direto pelo WhatsApp. Nossa equipe de especialistas retornará em até 24h úteis.
                </p>
                
                <div className="mt-8 sm:mt-12 space-y-4 sm:space-y-6">
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 transition-all hover:translate-x-2">
                    <div className="grid h-10 w-10 sm:h-12 sm:w-12 place-items-center rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                      <Phone size={18} className="sm:w-5 sm:h-5" />
                    </div>
                    <span className="text-[0.875rem] sm:text-[0.95rem] font-bold tracking-wide text-blue-50 group-hover:text-white transition-colors">(38) 9 9990-8770</span>
                  </a>
                  
                  <a href="mailto:elevategerenciamento@gmail.com" className="group flex items-center gap-4 transition-all hover:translate-x-2">
                    <div className="grid h-10 w-10 sm:h-12 sm:w-12 place-items-center rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                      <Mail size={18} className="sm:w-5 sm:h-5" />
                    </div>
                    <span className="text-[0.875rem] sm:text-[0.95rem] font-bold tracking-wide text-blue-50 group-hover:text-white transition-colors break-all">elevategerenciamento@gmail.com</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="p-8 sm:p-14 lg:p-16 bg-white">
              <form 
                className="space-y-4 sm:space-y-6" 
                onSubmit={(e) => {
                  e.preventDefault();
                  const fd = new FormData(e.currentTarget);
                  const msg = `*Novo Contato Site*\n*Nome:* ${fd.get('nome')}\n*Email:* ${fd.get('email')}\n*Mensagem:* ${fd.get('mensagem')}`;
                  const url = whatsappLink(msg);
                  setWaUrl(url);
                  setWaBlocked(!openWhatsApp(url));
                }}
              >
                <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="home-nome" className="text-[0.75rem] font-extrabold uppercase tracking-widest text-slate-500">Nome</label>
                    <input 
                      type="text" 
                      id="home-nome"
                      name="nome"
                      required
                      placeholder="Seu nome" 
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-[0.875rem] text-[#09142c] outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="home-email" className="text-[0.75rem] font-extrabold uppercase tracking-widest text-slate-500">Email</label>
                    <input 
                      type="email" 
                      id="home-email"
                      name="email"
                      required
                      placeholder="seu@email.com" 
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-[0.875rem] text-[#09142c] outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="home-mensagem" className="text-[0.75rem] font-extrabold uppercase tracking-widest text-slate-500">Mensagem</label>
                  <textarea 
                    id="home-mensagem"
                    name="mensagem"
                    required
                    rows={4}
                    placeholder="Como podemos ajudar?" 
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-[0.875rem] text-[#09142c] outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 resize-none"
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  className="mt-4 w-full rounded-xl bg-[#020816] py-4 sm:py-5 text-[0.85rem] sm:text-[0.95rem] font-extrabold uppercase tracking-widest text-white transition-all hover:bg-[#0055ff] hover:shadow-[0_8px_30px_rgba(0,85,255,.3)] hover:-translate-y-1"
                >
                  Continuar no WhatsApp
                </button>
                {waUrl && <WhatsAppNotice url={waUrl} blocked={waBlocked} tone="light" />}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer id="contato" className="bg-[#040b17] text-white">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-start justify-between gap-6 px-5 py-8 sm:px-8 lg:px-10 xl:px-8">
          <div className="w-full sm:w-auto max-w-[320px]">
            <Brand />
            <p className="mt-4 pr-4 text-[0.875rem] leading-[1.6] text-blue-100/60">
              Transformando a presença digital de negócios locais através de funis de alta conversão e sites que realmente vendem.
            </p>
            <div className="mt-5 flex gap-2">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-white/70 transition hover:bg-white/10 hover:text-white"><MessageSquare size={14} /></a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-white/70 transition hover:bg-white/10 hover:text-white"><Instagram size={14} /></a>
            </div>
          </div>
          <div className="w-1/2 sm:w-auto">
            <h3 className="text-[0.75rem] font-extrabold uppercase tracking-wide text-white">Navegação</h3>
            <ul className="mt-4 space-y-2.5 text-[0.875rem] text-blue-100/60">
              <li><button onClick={() => scrollTo("#cases")} className="transition hover:text-white">Projetos</button></li>
              <li><button onClick={() => scrollTo("/sobre")} className="transition hover:text-white">Sobre</button></li>
              <li><button onClick={() => scrollTo("/servicos")} className="transition hover:text-white">Serviços</button></li>
              <li><button onClick={() => scrollTo("#processo")} className="transition hover:text-white">Processo</button></li>
            </ul>
          </div>
          <div className="w-1/2 sm:w-auto">
            <h3 className="text-[0.75rem] font-extrabold uppercase tracking-wide text-white">Contato</h3>
            <ul className="mt-4 space-y-2.5 text-[0.875rem] text-blue-100/60">
              <li><button onClick={() => scrollTo("/contato")} className="transition hover:text-white">Falar conosco</button></li>
              <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">WhatsApp</a></li>
              <li><a href={`mailto:${EMAIL}`} className="transition hover:text-white">E-mail</a></li>
            </ul>
          </div>
          <div className="w-full sm:w-auto min-w-[280px]">
            <div className="rounded-xl border border-white/10 bg-[#111928] p-5 shadow-lg">
              <h3 className="text-[0.9rem] font-extrabold text-white">Pronto para começar?</h3>
              <p className="mt-2 text-[0.875rem] leading-[1.6] text-blue-100/60">
                Entre em contato e transforme sua presença digital hoje.
              </p>
              <button onClick={() => scrollTo("/contato")} className="mt-4 w-full rounded-xl bg-[#1da1f2] py-3 text-[0.85rem] font-extrabold text-white shadow-lg transition hover:bg-sky-400">
                Solicitar Orçamento
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
