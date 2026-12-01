import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import MarketingSignupForm from '@/components/MarketingSignupForm';

export default function Home() {
  return (
    <>
      <SiteHeader home />

      <main>
        {/* ── Hero ── */}
        <div className="hero">
          <div className="hero-left">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Music theory toolkit · Coming soon
            </div>
            <h1>
              <span className="hero-gradient-word">Tonality</span>
              {' '}through Notality
            </h1>
            <p className="hero-lead">
              True music is made when craft meets creativity. Notality handles the craft — so you can focus on the music.
            </p>
            <div className="hero-ctas">
              <a href="#waitlist" className="btn-primary">Join the waitlist</a>
              <a href="#features" className="btn-outline">See the tools</a>
            </div>
            <p className="hero-fine">Free to join. No credit card required.</p>
          </div>

          <div className="hero-right">
            <div className="hero-glow" />
            <div className="hero-chip chip-tuner">
              <span className="hero-chip-icon chip-icon-green">✓</span>
              <div>
                <div className="hero-chip-label">Tuner</div>
                <div className="hero-chip-value">In tune · F4</div>
              </div>
            </div>
            <div className="phone-wrap">
              <img src="/assets/images/phonedemo-main.png" alt="Notality music theory app on iPhone showing chromatic tuner with F4 note in tune, chord builder, and piano keyboard" className="phone-demo-img" />
            </div>
            <div className="hero-chip chip-chord">
              <span className="hero-chip-icon chip-icon-teal">♪</span>
              <div>
                <div className="hero-chip-label">Chord builder</div>
                <div className="hero-chip-value">Cmaj7 saved</div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Trust Strip ── */}
        <div className="trust-strip">
          <div className="trust-inner">
            <span className="trust-item">🎸 For practicing musicians</span>
            <span className="trust-item">🎹 Any instrument</span>
            <span className="trust-item">♿ Accessible high-contrast mode</span>
            <span className="trust-item">🛠️ Built by musicians</span>
          </div>
        </div>

        {/* ── Features ── */}
        <section id="features">
          <div className="section-wrap">
            <p className="section-eyebrow">THE TOOLKIT</p>
            <h2 className="section-h2">Play in tune, in key, in time.</h2>
            <p className="section-lead">Five tools built for real musicians — designed to keep you in flow, not slow you down.</p>

            <div className="features-grid">
              <div className="feat-card">
                <div className="feat-icon-box">
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="4" />
                    <line x1="12" y1="2" x2="12" y2="7" />
                    <line x1="12" y1="17" x2="12" y2="22" />
                    <line x1="2" y1="12" x2="7" y2="12" />
                    <line x1="17" y1="12" x2="22" y2="12" />
                  </svg>
                </div>
                <h3>Tuner</h3>
                <p>A responsive chromatic tuner that shows instantly whether you&apos;re sharp, flat, or perfectly in tune.</p>
              </div>

              <div className="feat-card">
                <div className="feat-icon-box">
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 18V5l12-2v13" />
                    <circle cx="6" cy="18" r="3" />
                    <circle cx="18" cy="16" r="3" />
                  </svg>
                </div>
                <h3>Chord builder</h3>
                <p>Build and explore chords by type and voicing — see every note and how they stack across any instrument.</p>
              </div>

              <div className="feat-card">
                <div className="feat-icon-box">
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="8" cy="12" r="5" />
                    <path d="M13 12h8M19 10v4" />
                  </svg>
                </div>
                <h3>Key finder</h3>
                <p>Tell Notality the chords you&apos;re playing and it&apos;ll identify the key — instantly clarify the harmonic landscape.</p>
              </div>

              <div className="feat-card">
                <div className="feat-icon-box">
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 3h14a2 2 0 0 1 2 2v16l-7-4-7 4V5a2 2 0 0 1 2-2z" />
                    <line x1="9" y1="9" x2="15" y2="9" />
                  </svg>
                </div>
                <h3>Saved sequences</h3>
                <p>Bookmark your best chord progressions and revisit them anytime — build your personal musical library.</p>
              </div>

              <div className="feat-card">
                <div className="feat-icon-box">
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3L5 21h14L12 3z" />
                    <path d="M12 9l5 8" />
                    <circle cx="12" cy="9" r="1.2" fill="currentColor" stroke="none" />
                  </svg>
                </div>
                <h3>Metronome</h3>
                <p>A clean, distraction-free metronome for locking in your tempo — from slow practice to performance speed.</p>
              </div>

              <div className="feat-card feat-card-cta">
                <h3>Five tools.<br />One pocket.</h3>
                <a href="#waitlist" className="feat-cta-link">
                  Get early access
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Why Notality ── */}
        <section id="craft" className="craft-section">
          <div className="craft-band">
            <p className="section-eyebrow">WHY NOTALITY</p>
            <h2 className="section-h2">
              Spend less time figuring it out,<br />
              and more time <span className="craft-gradient-text">making it.</span>
            </h2>
            <p className="craft-lead">
              Notality puts the theory in your pocket — so inspiration never has to wait for understanding.
            </p>
            <div className="craft-steps">
              <div className="craft-step">
                <div className="craft-step-num">01</div>
                <h3 className="craft-step-heading">Capture the idea</h3>
                <p>Hear something you like? Open Notality and capture the chord or melody before the moment&apos;s gone.</p>
              </div>
              <div className="craft-step">
                <div className="craft-step-num">02</div>
                <h3 className="craft-step-heading">Understand it</h3>
                <p>Use the chord builder and key finder to decode what you&apos;re hearing — and understand exactly why it works.</p>
              </div>
              <div className="craft-step">
                <div className="craft-step-num">03</div>
                <h3 className="craft-step-heading">Save &amp; build</h3>
                <p>Bookmark your discoveries, build on progressions, and grow your musical vocabulary one session at a time.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Waitlist ── */}
        <section id="waitlist" className="waitlist-section">
          <div className="waitlist-panel">
            <div className="waitlist-left">
              <h2 className="section-h2">Be first to play.</h2>
              <p className="waitlist-lead">
                Notality is almost ready. Join the waitlist and we&apos;ll tell you the moment it launches.
              </p>
              <ul className="waitlist-benefits">
                <li className="waitlist-benefit">
                  <span className="benefit-check">
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  First access when Notality launches
                </li>
                <li className="waitlist-benefit">
                  <span className="benefit-check">
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  Exclusive updates straight from the team
                </li>
                <li className="waitlist-benefit">
                  <span className="benefit-check">
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  No spam — unsubscribe anytime
                </li>
              </ul>
            </div>
            <div className="waitlist-right">
              <div className="signup-form-wrap">
                <MarketingSignupForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
