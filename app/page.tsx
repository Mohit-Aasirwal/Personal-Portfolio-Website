import Image from "next/image";
import { experience, me, side, work } from "@/content/site";

export default function Home() {
  return (
    <div className="page">
      <header className="top">
        <b>{me.name}</b>
        <nav>
          <a href="#work">Work</a>
          <a href="#side">Side projects</a>
          <a href="#experience">Experience</a>
        </nav>
      </header>

      <main>
        <section className="row hero">
          <div className="side">
            <Image className="photo" src={me.photo.src} width={me.photo.width} height={me.photo.height} alt={me.photo.alt} sizes="150px" priority />
            <p className="mono">
              {me.role}
              <br />
              {me.location}
            </p>
          </div>
          <div>
            <h1>{me.headline}</h1>
            <p>{me.intro}</p>
            <p>
              {me.status} <a href={`mailto:${me.email}`}>{me.email}</a>
            </p>
          </div>
        </section>

        <section id="work" className="row">
          <div className="side">
            <h2>Work</h2>
            <p className="mono">
              {work.where}
              <br />
              {work.when}
            </p>
          </div>
          <div className="pieces">
            {work.pieces.map((piece) => (
              <article key={piece.title} className="piece">
                <h3>{piece.title}</h3>
                <p>{piece.body}</p>
                <p className="result">{piece.result}</p>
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
              sizes="(max-width: 760px) 100vw, 620px"
            />
            <p>
              <a href={side.url}>{side.url.replace("https://", "")}</a>
            </p>
          </div>
        </section>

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
                  <b>{job.who}</b> <span>· {job.what}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="row">
        <span className="side mono">{me.location}</span>
        <div className="links">
          <a href={`mailto:${me.email}`}>Email</a>
          <a href={me.github}>GitHub</a>
          <a href={me.linkedin}>LinkedIn</a>
          {me.resume ? <a href={me.resume}>Resume (PDF)</a> : <span className="soon">Resume, coming soon</span>}
        </div>
      </footer>
    </div>
  );
}
