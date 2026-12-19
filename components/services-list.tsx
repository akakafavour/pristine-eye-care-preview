"use client";
import Link from "next/link";
import { useState } from "react";
import { services } from "../src/content/site";
const imgs: Record<string, { src: string; pos: string; alt: string }> = {
  "eye-exam": { src: "/images/trial-lens.png", pos: "center 55%", alt: "Trial lens case and optical instruments" },
  glaucoma: { src: "/images/trial-lens.png", pos: "top center", alt: "Trial lens case and optical instruments" },
  diagnostics: { src: "/images/lens-prism.png", pos: "center", alt: "Glass lens and prism" },
  "contact-lenses": { src: "/images/lens-prism.png", pos: "30% 50%", alt: "Glass lens and prism" },
  dispensing: { src: "/images/frames-stack.png", pos: "center", alt: "Red, tortoise and amber eyeglass frames" },
};
export function ServicesList() {
  const [active, setActive] = useState(0);
  const s = services[active]; const im = imgs[s.slug];
  return (
    <div className="svc-split">
      <div className="svc-list">
        {services.map((sv, i) => (
          <div key={sv.slug} className={`svc-row${i === active ? " active" : ""}`} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}>
            <div className="svc-row-main">
              <h3>{sv.name}</h3>
              <p>{sv.line}</p>
              <div className="svc-row-img"><img src={imgs[sv.slug].src} alt={imgs[sv.slug].alt} style={{ objectPosition: imgs[sv.slug].pos }} /></div>
            </div>
            <span className="svc-row-chev" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg></span><Link className="svc-row-book" href={`/book?service=${sv.slug}`} aria-label={`Book this: ${sv.name}`}>Book this <span aria-hidden="true">→</span></Link>
          </div>
        ))}
      </div>
      <div className="svc-preview" aria-hidden="true">
        <img key={s.slug} src={im.src} alt="" style={{ objectPosition: im.pos }} />
        <span className="svc-preview-name">{s.name}</span>
      </div>
    </div>
  );
}
