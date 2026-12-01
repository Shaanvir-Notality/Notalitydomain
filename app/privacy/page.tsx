import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'Privacy Policy — Notality',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPolicy() {
  return (
    <>
      <SiteHeader />

      <main>
        <article className="legal-page">
          <h1>Privacy Policy</h1>

          <p>Last updated: 26 November 2026</p>

          <p>
            Notality is a music theory and tuning app. It works almost entirely on your
            device: audio from the microphone is analysed as it arrives and is never
            recorded, stored or sent anywhere. The only information that leaves your
            phone is diagnostic data sent when the app crashes or hits an error.
          </p>

          <h2>Who we are</h2>

          <p>
            Notality is operated by <strong>Shaanvir Rehal, trading as Notality</strong> (&quot;we&quot;,
            &quot;us&quot;), based in the United Kingdom. We are the data controller for the
            limited information described below.
          </p>

          <p>
            You can reach us at <strong><a href="mailto:notality.app@gmail.com">notality.app@gmail.com</a></strong> for any question about this
            policy or about information we hold.
          </p>

          <p>
            This policy covers the Notality mobile app and the website at
            notality.co.uk. It was last updated on the date shown above.
          </p>

          <h2>The microphone</h2>

          <p>
            Notality asks for microphone access so the tuner and chord finder can work
            out what note you are playing.
          </p>

          <p>
            <strong>Audio is analysed on your device as it arrives and is immediately
            discarded.</strong> It is not recorded, not saved, and never sent to us or to
            anyone else. Nothing you play, sing or say while the app is listening
            leaves your phone.
          </p>

          <p>
            The app uses the microphone only while a listening feature is open and
            switched on. You can refuse microphone access, or withdraw it later in your
            device settings, and the rest of the app — the keyboard, the chord finder,
            the key finder, the metronome and your saved work — continues to function.
          </p>

          <h2>What is stored on your device</h2>

          <p>
            Notality saves a small amount of information locally, so the app remembers
            how you left it:
          </p>

          <ul>
            <li>Your chosen instrument, tuning and reference pitch</li>
            <li>Metronome tempo and time signature</li>
            <li>Chord progressions and sequences you save</li>
            <li>Whether you have seen the first-run setup</li>
          </ul>

          <p>
            This stays on your phone. There is no Notality account, no sign-in, and no
            server holding your settings or your saved work. Uninstalling the app
            removes all of it, and we have no way to recover it for you.
          </p>

          <h2>Crash and diagnostic data</h2>

          <p>
            When the app crashes or hits an error, it sends a diagnostic report so we
            can find and fix the fault. This is the only information that leaves your
            device.
          </p>

          <p>
            We use <strong>Sentry</strong> (<a href="https://sentry.io" target="_blank" rel="noopener noreferrer">sentry.io</a>) for this, as our data processor. A report
            contains:
          </p>

          <ul>
            <li>What went wrong and where in the code it happened</li>
            <li>Your device model, operating system version and the app version</li>
            <li>An anonymous identifier for the installation, so we can tell whether a
              fault affects one person or many</li>
            <li>An approximate location — town or city level — which Sentry derives from
              your network address as the report arrives</li>
          </ul>

          <p>
            Reports contain no audio, no saved work, no contact details and nothing you
            have typed. We do not use this data to identify you, to advertise, or for
            any purpose other than fixing faults, and we do not sell or share it.
          </p>

          <p>
            Reports are held on Sentry&apos;s servers in the <strong>European Union</strong> and deleted
            after <strong>30 days</strong>.
          </p>

          <p>
            Our lawful basis for this is legitimate interests — specifically, keeping
            the app working correctly. You can object to it at any time using the
            contact address above.
          </p>

          <h2>Your rights</h2>

          <p>
            Under UK data protection law you have the right to ask us for a copy of
            information we hold about you, to have it corrected or deleted, to object
            to our using it, and to ask us to restrict how we use it.
          </p>

          <p>
            In practice there is very little to act on. We hold no account, no name and
            no contact details for you. Diagnostic reports are tied to an anonymous
            installation identifier rather than to a person, so we usually cannot
            connect a report to the individual asking — if you want a specific report
            found, you would need to tell us roughly when the problem happened and on
            what device.
          </p>

          <p>
            Everything else the app holds is on your phone, under your control, and
            removed when you uninstall.
          </p>

          <p>
            To exercise any of these rights, write to <strong><a href="mailto:notality.app@gmail.com">notality.app@gmail.com</a></strong>. If
            you are unhappy with how we respond, you can complain to the Information
            Commissioner&apos;s Office at <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">ico.org.uk</a>.
          </p>

          <h2>Children</h2>

          <p>
            Notality is not directed at children under 13 and we do not knowingly
            collect information from them.
          </p>

          <h2>Changes to this policy</h2>

          <p>
            If we change what the app collects, we will update this page and change the
            date at the top. Material changes — anything that means the app collects
            something new, or uses it for a new purpose — will be announced in the app
            before they take effect.
          </p>
        </article>
      </main>

      <SiteFooter />
    </>
  );
}
