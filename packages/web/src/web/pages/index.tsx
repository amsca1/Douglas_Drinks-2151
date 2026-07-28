import { useEffect, useState } from "react";
import {
  Instagram,
  Phone,
  Sparkles,
  GlassWater,
  PartyPopper,
  Heart,
  Building2,
  Cake,
  Wine,
  Star,
  ChevronDown,
  Quote,
} from "lucide-react";
import { useReveal } from "../hooks/use-reveal";

const WHATSAPP = "https://wa.me/5582993150139?text=" +
  encodeURIComponent("Olá Douglas! Vi seu site e gostaria de um orçamento para o meu evento.");
const INSTAGRAM = "https://instagram.com/douglinhas_drinks18";
const PHONE_DISPLAY = "(82) 99315-0139";

const GALLERY = [
  { src: "/images/drink-3.webp", name: "Morango com Vodka", tag: "Frozen tropical" },
  { src: "/images/drink-1.webp", name: "Caipirinha de Limão", tag: "Clássico à beira-mar" },
  { src: "/images/drink-2.webp", name: "Strawberry Colada", tag: "Cremoso & doce" },
];

const EVENTS = [
  {
    icon: Heart,
    title: "Casamentos",
    desc: "Bar de drinks autorais que encantam os convidados do welcome drink ao brinde final.",
  },
  {
    icon: Cake,
    title: "Aniversários",
    desc: "Da festa intimista à comemoração animada, com um cardápio pensado para cada estilo.",
  },
  {
    icon: Building2,
    title: "Corporativos",
    desc: "Confraternizações, lançamentos e happy hours com serviço profissional e pontual.",
  },
  {
    icon: PartyPopper,
    title: "Festas & Confraternizações",
    desc: "Formaturas, chás e reuniões entre amigos com aquele toque especial na taça.",
  },
];

const TESTIMONIALS = [
  {
    name: "Marina & Rafael",
    role: "Casamento",
    text: "O Douglas fez o nosso casamento inesquecível! Os drinks estavam perfeitos e o atendimento impecável. Todo mundo elogiou.",
  },
  {
    name: "Camila Souza",
    role: "Aniversário de 30 anos",
    text: "Contratei para a minha festa e superou as expectativas. Simpático, pontual e os coquetéis são de outro nível!",
  },
  {
    name: "Grupo Oliveira",
    role: "Confraternização da empresa",
    text: "Profissionalismo do início ao fim. O bar foi o ponto alto da nossa confraternização. Já contratamos de novo.",
  },
];

function useCountUp(target: number, run: boolean, duration = 1400) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run, duration]);
  return val;
}

