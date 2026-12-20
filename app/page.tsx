import Story from "@/components/Story";
import { menu, path, profile } from "@/content/site";

export default function Home() {
  const { links } = profile;
  return (
    <>
      <a className="skip" href="#menu">Skip to projects</a>
      <header className="top">
        <a className="me" href="#dawn">{profile.name}</a>
        <nav aria-label="Site">
          <a href="#menu">Menu</a>
          <a href="#path">Path</a>
          <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={links.resume} target="_blank" rel="noopener">Resume</a>
          <a href={`mailto:${links.email}`}>Email</a>
        </nav>
      </header>

      <main>
        <Story />

        <section id="menu" className="menu band">
          <div className="wrap menu-grid">
            <div className="plate">
              <img src="/art/dish-full.webp" srcSet="/art/dish-sm.webp 600w, /art/dish-full.webp 1200w" sizes="(max-width: 860px) 80vw, 40vw" alt="Ink-wash painting of three seared scallops plated on a white dish" loading="lazy" />
            </div>
            <div>
              <p className="eyebrow">Tasting menu · Winter 2026</p>
              <h2 className="display">The menu</h2>
              <p className="lede">Six courses of things I have designed, built and shipped. Each one solves a problem someone I know actually had.</p>
              <ol className="courses">
                {menu.map((c) => (
                  <li key={c.name}>
                    <span className="course">{c.course}</span>
                    <div>
                      <h3>
                        {c.url ? (
                          <a href={c.url} target="_blank" rel="noopener noreferrer">{c.name}<span aria-hidden="true"> ↗</span></a>
                        ) : (
                          c.name
                        )}
                      </h3>
                      <p className="sum">{c.summary}</p>
                      <p className="det">{c.detail}</p>
                      <p className="stack">{c.stack.join(" · ")}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="path" className="path band">
          <div className="wrap">
            <p className="eyebrow">From teaching to engineering leadership</p>
            <h2 className="display">The path</h2>
            <svg className="ink" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 70 C150 20 260 110 400 66 S640 18 800 64 S1040 112 1200 50" />
            </svg>
            <ol className="steps">
              {path.map((s) => (
                <li key={s.title}>
                  <span className="seal big" aria-hidden="true">{s.seal}</span>
                  <p className="year">{s.year}</p>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer className="foot band">
        <div className="wrap foot-grid">
          <div>
            <h2 className="display">Let&apos;s talk.</h2>
            <p className="lede">Open to conversations about AI enablement, engineering leadership and developer experience. Restaurant recommendations also welcome.</p>
          </div>
          <ul className="contact">
            <li><a href={`mailto:${links.email}`}>{links.email}</a></li>
            <li><a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href={links.resume} target="_blank" rel="noopener">Resume (PDF)</a></li>
          </ul>
        </div>
        <p className="wrap fine">{profile.location} · Illustrations generated with Canva and Gemini.</p>
      </footer>
    </>
  );
}
