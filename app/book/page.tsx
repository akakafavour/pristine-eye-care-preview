"use client";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { services, site, wa } from "../../src/content/site";
import { WAIcon, VisitBento } from "../../components/ui";

function hoursFor(d: Date) {
  const day = d.getDay();
  if (day === 0) return [12, 13, 14, 15];
  if (day === 6) return [7, 8, 9, 10, 11, 12, 13, 14, 15, 16];
  return [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17];
}
const fmtH = (h: number) => h === 12 ? "12:00 PM" : h > 12 ? `${h - 12}:00 PM` : `${h}:00 AM`;

function Inner() {
  const sp = useSearchParams();
  const initial = sp.get("service") || "";
  const [service, setService] = useState(services.some(s => s.slug === initial) ? initial : "");
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  const days = useMemo(() => {
    const a: Date[] = []; const t = new Date(); t.setHours(0, 0, 0, 0);
    for (let i = 0; i < 21; i++) { const d = new Date(t); d.setDate(t.getDate() + i); a.push(d); }
    return a;
  }, []);

  const svc = services.find(s => s.slug === service);
  const ready = !!(service && date && time);
  const missing = [!service && "a service", !date && "a day", !time && "a time"].filter(Boolean).join(", ");
  const dateStr = date ? date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "—";
  const msg = `Hello Pristine Eye Care. I'd like to book a sight check.\nService: ${svc?.name || ""}\nDay: ${dateStr}\nTime: ${time}${name ? `\nName: ${name}` : ""}\nLocation: Plot 12 Timothy Lane, Rumuola`;

  const now = new Date();
  const isToday = date?.toDateString() === now.toDateString();
  const availableHours = date ? hoursFor(date).filter(h => !isToday || h > now.getHours()) : [];

  const send = () => { window.open(wa(msg), "_blank", "noopener,noreferrer"); };
  const copy = async () => {
    try { await navigator.clipboard.writeText(msg); setCopied(true); setCopyFailed(false); }
    catch { setCopyFailed(true); }
  };

  return (<>
    <section className="wrap pagehero">
      <h1 className="display">Book a sight check.</h1>
      
    </section>
    <section className="wrap section book-sec">
      <div className="book-card">
        <div className="book-summary">
          <div className="logo"><span className="logoeye" aria-hidden="true">◉</span> PRISTINE <small>Eye Care</small></div>
          <p className="book-tag">Prime sight. Your style.</p>
          <div className="book-meta">
            <div><span>Hours</span><strong>{site.hours.value}</strong></div>
            <div><span>Address</span><strong>{site.address.value}</strong></div>
            <div><span>Phone</span><a href={`tel:+${site.phone.intl}`}><strong>{site.phone.value}</strong></a></div>
            <div><span>Instagram</span><a href="https://instagram.com/pristine_eyecare" target="_blank" rel="noopener noreferrer"><strong>{site.instagram.value}</strong><span className="sr-only"> (opens in new tab)</span></a></div>
          </div>
        </div>

        <div className="book-form">
          <fieldset className="book-fieldset">
            <legend className="label">Service</legend>
            <div className="chips">
              {services.map(s => (
                <button key={s.slug} type="button" className={`chip ${service === s.slug ? "active" : ""}`}
                  aria-pressed={service === s.slug} onClick={() => setService(s.slug)}>{s.name}</button>
              ))}
            </div>
          </fieldset>

          <fieldset className="book-fieldset">
            <legend className="label">Day</legend>
            <div className="cal">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => <div key={d} className="dow" aria-hidden="true">{d}</div>)}
              {Array.from({ length: (days[0].getDay() + 6) % 7 }).map((_, i) => <span key={i} aria-hidden="true" />)}
              {days.map(d => {
                const selected = date?.toDateString() === d.toDateString();
                const full = d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
                return (
                  <button key={d.toISOString()} type="button" className={selected ? "active" : ""}
                    aria-pressed={selected} aria-label={full}
                    onClick={() => { setDate(d); setTime(""); }}>
                    {d.getDate()}<br /><small aria-hidden="true">{d.toLocaleDateString("en-GB", { month: "short" })}</small>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="book-fieldset">
            <legend className="label">Time</legend>
            <div className="chips">
              {!date && <p className="form-hint">Choose a day first, then pick a time.</p>}
              {date && availableHours.length === 0 && <p className="form-hint">No times left today — please choose another day.</p>}
              {availableHours.map(h => (
                <button key={h} type="button" className={`chip ${time === fmtH(h) ? "active" : ""}`}
                  aria-pressed={time === fmtH(h)} onClick={() => setTime(fmtH(h))}>{fmtH(h)}</button>
              ))}
            </div>
          </fieldset>

          <div className="book-fieldset">
            <label className="label" htmlFor="book-name">Name <span className="label-optional">(optional)</span></label>
            <input id="book-name" className="book-name" value={name} autoComplete="name"
              onChange={e => setName(e.target.value)} placeholder="Your name" />
          </div>
        </div>

        <aside className="ticket" aria-label="Your appointment summary">
          <h2>Your appointment</h2>
          <div className="trow"><span>Service</span><strong>{svc?.name || "—"}</strong></div>
          <div className="trow"><span>Day</span><strong>{dateStr}</strong></div>
          <div className="trow"><span>Time</span><strong>{time || "—"}</strong></div>
          <div className="trow"><span>Name</span><strong>{name || "—"}</strong></div>
          <button type="button" className="btn" disabled={!ready} onClick={send}><WAIcon /> Send on WhatsApp</button>
          <p className="form-hint form-hint-dark" role="status">
            {ready ? "Opens WhatsApp with your booking ready to send." : `Choose ${missing} to continue.`}
          </p>
          <div className="fallback">
            <a href={`tel:+${site.phone.intl}`}>Call {site.phone.value}</a>
            <button type="button" onClick={copy}>{copied ? "Copied" : "Copy message"}</button>
          </div>
          <p className="sr-only" role="status">{copied ? "Booking message copied." : copyFailed ? "Copy failed. Please call instead." : ""}</p>
          {copyFailed && <p className="form-hint form-hint-dark">Copy did not work on this device — please call instead.</p>}
        </aside>
      </div>
    </section>
    <VisitBento />
  </>);
}

export default function Page() { return (<Suspense><Inner /></Suspense>); }
