import { Suspense } from "react";
import Image from "next/image";
import { BrandLogo } from "@/components/brand-logo";
import { agenteOffer, formatUsd } from "@/lib/agente-offer";
import { siteConfig } from "@/lib/site-config";
import { BuyButton } from "./buy-button";
import { PaymentNotice } from "./payment-notice";
import "./agente-sales.css";

const sale = formatUsd(agenteOffer.salePrice);
const regular = formatUsd(agenteOffer.regularPrice);

const pains = [
  "Grabas en dos minutos y la edición te quita la tarde.",
  "El Reel se queda en el carrete porque editarlo da pereza.",
  "Quieres subtítulos, zooms y gráficos, y no te salen.",
  "Cada video se ve distinto. No se reconoce tu marca.",
  "Pagar un editor por cada Reel no te cierra.",
  "Sabes lo que quieres decir. La edición es lo que te frena.",
];

const before = [
  "Cortas las pausas una por una",
  "Escribes los subtítulos a mano",
  "Buscas stickers y sonidos en otro lado",
  "El video no lleva tus colores ni tu letra",
];

const after = [
  "Dejas el video en una carpeta",
  "Eliges estilo, color y efectos en un panel",
  "Claude propone los cortes y tú los apruebas",
  "Subtítulos, animaciones y sonidos con tu marca",
];

const shots = [
  { src: "/agente/efecto-2.webp", alt: "Título editorial sobre un video hablando a cámara", caption: "Título editorial" },
  { src: "/agente/efecto-1.webp", alt: "Palabra gigante detrás de la persona, con subtítulos", caption: "Título detrás de ti" },
  { src: "/agente/efecto-5.webp", alt: "Palabra clave subrayada en el video", caption: "Subrayado" },
  { src: "/agente/efecto-3.webp", alt: "Lista con checks flotando junto a la persona", caption: "Checklist" },
  { src: "/agente/efecto-4.webp", alt: "Comparación de antes y después en dos teléfonos", caption: "Antes y después" },
  { src: "/agente/efecto-6.webp", alt: "Tarjeta de perfil con el nombre y el botón Seguir", caption: "Tarjeta de perfil" },
];

const modules = [
  {
    n: "01",
    title: "Tu estilo y tu marca",
    body: "Colores, letras y logo. Cuatro estilos: sobrio, dinámico, tecnológico y editorial.",
  },
  {
    n: "02",
    title: "Un panel, en el navegador",
    body: "Eliges el video, el look, los efectos y el sonido. Pulsas «Editar mi video». Sin comandos.",
  },
  {
    n: "03",
    title: "Cortes y subtítulos",
    body: "Claude propone los cortes. Tú los apruebas. Los subtítulos salen con tu tipografía.",
  },
  {
    n: "04",
    title: "31 animaciones",
    body: "Títulos, listas, stickers, zoom, foco y más. Claude los pone donde los dice tu video.",
  },
  {
    n: "05",
    title: "11 sonidos",
    body: "Ocho entran solos con las animaciones. Tres los activas tú cuando quieres énfasis.",
  },
];

const included = [
  "Instalador para Mac y para Windows",
  "Panel visual en tu navegador",
  "Guía en español para empezar",
  "4 estilos de edición",
  "Subtítulos, color y limpieza de la voz",
  "31 animaciones y stickers",
  "11 sonidos",
  "Se procesa en tu computadora. No publica nada por ti",
];

const fit = [
  "Grabas Reels, TikTok o Shorts hablando a cámara",
  "Quieres que el video se vea con tu marca, no con la de una plantilla",
  "Tienes Mac o Windows",
  "Tienes, o puedes tener, una suscripción de Claude",
];

const notFit = [
  "Quieres que alguien edite y publique por ti",
  "No quieres usar Claude",
  "Buscas una app de edición en el celular",
];

