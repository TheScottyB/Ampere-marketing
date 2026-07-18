import Link from "next/link";

export function Header() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Ampere home">
        <span className="brand-mark">A</span>
        <span>AMPERE</span>
      </Link>
      <nav aria-label="Primary navigation">
        <Link href="/#simulations">Simulate</Link>
        <Link href="/#models">Models</Link>
        <Link href="/privacy">Privacy</Link>
        <Link className="nav-support" href="/support">Support</Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="brand footer-brand"><span className="brand-mark">A</span><span>AMPERE</span></div>
      <p>Interactive plasma physics for education and exploration.</p>
      <div className="footer-links">
        <Link href="/privacy">Privacy</Link>
        <Link href="/support">Support</Link>
      </div>
      <p className="copyright">© 2026 ScottyBe</p>
    </footer>
  );
}
