import Link from "next/link";
import { Footer, Header } from "./site-shell";

const coreModels = [
  {
    index: "01",
    title: "Debye shielding",
    text: "See how electron temperature and density change the distance over which a plasma screens electric fields.",
    accent: "violet",
  },
  {
    index: "02",
    title: "Plasma frequency",
    text: "Compare an electromagnetic wave with the calculated electron-plasma cutoff and see whether it transmits or reflects.",
    accent: "cyan",
  },
  {
    index: "03",
    title: "Paschen breakdown",
    text: "Explore the modeled air-breakdown voltage across pressure–distance values, including the Townsend limit and Paschen minimum.",
    accent: "orange",
  },
];

const advancedModels = [
  "Synthetic planar Langmuir-probe response",
  "Lossless 13.56 MHz RF L-network matching",
  "Bohdansky physical sputter-yield estimate",
];

export default function Home() {
  return (
    <main>
      <Header />

      <section className="hero section-shell">
        <div className="hero-copy reveal">
          <p className="eyebrow"><span /> Interactive plasma laboratory</p>
          <h1>Plasma physics,<br /><em>made explorable.</em></h1>
          <p className="hero-lede">
            Ampere turns foundational plasma models into tactile simulations and transparent calculators—built for learning, intuition, and first-pass exploration.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#models">Explore the models <span aria-hidden="true">↘</span></a>
            <Link className="button button-quiet" href="/privacy">Privacy by design</Link>
          </div>
          <ul className="trust-row" aria-label="Ampere product principles">
            <li><i className="status-dot cyan" /> Works offline</li>
            <li><i className="status-dot violet" /> No account</li>
            <li><i className="status-dot orange" /> No purchase</li>
          </ul>
        </div>

        <div className="hero-visual" aria-label="Abstract plasma field visualization">
          <div className="instrument-label top">FIELD / 13.56 MHz</div>
          <div className="plasma-orb">
            <div className="orb-core" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="particle p-one" />
            <div className="particle p-two" />
            <div className="particle p-three" />
          </div>
          <div className="instrument-label bottom">ARGON / LOW PRESSURE</div>
          <div className="axis-line" />
        </div>
      </section>

      <section className="signal-strip" aria-label="Product highlights">
        <div><strong>03</strong><span>interactive simulations</span></div>
        <div><strong>06</strong><span>educational calculators</span></div>
        <div><strong>00</strong><span>trackers or accounts</span></div>
      </section>

      <section className="section-shell intro-grid" id="simulations">
        <div>
          <p className="section-number">A / SIMULATE</p>
          <h2>Build intuition<br />before equations.</h2>
        </div>
        <div className="intro-copy">
          <p>Guide plasma-globe filaments, explore a glow-discharge chamber, and adjust an illustrative tokamak control display.</p>
          <p className="muted">Each visualization is deliberately labeled. The tokamak display is a teaching model—not a fusion-gain, ignition, stability, or wall-load prediction.</p>
        </div>
      </section>

      <section className="models-section" id="models">
        <div className="section-shell">
          <div className="section-heading-row">
            <div>
              <p className="section-number">B / CALCULATE</p>
              <h2>Core parameters.<br /><span>Visible assumptions.</span></h2>
            </div>
            <p className="section-aside">Move the controls. Watch the model respond. Keep the caveats in view.</p>
          </div>

          <div className="model-grid">
            {coreModels.map((model) => (
              <article className={`model-card ${model.accent}`} key={model.index}>
                <div className="model-card-top"><span>{model.index}</span><i /></div>
                <h3>{model.title}</h3>
                <p>{model.text}</p>
                <div className="model-trace" aria-hidden="true"><b /><b /><b /><b /></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell advanced-grid">
        <div className="advanced-panel">
          <p className="section-number">C / ADVANCED MODELS</p>
          <h2>Useful estimates.<br />Honest limits.</h2>
          <p>Ampere’s advanced tools expose their inputs, assumptions, and limitations instead of presenting simplified output as laboratory truth.</p>
          <div className="caution-line"><span>EDU</span> For education and first-pass exploration—not equipment design, safety decisions, or diagnostic certification.</div>
        </div>
        <ol className="advanced-list">
          {advancedModels.map((model, index) => (
            <li key={model}><span>0{index + 1}</span><strong>{model}</strong><i aria-hidden="true">↗</i></li>
          ))}
        </ol>
      </section>

      <section className="principles-section" id="principles">
        <div className="section-shell principles-grid">
          <div>
            <p className="section-number">D / PRODUCT PRINCIPLES</p>
            <h2>Nothing hidden<br />behind a paywall.</h2>
          </div>
          <div className="principle-cards">
            <article><span>01</span><h3>Local by default</h3><p>Your calculator values stay in temporary app state. Ampere has no cloud synchronization or telemetry.</p></article>
            <article><span>02</span><h3>Transparent models</h3><p>Equations, constants, assumptions, and invalid states are surfaced where they matter.</p></article>
            <article><span>03</span><h3>Built for access</h3><p>No account, advertising, subscription, or purchase is required to use the educational models.</p></article>
          </div>
        </div>
      </section>

      <section className="section-shell final-cta">
        <p className="eyebrow"><span /> Ampere for iPhone and iPad</p>
        <h2>Make the invisible<br /><em>feel tangible.</em></h2>
        <p>Explore plasma behavior with responsive controls, clear units, and caveats that stay attached to the result.</p>
        <div className="hero-actions centered">
          <Link className="button button-primary" href="/support">Get support <span aria-hidden="true">↗</span></Link>
          <Link className="button button-quiet" href="/privacy">Read privacy policy</Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
