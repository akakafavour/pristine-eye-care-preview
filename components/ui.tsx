"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site, reviews, wa } from "../src/content/site";

export const WAIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="waicon"><path fill="#fff" d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.4 0 0 5.4 0 12c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.6A12 12 0 0 0 12 24c6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.5zM12 21.8c-1.8 0-3.6-.5-5.2-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm5.4-7.3c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.2-.8.9-1 1.1-.2.2-.4.2-.6.1-.3-.1-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.7-1.5-.9-2.1-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.8 4.3 2.8 1.2 3.3 1 3.9.9.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.2-.6-.4z"/></svg>
);
export const Arrow = () => (<span className="disc" aria-hidden="true">↗</span>);
export const Stars = () => (
  <div className="stars"><span aria-hidden="true">★★★★★</span><span className="sr-only">Rated 5 out of 5</span></div>
);

const nav = [["Home","/"],["Services","/services"],["Frames & Lenses","/frames-lenses"],["About","/about"],["Reviews","/reviews"],["Contact","/contact"]];
const sheetNav = [["Home","/"],["Services","/services"],["Frames & Lenses","/frames-lenses"],["About","/about"],["Reviews","/reviews"],["Book","/book"],["Contact","/contact"]];

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="logo" onClick={onClick} aria-label="Pristine Eye Care — home">
      <span className="logoeye" aria-hidden="true">◉</span> PRISTINE <small>Eye Care</small>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeRef.current?.focus();
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const close = () => { setOpen(false); menuRef.current?.focus(); };

  const onSheetKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key !== "Tab" || !sheetRef.current) return;
    const focusables = sheetRef.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled])");
    if (!focusables.length) return;
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  return (<>
    <header className="header">
      <Logo />
      <nav className="pillnav" aria-label="Primary">
        {nav.map(([n, h]) => (
          <Link key={h} href={h} aria-current={pathname === h ? "page" : undefined}>{n}</Link>
        ))}
      </nav>
      <div className="headright">
        <a className="phone" href={`tel:+${site.phone.intl}`} aria-label={`Call Pristine Eye Care on ${site.phone.value}`}>{site.phone.value}</a>
        <Link className="btn black" href="/book">Book a sight check <Arrow /></Link>
      </div>
      <button ref={menuRef} type="button" className="menu" aria-label="Open menu" aria-expanded={open} aria-controls="menu-sheet" onClick={() => setOpen(true)}>
        <span aria-hidden="true">☰</span>
      </button>
    </header>
    {open && (
      <div ref={sheetRef} id="menu-sheet" className="sheet" role="dialog" aria-modal="true" aria-label="Menu" onKeyDown={onSheetKey}>
        <div className="sheet-top">
          <Logo onClick={() => setOpen(false)} />
          <button ref={closeRef} type="button" className="sheet-close" onClick={close}>Close <span aria-hidden="true">×</span></button>
        </div>
        <nav className="sheet-links" aria-label="Menu">
          {sheetNav.map(([n, h]) => (
            <Link key={h} href={h} onClick={() => setOpen(false)} aria-current={pathname === h ? "page" : undefined}>{n}</Link>
          ))}
        </nav>
        <div className="sheet-foot">
          <a href={`tel:+${site.phone.intl}`}>{site.phone.value}</a>
          <a href={`mailto:${site.email.value}`}>{site.email.value}</a>
          <a href="https://instagram.com/pristine_eyecare" target="_blank" rel="noopener noreferrer">{site.instagram.value}<span className="sr-only"> (opens in new tab)</span></a>
        </div>
      </div>
    )}
  </>);
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footblocks">
        <a href={site.mapUrl} target="_blank" rel="noopener noreferrer"><span>Address</span><strong>{site.address.value}</strong><span className="sr-only">(opens in new tab)</span></a>
        <a href={`tel:+${site.phone.intl}`}><span>Phone</span><strong>{site.phone.value}</strong></a>
        <div><span>Hours</span><strong>{site.hours.value}</strong></div>
        <a href="https://instagram.com/pristine_eyecare" target="_blank" rel="noopener noreferrer"><span>Instagram</span><strong>{site.instagram.value}</strong><span className="sr-only">(opens in new tab)</span></a>
        <nav className="footnav" aria-label="Footer"><span>Pages</span>{nav.map(([n, h]) => <Link key={h} href={h}>{n}</Link>)}</nav>
        <Link href="/book" className="footbook"><span>Book</span><strong>Book a sight check <span aria-hidden="true">↗</span></strong></Link>
      </div>
      <div className="monument">
        <img src="/images/footer-terrain.png" alt="" loading="lazy" decoding="async" style={{ objectPosition: "center bottom" }} />
        <p className="monument-word" aria-hidden="true">PRISTINE</p>
        <p>Prime sight. Your style.</p>
      </div>
      <div className="wrap legal"><span>© 2026 Pristine Eye Care</span><a href={`mailto:${site.email.value}`}>{site.email.value}</a></div>
    </footer>
  );
}