const faqs = [
  {
    q: "¿Tengo que saber editar o programar?",
    a: "No. Abres el agente, escribes «Hola» y sigues el panel. La guía está en español y no te pide comandos.",
  },
  {
    q: "¿Claude está incluido en los $9.99?",
    a: "No. El agente usa tu suscripción de Claude, con Claude Code. El pago de esta página es solo por el agente, una vez.",
  },
  {
    q: "¿Funciona en Mac y en Windows?",
    a: "Sí. El paquete trae un instalador para cada uno. Lo abres con doble clic.",
  },
  {
    q: "¿El agente publica mis videos?",
    a: "No. Todo se procesa en tu computadora. El video listo queda en una carpeta tuya. Tú decides si lo publicas.",
  },
  {
    q: "¿Qué recibo al pagar?",
    a: "Una carpeta para descargar, con el agente, el panel, las animaciones, los sonidos y la guía. La instalas en tu computadora.",
  },
  {
    q: "¿El precio de $9.99 se queda?",
    a: "Es la oferta de Black Friday. El precio regular es $30, pago único. No es una suscripción.",
  },
  {
    q: "¿Puedo usar mi propia marca?",
    a: "Sí. En el panel pones tu nombre, tu @, tus colores, tus letras y, si quieres, tu logo.",
  },
  {
    q: "¿Y si me trabo al instalarlo?",
    a: "Escríbeme por Instagram o al correo. Te ayudo a dejarlo abierto.",
  },
];

const marquee = [
  "Tu tipografía",
  "Tus colores",
  "Tu logo",
  "31 animaciones",
  "11 sonidos",
  "Subtítulos",
  "Cortes",
  "Mac y Windows",
  "Guía en español",
];

function PriceTag() {
  return (
    <p className="ag-price">
      <s>{regular}</s>
      <strong>{sale}</strong>
      <em>USD</em>
      <small>pago único · Black Friday</small>
    </p>
  );
}

export function AgenteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="ag-page">
      <header className="ag-header">
        <BrandLogo href="/" size="sm" />
        <nav className="ag-nav" aria-label="En esta página">
          <a href="#como-funciona">Cómo funciona</a>
          <a href="#incluye">Qué incluye</a>
          <a href="#precio">Precio</a>
        </nav>
        <BuyButton label={`Comprar · ${sale}`} />
      </header>
      {children}
      <footer className="ag-footer">
        <p>© {new Date().getFullYear()} Angélica Roque</p>
        <p>
          <a href={siteConfig.social.instagram}>Instagram</a>
          {" · "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </p>
      </footer>
    </div>
  );
}

