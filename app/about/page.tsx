import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="reading-width">
      <header className="page-intro">
        <h1 className="page-title">Rassim Douaouria</h1>
        <p>Security researcher and CTF enthusiast</p>
      </header>

      <div className="about-copy">
        <p>
          I break systems to understand them, then write down what I learn so someone else can follow along.
        </p>
        <p>
          My focus area is web application security.
          I’m always interested in discussing security research, CTF challenges, or potential collaborations.
        </p>
      </div>

      <section className="about-section" aria-labelledby="certification">
        <h2 className="section-label" id="certification">Certification</h2>
        <p><strong>CAPT</strong> <span className="text-muted-foreground">· Hackviser, 2025</span></p>
      </section>

      <section className="about-section" aria-labelledby="elsewhere">
        <h2 className="section-label" id="elsewhere">Elsewhere</h2>
        <dl className="contact-list">
          <div>
            <dt>GitHub</dt>
            <dd><a className="text-link" href="https://github.com/rassimdou">@rassimdou</a></dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd><a className="text-link" href="mailto:douaouriarassim@gmail.com">douaouriarassim@gmail.com</a></dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
