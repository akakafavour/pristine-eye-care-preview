import Link from "next/link";import {about,reviews} from "../../src/content/site";import {Arrow} from "../../components/ui";
export default function Page(){return(<><section className="wrap pagehero"><h1 className="display">Prime sight<span className="red">&amp; style.</span></h1></section>
<section className="wrap"><div className="about-photos">
<div className="heroimg about-photo"><img src="/images/store-wall.png" alt="Eyeglass frames arranged on display shelves" loading="lazy" decoding="async" style={{objectPosition:"center"}}/></div>
<div className="heroimg about-photo"><img src="/images/trial-lens.png" alt="Trial lens case and optical instruments" loading="lazy" decoding="async" style={{objectPosition:"center 55%"}}/></div>
</div></section>
<section className="wrap section paperbg"><p className="statement about-statement">Pristine checks eyes properly <span className="inline-disc" aria-hidden="true">◉</span> <span className="faded">even outside regular hours.</span> From 7am on weekdays. Open Sundays 12–4.</p>
<div className="ctas" style={{justifyContent:"center"}}><Link className="btn black" href="/book">Book a sight check <Arrow/></Link></div>
{reviews.ratingConfirmed&&<div className="stats"><div className="stat"><strong>4.9 <span aria-hidden="true">★</span></strong>Google rating</div><div className="stat"><strong>~269</strong>reviews</div><div className="stat"><strong>7am</strong>weekdays</div><div className="stat"><strong>Sun 12–4</strong>open Sundays</div></div>}
</section>
<section className="wrap section"><h2 className="sr-only">About the clinic</h2><div className="bento">
<div className="card svc half"><h3>On Timothy Lane</h3><p>Plot 12 Timothy Lane, Rumuola, Port Harcourt. Open 7am weekdays and Sundays 12–4.</p></div>
<div className="card svc half"><h3>The clinic</h3><p>Computerized eye examinations, diagnostics and optical dispensing under one roof. Paediatric patients welcome.</p></div>
<div className="card svc half paperbg poster"><h3>PLEA Foundation</h3><p>{about.plea.value}</p></div>
<div className="card svc half imgcard"><img src="/images/trial-lens.png" alt="" loading="lazy" decoding="async" style={{objectPosition:"center 55%"}}/><h3>Equipment</h3><p>Trial lenses and in-clinic optical instruments.</p></div>
</div></section></>)}
