import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight, BarChart3, Boxes, CalendarCheck, CheckCircle2, Compass, Cpu, MessageCircle,
  MousePointerClick, Quote, ShoppingCart, Store, TrendingDown, Users, Workflow, Zap,
} from "lucide-react";
import logo from "@/assets/bring-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Performance Exponencial — Bring E-commerce" },
      { name: "description", content: "Seu e-commerce já vende. Descubra o que está impedindo ele de vender mais com uma consultoria gratuita da Bring." },
      { property: "og:title", content: "Performance Exponencial — Bring E-commerce" },
      { property: "og:description", content: "Seu e-commerce já vende. Mas você sabe o que está impedindo ele de vender mais?" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } }),
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Reveal({ children, className = "", variant = "", delay = 0 }: { children: ReactNode; className?: string; variant?: string; delay?: number }) {
  return <div className={`reveal ${variant} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function Dots() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <span className="absolute left-[6%] top-[18%] h-14 w-14 animate-float rounded-full bg-primary/80" />
      <span className="absolute left-[44%] top-[10%] h-3 w-3 animate-float-slow rounded-full bg-secondary/60" />
      <span className="absolute right-[8%] top-[14%] h-5 w-5 animate-float rounded-full bg-dot-purple/70" />
      <span className="absolute left-[12%] bottom-[14%] h-6 w-6 animate-float-slow rounded-full bg-secondary/40" />
      <span className="absolute right-[30%] bottom-[10%] h-4 w-4 animate-spin-slow rotate-45 border-2 border-dot-purple" />
      <span className="absolute left-[30%] bottom-[30%] h-3 w-3 animate-spin-slow rotate-45 bg-primary" />
      <span className="absolute right-[4%] bottom-[35%] h-10 w-10 animate-float rounded-full bg-secondary/80" />
    </div>
  );
}

function Blob({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 370 380" className={`pointer-events-none absolute ${className}`}>
      <path className="fill-blob" d="M0 30C40 0 90-5 140 15s110 5 150 15 60 50 70 100 15 110-15 160-80 90-130 90-80-60-110-80-80-40-120-35L0 270Z" />
    </svg>
  );
}

function Wave({ flip = false, className = "fill-background" }: { flip?: boolean; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 120" preserveAspectRatio="none" className={`block h-16 w-full md:h-24 ${flip ? "rotate-180" : ""}`}>
      <path className={className} d="M0 64C240 120 480 0 720 40s480 80 720 0v80H0Z" />
    </svg>
  );
}

function Cta({ children, href = "#formulario" }: { children: ReactNode; href?: string }) {
  return (
    <a href={href} className="group inline-flex items-center gap-3 rounded-full bg-gradient-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-cta transition hover:-translate-y-1">
      {children}
      <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
    </a>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.2em] text-primary-deep">{children}</span>;
}

const brands = ["Alta Montanha", "Utennis", "Bicimoto", "Brugger Materiais Artísticos"];

const pains = [
  { icon: MousePointerClick, title: "Você paga para atrair clientes, mas poucos finalizam a compra.", text: "O tráfego chega até sua loja, mas parte dos visitantes abandona o carrinho ou desiste no checkout. E você continua investindo sem saber exatamente onde está perdendo vendas." },
  { icon: TrendingDown, title: "Seu faturamento aumenta, mas o lucro não acompanha.", text: "Os custos de aquisição, as taxas e as despesas da operação podem consumir uma parte importante do que você vende. Crescer sem olhar para esses números pode sair caro." },
  { icon: Boxes, title: "Sua loja vende em vários canais, mas a gestão virou um problema.", text: "Estoque desencontrado, pedidos espalhados e tarefas manuais tomam o tempo da equipe e dificultam o controle da operação." },
  { icon: Users, title: "Você tem ferramentas e fornecedores, mas falta alguém olhando o negócio inteiro.", text: "Uma empresa cuida dos anúncios, outra da plataforma e sua equipe resolve os problemas do dia a dia. No fim, sobra para você descobrir por que os resultados não evoluem." },
];

const solutions = [
  { icon: Compass, title: "Diagnóstico e planejamento estratégico", text: "Identifique os gargalos do seu e-commerce e entenda quais áreas precisam de atenção antes de aumentar o investimento." },
  { icon: Zap, title: "Tráfego pago e performance", text: "Planejamento e gestão de campanhas para atrair clientes, acompanhar resultados e melhorar a eficiência dos investimentos em mídia." },
  { icon: ShoppingCart, title: "Loja virtual e conversão", text: "Tecnologia, experiência de compra e recursos de checkout para tornar a jornada do cliente mais simples e reduzir obstáculos à finalização do pedido." },
  { icon: Store, title: "Marketplaces e gestão integrada", text: "Com o iTools, você pode centralizar produtos, estoques e pedidos de diferentes canais, reduzindo retrabalho e melhorando o controle das vendas." },
  { icon: BarChart3, title: "Dados para decisões mais inteligentes", text: "Acompanhe métricas de campanhas, aquisição e conversão para entender o desempenho do seu e-commerce e direcionar melhor seus próximos investimentos." },
  { icon: Cpu, title: "Tecnologia e eficiência operacional", text: "Soluções para integrar catálogo, faturamento, estoque, pedidos e logística, com Emissor de NF-e, Mini ERP e Hub de Fretes, conforme as necessidades da sua operação." },
];

const testimonials = [
  { quote: "A Bring em pouco meses tem ajudado nossa performance de vendas e mídias no E-commerce", name: "Mauro Brugger", company: "Brugger Materiais Artísticos" },
  { quote: "A Bring nos atende plenamente, solucionando todas as dificuldades. Suporte e equipe nota 10", name: "Hilton Benke", company: "Alta Montanha" },
];

const segments = ["Moda e acessórios", "Autopeças e ferramentas", "Outros segmentos"];
const revenues = ["Até R$ 50 mil", "De R$ 50 mil a R$ 100 mil", "De R$ 100 mil a R$ 300 mil", "De R$ 300 mil a R$ 1 milhão", "Acima de R$ 1 milhão"];
const challenges = ["Atrair mais clientes", "Aumentar a conversão em vendas", "Melhorar a lucratividade", "Integrar estoque, pedidos e marketplaces", "Organizar a operação para crescer", "Identificar o que está travando meu crescimento"];

const field = "w-full rounded-xl border border-input bg-background px-4 py-3.5 text-sm text-foreground outline-hidden transition focus:border-primary focus:ring-4 focus:ring-primary/20";

function LeadForm() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); setSent(true); };
  if (sent) {
    return (
      <div className="flex flex-col items-center py-16 text-center">
        <CheckCircle2 className="h-16 w-16 animate-float text-primary-deep" />
        <h3 className="mt-6 text-2xl font-bold">Recebemos seus dados!</h3>
        <p className="mt-2 text-muted-foreground">Um especialista da Bring vai entrar em contato em breve.</p>
      </div>
    );
  }
  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <label className="sm:col-span-2"><span className="sr-only">Nome completo</span><input required name="nome" placeholder="Nome completo" className={field} /></label>
      <label><span className="sr-only">WhatsApp</span><input required name="whatsapp" type="tel" placeholder="WhatsApp" className={field} /></label>
      <label><span className="sr-only">E-mail corporativo</span><input required name="email" type="email" placeholder="E-mail corporativo" className={field} /></label>
      <label className="sm:col-span-2"><span className="sr-only">Nome da empresa / loja virtual</span><input required name="empresa" placeholder="Nome da empresa / loja virtual" className={field} /></label>
      <label className="sm:col-span-2 text-sm font-medium">Qual é o segmento do seu e-commerce?
        <select required name="segmento" defaultValue="" className={`${field} mt-2`}><option value="" disabled>Selecione</option>{segments.map((s) => <option key={s}>{s}</option>)}</select>
      </label>
      <label className="sm:col-span-2 text-sm font-medium">Qual é o faturamento mensal médio do seu e-commerce?
        <select required name="faturamento" defaultValue="" className={`${field} mt-2`}><option value="" disabled>Selecione</option>{revenues.map((s) => <option key={s}>{s}</option>)}</select>
      </label>
      <label className="sm:col-span-2 text-sm font-medium">Qual é seu maior desafio hoje?
        <select required name="desafio" defaultValue="" className={`${field} mt-2`}><option value="" disabled>Selecione</option>{challenges.map((s) => <option key={s}>{s}</option>)}</select>
      </label>
      <div className="sm:col-span-2 mt-2 text-center">
        <button type="submit" className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-primary px-8 py-4 font-semibold text-primary-foreground shadow-cta transition hover:-translate-y-1 animate-pulse-ring">
          Quero minha consultoria gratuita! <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
        </button>
        <p className="mt-3 text-xs text-muted-foreground">Sem compromisso. Uma conversa focada nos desafios do seu negócio.</p>
      </div>
    </form>
  );
}

function Index() {
  useReveal();
  return (
    <div className="overflow-x-hidden bg-background text-foreground">
      {/* Header */}
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <img src={logo.url} alt="Bring E-commerce" className="h-12 w-auto" />
          <a href="#formulario" className="hidden rounded-full border-2 border-primary px-6 py-2.5 text-sm font-semibold transition hover:bg-primary sm:inline-flex">Fale com um especialista</a>
        </div>
      </header>

      {/* 01 Hero */}
      <section className="relative min-h-screen pt-32 pb-20">
        <Blob className="-left-24 -top-16 w-[520px] opacity-90" />
        <Blob className="-right-40 top-40 w-[700px] rotate-180" />
        <Dots />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Reveal><Eyebrow>Performance Exponencial</Eyebrow></Reveal>
            <Reveal delay={100}>
              <h1 className="text-4xl font-bold leading-tight md:text-5xl lg:text-[3.4rem]">
                Seu e-commerce já vende. Mas você sabe o que está <span className="relative whitespace-nowrap text-primary-deep">impedindo ele<svg aria-hidden viewBox="0 0 200 12" className="absolute -bottom-2 left-0 w-full"><path d="M2 9C50 2 150 2 198 8" className="fill-none stroke-primary" strokeWidth="4" strokeLinecap="round" /></svg></span> de vender mais?
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 text-lg font-semibold">Investir mais em anúncios nem sempre significa vender mais.</p>
              <p className="mt-3 max-w-xl text-muted-foreground">A Bring identifica os gargalos que podem estar limitando seus resultados e conecta estratégia, mídia, tecnologia e operação para ajudar seu e-commerce a crescer com mais eficiência.</p>
            </Reveal>
            <Reveal delay={300} className="mt-9 flex flex-col items-start gap-3">
              <Cta>Agende sua consultoria gratuita!</Cta>
              <p className="text-sm text-muted-foreground">Converse com um especialista e descubra oportunidades de melhoria para sua operação.</p>
            </Reveal>
          </div>
          <Reveal variant="reveal-right" delay={200} className="relative">
            <HeroVisual />
          </Reveal>
        </div>
      </section>

      {/* Authority strip */}
      <section className="relative bg-secondary text-secondary-foreground">
        <div className="mx-auto max-w-7xl px-6 py-12 text-center">
          <Reveal>
            <p className="text-lg font-semibold">Desde <span className="text-primary">2007</span> ajudando empresas a evoluir no comércio digital.</p>
            <p className="mt-2 text-sm uppercase tracking-[0.2em] text-secondary-foreground/70">Marcas que confiam na Bring:</p>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {brands.map((b, i) => (
              <Reveal key={b} variant="reveal-zoom" delay={i * 100}>
                <div className="rounded-2xl border border-secondary-foreground/15 px-4 py-5 text-base font-bold tracking-tight transition hover:border-primary hover:text-primary">{b}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 02 Problems */}
      <section className="relative bg-muted">
        <Wave className="fill-secondary" flip />
        <div className="relative mx-auto max-w-7xl px-6 py-20">
          <Dots />
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow>Problemas que a Bring resolve</Eyebrow>
            <h2 className="text-3xl font-bold leading-tight md:text-4xl">Você pode estar investindo mais para vender, quando deveria descobrir por que está perdendo vendas.</h2>
            <p className="mt-5 text-muted-foreground">Sua loja recebe visitas, os pedidos entram e a operação continua funcionando. Mas isso não significa que tudo esteja dando o resultado que poderia.</p>
            <p className="mt-3 text-muted-foreground">Quando mídia, tecnologia e operação não trabalham juntas, pequenos problemas podem se transformar em grandes obstáculos para o crescimento.</p>
          </Reveal>
          <div className="relative mt-14 grid gap-6 md:grid-cols-2">
            {pains.map((p, i) => (
              <Reveal key={p.title} delay={i * 120} variant={i % 2 ? "reveal-right" : "reveal-left"}>
                <article className="group h-full rounded-3xl bg-card p-8 shadow-card transition duration-300 hover:-translate-y-2">
                  <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-primary-deep transition group-hover:bg-primary group-hover:text-primary-foreground">
                    <p.icon className="h-8 w-8 animate-wiggle" />
                  </div>
                  <h3 className="text-xl font-bold leading-snug">{p.title}</h3>
                  <p className="mt-3 text-muted-foreground">{p.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="relative mx-auto mt-14 max-w-4xl rounded-3xl bg-gradient-primary p-10 text-center text-primary-foreground shadow-cta">
            <p className="text-2xl font-bold leading-snug">O problema nem sempre é falta de clientes. Pode ser o que acontece antes, durante e depois de cada venda.</p>
            <p className="mt-4 font-medium">A Bring ajuda você a identificar esses gargalos e conectar as áreas que precisam funcionar juntas para o seu e-commerce crescer.</p>
          </Reveal>
        </div>
        <Wave />
      </section>

      {/* 03 Form */}
      <section id="formulario" className="relative scroll-mt-10 py-20">
        <Blob className="-left-40 top-10 w-[600px]" />
        <Dots />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <Reveal variant="reveal-left">
            <Eyebrow>Consultoria gratuita</Eyebrow>
            <h2 className="text-3xl font-bold leading-tight md:text-4xl">Descubra o que seu e-commerce precisa melhorar antes de investir mais.</h2>
            <p className="mt-5 text-muted-foreground">Seu negócio já tem produtos, clientes e vendas. Agora é hora de entender quais problemas estão limitando os resultados.</p>
            <p className="mt-3 text-muted-foreground">Preencha seus dados e converse gratuitamente com um especialista da Bring para avaliar os desafios da sua operação e identificar possíveis caminhos de crescimento.</p>
            <div className="mt-8 flex items-center gap-4">
              <span className="inline-flex h-14 w-14 animate-float items-center justify-center rounded-full bg-primary text-primary-foreground"><CalendarCheck className="h-7 w-7" /></span>
              <span className="inline-flex h-14 w-14 animate-float-slow items-center justify-center rounded-full bg-secondary text-secondary-foreground"><MessageCircle className="h-7 w-7" /></span>
              <span className="inline-flex h-14 w-14 animate-float items-center justify-center rounded-full bg-accent text-primary-deep"><Workflow className="h-7 w-7" /></span>
            </div>
          </Reveal>
          <Reveal variant="reveal-right" className="relative">
            <div className="absolute -right-6 -top-6 h-full w-full rounded-[2rem] bg-primary/30" aria-hidden />
            <div className="relative rounded-[2rem] border border-border bg-card p-8 shadow-card md:p-10"><LeadForm /></div>
          </Reveal>
        </div>
      </section>

      {/* 04 Solutions */}
      <section className="relative bg-secondary text-secondary-foreground">
        <Wave className="fill-background" flip />
        <div className="relative mx-auto max-w-7xl px-6 py-20">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow>Como a Bring ajuda seu e-commerce a crescer</Eyebrow>
            <h2 className="text-3xl font-bold leading-tight md:text-4xl">Seu e-commerce não precisa de soluções isoladas. Precisa que <span className="text-primary">tudo trabalhe junto.</span></h2>
            <p className="mt-5 text-secondary-foreground/75">Com o Performance Exponencial, a Bring combina estratégia, marketing, tecnologia e recursos operacionais para ajudar você a melhorar o que realmente influencia suas vendas.</p>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 120} variant="reveal-zoom">
                <article className="group h-full rounded-3xl border border-secondary-foreground/10 bg-secondary-foreground/5 p-8 transition duration-300 hover:-translate-y-2 hover:border-primary">
                  <div className="relative mb-6 inline-flex h-16 w-16 items-center justify-center">
                    <span className="absolute inset-0 animate-spin-slow rounded-2xl border-2 border-dashed border-primary/60" />
                    <s.icon className="h-8 w-8 text-primary transition group-hover:scale-125" />
                  </div>
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-secondary-foreground/75">{s.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
        <Wave className="fill-muted" />
      </section>

      {/* Testimonials */}
      <section className="relative bg-muted py-20">
        <Dots />
        <div className="relative mx-auto max-w-6xl px-6">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow>Prova social</Eyebrow>
            <h2 className="text-3xl font-bold leading-tight md:text-4xl">Quem trabalha com a Bring sabe a diferença que faz ter suporte de verdade.</h2>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 150} variant={i ? "reveal-right" : "reveal-left"}>
                <figure className="relative h-full rounded-3xl bg-card p-10 shadow-card">
                  <Quote className="absolute -top-6 left-10 h-12 w-12 animate-float rounded-full bg-primary p-3 text-primary-foreground" />
                  <blockquote className="text-lg font-medium leading-relaxed">“{t.quote}”.</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-secondary font-bold text-secondary-foreground">{t.name.split(" ").map((n) => n[0]).join("")}</span>
                    <span><strong className="block">{t.name}</strong><span className="text-sm text-muted-foreground">{t.company}</span></span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05 Final CTA */}
      <section className="relative overflow-hidden bg-gradient-primary py-24 text-primary-foreground">
        <span aria-hidden className="absolute -left-20 -top-20 h-72 w-72 animate-float-slow rounded-full bg-background/20" />
        <span aria-hidden className="absolute -bottom-24 -right-10 h-96 w-96 animate-float rounded-full bg-background/15" />
        <Reveal className="relative mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold leading-tight md:text-5xl">Antes de investir mais para vender, descubra o que está impedindo seu e-commerce de crescer.</h2>
          <p className="mt-6 text-lg font-medium">Seu negócio já provou que consegue vender. Agora, o próximo passo é identificar o que precisa melhorar para crescer com mais eficiência.</p>
          <p className="mt-3">Com a Bring, você conta com um parceiro que entende de e-commerce e conecta estratégia, mídia, tecnologia e operação para ajudar sua empresa a avançar.</p>
          <p className="mt-3 font-semibold">Não precisa tentar descobrir tudo sozinho. Comece conversando com quem entende do assunto.</p>
          <div className="mt-10 flex flex-col items-center gap-3">
            <a href="#formulario" className="group inline-flex items-center gap-3 rounded-full bg-secondary px-9 py-4 font-semibold text-secondary-foreground transition hover:-translate-y-1">
              Agende sua consultoria gratuita! <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
            </a>
            <p className="text-sm font-medium">Fale com a Bring e descubra por onde começar.</p>
          </div>
        </Reveal>
      </section>

      <footer className="bg-secondary py-8 text-center text-sm text-secondary-foreground/70">© {2026} Bring E-commerce</footer>
    </div>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-lg">
      <div className="absolute inset-8 rounded-full bg-gradient-primary opacity-90" />
      <div className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-primary/50" />
      <div className="absolute left-1/2 top-1/2 w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-card p-6 shadow-card">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm font-semibold">Diagnóstico da operação</span>
          <span className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-primary" /><i className="h-2.5 w-2.5 rounded-full bg-secondary/40" /><i className="h-2.5 w-2.5 rounded-full bg-dot-purple" /></span>
        </div>
        <div className="flex h-32 items-end gap-2">
          {[35, 55, 40, 70, 60, 85, 100].map((h, i) => (
            <div key={i} className="flex-1 rounded-t-lg bg-gradient-primary" style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs text-muted-foreground">
          <span className="rounded-lg bg-muted py-2">Mídia</span><span className="rounded-lg bg-muted py-2">Tecnologia</span><span className="rounded-lg bg-muted py-2">Operação</span>
        </div>
      </div>
      <div className="absolute -left-2 top-10 flex animate-float items-center gap-2 rounded-2xl bg-card px-4 py-3 shadow-card">
        <ShoppingCart className="h-6 w-6 text-primary-deep" /><span className="text-sm font-semibold">Checkout</span>
      </div>
      <div className="absolute -right-2 bottom-12 flex animate-float-slow items-center gap-2 rounded-2xl bg-secondary px-4 py-3 text-secondary-foreground shadow-card">
        <BarChart3 className="h-6 w-6 text-primary" /><span className="text-sm font-semibold">Conversão</span>
      </div>
      <div className="absolute bottom-0 left-10 inline-flex h-14 w-14 animate-wiggle items-center justify-center rounded-full bg-card shadow-card">
        <Zap className="h-7 w-7 text-primary-deep" />
      </div>
    </div>
  );
}
