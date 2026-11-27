"use client";

import { Suspense, type ReactNode } from "react";
import Image from "next/image";
import { BrandLogo } from "@/components/brand-logo";
import { LanguageToggle } from "@/components/language-toggle";
import { agenteOffer, formatUsd } from "@/lib/agente-offer";
import { useLocale } from "@/lib/i18n/context";
import { siteConfig } from "@/lib/site-config";
import { BuyButton } from "./buy-button";
import { agenteCopy } from "./copy";
import { PaymentNotice } from "./payment-notice";
import "./agente-sales.css";

const sale = formatUsd(agenteOffer.salePrice);
const regular = formatUsd(agenteOffer.regularPrice);

function useCopy() {
  const { locale } = useLocale();
  return agenteCopy[locale];
}

function PriceTag({ note }: { note: string }) {
  return (
    <p className="ag-price">
      <s>{regular}</s>
      <strong>{sale}</strong>
      <em>USD</em>
      <small>{note}</small>
    </p>
  );
}

export function AgenteShell({ children }: { children: ReactNode }) {
  const copy = useCopy();

  return (
    <div className="ag-page">
      <header className="ag-header">
        <BrandLogo href="/" size="sm" />
        <nav className="ag-nav" aria-label={copy.navLabel}>
          <a href="#como-funciona">{copy.navHow}</a>
          <a href="#incluye">{copy.navIncludes}</a>
          <a href="#precio">{copy.navPrice}</a>
        </nav>
        <div className="ag-header__actions">
          <LanguageToggle />
          <BuyButton label={`${copy.buyShort} · ${sale}`} />
        </div>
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
  const copy = useCopy();

  return (
    <AgenteShell>
      <section className="ag-hero">
        <div>
          <p className="ag-kicker">{copy.heroKicker}</p>
          <h1>
            {copy.heroTitleA}
            <br />
            <span>{copy.heroTitleB}</span>
          </h1>
          <p className="ag-lead">{copy.heroLead}</p>
          <div id="comprar">
            <PriceTag note={copy.priceNote} />
            <div className="ag-actions">
              <BuyButton label={`${copy.buy} ${sale}`} />
              <p className="ag-fine">{copy.payFine}</p>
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
            alt={copy.panelAlt}
            width={1012}
            height={700}
            preload
            sizes="(max-width: 720px) 100vw, 560px"
          />
          <div className="ag-phone">
            <Image src="/agente/demo-poster.webp" alt={copy.posterAlt} width={720} height={1280} sizes="210px" />
          </div>
        </div>
      </section>

      <section className="ag-section">
        <h2>{copy.afternoonTitle}</h2>
        <p className="ag-lead">{copy.afternoonBody}</p>
      </section>

      <section id="como-funciona" className="ag-section ag-center">
        <p className="ag-kicker">{copy.watchKicker}</p>
        <h2>{copy.watchTitle}</h2>
        <div className="ag-video-wrap">
          <video className="ag-video" controls playsInline poster="/agente/demo-poster.webp">
            <source src="/agente/demo.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      <div className="ag-marquee" aria-hidden="true">
        <div className="ag-marquee__track">
          {[...copy.marquee, ...copy.marquee].map((item, index) => (
            <span key={`${item}-${index}`}>{item} +</span>
          ))}
        </div>
      </div>

      <section className="ag-section">
        <p className="ag-kicker">{copy.problemKicker}</p>
        <h2>{copy.problemTitle}</h2>
        <div className="ag-pains">
          {copy.pains.map((pain) => (
            <p key={pain} className="ag-pain">
              {pain}
            </p>
          ))}
        </div>
      </section>

      <section className="ag-section ag-center">
        <h2>{copy.whatIfTitle}</h2>
        <p className="ag-lead">{copy.whatIfBody}</p>
        <div className="ag-actions ag-actions--center">
          <BuyButton label={`${copy.buy} ${sale}`} />
        </div>
      </section>

      <section className="ag-section">
        <p className="ag-kicker">{copy.whyKicker}</p>
        <div className="ag-story">
          <Image
            src={siteConfig.images.profile}
            alt="Angélica Roque"
            width={720}
            height={774}
            sizes="(max-width: 720px) 100vw, 380px"
          />
          <div>
            <h2>{copy.whyTitle}</h2>
            <p className="ag-lead">{copy.whyBody}</p>
            <p className="ag-lead">{copy.whyClose}</p>
          </div>
        </div>
      </section>

      <section className="ag-section">
        <p className="ag-kicker">{copy.diffKicker}</p>
        <h2>{copy.diffTitle}</h2>
        <div className="ag-compare">
          <article>
            <h3>{copy.byHand}</h3>
            <ul>
              {copy.before.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article>
            <h3>{copy.withAgent}</h3>
            <ul>
              {copy.after.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="ag-dark" aria-labelledby="ediciones">
        <p className="ag-kicker">{copy.madeKicker}</p>
        <h2 id="ediciones">{copy.madeTitle}</h2>
        <p className="ag-lead ag-lead--light">{copy.madeBody}</p>
        <div className="ag-gallery">
          {copy.shots.map((shot) => (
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
        <p className="ag-kicker">{copy.includesKicker}</p>
        <h2>{copy.includesTitle}</h2>
        <div className="ag-modules">
          {copy.modules.map((item) => (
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
          alt={copy.animationsAlt}
          width={1200}
          height={1500}
          sizes="(max-width: 720px) 100vw, 720px"
        />
        <Image
          className="ag-poster"
          src="/agente/sonidos.webp"
          alt={copy.soundsAlt}
          width={1200}
          height={1583}
          sizes="(max-width: 720px) 100vw, 720px"
        />
        <ul className="ag-checks">
          {copy.included.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="ag-section">
        <p className="ag-kicker">{copy.fitKicker}</p>
        <div className="ag-fit">
          <div className="ag-phone">
            <Image src="/agente/efecto-6.webp" alt={copy.fitPhotoAlt} width={540} height={960} sizes="(max-width: 720px) 100vw, 360px" />
          </div>
          <div>
            <h2>{copy.fitTitle}</h2>
            <ul>
              {copy.fit.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3>{copy.notFitTitle}</h3>
            <ul>
              {copy.notFit.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="ag-section">
        <p className="ag-kicker">{copy.faqKicker}</p>
        <h2>{copy.faqTitle}</h2>
        <div className="ag-faq">
          {copy.faqs.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="precio" className="ag-close">
        <p className="ag-kicker">{copy.closeKicker}</p>
        <h2>
          {copy.closeTitle} {sale}
        </h2>
        <PriceTag note={copy.priceNote} />
        <div className="ag-actions">
          <BuyButton label={`${copy.buy} ${sale}`} tone="lime" />
          <p className="ag-fine">
            {copy.closeFine} {regular}. {copy.closeFineRest}
          </p>
        </div>
      </section>
    </AgenteShell>
  );
}
