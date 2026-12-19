import Link from "next/link";import {ReviewCards,ReviewsShelf} from "../../components/ui";import {reviews,about} from "../../src/content/site";
export default function Page(){const items=reviews.items.filter(r=>r.confirmed);return(<><section className="wrap pagehero paperbg"><h1 className="display">4.9 ★ from<span className="red">~269 Google reviews.</span></h1><p>Real reviews from Pristine Eye Care patients on Google.</p></section>
<section className="wrap section paperbg"><ReviewsShelf/></section>
<section className="wrap section"><div className="bento rev-bento">
<article className="card svc wide review-big"><div className="stars">★★★★★</div><p>“{items[1].quote}”</p><div className="revwho"><span className="avatar">{items[1].initial}</span><div><strong>{items[1].name}</strong><small>{items[1].relativeDate}</small></div><span className="gpill">Google review</span></div></article>
<div className="card svc sq inkcard"><h3>PLEA Foundation</h3><p>{about.plea.value}</p></div>
<article className="card svc sq review-cream"><div className="stars">★★★★★</div><p>“{items[0].quote}”</p><div className="revwho"><span className="avatar">{items[0].initial}</span><div><strong>{items[0].name}</strong><small>{items[0].relativeDate}</small></div><span className="gpill">Google review</span></div></article>
</div>
<div className="ctas" style={{marginTop:40}}><Link className="btn black" href="/book">Book a sight check</Link></div></section></>)}
