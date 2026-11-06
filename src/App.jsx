import { site, socials } from "./data/content";
import Projects from "./components/Projects";
import Marquee from "./components/Marquee";
import Timeline from "./components/Timeline";
import Creative from "./components/Creative";
import Clock from "./components/Clock";

function Section({ title, children, delay = 0 }) {
  return (
    <section className="rise mt-20" style={{ animationDelay: `${delay}ms` }}>
      <h2 className="mb-6 text-sm font-medium">{title}</h2>
      {children}
    </section>
  );
}

export default function App() {
  return (
    <main className="mx-auto max-w-[600px] px-6 pt-24 pb-16 sm:pt-32">
      {/* Intro */}
      <header className="rise">
        <h1 className="text-base font-medium">{site.name}</h1>
        <p className="text-muted">
          {site.role} · {site.location}
        </p>
      </header>

      <p className="rise mt-8 text-[17px] leading-relaxed" style={{ animationDelay: "80ms" }}>
        {site.intro}
      </p>

      <p className="rise mt-6 flex flex-wrap gap-x-4 gap-y-1 text-sm" style={{ animationDelay: "160ms" }}>
        {socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="link">
            {s.label}
          </a>
        ))}
        {site.email && (
          <a href={`mailto:${site.email}`} className="link">
            Email
          </a>
        )}
        {site.cv && (
          <a href={site.cv} target="_blank" rel="noreferrer" className="link">
            CV
          </a>
        )}
      </p>

      <Section title="Selected work" delay={240}>
        <Projects />
      </Section>

      {/* Marquee breaks out a little wider than the text column */}
      <section className="rise mt-20" style={{ animationDelay: "320ms" }}>
        <h2 className="mb-6 text-sm font-medium">Stack</h2>
        <div className="-mx-6">
          <Marquee />
        </div>
      </section>

      <Section title="Education" delay={400}>
        <Timeline />
      </Section>

      <Section title="Beyond code" delay={480}>
        <Creative />
      </Section>

      <footer className="mt-24 flex flex-wrap items-baseline justify-between gap-2 border-t border-line pt-6 text-xs text-faint">
        <Clock />
        <span>Updated {site.updated}</span>
      </footer>
    </main>
  );
}