function Stats() {
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = document.getElementById("stats");
    if (!el) return;
    const io = new IntersectionObserver(
      (e) => e[0].isIntersecting && (setRun(true), io.disconnect()),
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const events = useCountUp(320, run);
  const drinks = useCountUp(45, run);
  const years = useCountUp(6, run);
  const items = [
    { n: events, suffix: "+", label: "Eventos realizados" },
    { n: drinks, suffix: "+", label: "Drinks no cardápio" },
    { n: years, suffix: " anos", label: "De experiência" },
    { n: 5, suffix: "★", label: "Avaliação dos clientes", raw: true },
  ];
  return (
    <div id="stats" className="grid grid-cols-2 gap-6 sm:grid-cols-4">
      {items.map((it, i) => (
        <div key={i} className="text-center">
          <div className="font-display text-4xl sm:text-5xl gold-gradient-text font-bold">
            {it.raw ? "5.0" : it.n}
            <span className="text-2xl sm:text-3xl">{it.suffix}</span>
          </div>
          <div className="mt-2 text-xs sm:text-sm uppercase tracking-widest text-muted-2">
            {it.label}
          </div>
        </div>
      ))}
    </div>
  );
}

function Divider() {
  return (
    <div className="flex items-center justify-center gap-4 py-2">
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-[color:var(--gold)]/60" />
      <Wine className="h-4 w-4 text-gold" />
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-[color:var(--gold)]/60" />
    </div>
  );
}

function Index() {
  useReveal();

  return (
    <div className="min-h-screen bg-ink text-cream font-body selection:bg-[color:var(--gold)]/30 overflow-x-hidden">
      {/* ===== Header ===== */}
      <header className="fixed top-0 z-40 w-full backdrop-blur-md bg-[color:var(--ink)]/70 border-b border-[color:var(--gold)]/15">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <div className="flex items-center gap-3">
            <img src="/images/logo.webp" alt="Douglas Drinks" className="h-11 w-11 rounded-full ring-1 ring-[color:var(--gold)]/40" />
            <div className="leading-tight">
              <div className="font-display text-sm font-bold tracking-wider gold-gradient-text">DOUGLAS DRINKS</div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-muted-2">Drinks & Eventos</div>
            </div>
          </div>
          <nav className="hidden items-center gap-8 md:flex">
            {[
              ["Sobre", "#sobre"],
              ["Drinks", "#galeria"],
              ["Eventos", "#eventos"],
              ["Depoimentos", "#depoimentos"],
            ].map(([label, href]) => (
              <a key={href} href={href} className="text-sm text-muted-2 transition hover:text-gold">
                {label}
              </a>
            ))}
          </nav>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
            className="btn-gold hidden rounded-full px-5 py-2 text-sm font-semibold md:inline-flex">
            Fazer orçamento
          </a>
        </div>
      </header>

      {/* ===== Hero ===== */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <div className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 90% at 50% -10%, rgba(231,193,90,0.18), transparent 55%), radial-gradient(90% 70% at 80% 110%, rgba(122,23,48,0.35), transparent 60%), linear-gradient(180deg, #080f28 0%, #0b1436 60%, #080f28 100%)",
          }} />
        <div className="absolute inset-0 noise opacity-60" />
        {/* glowing orbs */}
        <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[color:var(--gold)]/10 blur-3xl" />
        <div className="absolute -right-16 bottom-1/4 h-80 w-80 rounded-full bg-[color:var(--wine)]/25 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <img src="/images/logo.webp" alt="Douglas Drinks & Eventos"
            className="fade-up mx-auto h-40 w-40 rounded-full ring-2 ring-[color:var(--gold)]/40 shadow-2xl floaty sm:h-52 sm:w-52"
            style={{ animationDelay: "0s" }} />

          <div className="fade-up mt-8 inline-flex items-center gap-2 rounded-full hairline px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-gold"
            style={{ animationDelay: ".15s" }}>
            <Sparkles className="h-3.5 w-3.5" /> Bartender & Coquetelaria de Eventos
          </div>

          <h1 className="fade-up mt-6 font-display text-4xl font-bold leading-tight sm:text-6xl"
            style={{ animationDelay: ".3s" }}>
            Cada evento merece um
            <span className="block gold-gradient-text">drink inesquecível</span>
          </h1>

          <p className="fade-up mx-auto mt-6 max-w-xl text-base text-muted-2 sm:text-lg"
            style={{ animationDelay: ".45s" }}>
            Coquetelaria artesanal, serviço profissional e aquele toque que transforma
            a sua festa em uma experiência para os convidados nunca esquecerem.
          </p>

          <div className="fade-up mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
            style={{ animationDelay: ".6s" }}>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
              className="btn-gold inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-3.5 text-base font-semibold sm:w-auto">
              <Phone className="h-5 w-5" /> Solicitar orçamento
            </a>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer"
              className="btn-ghost-gold inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-3.5 text-base font-semibold sm:w-auto">
              <Instagram className="h-5 w-5" /> Ver no Instagram
            </a>
          </div>
        </div>

        <a href="#sobre" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gold/70 transition hover:text-gold">
          <ChevronDown className="h-7 w-7 animate-bounce" />
        </a>
      </section>

      {/* ===== Sobre ===== */}
      <section id="sobre" className="relative mx-auto max-w-5xl px-6 py-24">
        <div className="reveal text-center">
          <Divider />
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            O sabor certo para <span className="gold-gradient-text">cada ocasião</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-muted-2">
            O Douglas Drinks nasceu da paixão por criar momentos. Levamos um bar completo até você,
            com drinks clássicos e autorais preparados na hora, apresentação impecável e um
            atendimento que faz toda a diferença. Você aproveita a festa — a gente cuida do brinde.
          </p>
        </div>
        <div className="reveal mt-14 rounded-2xl border border-[color:var(--gold)]/15 bg-ink-2 p-8 sm:p-10">
          <Stats />
        </div>
      </section>

      {/* ===== Galeria ===== */}
      <section id="galeria" className="relative mx-auto max-w-6xl px-6 py-20">
        <div className="reveal text-center">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-gold">
            <GlassWater className="h-4 w-4" /> Galeria de Drinks
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            Alguns dos nossos <span className="gold-gradient-text">favoritos</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY.map((g, i) => (
            <div key={i}
              className="reveal card-lift group relative overflow-hidden rounded-2xl border border-[color:var(--gold)]/15 bg-ink-2"
              style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="aspect-[4/5] overflow-hidden">
                <img src={g.src} alt={g.name} loading="lazy"
                  className="gallery-img h-full w-full object-cover" />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[color:var(--ink)] via-[color:var(--ink)]/70 to-transparent p-5">
                <div className="font-display text-lg font-semibold text-cream">{g.name}</div>
                <div className="text-xs uppercase tracking-widest text-gold">{g.tag}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-10 text-center">
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer"
            className="btn-ghost-gold inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold">
            <Instagram className="h-4 w-4" /> Ver mais no Instagram
          </a>
        </div>
      </section>

      {/* ===== Eventos ===== */}
      <section id="eventos" className="relative py-24">
        <div className="absolute inset-0 bg-ink-2/60" />
        <div className="absolute inset-0 noise opacity-50" />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="reveal text-center">
            <Divider />
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Atendemos o seu <span className="gold-gradient-text">tipo de evento</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-2">
              Montamos o cardápio e a estrutura sob medida para o seu momento especial.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {EVENTS.map((e, i) => (
              <div key={i}
                className="reveal card-lift group rounded-2xl border border-[color:var(--gold)]/15 bg-ink p-7 text-center"
                style={{ transitionDelay: `${i * 90}ms` }}>
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[color:var(--gold)]/30 bg-[color:var(--gold)]/10 transition group-hover:bg-[color:var(--gold)]/20">
                  <e.icon className="h-6 w-6 text-gold" />
                </div>
                <h3 className="font-display text-xl font-semibold">{e.title}</h3>
                <p className="mt-3 text-sm text-muted-2">{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Depoimentos ===== */}
      <section id="depoimentos" className="relative mx-auto max-w-6xl px-6 py-24">
        <div className="reveal text-center">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-gold">
            <Star className="h-4 w-4 fill-current" /> Depoimentos
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            Quem contratou, <span className="gold-gradient-text">recomenda</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <figure key={i}
              className="reveal card-lift relative rounded-2xl border border-[color:var(--gold)]/15 bg-ink-2 p-8"
              style={{ transitionDelay: `${i * 90}ms` }}>
              <Quote className="h-8 w-8 text-gold/40" />
              <div className="mt-3 flex gap-0.5 text-gold">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-cream/90">
                "{t.text}"
              </blockquote>
              <figcaption className="mt-6 border-t border-[color:var(--gold)]/15 pt-4">
                <div className="font-display font-semibold text-gold">{t.name}</div>
                <div className="text-xs uppercase tracking-widest text-muted-2">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ===== CTA Final ===== */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0"
          style={{
            background:
              "radial-gradient(80% 120% at 50% 0%, rgba(231,193,90,0.16), transparent 60%), linear-gradient(180deg, #0b1436, #080f28)",
          }} />
        <div className="absolute inset-0 noise opacity-50" />
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <div className="reveal">
            <img src="/images/logo.webp" alt="Douglas Drinks"
              className="mx-auto h-24 w-24 rounded-full ring-2 ring-[color:var(--gold)]/40" />
            <h2 className="mt-8 font-display text-3xl font-bold sm:text-5xl">
              Bora deixar sua festa <span className="gold-gradient-text">memorável?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-muted-2">
              Chama no WhatsApp e conta pra gente como será o seu evento. Montamos um orçamento
              sem compromisso, feito sob medida pra você.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
                className="btn-gold inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold sm:w-auto">
                <Phone className="h-5 w-5" /> {PHONE_DISPLAY}
              </a>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer"
                className="btn-ghost-gold inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold sm:w-auto">
                <Instagram className="h-5 w-5" /> @douglinhas_drinks18
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="border-t border-[color:var(--gold)]/15 bg-ink py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-3">
            <img src="/images/logo.webp" alt="Douglas Drinks" className="h-10 w-10 rounded-full ring-1 ring-[color:var(--gold)]/40" />
            <div>
              <div className="font-display text-sm font-bold gold-gradient-text">DOUGLAS DRINKS & EVENTOS</div>
              <div className="text-xs text-muted-2">Coquetelaria artesanal para eventos</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--gold)]/30 text-gold transition hover:bg-[color:var(--gold)]/10">
              <Instagram className="h-5 w-5" />
            </a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--gold)]/30 text-gold transition hover:bg-[color:var(--gold)]/10">
              <Phone className="h-5 w-5" />
            </a>
          </div>
        </div>
        <div className="mx-auto mt-6 max-w-6xl px-6 text-center text-xs text-muted-2 sm:text-left">
          © {new Date().getFullYear()} Douglas Drinks & Eventos · {PHONE_DISPLAY}
        </div>
      </footer>

      {/* ===== Floating buttons ===== */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
          className="flex h-14 w-14 items-center justify-center rounded-full text-white shadow-xl transition hover:scale-110"
          style={{ background: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)" }}>
          <Instagram className="h-7 w-7" />
        </a>
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
          className="pulse-wa flex h-14 w-14 items-center justify-center rounded-full text-white shadow-xl transition hover:scale-110"
          style={{ background: "#25D366" }}>
          <svg viewBox="0 0 32 32" className="h-8 w-8 fill-current" aria-hidden="true">
            <path d="M16.001 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.6 4.46 1.73 6.4L3.2 28.8l6.57-1.72a12.74 12.74 0 0 0 6.23 1.6h.01c7.06 0 12.8-5.74 12.8-12.8s-5.75-12.68-12.81-12.68zm0 23.04h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-3.9 1.02 1.04-3.8-.25-.4a10.6 10.6 0 0 1-1.62-5.65c0-5.86 4.77-10.63 10.64-10.63 2.84 0 5.51 1.11 7.52 3.12a10.56 10.56 0 0 1 3.11 7.52c0 5.87-4.77 10.63-10.64 10.63zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.58-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.35-.26-.62-.52-.54-.71-.55l-.61-.01c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65s1.14 3.08 1.3 3.29c.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.16-1.52.27-.75.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37z"/>
          </svg>
        </a>
      </div>
    </div>
  );
}

export default Index;
