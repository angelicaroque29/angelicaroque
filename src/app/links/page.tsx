import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import "./links.css";

export const metadata: Metadata = {
  title: { absolute: "Angélica Roque · Links" },
  description:
    "Webs, automatizaciones y sistemas con IA. Todos mis links en un solo lugar.",
  openGraph: {
    title: "Angélica Roque · Links",
    description: "Webs, automatizaciones y sistemas con IA.",
    locale: "es_US",
    images: [{ url: siteConfig.images.socialShare, width: 1200, height: 630 }],
  },
};

type LinkItem = {
  title: string;
  description: string;
  href: string;
  thumb: { src: string; kind: "photo" | "icon" };
  external?: boolean;
  featured?: boolean;
};

const links: LinkItem[] = [
  {
    title: "Tú grabas. Claude edita.",
    description:
      "Mi agente editor de video con tu estilo, para Mac y Windows. Pago único.",
    href: "/agente",
    thumb: { src: "/agente/panel.webp", kind: "photo" },
    featured: true,
  },
  {
    title: "Cita gratis 20 min",
    description: "Cuéntame tu idea y te digo cómo la construiría.",
    href: "/booking",
    thumb: { src: "/brand/logos/monogram-white.png", kind: "icon" },
  },
  {
    title: "Tu sitio web",
    description: "Páginas rápidas y bonitas para tu negocio, desde $200.",
    href: "/servicios/sitio-web",
    thumb: { src: "/brand/icons/svg/code-white.svg", kind: "icon" },
  },
  {
    title: "Automatizaciones",
    description: "Conecto tus herramientas para que el trabajo repetitivo se haga solo.",
    href: "/servicios/automatizacion",
    thumb: { src: "/brand/icons/svg/automation-white.svg", kind: "icon" },
  },
  {
    title: "Caso de estudio",
    description: "Cómo ordené la operación de un contratista con sistemas a la medida.",
    href: "/casos/contratista-estructura",
    thumb: { src: "/brand/hero/emerald-workflow-768.webp", kind: "photo" },
  },
  {
    title: "WhatsApp directo",
    description: "Respuesta directa, sin formularios.",
    href: siteConfig.whatsappUrl,
    thumb: { src: "/brand/icons/svg/ai-white.svg", kind: "icon" },
    external: true,
  },
];

const socials = [
  { label: "Instagram", href: siteConfig.social.instagram, icon: <InstagramIcon /> },
  { label: "WhatsApp", href: siteConfig.whatsappUrl, icon: <WhatsAppIcon /> },
  { label: "Sitio web", href: "/", icon: <GlobeIcon /> },
  { label: "Correo", href: `mailto:${siteConfig.email}`, icon: <MailIcon /> },
];

export default function LinksPage() {
  return (
    <main className="lk-page">
      <div className="lk-stars" aria-hidden="true" />
      <div className="lk-glow" aria-hidden="true" />

      <div className="lk-wrap">
        <header className="lk-hero">
          <div className="lk-avatar">
            <Image
              src="/brand/about/angelica-profile-hq.jpg"
              alt="Angélica Roque"
              width={320}
              height={320}
              priority
            />
            <span className="lk-dot" aria-hidden="true" />
          </div>

          <p className="lk-status">
            <span className="lk-status-dot" aria-hidden="true" />
            construyendo · en línea
          </p>

          <h1 className="lk-name">angelicaroque</h1>
          <p className="lk-bio">
            Ingeniera de software en Miami. Webs, automatizaciones y sistemas con
            IA para negocios que quieren crecer con menos caos.
          </p>

          <nav className="lk-socials" aria-label="Redes">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="lk-social"
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                {s.icon}
              </a>
            ))}
          </nav>
        </header>

        <ul className="lk-list">
          {links.map((l) => (
            <li key={l.title}>
              <a
                href={l.href}
                className={`lk-card${l.featured ? " lk-card--featured" : ""}`}
                target={l.external ? "_blank" : undefined}
                rel={l.external ? "noopener noreferrer" : undefined}
              >
                <span className={`lk-thumb lk-thumb--${l.thumb.kind}`}>
                  <Image
                    src={l.thumb.src}
                    alt=""
                    width={l.thumb.kind === "photo" ? 160 : 48}
                    height={l.thumb.kind === "photo" ? 160 : 48}
                  />
                </span>
                <span className="lk-text">
                  <span className="lk-title">{l.title}</span>
                  <span className="lk-desc">{l.description}</span>
                </span>
                <span className="lk-arrow" aria-hidden="true">
                  <ArrowIcon />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <footer className="lk-footer">
          <a href="/">angelicaroque.com</a>
        </footer>
      </div>

      <nav className="lk-dock" aria-label="Accesos rápidos">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            aria-label={s.label}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
          >
            {s.icon}
          </a>
        ))}
      </nav>
    </main>
  );
}

const iconProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function InstagramIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg {...iconProps}>
      <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z" />
      <path d="M9 9.2c0 3 2.6 5.8 5.8 5.8l1-1.4-1.9-.9-.8.8c-1-.4-2-1.4-2.4-2.4l.8-.8-.9-1.9z" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg {...iconProps} width={18} height={18}>
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}
