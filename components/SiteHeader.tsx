export default function SiteHeader({ home = false }: { home?: boolean }) {
  const base = home ? '' : '/';
  return (
  <header className="site-header">
    <nav className="nav">
      <a href="/" className="nav-logo">
        <img src="/assets/images/logo-transparent.png" alt="Notality — music theory toolkit" className="logo-img" />
      </a>
      <div className="nav-right">
        <div className="nav-links">
          <a href={`${base}#features`} className="nav-link">Features</a>
          <a href={`${base}#craft`} className="nav-link">Why Notality</a>
        </div>
        <a href={`${base}#waitlist`} className="btn-nav">Join the waitlist</a>
      </div>
    </nav>
  </header>
  );
}
