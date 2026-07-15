import { useState, type ReactNode } from "react";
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
  Menu,
  Monitor,
  PackageCheck,
  Phone,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  X,
  Zap,
} from "lucide-react";

const teamPhoto =
  "https://images.unsplash.com/photo-1681949287382-052ea3954a51?auto=format&fit=crop&w=1200&q=86";

const services = [
  { icon: LayoutTemplate, title: "Sites Institucionais", text: "Sites profissionais e modernos que fortalecem a marca da sua empresa." },
  { icon: Monitor, title: "Landing Pages", text: "Páginas estratégicas para gerar leads e converter visitantes." },
  { icon: ShoppingCart, title: "E-commerce", text: "Lojas virtuais completas para vender mais e melhor." },
  { icon: HeartHandshake, title: "Sistemas Personalizados", text: "Soluções sob medida que otimizam processos da sua operação." },
];

const projects = [
  { name: "Harmonia", type: "Landing Page", tone: "from-emerald-950 via-emerald-800 to-lime-200", mark: "H" },
  { name: "Finanz", type: "Sistema Financeiro", tone: "from-slate-950 via-blue-950 to-slate-900", mark: "F" },
  { name: "TaskFlow", type: "Sistema de Gestão", tone: "from-amber-900 via-orange-700 to-stone-400", mark: "T" },
  { name: "Cyprus Sports", type: "E-commerce", tone: "from-black via-red-950 to-slate-900", mark: "C" },
];

function Brand() {
  return (
    <a href="#inicio" className="group inline-flex flex-col leading-none" aria-label="ELEVATE - início">
      <span className="text-[1.45rem] font-extrabold tracking-[0.02em] text-white sm:text-[1.7rem]">
        ELEVA<span className="text-sky-300">TE</span>
      </span>
      <span className="mt-1 text-[0.38rem] font-bold tracking-[0.16em] text-white/65 sm:text-[0.42rem]">SOLUÇÕES DIGITAIS PARA SUA EMPRESA</span>
    </a>
  );
}

function Pill({ children }: { children: ReactNode }) {
  return <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[0.6rem] font-extrabold uppercase tracking-[0.06em] text-blue-600">{children}</span>;
}

