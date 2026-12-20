import React, { useCallback, useState } from "react";
import { Seo } from "../components/Seo";
import { SiteHeader } from "../components/SiteHeader";
import { Phone } from "../components/Phone";
import { ProductDetails } from "../components/ProductDetails";
import { WorkTable } from "../components/WorkTable";
import { Rescue } from "../components/Rescue";
import { Services } from "../components/Services";
import { Faq } from "../components/Faq";
import { About } from "../components/About";
import { Contact } from "../components/Contact";
import {
  appCheckMailto,
  defaultProductId,
  hero,
  person,
  products,
  SEO,
  workIntro,
} from "../config/config";

export default function Home() {
  const [selectedId, setSelectedId] = useState(defaultProductId);
  // `picked` switches animations from the page-load timing to the
  // faster pick timing; `bannerKey` replays the banner on every pick.
  const [picked, setPicked] = useState(false);
  const [bannerKey, setBannerKey] = useState(0);

  const select = useCallback((id, { fromTable = false } = {}) => {
    setSelectedId(id);
    setPicked(true);
    setBannerKey((key) => key + 1);

    if (fromTable) {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      document
        .getElementById("work")
        ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    }
  }, []);

  const selected = products.find((p) => p.id === selectedId);

  return (
    <>
      <Seo seo={SEO} />
      <SiteHeader />

      <main>
        <section className="hero wrap" aria-labelledby="hero-title">
          <h1 id="hero-title" className="hero__title">
            {hero.lines.map((line, index) => (
              <span key={line} className="hero__line">
                <span style={{ "--i": index }}>{line}</span>
              </span>
            ))}
          </h1>
          <p className="hero__lead">{hero.lead}</p>
          <div className="hero__actions">
            <a className="button" href={appCheckMailto}>
              {hero.primary}
            </a>
            <a className="text-link" href="#services">
              {hero.secondary}
            </a>
          </div>
        </section>

        <section id="work" className="work wrap" aria-labelledby="work-title">
          <div className="work__intro">
            <h2 id="work-title" className="work__title">
              {workIntro.title}
            </h2>
            <p className="work__hint">{workIntro.hint}</p>
            <div className="work__actions">
              <a className="button" href={`mailto:${person.email}`}>
                Email me
              </a>
              <a
                className="text-link"
                href={person.resume}
                target="_blank"
                rel="noreferrer"
              >
                View résumé
              </a>
            </div>
          </div>

          <Phone
            products={products}
            selectedId={selectedId}
            onSelect={select}
            bannerKey={bannerKey}
            picked={picked}
          />

          <ProductDetails product={selected} picked={picked} />
        </section>

        <WorkTable
          products={products}
          selectedId={selectedId}
          onSelect={select}
        />

        <Rescue />

        <Services />

        <Faq />

        <About />
      </main>

      <Contact />
    </>
  );
}
