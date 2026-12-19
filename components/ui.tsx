"use client";
import Link from "next/link";import {useEffect,useRef,useState} from "react";import {site,reviews,wa} from "../src/content/site";
export const WAIcon=()=>(<svg viewBox="0 0 24 24" aria-hidden="true" className="waicon"><path fill="#fff" d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.4 0 0 5.4 0 12c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.6A12 12 0 0 0 12 24c6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.5zM12 21.8c-1.8 0-3.6-.5-5.2-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm5.4-7.3c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.2-.8.9-1 1.1-.2.2-.4.2-.6.1-.3-.1-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.7-1.5-.9-2.1-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.8 4.3 2.8 1.2 3.3 1 3.9.9.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.2-.6-.4z"/></svg>);
export const Arrow=()=>(<span className="disc">↗</span>);
const nav=[["Home","/"],["Services","/services"],["Frames & Lenses","/frames-lenses"],["About","/about"],["Reviews","/reviews"],["Contact","/contact"]];
const sheetNav=[["Home","/"],["Services","/services"],["Frames & Lenses","/frames-lenses"],["About","/about"],["Reviews","/reviews"],["Book","/book"],["Contact","/contact"]];
export function Header(){const[open,setOpen]=useState(false);
useEffect(()=>{document.body.style.overflow=open?"hidden":"";return()=>{document.body.style.overflow=""}},[open]);
return(<>
<header className="header"><Link href="/" className="logo">PRISTINE <small>Eye Care</small></Link>
<nav className="pillnav">{nav.map(([n,h])=><Link key={h} href={h}>{n}</Link>)}</nav>
<div className="headright"><a className="phone" href={`tel:+${site.phone.intl}`}>{site.phone.value}</a><Link className="btn black" href="/book">Book a sight check <Arrow/></Link></div>
<button className="menu" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(true)}>☰</button></header>
{open&&<div className="sheet" role="dialog" aria-modal="true" aria-label="Menu">
<div className="sheet-top"><Link href="/" className="logo" onClick={()=>setOpen(false)}>PRISTINE <small>Eye Care</small></Link>
<button className="sheet-close" onClick={()=>setOpen(false)} aria-label="Close">Close ×</button></div>
<nav className="sheet-links">{sheetNav.map(([n,h])=><Link key={h} href={h} onClick={()=>setOpen(false)}>{n}</Link>)}</nav>
<div className="sheet-foot">
<a href={`tel:+${site.phone.intl}`}>{site.phone.value}</a>
<a href={`mailto:${site.email.value}`}>{site.email.value}</a>
<a href="https://instagram.com/pristine_eyecare" target="_blank">{site.instagram.value}</a>
</div></div>}
</>)}
const PhoneIcon=()=>(<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>);
const IgIcon=()=>(<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>);
export function Footer(){return(<footer className="footer">
<div className="monument">
<img src="/images/footer-terrain.png" alt="" style={{objectPosition:"center bottom"}}/>
<div className="wrap foot-overlay">
<div className="foot-sides">
<div className="foot-left">
<a href={site.mapUrl} target="_blank" className="foot-addr"><strong>{site.address.value}</strong></a>
<p className="foot-hrs">{site.hours.value}</p>
</div>
<div className="foot-right">
<Link href="/book" className="foot-cta">Book a sight check ↗</Link>
<div className="foot-icons">
<a href={`tel:+${site.phone.intl}`} aria-label={`Call ${site.phone.value}`}><PhoneIcon/></a>
<a href="https://instagram.com/pristine_eyecare" target="_blank" aria-label={`Instagram ${site.instagram.value}`}><IgIcon/></a>
</div>
</div>
</div>
<div className="foot-brand"><h2>PRISTINE</h2><p>Prime sight. Your style.</p></div>
<div className="foot-legal"><span>© 2026 Pristine Eye Care</span><span>{site.email.value}</span></div>
</div>
</div></footer>)}
export function ReviewCards({limit=4}:{limit?:number}){const ref=useRef<HTMLDivElement>(null);const paused=useRef(false);
useEffect(()=>{const el=ref.current;if(!el)return;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
const id=setInterval(()=>{if(paused.current||document.hidden)return;const card=el.querySelector(".review") as HTMLElement|null;if(!card)return;const step=card.offsetWidth+16;const max=el.scrollWidth-el.clientWidth;if(el.scrollLeft>=max-8){el.scrollTo({left:0,behavior:"smooth"})}else{el.scrollBy({left:step,behavior:"smooth"})}},3600);return()=>clearInterval(id)},[]);
const pause=()=>{paused.current=true};const resume=()=>{paused.current=false};
return(<div className="reviews" ref={ref} onMouseEnter={pause} onMouseLeave={resume} onTouchStart={pause} onTouchEnd={resume} onFocus={pause} onBlur={resume} aria-label="Patient reviews, auto-scrolling">{reviews.items.filter(r=>r.confirmed).slice(0,limit).map(r=>(<article key={r.name} className="review"><div className="stars">★★★★★</div><p>“{r.quote}”</p><div className="revwho"><span className="avatar">{r.initial}</span><div><strong>{r.name}</strong><small>{r.relativeDate}</small></div><span className="gpill">Google review</span></div></article>))}</div>)}
export function ReviewsShelf(){if(!reviews.ratingConfirmed)return null;return(
<div className="rev-shelf">
<div className="rev-rating"><strong>4.9</strong><div className="stars">★★★★★</div><p>~269 Google reviews</p><a href={reviews.sourceUrl} target="_blank">Open Google profile ↗</a></div>
<ReviewCards/>
</div>)}
export function VisitBento(){return(<section className="wrap section"><h2 className="h2">Find us on <span className="faded">Timothy Lane.</span></h2><div className="visit">
<a className="card big" href={site.mapUrl} target="_blank"><span>Address</span><strong>{site.address.value}</strong><em>Open map ↗</em></a>
<Link className="card redcard" href="/book"><strong>Book a sight check</strong><Arrow/></Link>
</div></section>)}
export const askFrames=wa("Hello Pristine Eye Care. I'd like to ask about frames.");
