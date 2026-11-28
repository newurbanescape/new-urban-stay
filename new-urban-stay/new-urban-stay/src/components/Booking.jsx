import { useState, useMemo } from "react";
import P from "../data/property";

const fmt = (n) => "₹" + n.toLocaleString("en-IN");
const today = () => new Date().toISOString().slice(0, 10);
const FORM = P.form;
const connected = FORM.url && !FORM.url.includes("YOUR_FORM_ID");

export default function Booking({ u, setU }) {
  const U = P.units[u];
  const [inD, setIn] = useState("");
  const [outD, setOut] = useState("");
  const [g, setG] = useState(1);
  const [status, setStatus] = useState(null); // null | "opened" | "missing"
  const nights = useMemo(
    () => (inD && outD ? Math.round((new Date(outD) - new Date(inD)) / 864e5) : 0),
    [inD, outD]
  );
  const reset = () => setStatus(null);

  // Opens the Google Form with whatever the guest already picked pre-filled.
  const formLink = () => {
    const q = new URLSearchParams({ usp: "pp_url" });
    const set = (key, val) => {
      const id = FORM.entries[key];
      if (id && !id.includes("XXXX") && val) q.set(id, val);
    };
    set("property", U.label);
    set("checkin", inD);
    set("checkout", outD);
    set("nights", nights > 0 ? String(nights) : "");
    set("guests", String(g));
    return `${FORM.url}?${q.toString()}`;
  };

  const book = () => {
    if (!connected) return setStatus("missing");
    window.open(formLink(), "_blank", "noopener");
    setStatus("opened");
  };

  return (
    <aside className="card book">
      <div className="row" style={{ marginBottom: 14 }}>
        {P.units.map((x, i) => (
          <button key={x.label} className={"unit" + (i === u ? " on" : "")}
            onClick={() => { setU(i); setG(1); reset(); }}>{x.label}</button>
        ))}
      </div>
      <p className="unit-desc">📍 {U.location}<br />{U.desc} · up to {U.maxGuests} guests</p>
      <div className="price">{fmt(U.rate)} <small>/ night</small></div>

      <div className="row">
        <div><label>Check-in</label><input type="date" min={today()} value={inD} onChange={(e) => { setIn(e.target.value); reset(); }} /></div>
        <div><label>Check-out</label><input type="date" min={inD || today()} value={outD} onChange={(e) => { setOut(e.target.value); reset(); }} /></div>
      </div>

      <label>Guests</label>
      <div className="step">
        <button onClick={() => setG(Math.max(1, g - 1))} aria-label="Fewer guests">−</button>
        <span>{g} guest{g > 1 ? "s" : ""}</span>
        <button onClick={() => setG(Math.min(U.maxGuests, g + 1))} aria-label="More guests">+</button>
      </div>

      {nights > 0 && (
        <div className="sum">
          <div><span>{fmt(U.rate)} × {nights} night{nights > 1 ? "s" : ""}</span><span>{fmt(U.rate * nights)}</span></div>
          <div><span>Cleaning fee</span><span>{fmt(U.cleaning)}</span></div>
          <div className="t"><span>Estimated total</span><span>{fmt(U.rate * nights + U.cleaning)}</span></div>
        </div>
      )}

      <button className="btn" onClick={book}>Book now</button>
      <p className="monthly">
        Questions? <a href={P.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
        {" · "}<a href={U.airbnbUrl} target="_blank" rel="noopener noreferrer">View on Airbnb</a>
      </p>

      {status === "opened" && (
        <div className="ok">
          The booking form opened in a new tab. Didn’t open?{" "}
          <a href={formLink()} target="_blank" rel="noopener noreferrer">Open the form</a>.
        </div>
      )}
      {status === "missing" && (
        <div className="ok">Booking form isn’t connected yet — add your Google Form link in <code>src/data/property.js</code>.</div>
      )}
    </aside>
  );
}
