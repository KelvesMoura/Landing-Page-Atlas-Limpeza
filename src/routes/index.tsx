import { createFileRoute } from "@tanstack/react-router";
import { useState, type CSSProperties } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  ShieldCheck,
  Sparkles,
  HeartHandshake,
  Menu,
  X,
  MessageCircle,
  MoveHorizontal,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { atlas, mapsDirectionsUrl, whatsappUrl } from "@/lib/atlas";
import logo from "@/assets/logo.webp";
import interior from "@/assets/fotos/interior-atlas.webp";
import entradaAntes from "@/assets/fotos/entrada-antes.webp";
import entradaDepois from "@/assets/fotos/entrada-depois.webp";
import piso1Antes from "@/assets/fotos/piso-1-antes.webp";
import piso1Depois from "@/assets/fotos/piso-1-depois.webp";
import coifaAntes from "@/assets/fotos/coifa-antes.webp";
import coifaDepois from "@/assets/fotos/coifa-depois.webp";
import garagem1Antes from "@/assets/fotos/garagem-1-antes.webp";
import garagem1Depois from "@/assets/fotos/garagem-1-depois.webp";
import garagem2Antes from "@/assets/fotos/garagem-2-antes.webp";
import garagem2Depois from "@/assets/fotos/garagem-2-depois.webp";
import calcadaAntes from "@/assets/fotos/calcada-antes.webp";
import calcadaDepois from "@/assets/fotos/calcada-depois.webp";
import piscina2Antes from "@/assets/fotos/piscina-2-antes.webp";
import piscina2Depois from "@/assets/fotos/piscina-2-depois.webp";
import corredorExternoAntes from "@/assets/fotos/corredor-externo-antes.webp";
import corredorExternoDepois from "@/assets/fotos/corredor-externo-depois.webp";
import corredorInternoAntes from "@/assets/fotos/corredor-interno-antes.webp";
import corredorInternoDepois from "@/assets/fotos/corredor-interno-depois.webp";
import quintalAntes from "@/assets/fotos/quintal-antes.webp";
import quintalDepois from "@/assets/fotos/quintal-depois.webp";
import banheiroAntes from "@/assets/fotos/banheiro-antes.webp";
import banheiroDepois from "@/assets/fotos/banheiro-depois.webp";
import caixaAntes from "@/assets/fotos/caixa-dagua-antes.webp";
import caixaDepois from "@/assets/fotos/caixa-dagua-depois.webp";
import telhadoDepois from "@/assets/fotos/telhado-depois.webp";
import logoAuriz from "@/assets/customers/logo_auriz-foods.webp";
import logoMarRio from "@/assets/customers/logo_mar-rio-pescados.webp";
import logoAtacadao from "@/assets/customers/logo_atacadao.webp";
import logoLotus from "@/assets/customers/logo_lotus-restaurante.webp";
import logoDamha from "@/assets/customers/logo_condominio-damha.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Atlas Limpeza e Conservação | Cuidado especializado em Rio Preto" },
      {
        name: "description",
        content:
          "Limpeza residencial, comercial, pós-obra e restauração de superfícies. Atlas: cuidado especializado em São José do Rio Preto e região. Solicite seu orçamento.",
      },
      {
        property: "og:title",
        content: "Atlas Limpeza e Conservação | Seu patrimônio merece cuidado",
      },
      {
        property: "og:description",
        content:
          "Soluções profissionais em limpeza, higienização e restauração em São José do Rio Preto e região.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
const customers = [
  { name: "Auriz Foods", logo: logoAuriz },
  { name: "Mar & Rio Pescados", logo: logoMarRio },
  { name: "Atacadão", logo: logoAtacadao },
  { name: "Lotus Restaurante", logo: logoLotus },
  { name: "Condomínio Damha", logo: logoDamha },
];
const navigation = [
  ["Início", "inicio"],
  ["Serviços", "servicos"],
  ["Diferenciais", "diferenciais"],
  ["Projetos", "projetos"],
  ["Sobre nós", "sobre"],
  ["Contato", "contato"],
] as const;
const services = [
  {
    title: "Limpeza residencial e pós-obra",
    image: banheiroDepois,
    description: "Ambientes renovados e prontos para viver. Do pós-obra ao cuidado do dia a dia.",
    details: [
      "Limpeza pós-obra detalhada",
      "Limpeza de vidros",
      "Higienização de sofás e tapetes",
      "Limpeza de telhados",
    ],
  },
  {
    title: "Limpeza comercial e empresarial",
    image: coifaDepois,
    description: "Organização e cuidado para espaços que recebem pessoas e movimentam negócios.",
    details: [
      "Limpeza de fachadas",
      "Limpeza de coifas",
      "Limpeza de caixas d’água",
      "Conservação de ambientes",
    ],
  },
  {
    title: "Restauração e tratamento",
    image: piscina2Depois,
    description: "Recuperamos a beleza de pisos e pedras, preservando o valor de cada superfície.",
    details: ["Restauração de pisos", "Tratamento de ardósia", "Restauração de pedras"],
  },
  {
    title: "Limpeza técnica especializada",
    image: caixaDepois,
    description: "Soluções específicas, com o cuidado e a técnica que seu ambiente exige.",
    details: [
      "Higienização de reservatórios",
      "Limpeza técnica de superfícies",
      "Soluções especializadas de limpeza",
    ],
  },
];
const projects = [
  {
    name: "Áreas externas",
    caption: "Limpeza e conservação de entrada",
    before: entradaAntes,
    after: entradaDepois,
  },
  {
    name: "Restauração de pisos",
    caption: "Limpeza e recuperação de piso",
    before: piso1Antes,
    after: piso1Depois,
  },
  {
    name: "Limpeza de coifas",
    caption: "Limpeza técnica de coifa",
    before: coifaAntes,
    after: coifaDepois,
  },
  {
    name: "Garagem",
    caption: "Limpeza de piso de garagem",
    before: garagem1Antes,
    after: garagem1Depois,
  },
  {
    name: "Garagem de porcelanato",
    caption: "Limpeza e brilho de porcelanato",
    before: garagem2Antes,
    after: garagem2Depois,
  },
  {
    name: "Área da piscina",
    caption: "Limpeza de pedras ao redor da piscina",
    before: piscina2Antes,
    after: piscina2Depois,
  },
  {
    name: "Calçada de pedra",
    caption: "Limpeza de calçada de pedra",
    before: calcadaAntes,
    after: calcadaDepois,
  },
  {
    name: "Corredor externo",
    caption: "Limpeza de pedra São Tomé em corredor externo",
    before: corredorExternoAntes,
    after: corredorExternoDepois,
  },
  {
    name: "Corredor de ardósia",
    caption: "Limpeza e tratamento de ardósia",
    before: corredorInternoAntes,
    after: corredorInternoDepois,
  },
  {
    name: "Quintal",
    caption: "Limpeza de porcelanato amadeirado",
    before: quintalAntes,
    after: quintalDepois,
  },
  {
    name: "Banheiro pós-obra",
    caption: "Limpeza pós-obra de banheiro",
    before: banheiroAntes,
    after: banheiroDepois,
  },
  {
    name: "Caixa d'água",
    caption: "Higienização de caixa d'água",
    before: caixaAntes,
    after: caixaDepois,
  },
];
function Quote({
  service,
  children = "Solicitar orçamento",
  variant = "hero",
}: {
  service?: string;
  children?: React.ReactNode;
  variant?: "hero" | "heroOutline";
}) {
  return (
    <Button asChild variant={variant}>
      <a href={whatsappUrl(service)} target="_blank" rel="noopener noreferrer">
        {children}
        <ArrowUpRight size={16} />
      </a>
    </Button>
  );
}
function Label({ children }: { children: React.ReactNode }) {
  return <div className="section-label">{children}</div>;
}
function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [projectIndex, setProjectIndex] = useState(0);
  const [comparison, setComparison] = useState(50);
  const project = projects[projectIndex] ?? projects[0];
  return (
    <>
      <header className="site-header">
        <div className="container-atlas header-inner">
          <a href="#inicio" aria-label="Atlas — Início">
            <img src={logo} alt="Atlas Limpeza e Conservação" className="brand-logo" />
          </a>
          <nav className="desktop-nav" aria-label="Navegação principal">
            {navigation.map(([name, id]) => (
              <a key={id} href={`#${id}`}>
                {name}
              </a>
            ))}
          </nav>
          <div className="header-cta">
            <Quote>
              <MessageCircle size={15} /> Fale com a Atlas
            </Quote>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="mobile-menu-button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Navegação móvel">
            {navigation.map(([name, id]) => (
              <a href={`#${id}`} key={id} onClick={() => setMenuOpen(false)}>
                {name}
              </a>
            ))}
            <Quote>Fale com a Atlas</Quote>
          </nav>
        )}
      </header>
      <main>
        <section className="hero" id="inicio">
          <img
            src={interior}
            alt="Imagem ilustrativa de um interior contemporâneo com piso polido e grandes janelas"
            className="hero-image"
            fetchPriority="high"
          />
          <div className="hero-shade" />
          <div className="container-atlas hero-inner hero-enter">
            <div className="eyebrow">Especialistas em limpeza, higienização e restauração</div>
            <h1>
              Seu patrimônio merece
              <br className="hidden md:block" /> mais do que uma limpeza.
              <br className="hidden md:block" />{" "}
              <span>
                Merece cuidado
                <br className="hidden md:block" /> especializado.
              </span>
            </h1>
            <p className="hero-copy">
              Soluções profissionais em limpeza e conservação para ambientes residenciais,
              comerciais e empresariais. Qualidade e confiança em cada detalhe.
            </p>
            <div className="hero-actions">
              <Quote />
              <Button asChild variant="heroOutline">
                <a href="#servicos">
                  Conheça nossos serviços <ArrowRight size={16} />
                </a>
              </Button>
            </div>
            <div className="hero-location">
              <MapPin size={15} />
              <span>
                São José do Rio Preto e região <span className="hidden sm:inline">|</span>{" "}
                Atendimento em até {atlas.coverageKm} km
              </span>
            </div>
          </div>
          <div className="hero-index">
            CUIDAR. RESTAURAR. PRESERVAR. <span /> 01
          </div>
        </section>
        <section className="trust-band" aria-label="Compromisso Atlas">
          <div className="container-atlas trust-inner">
            <div className="trust-intro">
              Qualidade que vai
              <br /> além da aparência.
            </div>
            <div className="trust-item">
              <Sparkles />
              <span>
                Qualidade em
                <br /> cada detalhe.
              </span>
            </div>
            <div className="trust-item">
              <ShieldCheck />
              <span>
                Confiança em
                <br /> cada serviço.
              </span>
            </div>
            <div className="trust-item">
              <HeartHandshake />
              <span>
                Cuidado com
                <br /> seu patrimônio.
              </span>
            </div>
          </div>
        </section>
        <section className="section" id="servicos">
          <div className="container-atlas">
            <Label>Nossas soluções</Label>
            <div className="section-heading">
              <h2>
                Soluções especializadas
                <br /> para cada necessidade.
              </h2>
              <p>
                Cada ambiente é único. Oferecemos o cuidado certo para preservar, renovar e
                valorizar o que é importante para você.
              </p>
            </div>
            <div className="services-grid">
              {services.map((service, index) => (
                <article className="service-card" key={service.title}>
                  <div className="service-image-wrap">
                    <img
                      src={service.image}
                      alt={service.title + " — trabalho realizado pela Atlas"}
                      loading="lazy"
                    />
                    <span className="service-number">0{index + 1}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <Button
                    variant="link"
                    className="service-link"
                    aria-expanded={expanded === index}
                    onClick={() => setExpanded(expanded === index ? null : index)}
                  >
                    {expanded === index ? "Ver menos" : "Saiba mais"}
                    <ArrowUpRight size={14} />
                  </Button>
                  {expanded === index && (
                    <div className="service-details">
                      <ul>
                        {service.details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                      <Button asChild variant="default" className="w-full text-xs">
                        <a
                          target="_blank"
                          rel="noopener noreferrer"
                          href={whatsappUrl(service.title)}
                        >
                          Pedir orçamento <ArrowUpRight />
                        </a>
                      </Button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section results-section" id="projetos">
          <div className="container-atlas results-layout">
            <div className="results-copy">
              <Label>Transformações reais</Label>
              <h2>
                O resultado
                <br /> fala por si.
              </h2>
              <p className="body-copy">
                Mais do que limpar, buscamos recuperar, transformar e preservar cada superfície.
                Conheça alguns resultados reais da Atlas.
              </p>
              <div className="project-tabs" aria-label="Selecionar projeto">
                {projects.map((item, index) => (
                  <Button
                    key={item.name}
                    variant="ghost"
                    className="project-tab"
                    data-active={projectIndex === index}
                    aria-pressed={projectIndex === index}
                    onClick={() => {
                      setProjectIndex(index);
                      setComparison(50);
                    }}
                  >
                    {item.name}
                    <ArrowUpRight size={15} />
                  </Button>
                ))}
              </div>
            </div>
            {project && (
              <div>
                <div
                  className="comparison"
                  style={{ "--comparison-position": `${comparison}%` } as CSSProperties}
                >
                  <img src={project.after} alt={`Depois — ${project.caption}`} loading="lazy" />
                  <img
                    src={project.before}
                    alt={`Antes — ${project.caption}`}
                    className="comparison-before"
                    loading="lazy"
                  />
                  <span className="comparison-label before">ANTES</span>
                  <span className="comparison-label after">DEPOIS</span>
                  <div className="comparison-line" />
                  <div className="comparison-handle">
                    <MoveHorizontal size={20} />
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={comparison}
                    aria-label="Comparar antes e depois"
                    onChange={(event) => setComparison(Number(event.target.value))}
                  />
                </div>
                <div className="project-caption">
                  <span>{project.caption}</span>
                  <span>Projeto realizado pela Atlas</span>
                </div>
              </div>
            )}
          </div>
        </section>
        <section className="section" id="diferenciais">
          <div className="container-atlas why-layout">
            <img
              className="why-photo"
              src={entradaDepois}
              alt="Entrada e piso de pedra após limpeza realizada pela Atlas"
              loading="lazy"
            />
            <div className="why-content">
              <Label>O cuidado faz a diferença</Label>
              <h2>
                Por que escolher
                <br /> a Atlas?
              </h2>
              <div className="why-list">
                {[
                  [
                    "Qualidade na execução",
                    "Cada serviço recebe atenção aos detalhes e cuidado adequado às necessidades do ambiente.",
                  ],
                  [
                    "Confiabilidade",
                    "Compromisso com a organização, responsabilidade e qualidade em cada atendimento.",
                  ],
                  [
                    "Equipe operacional",
                    "Estrutura profissional com equipe direta e apoio operacional para execução dos serviços.",
                  ],
                  [
                    "Atendimento planejado",
                    "Serviços realizados mediante agendamento, com planejamento e organização.",
                  ],
                ].map(([title, copy], index) => (
                  <div className="why-item" key={title}>
                    <span>0{index + 1}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{copy}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="clients-band">
          <div className="container-atlas">
            <div className="clients-heading">
              <h2>Experiência que gera confiança.</h2>
              <p className="body-copy">
                A Atlas atende clientes residenciais, comerciais e empresariais, oferecendo soluções
                especializadas em limpeza e conservação.
              </p>
            </div>
            {/* Faixa contínua: a lista é repetida 2x e anima até -50%, então o fim emenda no começo. */}
            <div className="client-marquee" aria-label="Clientes atendidos">
              <ul className="client-track">
                {[...customers, ...customers].map((customer, index) => {
                  const copy = index >= customers.length;
                  return (
                    <li key={`${customer.name}-${index}`} aria-hidden={copy || undefined}>
                      <img src={customer.logo} alt={copy ? "" : customer.name} loading="lazy" />
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>
        <section className="section" id="sobre">
          <div className="container-atlas about-layout">
            <div>
              <Label>Sobre a Atlas</Label>
              <h2>
                Cuidado profissional
                <br /> em cada detalhe.
              </h2>
              <p className="body-copy">
                Somos a Atlas Limpeza e Conservação. Unimos soluções especializadas, atenção aos
                detalhes e compromisso com a qualidade da execução para cuidar de ambientes
                residenciais, comerciais e empresariais.
              </p>
              <p className="body-copy">
                Nossa equipe direta conta com apoio operacional para planejar e executar cada
                serviço de acordo com as necessidades do seu patrimônio.
              </p>
              <dl className="facts">
                <div>
                  <dt>{atlas.directEmployees}</dt>
                  <dd>colaboradores diretos</dd>
                </div>
                <div>
                  <dt>{atlas.operationalSupport}</dt>
                  <dd>profissionais de apoio operacional</dd>
                </div>
                <div>
                  <dt>
                    {atlas.coverageKm}
                    <small>km</small>
                  </dt>
                  <dd>de raio de atendimento a partir de São José do Rio Preto</dd>
                </div>
                <div>
                  <dt>
                    {atlas.noticeDays}
                    <small>dias</small>
                  </dt>
                  <dd>de antecedência mínima para agendar</dd>
                </div>
              </dl>
            </div>
            <img
              src={telhadoDepois}
              className="about-photo"
              alt="Vista de telhado após serviço de limpeza da Atlas"
              loading="lazy"
            />
          </div>
        </section>
        <section className="area-band">
          <div className="container-atlas area-layout">
            <div>
              <Label>Nossa região</Label>
              <h2>Estamos perto de você.</h2>
              <p className="body-copy">
                Atendemos São José do Rio Preto e cidades em um raio de até {atlas.coverageKm} km,
                levando soluções profissionais em limpeza e conservação.
              </p>
            </div>
            <div className="location-visual">
              <div className="location-pin">
                <MapPin />
              </div>
              <div>
                <strong>São José do Rio Preto</strong>
                <p>São Paulo · Atendimento em até {atlas.coverageKm} km</p>
                <a
                  className="location-address"
                  href={mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ver rota até a Atlas no Google Maps"
                >
                  <span>
                    {atlas.address.street}
                    <br />
                    {atlas.address.city}
                  </span>
                  <span className="location-route">
                    Como chegar <ArrowUpRight size={14} />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="container-atlas">
            <Label>Simples, do primeiro contato à entrega</Label>
            <h2>
              Um atendimento organizado
              <br /> do início ao fim.
            </h2>
            <div className="process-grid">
              {[
                ["Entre em contato", "Conte à nossa equipe qual serviço você precisa."],
                ["Avaliação", "Entendemos as características e necessidades do ambiente."],
                ["Orçamento", "Apresentamos uma proposta adequada ao serviço solicitado."],
                [
                  "Agendamento",
                  `Organizamos a execução com antecedência mínima de ${atlas.noticeDays} dias.`,
                ],
              ].map(([title, copy], index) => (
                <div key={title}>
                  <div className="process-number">
                    <span>0{index + 1}</span>
                    {index === 3 ? <Check size={16} /> : <ArrowRight size={16} />}
                  </div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="contact-band" id="contato">
          <div className="container-atlas contact-inner">
            <div>
              <h2>
                Seu ambiente merece
                <br /> um cuidado especializado.
              </h2>
              <p>Converse com a Atlas e encontre a solução ideal para seu ambiente.</p>
            </div>
            <div className="contact-actions">
              <Quote>
                <MessageCircle size={16} /> Solicitar orçamento pelo WhatsApp
              </Quote>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                +55 17 98163-2715
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container-atlas">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#inicio">
                <img
                  className="footer-logo"
                  src={logo}
                  alt="Atlas Limpeza e Conservação"
                  loading="lazy"
                />
              </a>
              <p>
                Soluções profissionais para limpar, restaurar e preservar. Qualidade e confiança em
                cada detalhe.
              </p>
            </div>
            <div>
              <h3>Navegue</h3>
              <div className="footer-links">
                {navigation.map(([name, id]) => (
                  <a key={id} href={`#${id}`}>
                    {name}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h3>Nossas soluções</h3>
              <div className="footer-links">
                {services.map((service) => (
                  <a
                    key={service.title}
                    href={whatsappUrl(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {service.title}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h3>Fale com a Atlas</h3>
              <div className="footer-links">
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                  +55 17 98163-2715
                </a>
                <span>São José do Rio Preto · SP</span>
                <span>Atendimento em até {atlas.coverageKm} km</span>
                <span>Serviços mediante agendamento</span>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Atlas Limpeza e Conservação. Todos os direitos reservados.</span>
            <p>
              Feito por{" "}
              <a
                className="footer_link"
                href="https://kelvesmoura.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                M2K Soluções
              </a>
            </p>
          </div>
        </div>
      </footer>
      <Button asChild variant="whatsapp" size="icon" className="whatsapp-float">
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar com a Atlas pelo WhatsApp"
          title="Conversar pelo WhatsApp"
        >
          <MessageCircle />
        </a>
      </Button>
    </>
  );
}
