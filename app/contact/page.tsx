"use client";
import { useState } from "react";
import { site, wa } from "../../src/content/site";

const interests = ["Eye exam", "Glaucoma", "Contact lenses", "Frames & lenses", "Diagnostics", "Other"];

export default function Page() {
  const [interest, setInterest] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  const ready = !!(interest && name && (phone || email) && message);
  const missing = [
    !interest && "what this is about",
    !name && "your name",
    !(phone || email) && "a phone number or email",
    !message && "a message",
  ].filter(Boolean).join(", ");
  const msg = `Hello Pristine Eye Care.\nName: ${name}${phone ? `\nPhone: ${phone}` : ""}${email ? `\nEmail: ${email}` : ""}\nInterest: ${interest}\nMessage: ${message}`;
  const mailto = `mailto:${site.email.value}?subject=${encodeURIComponent("Pristine Eye Care — " + interest)}&body=${encodeURIComponent(msg)}`;

  const copy = async () => {
    try { await navigator.clipboard.writeText(msg); setCopied(true); setCopyFailed(false); }
    catch { setCopyFailed(true); }
  };

  return (<>
    <section className="wrap pagehero contact-hero paperbg">
      <h1 className="display contact-title">Every visit starts with a <span className="red-inline">question.</span></h1>
      
    </section>
    <section className="wrap section contact-sec">
      <fieldset className="book-fieldset">
        <legend className="label">What is this about?</legend>
        <div className="chips contact-chips">
          {interests.map(i => (
            <button key={i} type="button" className={`chip ${interest === i ? "active" : ""}`}
              aria-pressed={interest === i} onClick={() => setInterest(i)}>{i}</button>
          ))}
        </div>
      </fieldset>
      <div className="contact-grid">
        <label className="u-field"><span>Name</span>
          <input placeholder="Your name" value={name} autoComplete="name" onChange={e => setName(e.target.value)} /></label>
        <label className="u-field"><span>Phone</span>
          <input type="tel" placeholder="Phone number" value={phone} autoComplete="tel" inputMode="tel" onChange={e => setPhone(e.target.value)} /></label>
        <label className="u-field u-wide"><span>Email</span>
          <input type="email" placeholder="Email address" value={email} autoComplete="email" inputMode="email" onChange={e => setEmail(e.target.value)} /></label>
        <label className="u-field u-wide"><span>Message</span>
          <textarea placeholder="How can we help?" rows={3} value={message} onChange={e => setMessage(e.target.value)} /></label>
      </div>
      <p className="form-hint" role="status">
        {ready ? "Ready — send on WhatsApp or by email." : `Add ${missing} to send. Phone or email is enough, not both.`}
      </p>
      <div className="ctas contact-send">
        <button type="button" className="btn red send-dot" disabled={!ready}
          onClick={() => window.open(wa(msg), "_blank", "noopener,noreferrer")}>
          <span className="send-disc" aria-hidden="true">↗</span> Send on WhatsApp
        </button>
        <a className={`btn light${ready ? "" : " btn-disabled"}`} href={ready ? mailto : undefined}
          aria-disabled={!ready} onClick={e => { if (!ready) e.preventDefault(); }}>Send by email</a>
        <button type="button" className="btn light" onClick={copy}>{copied ? "Copied" : "Copy message"}</button>
        <a className="btn black" href={`tel:+${site.phone.intl}`}>Call {site.phone.value}</a>
      </div>
      <p className="sr-only" role="status">{copied ? "Message copied." : copyFailed ? "Copy failed. Please call instead." : ""}</p>
      {copyFailed && <p className="form-hint">Copy did not work on this device — please call instead.</p>}
    </section>
    <section className="wrap section">
      <div className="contact-rows">
        <a href={site.mapUrl} target="_blank" rel="noopener noreferrer"><span>Address</span><strong>{site.address.value}</strong><em>Open map <span aria-hidden="true">↗</span></em><span className="sr-only">(opens in new tab)</span></a>
        <a href={`tel:+${site.phone.intl}`}><span>Phone</span><strong>{site.phone.value}</strong></a>
        <a href={`mailto:${site.email.value}`}><span>Email</span><strong>{site.email.value}</strong></a>
        <a href="https://instagram.com/pristine_eyecare" target="_blank" rel="noopener noreferrer"><span>Instagram</span><strong>{site.instagram.value}</strong><span className="sr-only">(opens in new tab)</span></a>
        <div><span>Hours</span><strong>{site.hours.value}</strong></div>
        <div className="sundays"><strong>Open Sundays. Yes, really.</strong></div>
      </div>
    </section>
  </>);
}
