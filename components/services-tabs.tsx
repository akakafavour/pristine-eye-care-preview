"use client";
import Link from "next/link";
import { useState } from "react";

const services = [
  { n: "01", slug: "eye-exam", name: "Comprehensive eye examination", a: "Comprehensive", b: "eye examination", line: "Computerized examination — vision, eye pressure, retina and front-of-eye check.", img: "/images/trial-lens.png", pos: "center 55%", alt: "Trial lens case and optical instruments" },
  { n: "02", slug: "glaucoma", name: "Glaucoma screening & management", a: "Glaucoma", b: "screening & management", line: "Screening, monitoring and a plan if results change.", img: "/images/trial-lens.png", pos: "top center", alt: "Trial lens case and optical instruments" },
  { n: "03", slug: "diagnostics", name: "Diagnostic imaging", a: "Diagnostic", b: "imaging", line: "In-clinic retina and pressure diagnostics.", img: "/images/lens-prism.png", pos: "center", alt: "Glass lens and prism" },
  { n: "04", slug: "contact-lenses", name: "Contact lenses", a: "Contact", b: "lenses", line: "Fitting, trial and cosmetic lenses.", img: "/images/lens-prism.png", pos: "30% 50%", alt: "Glass lens and prism" },
  { n: "05", slug: "dispensing", name: "Optical dispensing", a: "Optical", b: "dispensing", line: "Frames, lenses, fitting and follow-up.", img: "/images/frames-stack.png", pos: "center", alt: "Red, tortoise and amber eyeglass frames" },
];

export function ServicesTabs() {
  const [active, setActive] = useState<number | null>(0);
  return (
    <section className="wrap section svc-tabs-section" aria-label="Services">
      <div className="svc-head"><h2>Services</h2></div>

      <div className="svc-deck">
        {services.map((s, i) => {
          const open = i === active;
          return (
            open ? (
            <article key={s.slug} className="svc-tab active" onMouseEnter={() => setActive(i)}>
              {open ? (
                <>
                  <img src={s.img} alt={s.alt} style={{ objectPosition: s.pos }} />
                  <div className="svc-shade" />
                  <div className="svc-active-copy">
                    <h3>{s.a} <span>{s.b}</span></h3>
                    <p>{s.line}</p>
                  </div>
                  <Link className="svc-book" href={`/book?service=${s.slug}`} aria-label={`Book this: ${s.name}`}>Book this <span aria-hidden="true">↗</span></Link>
                </>
              ) : null}
            </article>
            ) : (
            <button
              type="button"
              key={s.slug}
              className="svc-tab"
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-expanded={false}
              aria-label={`Show ${s.name}`}
            >
              <span className="svc-vertical" aria-hidden="true">{s.name}</span>
            </button>
            )
          );
        })}
      </div>

      <div className="svc-accordion">
        {services.map((s, i) => {
          const open = i === active;
          return (
            <div key={s.slug} className={`svc-acc-item${open ? " active" : ""}`}>
              <button type="button" className="svc-acc-row" onClick={() => setActive(open ? null : i)} aria-expanded={open} aria-controls={`svc-acc-panel-${s.slug}`}>
                <span className="svc-acc-name">{s.name}</span>
                <span className="svc-acc-plus" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
              </button>
              {open && (
                <article className="svc-acc-card" id={`svc-acc-panel-${s.slug}`} role="region" aria-label={s.name}>
                  <img src={s.img} alt={s.alt} style={{ objectPosition: s.pos }} />
                  <div className="svc-shade" />
                  <div className="svc-active-copy">
                    <h3>{s.a} <span>{s.b}</span></h3>
                    <p>{s.line}</p>
                  </div>
                  <Link className="svc-book" href={`/book?service=${s.slug}`} aria-label={`Book this: ${s.name}`}>Book this <span aria-hidden="true">↗</span></Link>
                </article>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