function PhoneMockup({ back = false }: { back?: boolean }) {
  return (
    <div className={`absolute overflow-hidden rounded-[2rem] border-[3px] border-slate-400 bg-[#030914] shadow-2xl ${back ? "h-[19.5rem] w-[9.3rem] rotate-[18deg]" : "h-[21rem] w-[10.2rem] -rotate-[16deg]"}`}>
      <div className="absolute left-1/2 top-1.5 h-4 w-16 -translate-x-1/2 rounded-full bg-black" />
      <div className="h-full bg-[linear-gradient(155deg,#071b3b_0%,#03060e_47%,#08214a_100%)] px-3 pt-7 text-white">
        <div className="flex items-center justify-between text-[0.34rem] opacity-70"><span>9:41</span><span>▰ ▰ ▰</span></div>
        <div className="mt-3 text-[0.67rem] font-extrabold tracking-wide">ELEVA<span className="text-sky-300">TE</span></div>
        <div className="mt-4 text-[0.97rem] font-semibold leading-[1.02]">{back ? "Nossos" : "Sua empresa merece uma"}<br />{back ? "serviços" : "presença digital"}<br /><span className="text-blue-400">{back ? "que geram" : "extraordinária."}</span></div>
        <p className="mt-3 text-[0.43rem] leading-snug text-white/55">Criamos experiências que posicionam sua marca e inspiram resultados.</p>
        {!back && <div className="mt-3 rounded-full bg-[#0867f2] px-2.5 py-1.5 text-center text-[0.4rem] font-bold">Fale com um especialista →</div>}
        <div className="mt-5 grid grid-cols-3 gap-1">
          {[Bot, Code2, Sparkles].map((Icon, index) => <div key={index} className="flex h-10 items-center justify-center rounded-lg border border-blue-300/10 bg-blue-400/10"><Icon size={11} className="text-blue-400" /></div>)}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f7faff] font-[Manrope] text-[#09142c]">
      <section id="inicio" className="relative isolate overflow-hidden bg-[#020617] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_57%_61%,rgba(0,112,255,.66),transparent_25%),radial-gradient(circle_at_75%_84%,rgba(132,202,255,.7),transparent_24%),linear-gradient(180deg,#01040d_0%,#031637_58%,#dceeff_100%)]" />
        <div className="absolute left-[44%] top-[38%] h-px w-[46%] rotate-[-30deg] bg-cyan-300 shadow-[0_0_20px_8px_rgba(65,170,255,.78)]" />
        <div className="relative mx-auto max-w-[1220px] px-5 pb-10 pt-5 sm:px-8 lg:px-10">
          <header className="flex items-center justify-between gap-6">
            <Brand />
            <nav className="hidden items-center gap-8 text-[0.73rem] font-bold text-white/90 lg:flex">
              {[['Início', '#inicio'], ['Sobre Nós', '#sobre'], ['Serviços', '#servicos'], ['Cases', '#cases'], ['Depoimentos', '#depoimentos'], ['Contato', '#contato']].map(([label, href], index) => (
                <button key={label} onClick={() => scrollTo(href)} className={index === 0 ? "rounded-full bg-blue-700 px-3.5 py-2 text-white" : "transition hover:text-sky-300"}>{label}{label === "Serviços" && <ChevronDown className="ml-1 inline" size={12} />}</button>
              ))}
            </nav>
            <button onClick={() => scrollTo("#contato")} className="hidden items-center gap-2 rounded-full bg-white px-5 py-3 text-[0.66rem] font-extrabold text-blue-600 shadow-lg transition hover:bg-blue-50 sm:inline-flex">Fale com um especialista <ArrowRight size={14} className="rounded-full bg-blue-600 p-[2px] text-white" /></button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-white lg:hidden" aria-label="Abrir menu">{menuOpen ? <X /> : <Menu />}</button>
          </header>
          {menuOpen && <nav className="absolute left-5 right-5 top-20 z-30 grid rounded-2xl border border-white/15 bg-[#07132b]/95 p-4 shadow-2xl lg:hidden">{[['Início', '#inicio'], ['Sobre Nós', '#sobre'], ['Serviços', '#servicos'], ['Cases', '#cases'], ['Contato', '#contato']].map(([label, href]) => <button key={label} onClick={() => scrollTo(href)} className="rounded-lg px-3 py-3 text-left text-sm font-bold hover:bg-white/10">{label}</button>)}</nav>}

          <div className="grid min-h-[420px] items-center gap-4 pt-14 sm:min-h-[480px] lg:grid-cols-[.92fr_1.08fr] lg:pt-10">
            <div className="relative z-10 max-w-[470px] lg:pb-6">
              <span className="inline-flex rounded-full bg-[#0966eb] px-3 py-1.5 text-[0.62rem] font-extrabold tracking-wide">AGÊNCIA ELEVATE</span>
              <h1 className="mt-5 text-[2.55rem] font-extrabold leading-[1.04] tracking-[-0.055em] sm:text-[3.7rem]">Soluções digitais<br />que <span className="text-[#0874ff]">elevam</span> seu<br />negócio.</h1>
              <p className="mt-4 max-w-[390px] text-sm leading-7 text-slate-200 sm:text-[0.92rem]">Desenvolvemos sites, sistemas e soluções inteligentes que geram eficiência, experiência única e crescimento para sua empresa na presença digital.</p>
              <div className="mt-6 flex flex-wrap gap-3"><button onClick={() => scrollTo("#contato")} className="inline-flex items-center gap-4 rounded-full bg-[#0874ff] px-5 py-3.5 text-[0.68rem] font-extrabold shadow-[0_12px_35px_rgba(0,105,255,.45)]">Quero transformar meu negócio <ArrowRight size={16} /></button><button onClick={() => scrollTo("#cases")} className="inline-flex items-center gap-4 rounded-full border border-white/50 px-5 py-3.5 text-[0.68rem] font-extrabold">Ver nossos cases <ArrowUpRight size={15} /></button></div>
              <div className="mt-6 flex items-center gap-3"><div className="flex -space-x-2">{["A", "M", "R", "L"].map((letter, index) => <span key={letter} className={`grid h-8 w-8 place-items-center rounded-full border-2 border-[#163c74] text-[0.55rem] font-bold ${["bg-orange-300", "bg-teal-200", "bg-amber-100", "bg-rose-300"][index]} text-slate-700`}>{letter}</span>)}<span className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#163c74] bg-[#0874ff] text-[0.57rem] font-extrabold">+200</span></div><span className="text-[0.68rem] font-semibold leading-4 text-blue-100">Mais de 200 empresas<br />atendidas em todo o Brasil</span></div>
            </div>
            <div className="relative hidden h-[420px] lg:block"><div className="absolute right-[19%] top-0"><PhoneMockup back /></div><div className="absolute right-[44%] top-0"><PhoneMockup /></div><div className="absolute bottom-5 right-[8%] rounded-2xl bg-[#126eed] px-7 py-4 shadow-xl"><strong className="block text-2xl leading-none">10 anos+</strong><span className="text-[0.65rem] font-semibold">de experiência</span></div></div>
          </div>

          <div className="grid gap-3 lg:grid-cols-[1fr_1.08fr]">
            <div className="rounded-2xl border border-white/10 bg-[#071b3a]/90 p-3 shadow-2xl sm:flex sm:gap-4"><div className="relative h-28 overflow-hidden rounded-xl sm:w-[44%]"><img src={teamPhoto} alt="Equipe em reunião" className="h-full w-full object-cover" /><button className="absolute inset-0 m-auto grid h-9 w-9 place-items-center rounded-full bg-[#0874ff] text-white"><CirclePlay size={19} fill="currentColor" /></button></div><div className="pt-3 sm:pt-1"><span className="text-[0.57rem] text-blue-200">Quem somos</span><h2 className="mt-1 text-base font-extrabold leading-[1.12]">Transformamos ideias<br />em soluções digitais<br />que geram resultados.</h2><span className="mt-3 block text-[0.62rem] text-blue-100">Assista ao vídeo　◉</span></div></div>
            <div className="grid grid-cols-3 rounded-2xl border border-white/10 bg-[#071b3a]/90 p-4 shadow-2xl sm:p-5">{[[BadgeCheck,"Estratégia","Digital","Planejamento sob medida para impulsionar seu negócio."],[Monitor,"Desenvolvimento","Web","Sites e sistemas modernos e escaláveis."],[Headphones,"Suporte","Contínuo","Acompanhamento e suporte sempre que você precisar."]].map(([Icon, first, second, text]) => { const I = Icon as typeof BadgeCheck; return <div key={String(first)} className="px-2 sm:px-4"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#0c4d9f] text-sky-300"><I size={16} /></span><h3 className="mt-3 text-xs font-extrabold leading-tight sm:text-sm">{String(first)}<br />{String(second)}</h3><p className="mt-2 hidden text-[0.58rem] leading-3 text-slate-300 sm:block">{String(text)}</p></div>; })}</div>
          </div>
        </div>
      </section>

      <main className="bg-[radial-gradient(circle_at_12%_16%,#e1f0ff,transparent_18%),linear-gradient(180deg,#f9fcff_0%,#f4f8fe_100%)]">
        <section id="sobre" className="mx-auto grid max-w-[1220px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:px-10 lg:py-20"><div className="relative overflow-hidden rounded-2xl"><img src={teamPhoto} alt="Profissionais ELEVATE colaborando" className="h-[265px] w-full object-cover sm:h-[330px]" /><button className="absolute inset-0 m-auto grid h-12 w-12 place-items-center rounded-full bg-[#0874ff] text-white shadow-xl"><CirclePlay size={23} fill="currentColor" /></button></div><div className="self-center"><Pill>SOBRE A ELEVATE</Pill><h2 className="mt-4 max-w-[420px] text-3xl font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-[2.45rem]">Muito mais que<br />um site. Uma solução<br />para o seu crescimento.</h2><div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3 text-[0.6rem] font-semibold text-slate-600 sm:grid-cols-3"><span><Check className="mr-1 inline rounded-full bg-blue-100 p-[2px] text-blue-600" size={15} />Monitoramento contínuo</span><span><Check className="mr-1 inline rounded-full bg-blue-100 p-[2px] text-blue-600" size={15} />Tecnologia de ponta</span><span><Check className="mr-1 inline rounded-full bg-blue-100 p-[2px] text-blue-600" size={15} />Atendimento próximo</span></div><p className="mt-6 max-w-[490px] text-xs leading-5 text-slate-500">Somos especializados em desenvolver soluções digitais inteligentes que potencializam resultados. Conte com uma parceria estratégica para construir o presente e o futuro da sua empresa.</p><button onClick={() => scrollTo("#contato")} className="mt-5 inline-flex items-center gap-4 rounded-xl bg-[#0874ff] px-5 py-3 text-[0.65rem] font-extrabold text-white shadow-lg">Saiba mais sobre nós <ArrowRight size={16} /></button></div></section>

        <section className="mx-auto max-w-[1220px] px-5 sm:px-8 lg:px-10"><div className="grid grid-cols-2 rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_10px_30px_rgba(42,89,145,.08)] sm:grid-cols-4 sm:p-5">{[[PackageCheck,"200+","Projetos entregues"],[Zap,"10+","Anos de experiência"],[HeartHandshake,"95%","Clientes satisfeitos"],[ShieldCheck,"100%","Foco em resultado"]].map(([Icon, value, label], index) => {const I = Icon as typeof PackageCheck; return <div key={String(value)} className={`text-center ${index ? "sm:border-l sm:border-slate-100" : ""}`}><span className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-blue-50 text-blue-600"><I size={17} /></span><strong className="mt-2 block text-xl font-extrabold">{String(value)}</strong><span className="text-[0.6rem] text-slate-500">{String(label)}</span></div>})}</div></section>

        <section id="servicos" className="mx-auto max-w-[1220px] px-5 py-16 sm:px-8 lg:px-10"><div className="flex flex-wrap items-end justify-between gap-5"><div><Pill>NOSSOS SERVIÇOS</Pill><h2 className="mt-3 text-2xl font-extrabold leading-[1.08] tracking-[-.04em] sm:text-3xl">Soluções completas para<br />levar seu negócio ao próximo nível.</h2></div><button onClick={() => scrollTo("#contato")} className="inline-flex items-center gap-3 rounded-xl border border-blue-300 px-4 py-3 text-[0.63rem] font-extrabold text-blue-600">Ver todos os serviços <ArrowRight size={15} /></button></div><div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{services.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-xl bg-white p-5 shadow-[0_7px_22px_rgba(28,74,130,.08)]"><span className="grid h-10 w-10 place-items-center rounded-lg bg-blue-50 text-blue-600"><Icon size={19} /></span><h3 className="mt-5 text-sm font-extrabold">{title}</h3><p className="mt-2 text-xs leading-5 text-slate-500">{text}</p><button onClick={() => scrollTo("#contato")} className="mt-4 inline-flex items-center gap-1 text-[0.62rem] font-extrabold text-blue-600">Saiba mais <ArrowRight size={13} /></button></article>)}</div></section>

        <section id="cases" className="mx-auto max-w-[1220px] px-5 pb-14 sm:px-8 lg:px-10"><div className="flex flex-wrap items-end justify-between gap-5"><div><Pill>CASES DE SUCESSO</Pill><h2 className="mt-3 text-2xl font-extrabold leading-[1.08] tracking-[-.04em] sm:text-3xl">Projetos que geram<br />resultados reais.</h2></div><button className="inline-flex items-center gap-3 rounded-xl border border-blue-300 px-4 py-3 text-[0.63rem] font-extrabold text-blue-600">Ver todos os cases <ArrowRight size={15} /></button></div><div className="mt-7 flex items-center gap-3"><button className="hidden h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-blue-600 shadow sm:grid"><ChevronLeft size={16} /></button><div className="grid min-w-0 flex-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">{projects.map((p) => <article key={p.name} className="overflow-hidden rounded-xl bg-white shadow-[0_7px_22px_rgba(28,74,130,.08)]"><div className={`flex h-28 items-center justify-center bg-gradient-to-br ${p.tone}`}><span className="grid h-12 w-12 place-items-center rounded-lg border border-white/20 bg-black/25 text-xl font-extrabold text-white">{p.mark}</span></div><div className="p-3"><p className="text-[0.58rem] text-slate-500">{p.type}</p><h3 className="text-xs font-extrabold">{p.name}</h3></div></article>)}</div><button className="hidden h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-blue-600 shadow sm:grid"><ChevronRight size={16} /></button></div></section>

        <section id="depoimentos" className="mx-auto max-w-[1220px] px-5 pb-8 sm:px-8 lg:px-10"><div className="flex flex-col gap-4 rounded-2xl bg-[linear-gradient(105deg,#0873ff,#06378e)] px-6 py-6 text-white sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-xl bg-white/15"><Sparkles size={23} /></span><div><h2 className="text-xl font-extrabold">Pronto para elevar seu negócio?</h2><p className="mt-1 text-[0.65rem] text-blue-100">Vamos transformar sua ideia em uma solução digital estratégica e gerar resultados de verdade.</p></div></div><button onClick={() => scrollTo("#contato")} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-[0.65rem] font-extrabold text-blue-600">Fale com um especialista <ArrowRight size={14} /></button></div></section>
      </main>

      <footer id="contato" className="bg-[#06152c] text-white"><div className="mx-auto grid max-w-[1220px] gap-8 px-5 py-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.3fr_.7fr_.9fr_.9fr_1.2fr] lg:px-10"><div><Brand /><p className="mt-4 max-w-[180px] text-[0.58rem] leading-4 text-blue-100/65">Soluções digitais inteligentes para impulsionar o seu negócio e gerar resultados reais.</p><div className="mt-5 flex gap-3 text-blue-200"><Instagram size={15} /><Linkedin size={15} /><Phone size={15} /></div></div>{[["Navegação",["Início","Sobre nós","Serviços","Cases","Contato"]],["Serviços",["Sites Institucionais","Landing Pages","E-commerce","Sistemas Personalizados","Manutenção e Suporte"]],["Contato",["contato@elevate.com","(11) 99999 - 9999","São Paulo - SP"]]].map(([title, links]) => <div key={String(title)}><h3 className="text-[0.65rem] font-extrabold">{String(title)}</h3><ul className="mt-3 space-y-1.5 text-[0.56rem] text-blue-100/60">{(links as string[]).map(link => <li key={link}>{link}</li>)}</ul></div>)}<div><h3 className="text-[0.65rem] font-extrabold">Newsletter</h3><p className="mt-3 text-[0.56rem] leading-4 text-blue-100/60">Receba novidades e dicas para impulsionar seu negócio.</p><div className="mt-3 flex rounded-lg bg-[#0b2850] p-1"><input aria-label="Seu e-mail" placeholder="Seu e-mail" className="min-w-0 flex-1 bg-transparent px-2 text-[0.58rem] outline-none placeholder:text-blue-100/40" /><button className="grid h-6 w-6 place-items-center rounded-md bg-[#0a67e8]"><ArrowRight size={12} /></button></div></div></div></footer>
    </div>
  );
}
