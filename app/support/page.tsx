import { Footer, Header } from "../site-shell";

const questions = [
  ["Does Ampere require an account?", "No. Ampere works without an account, login, purchase, or subscription."],
  ["Does Ampere send my calculator values anywhere?", "No. Inputs remain in temporary local app state and are not transmitted to the developer or a third party."],
  ["Are the results suitable for equipment design?", "No. Ampere is designed for education and first-pass exploration. Do not use it for equipment design, diagnostic certification, or safety decisions."],
  ["What should I try if a control stops responding?", "Close and reopen Ampere, then try the control again. Include your device model and iOS version when contacting support if the issue continues."],
];

export default function SupportPage() {
  return (
    <main>
      <Header />
      <section className="support-page section-shell">
        <header className="support-hero">
          <p className="eyebrow"><span /> Support / 01</p>
          <h1>Let&apos;s get you<br /><em>back to exploring.</em></h1>
          <p>Find quick answers below or send a support email. No account or diagnostic upload is required.</p>
          <a className="button button-primary" href="mailto:beilsco@gmail.com?subject=Ampere%20Support">Email support <span aria-hidden="true">↗</span></a>
        </header>

        <div className="support-grid">
          <aside>
            <p className="section-number">BEFORE YOU WRITE</p>
            <h2>Helpful details</h2>
            <ul>
              <li>Your iPhone or iPad model</li>
              <li>Your iOS or iPadOS version</li>
              <li>The simulation or calculator involved</li>
              <li>What you expected and what happened</li>
            </ul>
          </aside>
          <div className="faq-list">
            {questions.map(([question, answer], index) => (
              <article key={question}><span>0{index + 1}</span><div><h2>{question}</h2><p>{answer}</p></div></article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
