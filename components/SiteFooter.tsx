export default function SiteFooter() {
  return (
  <footer className="site-footer">
    <div className="footer-inner">
      <div className="footer-grid">
        <div className="footer-col-brand">
          <div className="footer-logo">
            <img src="/assets/images/logo-transparent.png" alt="Notality music theory toolkit" className="footer-logo-img" />
          </div>
          <p className="footer-tagline">
            Tonality through Notality. A music theory toolkit for practicing musicians.
          </p>
        </div>

        <div>
          <h3 className="footer-heading">ENQUIRY</h3>
          <a href="mailto:notality.app@gmail.com" className="footer-link">notality.app@gmail.com</a>
          <a href="/privacy" className="footer-link footer-link-block">Privacy</a>
        </div>

        <div>
          <h3 className="footer-heading">SOCIALS</h3>
          <div className="social-icons">
            <a href="https://www.tiktok.com/@notality_music?_r=1&_t=ZN-97Q79yUr86A" className="social-btn social-tiktok" aria-label="TikTok" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M16.6 5.82a4.28 4.28 0 0 1-1.01-2.82h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 1 1 .73-5.07V9.66a5.66 5.66 0 0 0-.73-.05A5.62 5.62 0 1 0 15.54 15.2V8.99a7.27 7.27 0 0 0 4.25 1.36V7.26a4.28 4.28 0 0 1-3.19-1.44z" />
              </svg>
            </a>
            <a href="https://youtube.com/@notality_music?si=wFX-M0pkt4BMS8Ol" className="social-btn social-youtube" aria-label="YouTube" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M23 12s0-3.2-.4-4.74a2.5 2.5 0 0 0-1.77-1.77C19.3 5.1 12 5.1 12 5.1s-7.3 0-8.83.39A2.5 2.5 0 0 0 1.4 7.26C1 8.8 1 12 1 12s0 3.2.4 4.74a2.5 2.5 0 0 0 1.77 1.77c1.53.39 8.83.39 8.83.39s7.3 0 8.83-.39a2.5 2.5 0 0 0 1.77-1.77C23 15.2 23 12 23 12zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
              </svg>
            </a>
            <a href="https://x.com/notality_music?s=11&t=GlkY4qi2Ww5eXV0f1NIDEQ" className="social-btn social-x" aria-label="X (Twitter)" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.22-6.82-5.97 6.82H1.66l7.73-8.84L1.24 2.25h6.83l4.71 6.23 5.46-6.23zm-1.16 17.52h1.83L7.01 4.13H5.05l12.03 15.64z" />
              </svg>
            </a>
            <a href="https://www.instagram.com/notality_music/" className="social-btn social-instagram" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07zm0 1.44c-3.14 0-3.52.01-4.76.07-.95.04-1.46.2-1.8.34-.46.18-.78.39-1.12.73-.34.34-.55.66-.73 1.12-.13.34-.3.85-.34 1.8-.06 1.24-.07 1.62-.07 4.76s.01 3.52.07 4.76c.04.95.2 1.46.34 1.8.18.46.39.78.73 1.12.34.34.66.55 1.12.73.34.13.85.3 1.8.34 1.24.06 1.62.07 4.76.07s3.52-.01 4.76-.07c.95-.04 1.46-.2 1.8-.34.46-.18.78-.39 1.12-.73.34-.34.55-.66.73-1.12.13-.34.3-.85.34-1.8.06-1.24.07-1.62.07-4.76s-.01-3.52-.07-4.76c-.04-.95-.2-1.46-.34-1.8a3.02 3.02 0 0 0-.73-1.12 3.02 3.02 0 0 0-1.12-.73c-.34-.13-.85-.3-1.8-.34-1.24-.06-1.62-.07-4.76-.07zm0 2.45a5.95 5.95 0 1 1 0 11.9 5.95 5.95 0 0 1 0-11.9zm0 9.81a3.86 3.86 0 1 0 0-7.72 3.86 3.86 0 0 0 0 7.72zm7.57-10.05a1.39 1.39 0 1 1-2.78 0 1.39 1.39 0 0 1 2.78 0z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <p className="copyright">© 2026 Notality. Tonality through Notality. All rights reserved.</p>
    </div>
  </footer>
  );
}
