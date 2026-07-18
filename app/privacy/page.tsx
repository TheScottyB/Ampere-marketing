import { Footer, Header } from "../site-shell";

export default function PrivacyPage() {
  return (
    <main>
      <Header />
      <article className="legal-page section-shell">
        <header className="legal-hero">
          <p className="eyebrow"><span /> Policy / 01</p>
          <h1>Privacy,<br /><em>without fine print.</em></h1>
          <p>Ampere is an offline educational app. It does not require an account and does not collect, store, sell, or transmit personal information.</p>
          <div className="effective-date">Effective July 18, 2026</div>
        </header>

        <div className="legal-content">
          <section><span>01</span><div><h2>Data collection</h2><p>Ampere does not include advertising, analytics, tracking, telemetry, user accounts, purchases, or cloud synchronization. Values entered into simulations and calculators remain in the app&apos;s temporary local state and are not sent to the developer or any third party.</p></div></section>
          <section><span>02</span><div><h2>Device permissions</h2><p>Ampere does not request access to location, contacts, photos, camera, microphone, health data, or other sensitive device information.</p></div></section>
          <section><span>03</span><div><h2>External links</h2><p>The app contains optional links to educational references, project information, and support pages. Opening a link leaves Ampere, and the destination site&apos;s privacy policy applies.</p></div></section>
          <section><span>04</span><div><h2>Children</h2><p>Ampere does not knowingly collect personal information from anyone, including children.</p></div></section>
          <section><span>05</span><div><h2>Changes</h2><p>Material changes to this policy will be published on this website with a revised effective date.</p></div></section>
          <section><span>06</span><div><h2>Contact</h2><p>Questions about this policy can be sent to <a href="mailto:beilsco@gmail.com">beilsco@gmail.com</a>.</p></div></section>
        </div>
      </article>
      <Footer />
    </main>
  );
}
