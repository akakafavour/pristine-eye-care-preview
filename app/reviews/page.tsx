import Link from "next/link";import {Arrow,ReviewsShelf,Stars} from "../../components/ui";import {reviews,about} from "../../src/content/site";
export default function Page(){const items=reviews.items.filter(r=>r.confirmed);return(<><section className="wrap pagehero paperbg"><h1 className="display">4.9 <span aria-hidden="true">★</span> from<span className="red">~269 Google reviews.</span></h1></section>
<section className="wrap section paperbg"><ReviewsShelf/></section>
<section className="wrap section"><h2 className="sr-only">More patient reviews</h2><div className="bento rev-bento">
<article className="card svc wide review-big"><Stars/><p>“{items[1].quote}”</p><div className="revwho"><span className="avatar" aria-hidden="true">{items[1].initial}</span><div><strong>{items[1].name}</strong><small>{items[1].relativeDate}</small></div></div></article>
<div className="card svc span5 inkcard poster"><h3>PLEA Foundation</h3><p>{about.plea.value}</p></div>
<article className="card svc span5 review-cream"><Stars/><p>“{items[0].quote}”</p><div className="revwho"><span className="avatar" aria-hidden="true">{items[0].initial}</span><div><strong>{items[0].name}</strong><small>{items[0].relativeDate}</small></div></div></article>
<Link className="card svc wide redcard visit-book" href="/book"><strong>Book a sight check</strong><Arrow/></Link></div>
</section></>)}
