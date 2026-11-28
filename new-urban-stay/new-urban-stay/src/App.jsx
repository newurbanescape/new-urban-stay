import { useState } from "react";
import P from "./data/property";
import Booking from "./components/Booking";

const img = (p) => `${import.meta.env.BASE_URL}images/property/${p}`;

export default function App() {
  const [u, setU] = useState(0);
  const U = P.units[u];

  return (
    <div id="top">
      <nav>
        <div className="wrap">
          <a href="#top" className="brand">
            <img src={P.logo} alt={`${P.name} logo`} width="40" height="40" />
            <b>{P.name}</b>
          </a>
          <div><a href="#gallery">Gallery</a><a href="#amenities">Amenities</a><a href="#book">Book</a></div>
        </div>
      </nav>

      <header className="hero">
        <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <circle cx="600" cy="150" r="70" fill="#fff" opacity=".28" />
          <path d="M0 360 Q160 250 320 340 T640 320 T800 300 V500 H0Z" fill="#000" opacity=".16" />
          <path d="M0 410 Q200 330 400 400 T800 380 V500 H0Z" fill="#000" opacity=".28" />
        </svg>
        <div className="wrap">
          <img className="hero-logo" src={P.logo} alt={`${P.name} logo`} width="112" height="112" />
          <h1>{P.name}</h1>
          <p>{P.tagline}</p>
          <div className="chips">
            <span className="chip">🛏 Furnished 1BHK and 1RK</span>
            <span className="chip">📍 {P.units.length} locations</span>
          </div>
        </div>
      </header>

      <section id="gallery">
        <div className="wrap">
          <h2>Take a look inside</h2>
          <p className="sub">Showing the {U.label} · {U.location}. Use the toggle in the booking card to switch.</p>
          <div className="gallery">
            {U.gallery.map(([label, file, c1, c2]) => (
              <div key={u + label} className="tile"
                style={{ background: `url("${img(file)}") center/cover no-repeat, linear-gradient(145deg, ${c1}, ${c2})` }}>
                <span className="tile-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="book" style={{ paddingTop: 0 }}>
        <div className="wrap grid">
          <div>
            <h2>About the space</h2>
            {P.about.map((t, i) => <p key={i} style={{ color: "var(--muted)" }}>{t}</p>)}
            <h2 id="amenities" style={{ marginTop: 40 }}>What you’ll love</h2>
            <div className="amen" style={{ marginTop: 16 }}>
              {P.amenities.map(([i, t]) => <div key={t}><span>{i}</span>{t}</div>)}
            </div>
          </div>
          <Booking u={u} setU={setU} />
        </div>
      </section>

      <footer><div className="wrap">© {new Date().getFullYear()} {P.name}</div></footer>
    </div>
  );
}
