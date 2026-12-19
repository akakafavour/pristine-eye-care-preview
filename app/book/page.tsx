"use client";
import {Suspense,useMemo,useState} from "react";import {useSearchParams} from "next/navigation";
import {services,site,wa} from "../../src/content/site";import {WAIcon,VisitBento} from "../../components/ui";
function hoursFor(d:Date){const day=d.getDay();if(day===0)return[12,13,14,15];if(day===6)return[7,8,9,10,11,12,13,14,15,16];return[7,8,9,10,11,12,13,14,15,16,17]}
const fmtH=(h:number)=>h===12?"12:00 PM":h>12?`${h-12}:00 PM`:`${h}:00 AM`;
function Inner(){const sp=useSearchParams();const[service,setService]=useState(sp.get("service")||"");const[date,setDate]=useState<Date|null>(null);const[time,setTime]=useState("");const[name,setName]=useState("");const[state,setState]=useState("closed");const[copied,setCopied]=useState(false);
const days=useMemo(()=>{const a:Date[]=[];const t=new Date();t.setHours(0,0,0,0);for(let i=0;i<21;i++){const d=new Date(t);d.setDate(t.getDate()+i);a.push(d)}return a},[]);
const svc=services.find(s=>s.slug===service);const ready=!!(service&&date&&time);
const dateStr=date?date.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"}):"—";
const msg=`Hello Pristine Eye Care. I'd like to book a sight check.\nService: ${svc?.name||""}\nDay: ${dateStr}\nTime: ${time}${name?`\nName: ${name}`:""}\nLocation: Plot 12 Timothy Lane, Rumuola`;
const send=()=>{setState("opening");window.open(wa(msg),"_blank");setTimeout(()=>setState("fallback"),1200)};
return(<><section className="wrap pagehero"><h1 className="display">Book a sight check.</h1><p>Appointments at Plot 12 Timothy Lane, Rumuola. Open 7am weekdays; Sundays 12–4.</p></section>
<section className="wrap section book-sec"><div className="book-card">
<div className="book-summary">
<div className="logo"><span className="logoeye">◉</span> PRISTINE <small>Eye Care</small></div>
<p className="book-tag">Prime sight. Your style.</p>
<div className="book-meta">
<div><span>Hours</span><strong>{site.hours.value}</strong></div>
<div><span>Address</span><strong>{site.address.value}</strong></div>
<div><span>Phone</span><a href={`tel:+${site.phone.intl}`}><strong>{site.phone.value}</strong></a></div>
<div><span>Instagram</span><a href="https://instagram.com/pristine_eyecare" target="_blank"><strong>{site.instagram.value}</strong></a></div>
</div></div>
<div className="book-form">
<div className="label">Service</div><div className="chips">{services.map(s=>(<button key={s.slug} className={`chip ${service===s.slug?"active":""}`} onClick={()=>{setService(s.slug);setState("serviceSelected")}}>{s.name}</button>))}</div>
<div className="label">Day</div><div className="cal">{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d=><div key={d} className="dow">{d}</div>)}
{Array.from({length:(days[0].getDay()+6)%7}).map((_,i)=><span key={i}/>)}
{days.map(d=>(<button key={d.toISOString()} className={date?.toDateString()===d.toDateString()?"active":""} onClick={()=>{setDate(d);setTime("");setState("dateSelected")}}>{d.getDate()}<br/><small>{d.toLocaleDateString("en-GB",{month:"short"})}</small></button>))}</div>
<div className="label">Time</div><div className="chips">{date?hoursFor(date).map(h=>(<button key={h} className={`chip ${time===fmtH(h)?"active":""}`} onClick={()=>{setTime(fmtH(h));setState("ready")}}>{fmtH(h)}</button>)):<span style={{fontWeight:700,color:"#8C8880"}}>—</span>}</div>
<div className="label">Name</div><input className="book-name" value={name} onChange={e=>setName(e.target.value)} placeholder="Name"/>
</div>
<aside className="ticket"><h3>Your appointment</h3>
<div className="trow"><span>Service</span><strong>{svc?.name||"—"}</strong></div>
<div className="trow"><span>Day</span><strong>{dateStr}</strong></div>
<div className="trow"><span>Time</span><strong>{time||"—"}</strong></div>
<div className="trow"><span>Name</span><strong>{name||"—"}</strong></div>
<button className="btn" disabled={!ready} onClick={send}><WAIcon/> Send on WhatsApp</button>
<div className="fallback"><a href={`tel:+${site.phone.intl}`}>Call {site.phone.value}</a><button onClick={()=>{navigator.clipboard?.writeText(msg);setCopied(true)}}>{copied?"Copied":"Copy message"}</button></div>
</aside></div></section><VisitBento/></>)}
export default function Page(){return(<Suspense><Inner/></Suspense>)}
