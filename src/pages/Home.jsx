import { useEffect } from "react";
import { Link } from "react-router-dom";
import { profile, projects, publication, roles } from "../content";
import { External, ProjectCard } from "../ProjectCard";

export default function Home() {
  useEffect(() => {
    document.title = "Efra Ahsan — Full-stack engineer";
  }, []);

  const featured = projects.filter((project) => project.featured && project.id !== "slp");
  const slp = projects.find((project) => project.id === "slp");

  return (
    <div className="wrap">
      <header className="hero">
        <div>
          <p className="kicker">{profile.location}</p>
          <h1>{profile.name}</h1>
          <p className="lede">
            {profile.role}. I design and ship web products for early companies and
            operating businesses, from the interface through deployment. I studied
            informatics at the University of Washington and I am looking for a
            full-time role in technology or consulting.
          </p>
          <div className="actions">
            <a className="button" href={profile.resume}>
              Download resume
            </a>
            <Link className="button quiet" to="/work">
              See the work
            </Link>
          </div>
        </div>
        <img
          className="portrait"
          src="/images/portrait.webp"
          width="800"
          height="1000"
          alt="Efra Ahsan, outdoors, wearing a white shirt"
          fetchPriority="high"
        />
      </header>

      <section aria-labelledby="work-heading">
        <div className="section-head">
          <h2 id="work-heading">Selected work</h2>
          <Link to="/work">All projects</Link>
        </div>
        <article className="lead-card">
          <div>
            <p className="kicker">Current</p>
            <h3>{slp.title}</h3>
            <p className="meta">
              {slp.dates}
            </p>
            <p>{slp.summary}</p>
            <p className="faint">{slp.note}</p>
          </div>
          <ul className="stack">
            {slp.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <div className="cards">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section aria-labelledby="experience-heading">
        <div className="section-head">
          <h2 id="experience-heading">Experience</h2>
          <Link to="/resume">Full record</Link>
        </div>
        <ul className="roles">
          {roles.map((role) => (
            <li className="role" key={role.org}>
              <p className="meta">
                {role.dates}
                <br />
                {role.place}
              </p>
              <div>
                <h3>{role.title}</h3>
                <p>{role.org}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="writing-heading">
        <div className="section-head">
          <h2 id="writing-heading">Writing</h2>
          <Link to="/writing">Publication and campus work</Link>
        </div>
        <h3>
          <External href={publication.href}>{publication.title}</External>
        </h3>
        <p className="meta">
          {publication.venue} · {publication.date}
        </p>
        <p>{publication.summary}</p>
      </section>

      <section id="contact" aria-labelledby="contact-heading">
        <h2 id="contact-heading">Contact</h2>
        <p>I read every note. The resume PDF is the same file linked above.</p>
        <ul className="contact-list">
          <li>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          <li>
            <a href={profile.phoneHref}>{profile.phone}</a>
          </li>
          <li>
            <External href={profile.linkedin}>LinkedIn</External>
          </li>
          <li>
            <External href={profile.github}>GitHub</External>
          </li>
        </ul>
      </section>
    </div>
  );
}
