"use client";
import {useState} from "react";import {site,wa} from "../../src/content/site";import {WAIcon} from "../../components/ui";
const interests=["Eye exam","Glaucoma","Contact lenses","Frames & lenses","Diagnostics","Other"];
export default function Page(){const[interest,setInterest]=useState("");const[name,setName]=useState("");const[phone,setPhone]=useState("");const[email,setEmail]=useState("");const[message,setMessage]=useState("");const[copied,setCopied]=useState(false);
const ready=!!(interest&&name&&(phone||email)&&message);
const msg=`Hello Pristine Eye Care.\nName: ${name}${phone?`\nPhone: ${phone}`:""}${email?`\nEmail: ${email}`:""}\nInterest: ${interest}\nMessage: ${message}`;
return(<><section className="wrap pagehero contact-hero paperbg"><h1 className="display contact-title">Every visit starts with a <span className="red-inline">question.</span></h1><p>Plot 12 Timothy Lane, Rumuola, Port Harcourt.</p></section>
<section className="wrap section contact-sec">
<div className="chips contact-chips">{interests.map(i=>(<button key={i} className={`chip ${interest===i?"active":""}`} onClick={()=>setInterest(i)}>{i}</button>))}</div>
<div className="contact-grid">
<label className="u-field"><span>Name</span><input placeholder="Name" value={name} onChange={e=>setName(e.target.value)}/></label>
<label className="u-field"><span>Phone</span><input placeholder="Phone" value={phone} onChange={e=>setPhone(e.target.value)}/></label>
<label className="u-field u-wide"><span>Email</span><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/></label>
<label className="u-field u-wide"><span>Message</span><textarea placeholder="Message" rows={3} value={message} onChange={e=>setMessage(e.target.value)}/></label>
</div>
<div className="ctas contact-send">
<button className="btn red send-dot" disabled={!ready} onClick={()=>window.open(wa(msg),"_blank")}><span className="send-disc" aria-hidden="true">↗</span> Send message</button>
<a className="btn light" href={`mailto:${site.email.value}?subject=${encodeURIComponent("Pristine Eye Care — "+interest)}&body=${encodeURIComponent(msg)}`}>Send by email</a>
<button className="btn light" onClick={()=>{navigator.clipboard?.writeText(msg);setCopied(true)}}>{copied?"Copied":"Copy message"}</button>
<a className="btn black" href={`tel:+${site.phone.intl}`}>Call {site.phone.value}</a>
</div></section>
<section className="wrap section"><div className="contact-rows">
<a href={site.mapUrl} target="_blank"><span>Address</span><strong>{site.address.value}</strong><em>Open map ↗</em></a>
<a href={`tel:+${site.phone.intl}`}><span>Phone</span><strong>{site.phone.value}</strong></a>
<a href={`mailto:${site.email.value}`}><span>Email</span><strong>{site.email.value}</strong></a>
<a href="https://instagram.com/pristine_eyecare" target="_blank"><span>Instagram</span><strong>{site.instagram.value}</strong></a>
<div><span>Hours</span><strong>{site.hours.value}</strong></div>
<div className="sundays"><strong>Open Sundays. Yes, really.</strong></div>
</div></section></>)}
