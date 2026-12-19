"use client";
import Link from "next/link";
import { useState } from "react";

const services = [
  { n: "01", slug: "eye-exam", name: "Comprehensive eye examination", a: "Comprehensive", b: "eye examination", line: "Vision, eye pressure, retina and front-of-eye check.", img: "/images/trial-lens.png", pos: "center 55%", alt: "Trial lens case and optical instruments" },
  { n: "02", slug: "glaucoma", name: "Glaucoma screening & management", a: "Glaucoma", b: "screening & management", line: "Screening, monitoring and a plan if results change.", img: "/images/trial-lens.png", pos: "top center", alt: "Trial lens case and optical instruments" },
  { n: "03", slug: "diagnostics", name: "Diagnostic imaging", a: "Diagnostic", b: "imaging", line: "In-clinic retina and pressure diagnostics.", img: "/images/lens-prism.png", pos: "center", alt: "Glass lens and prism" },
  { n: "04", slug: "contact-lenses", name: "Contact lenses", a: "Contact", b: "lenses", line: "Fitting, trial and cosmetic lenses.", img: "/images/lens-prism.png", pos: "30% 50%", alt: "Glass lens and prism" },
  { n: "05", slug: "dispensing", name: "Optical dispensing", a: "Optical", b: "dispensing", line: "Frames, lenses, fitting and follow-up.", img: "/images/frames-stack.png", pos: "center", alt: "Red, tortoise and amber eyeglass frames" },
];

export function ServicesTabs() {
  const [active, setActive] = useState(0);
  return (
    <section className="wrap section svc-tabs-section" aria-label="Services">
      <div className="svc-head"><h2>Services</h2><span>(05)</span></div>

      <div className="svc-deck">
        {services.map((s, i) => {
          const open = i === active;
          return (
            <article
              key={s.slug}
              className={`svc-tab${open ? " active" : ""}`}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              tabIndex={open ? -1 : 0}
              role={open ? undefined : "button"}
              aria-label={open ? undefined : s.name}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActive(i); } }}
            >
              {open ? (
                <>
                  <img src={s.img} alt={s.alt} style={{ objectPosition: s.pos }} />
                  <div className="svc-shade" />
                  <div className="svc-active-copy">
                    <h3>{s.a} <span>{s.b}</span></h3>
                    <p>{s.line}</p>
                  </div>
                  <span className="svc-num svc-num-dark">{s.n}</span>
                  <Link className="svc-book" href={`/book?service=${s.slug}`} aria-label={`Book this: ${s.name}`}>Book this <span aria-hidden="true">↗</span></Link>
                </>
              ) : (
                <>
                  <span className="svc-vertical">{s.name}</span>
                  <span className="svc-num">{s.n}</span>
                </>
              )}
            </article>
          );
        })}
      </div>

      <div className="svc-accordion">
        {services.map((s, i) => {
          const open = i === active;
          return (
            <div key={s.slug} className={`svc-acc-item${open ? " active" : ""}`}>
              <button type="button" className="svc-acc-row" onClick={() => setActive(i)} aria-expanded={open}>
                <span className="svc-num">{s.n}</span>
                <span className="svc-acc-name">{s.name}</span>
                <span className="svc-acc-plus" aria-hidden="true">{open ? "−" : "+"}</span>
              </button>
              {open && (
                <article className="svc-acc-card">
                  <img src={s.img} alt={s.alt} style={{ objectPosition: s.pos }} />
                  <div className="svc-shade" />
                  <div className="svc-active-copy">
                    <h3>{s.a} <span>{s.b}</span></h3>
                    <p>{s.line}</p>
                  </div>
                  <span className="svc-num svc-num-dark">{s.n}</span>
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
