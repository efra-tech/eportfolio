const imageSize = {
  "/images/veeve.webp": [1200, 578],
  "/images/ixana.webp": [1200, 602],
  "/images/synaptech.webp": [1200, 585],
  "/images/atlas.webp": [1200, 595],
  "/images/youfeed.webp": [1200, 595],
  "/images/langpal.webp": [1200, 587],
  "/images/mexikhana.webp": [1200, 588],
  "/images/nodejs.webp": [1200, 604],
  "/images/shades.webp": [1200, 604],
  "/images/habitat.webp": [957, 482],
  "/images/dirtmasters.webp": [1200, 589],
  "/images/gardenspace.webp": [1200, 595],
  "/images/ourfamily.webp": [1200, 578],
  "/images/ev-wa.webp": [1200, 577],
  "/images/password.webp": [1200, 586],
  "/images/roland.webp": [1200, 604],
};

export function External({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function ProjectCard({ project }) {
  const title = project.links?.[0] ? (
    <External href={project.links[0].href}>{project.title}</External>
  ) : (
    project.title
  );

  return (
    <article className="card">
      {project.image ? (
        <div className="frame">
          <img
            src={project.image}
            alt={project.alt}
            width={imageSize[project.image][0]}
            height={imageSize[project.image][1]}
            loading="lazy"
            decoding="async"
          />
        </div>
      ) : null}
      <p className="meta">
        {[project.place, project.dates].filter(Boolean).join(" · ")}
      </p>
      <h3>{title}</h3>
      <p>{project.summary}</p>
      {project.stack ? (
        <ul className="stack">
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
      {project.note ? <p className="faint">{project.note}</p> : null}
      {project.links?.length ? (
        <ul className="link-row">
          {project.links.map((link) => (
            <li key={link.href}>
              <External href={link.href}>{link.label}</External>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
