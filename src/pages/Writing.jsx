import { useEffect } from "react";
import { activities, publication } from "../content";
import { External } from "../ProjectCard";

export default function Writing() {
  useEffect(() => {
    document.title = "Writing — Efra Ahsan";
  }, []);

  return (
    <div className="wrap">
      <p className="kicker">Writing</p>
      <h1>Publication</h1>
      <article className="split">
        <figure className="publication-fig">
          <img
            src={publication.image}
            alt={publication.alt}
            width="900"
            height="900"
          />
        </figure>
        <div>
          <h2>
            <External href={publication.href}>{publication.title}</External>
          </h2>
          <p className="meta">
            {publication.venue}
            <br />
            {publication.date}
          </p>
          <p>{publication.summary}</p>
          <p>
            <External href={publication.linkedin}>Note on LinkedIn</External>
          </p>
        </div>
      </article>

      <section aria-labelledby="campus-heading">
        <h2 id="campus-heading">Campus work</h2>
        <ul className="roles">
          {activities.map((item) => (
            <li className="role" key={item.org}>
              <p className="meta">{item.dates}</p>
              <div>
                <h3>{item.title}</h3>
                <p>{item.org}</p>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
