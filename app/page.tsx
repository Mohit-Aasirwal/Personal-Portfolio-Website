import Image from "next/image";
import { Company } from "@/components/Company";
import { Contributions } from "@/components/Contributions";
import { Talk } from "@/components/Talk";
import { DitherCanvas } from "@/components/DitherCanvas";
import { experience, me, numbers, plan, side, value, work } from "@/content/site";

export default function Home() {
  const mail = `mailto:${me.email}`;

  return (
    <div className="page">
      <header className="top">
        <b>{me.name}</b>
        <nav>
          <a href="#value">What I bring</a>
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href={me.resume} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
        </nav>
      </header>

      <main>
        <section className="row hero">
          <div className="side">
            <span className="portrait">
              <Image className="photo" src={me.photo.src} width={me.photo.width} height={me.photo.height} alt={me.photo.alt} sizes="160px" priority />
              <img className="dither" src={me.photo.dither} width={160} height={192} alt="" aria-hidden="true" decoding="async" />
              <DitherCanvas src={me.photo.tone} />
            </span>
            <p className="mono">
              {me.role}
              <br />
              {me.location}
            </p>
          </div>
          <div>
            <h1>{me.headline}</h1>
            <p>{me.intro}</p>
            <Talk accessKey={me.contactKey} email={me.email} label={me.cta}>
              <a href={me.resume} target="_blank" rel="noopener noreferrer">
                Resume (PDF)
              </a>
              <span>{me.status}</span>
            </Talk>
          </div>
        </section>

        <ul className="numbers" aria-label="Results">
          {numbers.map((n) => (
            <li key={n.value}>
              <strong>{n.value}</strong>
              <span>{n.label}</span>
            </li>
          ))}
        </ul>

        <section id="value" className="row">
          <div className="side">
            <h2>What I bring</h2>
          </div>
          <div className="pieces">
            {value.map((v) => (
              <article key={v.title} className="piece">
                <h3>
                  <span className="hl">{v.title}</span>
                </h3>
                <p className="result">{v.result}</p>
                <p>{v.body}</p>
                {v.points.length > 0 && (
                  <ul className="points">
                    {v.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="plan" className="row">
          <div className="side">
            <h2>My first 90 days with you</h2>
          </div>
          <ol className="plan">
            {plan.map((step) => (
              <li key={step.title}>
                <span className="mono">{step.when}</span>
                <h3>
                  <span className="hl">{step.title}</span>
                </h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="work" className="row">
          <div className="side">
            <h2>The work</h2>
            <p className="mono">
              {work.where}
              <br />
              {work.when}
            </p>
          </div>
          <div className="pieces">
            <p className="lead">{work.summary}</p>
            {work.pieces.map((piece) => (
              <article key={piece.title} className="piece">
                <h3>
                  <span className="hl">{piece.title}</span>
                </h3>
                <p className="result">{piece.result}</p>
                <p>{piece.body}</p>
                {piece.points.length > 0 && (
                  <ul className="points">
                    {piece.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="side" className="row">
          <div className="side">
            <h2>Side projects</h2>
            <p className="mono">{side.year}</p>
          </div>
          <div>
            <h3>{side.name}</h3>
            <p>{side.body}</p>
            <Image
              className="shot"
              src={side.image.src}
              width={side.image.width}
              height={side.image.height}
              alt={side.image.alt}
              sizes="(max-width: 700px) 100vw, 680px"
            />
            <p>
              <a href={side.url}>{side.url.replace("https://", "")}</a>
            </p>
          </div>
        </section>

        <Contributions user={me.github.split("/").pop() ?? ""} url={me.github} />

        <section id="experience">
          <div className="row">
            <div className="side">
              <h2>Experience</h2>
            </div>
          </div>
          <ul className="jobs">
            {experience.map((job) => (
              <li key={job.who} className="row">
                <span className="side mono">{job.when}</span>
                <div>
                  <b>{job.url && job.preview ? <Company name={job.who} url={job.url} preview={job.preview} caption={job.caption ?? ""} /> : job.who}</b>{" "}
                  <span>· {job.what}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="row closing">
          <div className="side" />
          <div>
            <h3>If one of these numbers is one you need moved, write to me.</h3>
            <Talk accessKey={me.contactKey} email={me.email} label={me.cta} always>
              <a href={mail}>{me.email}</a>
              <a href={me.resume} target="_blank" rel="noopener noreferrer">
                Resume (PDF)
              </a>
            </Talk>
          </div>
        </section>
      </main>

      <footer className="row">
        <span className="side mono">{me.location}</span>
        <div className="links">
          <a href={mail}>Email</a>
          <a href={me.github}>GitHub</a>
          <a href={me.linkedin}>LinkedIn</a>
          <a href={me.resume} target="_blank" rel="noopener noreferrer">
            Resume (PDF)
          </a>
        </div>
      </footer>
    </div>
  );
}