export function ReviewCards({ limit = 4 }: { limit?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const hoverPaused = useRef(false);
  const focusPaused = useRef(false);
  const touchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchPaused = useRef(false);
  const [manualPaused, setManualPaused] = useState(false);
  const manualRef = useRef(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    if (mq.matches) return;
    const el = ref.current; if (!el) return;
    const id = setInterval(() => {
      if (manualRef.current || hoverPaused.current || focusPaused.current || touchPaused.current || document.hidden) return;
      const card = el.querySelector(".review") as HTMLElement | null; if (!card) return;
      const step = card.offsetWidth + 16;
      const max = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft >= max - 8) el.scrollTo({ left: 0, behavior: "smooth" });
      else el.scrollBy({ left: step, behavior: "smooth" });
    }, 3600);
    return () => clearInterval(id);
  }, []);

  const toggleManual = () => {
    manualRef.current = !manualRef.current;
    setManualPaused(manualRef.current);
  };

  return (
    <div className="rev-wrap">
      {!reducedMotion && (
        <button type="button" className="rev-pause" onClick={toggleManual} aria-pressed={manualPaused}>
          {manualPaused ? "Play review auto-scroll" : "Pause review auto-scroll"}
        </button>
      )}
      <div
        className="reviews" ref={ref} tabIndex={0} role="region" aria-roledescription="carousel"
        aria-label="Patient reviews. Scroll horizontally to read more."
        onMouseEnter={() => { hoverPaused.current = true; }}
        onMouseLeave={() => { hoverPaused.current = false; }}
        onTouchStart={() => { touchPaused.current = true; if (touchTimer.current) clearTimeout(touchTimer.current); }}
        onTouchEnd={() => { touchTimer.current = setTimeout(() => { touchPaused.current = false; }, 4000); }}
        onFocus={() => { focusPaused.current = true; }}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) focusPaused.current = false; }}
      >
        {reviews.items.filter(r => r.confirmed).slice(0, limit).map(r => (
          <article key={r.name} className="review">
            <Stars />
            <p>“{r.quote}”</p>
            <div className="revwho">
              <span className="avatar" aria-hidden="true">{r.initial}</span>
              <div><strong>{r.name}</strong><small>{r.relativeDate}</small></div>
              
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function ReviewsShelf() {
  if (!reviews.ratingConfirmed) return null;
  return (
    <div className="rev-shelf">
      <div className="rev-rating">
        <strong>4.9</strong>
        <Stars />
        <p>~269 Google reviews</p>
        <a href={reviews.sourceUrl} target="_blank" rel="noopener noreferrer">Open Google profile <span aria-hidden="true">↗</span><span className="sr-only"> (opens in new tab)</span></a>
      </div>
      <ReviewCards />
    </div>
  );
}

export function VisitBento() {
  return (
    <section className="wrap section">
      <h2 className="h2">Find us on <span className="faded">Timothy Lane.</span></h2>
      <div className="visit">
        <a className="card big" href={site.mapUrl} target="_blank" rel="noopener noreferrer"><span>Address</span><strong>{site.address.value}</strong><em>Open map <span aria-hidden="true">↗</span></em><span className="sr-only">(opens in new tab)</span></a>
        <a className="card" href={`tel:+${site.phone.intl}`}><span>Phone</span><strong>{site.phone.value}</strong></a>
        <a className="card" href={`mailto:${site.email.value}`}><span>Email</span><strong>{site.email.value}</strong></a>
        <a className="card" href="https://instagram.com/pristine_eyecare" target="_blank" rel="noopener noreferrer"><span>Instagram</span><strong>{site.instagram.value}</strong><span className="sr-only">(opens in new tab)</span></a>
        <div className="card"><span>Hours</span><strong>{site.hours.value}</strong></div>
        <Link className="card redcard visit-book" href="/book"><strong>Book a sight check</strong><Arrow /></Link>
      </div>
    </section>
  );
}

export const askFrames = wa("Hello Pristine Eye Care. I'd like to ask about frames.");
