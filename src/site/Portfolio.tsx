import { EDUCATION, EXPERIENCE, PROJECTS, SKILLS } from "./content";

type PortfolioProps = {
  theme: "light" | "dark";
  onToggleTheme: () => void;
};

const NAV = ["About", "Experience", "Projects", "Contact"];

function SunMoon({ dark }: { dark: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {dark ? (
        <path d="M19 14.6A7.6 7.6 0 0 1 9.4 5a7.6 7.6 0 1 0 9.6 9.6z" />
      ) : (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" />
        </>
      )}
    </svg>
  );
}

export function Portfolio({ theme, onToggleTheme }: PortfolioProps) {
  return (
    <div className="site" data-theme={theme}>
      <div className="site-wrap">
        <nav className="site-nav">
          <b>Rza Mirzayev</b>
          <ul>
            {NAV.map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`}>{item}</a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-pressed={theme === "dark"}
          >
            <SunMoon dark={theme === "dark"} />
            <span className="sr-only">
              Switch to {theme === "dark" ? "light" : "dark"} theme
            </span>
          </button>
        </nav>

        <div className="site-intro" id="about">
          <p>
            I'm Rza — a computer science master's student in Dresden, working on machine
            learning for medicine.
          </p>
          <p>
            Right now I'm at the National Center for Tumor Diseases, trying to work out
            what the latent experts inside a histogenomic prediction model have actually
            learned. Before that I spent six months on brain CT, teaching 3D networks to
            tell an ischemic stroke from a hemorrhage.
          </p>
          <p className="last">
            I like problems where the model has to be right for a reason you can point at.
          </p>
        </div>

        <section id="experience">
          <h2>Experience</h2>
          {EXPERIENCE.map((e) => (
            <article className="entry" key={e.org}>
              <div className="when">{e.when}</div>
              <div>
                <h3>{e.org}</h3>
                <p className="role">{e.role}</p>
                <p>{e.body}</p>
              </div>
            </article>
          ))}
        </section>

        <section id="projects">
          <h2>Projects</h2>
          {PROJECTS.map((p) => (
            <article className="entry" key={p.name}>
              <div className="when">{p.when}</div>
              <div>
                <h3>
                  <a href={p.href} target="_blank" rel="noreferrer">
                    {p.name}
                  </a>
                </h3>
                <p>{p.body}</p>
                <p className="stack">{p.stack}</p>
              </div>
            </article>
          ))}
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <dl>
            {SKILLS.map((s) => (
              <div key={s.label} style={{ display: "contents" }}>
                <dt>{s.label}</dt>
                <dd>{s.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="education">
          <h2>Education</h2>
          {EDUCATION.map((e) => (
            <article className="entry" key={e.org}>
              <div className="when">{e.when}</div>
              <div>
                <h3>{e.org}</h3>
                <p className="role">{e.role}</p>
                {e.body && <p>{e.body}</p>}
              </div>
            </article>
          ))}
          <p className="site-foot">
            Meta Database Engineer · IBM AI Developer · AWS Cloud Solutions Architect
          </p>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <dl>
            <div style={{ display: "contents" }}>
              <dt>Email</dt>
              <dd>
                <a href="mailto:rzamirzayevedu@gmail.com">rzamirzayevedu@gmail.com</a>
              </dd>
              <dt>GitHub</dt>
              <dd>
                <a href="https://github.com/rzadevv" target="_blank" rel="noreferrer">
                  github.com/rzadevv
                </a>
              </dd>
              <dt>Where</dt>
              <dd>Dresden, Germany</dd>
            </div>
          </dl>
          <p className="site-foot">
            Azerbaijani native · English and Turkish fluent · German basic
          </p>
        </section>
      </div>
    </div>
  );
}
