import Link from "next/link";import {ServicesList} from "../../components/services-list";import {about} from "../../src/content/site";
export default function Page(){return(<><section className="wrap pagehero"><h1 className="display">One visit.<span className="red">The whole eye.</span></h1></section>
<section className="wrap section svc-page"><ServicesList/></section>
<section className="wrap section"><div className="bento">
<div className="card svc half imgcard"><img src="/images/lens-prism.png" alt="Glass lens and prism" loading="lazy" decoding="async" style={{objectPosition:"center"}}/><h3>Diagnostics</h3><p>In-clinic retina and pressure diagnostics.</p><Link className="svc-row-book" href="/book?service=diagnostics">Book this <span aria-hidden="true">→</span></Link></div>
<div className="card svc half inkcard poster"><h3>PLEA Foundation</h3><p>{about.plea.value}</p></div>
<div className="card svc half imgcard"><img src="/images/trial-lens.png" alt="Trial lens case and optical instruments" loading="lazy" decoding="async" style={{objectPosition:"center 55%"}}/><h3>Equipment</h3><p>Trial lenses and in-clinic optical instruments.</p></div>
<div className="card svc half imgcard"><img src="/images/frames-stack.png" alt="Red, tortoise and amber eyeglass frames" loading="lazy" decoding="async" style={{objectPosition:"center"}}/><h3>Frames</h3><p>Frames changed often, from quiet classics to statement pairs.</p><Link className="svc-row-book" href="/frames-lenses">See frames <span aria-hidden="true">→</span></Link></div>
</div></section></>)}