export function SalesPage() {
  return (
    <AgenteShell>
      <section className="ag-hero">
        <div>
          <p className="ag-kicker">Black Friday · oferta especial</p>
          <h1>
            Tú grabas.
            <br />
            <span>Claude edita.</span>
          </h1>
          <p className="ag-lead">
            Tu agente editor de video, con tu estilo. Tú hablas a cámara. Claude corta, subtitula y anima
            con tus colores y tus letras.
          </p>
          <div id="comprar">
            <PriceTag />
            <div className="ag-actions">
              <BuyButton />
              <p className="ag-fine">Pagas con tarjeta en una página segura de Stripe. Mac y Windows.</p>
              <Suspense>
                <PaymentNotice />
              </Suspense>
            </div>
          </div>
        </div>
        <div className="ag-visual">
          <Image
            className="ag-panel"
            src="/agente/panel.webp"
            alt="Panel del agente: eliges estilo, color, subtítulos, cortes y efectos, con una vista previa del video."
            width={1012}
            height={700}
            preload
            sizes="(max-width: 720px) 100vw, 560px"
          />
          <div className="ag-phone">
            <Image
              src="/agente/demo-poster.webp"
              alt="Video de Angélica con un título editorial en verde lima."
              width={720}
              height={1280}
              sizes="210px"
            />
          </div>
        </div>
      </section>

      <section className="ag-section">
        <h2>Deja de pasarte la tarde editando un video de 30 segundos.</h2>
        <p className="ag-lead">
          Grabar es la parte corta. Cortar pausas, poner subtítulos y buscar gráficos es la parte que no
          publicas. Este agente hace esa parte en tu computadora, con la marca que tú definas.
        </p>
      </section>

      <section id="como-funciona" className="ag-section ag-center">
        <p className="ag-kicker">Míralo</p>
        <h2>Así queda un video editado con el agente.</h2>
        <div className="ag-video-wrap">
          <video className="ag-video" controls playsInline poster="/agente/demo-poster.webp">
            <source src="/agente/demo.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      <div className="ag-marquee" aria-hidden="true">
        <div className="ag-marquee__track">
          {[...marquee, ...marquee].map((item, index) => (
            <span key={`${item}-${index}`}>{item} +</span>
          ))}
        </div>
      </div>

      <section className="ag-section">
        <p className="ag-kicker">El problema</p>
        <h2>¿Te suena esto?</h2>
        <div className="ag-pains">
          {pains.map((pain) => (
            <p key={pain} className="ag-pain">
              {pain}
            </p>
          ))}
        </div>
      </section>

      <section className="ag-section ag-center">
        <h2>¿Y si Claude editara por ti?</h2>
        <p className="ag-lead">
          Tú eliges cómo se ve. Claude lee lo que dijiste, propone los cortes y arma los gráficos. Tú
          apruebas. El video se queda en tu computadora.
        </p>
        <div className="ag-actions ag-actions--center">
          <BuyButton />
        </div>
      </section>

      <section className="ag-section">
        <p className="ag-kicker">Por qué existe</p>
        <div className="ag-story">
          <Image
            src={siteConfig.images.profile}
            alt="Angélica Roque"
            width={720}
            height={774}
            sizes="(max-width: 720px) 100vw, 380px"
          />
          <div>
            <h2>Lo armé para mis propios videos.</h2>
            <p className="ag-lead">
              Soy Angélica, ingeniera de software. Más de 5 años en American Express. Empecé a grabar
              hablando a cámara y la edición era lo que no avanzaba. Armé un agente que corre en mi
              computadora: yo elijo el estilo en un panel y Claude prepara el video con mi marca.
            </p>
            <p className="ag-lead">Los ejemplos de esta página salieron de ese agente. Ahora puedes usarlo con la tuya.</p>
          </div>
        </div>
      </section>

      <section className="ag-section">
        <p className="ag-kicker">La diferencia</p>
        <h2>De editar a mano a tener tu propio editor.</h2>
        <div className="ag-compare">
          <article>
            <h3>A mano</h3>
            <ul>
              {before.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article>
            <h3>Con el agente</h3>
            <ul>
              {after.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="ag-dark" aria-labelledby="ediciones">
        <p className="ag-kicker">Hecho con el agente</p>
        <h2 id="ediciones">Así se ven los videos.</h2>
        <p className="ag-lead" style={{ color: "rgba(255,255,255,.8)" }}>
          Mis videos, con mi marca. El agente usa los colores, las letras y el logo que tú le pongas.
        </p>
        <div className="ag-gallery">
          {shots.map((shot) => (
            <figure key={shot.src}>
              <div className="ag-phone">
                <Image src={shot.src} alt={shot.alt} width={540} height={960} sizes="(max-width: 720px) 45vw, 280px" />
              </div>
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="incluye" className="ag-section">
        <p className="ag-kicker">Qué incluye</p>
        <h2>Cinco piezas. Un sistema.</h2>
        <div className="ag-modules">
          {modules.map((item) => (
            <article key={item.n} className="ag-module">
              <span>{item.n}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
        <Image
          className="ag-poster"
          src="/agente/animaciones.webp"
          alt="Las 31 animaciones del agente, mostradas sobre videos de Angélica."
          width={1200}
          height={1500}
          sizes="(max-width: 720px) 100vw, 720px"
        />
        <Image
          className="ag-poster"
          src="/agente/sonidos.webp"
          alt="Los 11 sonidos del agente: ocho automáticos y tres para activar cuando quieras."
          width={1200}
          height={1583}
          sizes="(max-width: 720px) 100vw, 720px"
        />
        <ul className="ag-checks">
          {included.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="ag-section">
        <p className="ag-kicker">Para quién es</p>
        <div className="ag-fit">
          <div className="ag-phone">
            <Image
              src="/agente/efecto-6.webp"
              alt="Angélica grabando, con una tarjeta de perfil animada."
              width={540}
              height={960}
              sizes="(max-width: 720px) 100vw, 360px"
            />
          </div>
          <div>
            <h2>Es para ti si…</h2>
            <ul>
              {fit.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3>No es para ti si…</h3>
            <ul>
              {notFit.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="ag-section">
        <p className="ag-kicker">Antes de decidir</p>
        <h2>Preguntas claras.</h2>
        <div className="ag-faq">
          {faqs.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="precio" className="ag-close">
        <p className="ag-kicker">Black Friday</p>
        <h2>Tu agente, hoy, por {sale}</h2>
        <PriceTag />
        <div className="ag-actions">
          <BuyButton tone="lime" />
          <p className="ag-fine">
            Precio regular {regular}. Pago único. Requiere tu suscripción de Claude.
          </p>
        </div>
      </section>
    </AgenteShell>
  );
}
