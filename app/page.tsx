import Link from "next/link";import {ReviewsShelf,VisitBento,Arrow} from "../components/ui";import {reviews} from "../src/content/site";import {ServicesTabs} from "../components/services-tabs";import {Reveal} from "../components/reveal";
const gallery=[
{src:"/images/store-wall.png",pos:"center",alt:"Eyeglass frames arranged on display shelves",cap:"Frame wall",cls:"g-tall"},
{src:"/images/lens-prism.png",pos:"center",alt:"Glass lens and prism",cap:"Diagnostics",cls:"g-mid"},
{src:"/images/trial-lens.png",pos:"center 55%",alt:"Trial lens case and optical instruments",cap:"Clinic",cls:"g-short"},
{src:"/images/frames-stack.png",pos:"center",alt:"Red, tortoise and amber eyeglass frames",cap:"Frames",cls:"g-tall2"}];
export default function Home(){return(<>
<section className="wrap hero"><div>
<h1 className="display hero-title reveal"><span className="hero-line">SEE CLEARLY.</span><span className="hero-line red">LOOK LIKE <span className="hero-you">YOU.</span></span></h1>
<p className="reveal d2">Comprehensive eye exams, glaucoma screening, contact lens fitting and a frame wall worth the trip. Plot 12 Timothy Lane, Rumuola, Port Harcourt. Open 7am weekdays and Sundays 12–4.</p>
<div className="ctas reveal d3"><Link className="btn black" href="/book">Book a sight check <Arrow/></Link><Link className="btn light" href="/frames-lenses">See frames</Link></div>
{reviews.ratingConfirmed&&<div className="proof"><span>4.9 <span aria-hidden="true">★</span> · ~269 Google reviews</span><span>Open Sundays 12–4</span><span>From 7am weekdays</span></div>}
</div><div className="heroimg hero-stack"><img src="/images/frames-stack.png" alt="Red, tortoise and amber eyeglass frames" fetchPriority="high" style={{objectPosition:"center"}}/><a className="hero-phone" href="tel:+2348089442646" aria-label="Call Pristine Eye Care on 0808 944 2646">0808 944 2646</a></div></section>

<section className="wrap section gallery-sec"><h2 className="h2">A wall, <span className="faded">not a shelf.</span></h2>
<div className="gallery">{gallery.map((g,i)=>(<Reveal key={g.cap} className={`gcard ${g.cls}`} delay={i*60}><figure><img src={g.src} alt={g.alt} loading="lazy" decoding="async" style={{objectPosition:g.pos}}/><figcaption>{g.cap}</figcaption></figure></Reveal>))}</div></section>

<ServicesTabs/>

<section className="wrap section"><p className="statement">Pristine checks eyes properly, <span className="faded">even outside regular hours.</span> From 7am on weekdays. Open Sundays 12–4. 4.9 stars across ~269 Google reviews. And the clinic behind <span className="faded">PLEA Foundation’s World Sight Day outreach.</span></p>
<div className="stats"><div className="stat"><strong>4.9 <span aria-hidden="true">★</span></strong>Google rating</div><div className="stat"><strong>~269</strong>reviews</div><div className="stat"><strong>7am</strong>weekdays</div><div className="stat"><strong>Sun 12–4</strong>open Sundays</div></div></section>

<section className="wrap section paperbg"><h2 className="h2">What patients <span className="faded">say</span></h2><ReviewsShelf/></section>
<VisitBento/></>)}
