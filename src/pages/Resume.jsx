import { useEffect } from "react";
import {
  activities,
  certifications,
  education,
  profile,
  roles,
  skillGroups,
} from "../content";

export default function Resume() {
  useEffect(() => {
    document.title = "Experience — Efra Ahsan";
  }, []);

  return (
    <div className="wrap">
      <p className="kicker">{profile.location}</p>
      <h1>Experience</h1>
      <p className="lede">
        Full-stack engineering across contract work and early companies, after a
        B.S. in Informatics from the University of Washington. The PDF is the
        resume currently published on the previous site.
      </p>
      <p className="actions">
        <a className="button" href={profile.resume}>
          Download resume (PDF)
        </a>
      </p>

      <section aria-labelledby="roles-heading">
        <h2 id="roles-heading">Roles</h2>
        <ul className="roles">
          {roles.map((role) => (
            <li className="role" key={`${role.org}-${role.dates}`}>
              <p className="meta">
                {role.dates}
                <br />
                {role.place}
              </p>
              <div>
                <h3>
                  {role.title}, {role.org}
                </h3>
                <ul>
                  {role.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="education-heading">
        <h2 id="education-heading">Education</h2>
        <div className="role">
          <p className="meta">
            {education.dates}
            <br />
            {education.place}
          </p>
          <div>
            <h3>{education.degree}</h3>
            <p>{education.school}</p>
            <ul>
              {education.awards.map((award) => (
                <li key={award}>{award}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="skills-heading" className="split">
        <div>
          <h2 id="skills-heading">Skills</h2>
          <ul className="plain-list">
            {skillGroups.map((group) => (
              <li key={group.label}>
                <strong>{group.label}. </strong>
                {group.items}
              </li>
            ))}
          </ul>
          <h3 className="subhead">Coursework and certifications</h3>
          <p>{certifications.join(", ")}.</p>
        </div>
        <div>
          <h2>Campus and study</h2>
          <ul className="plain-list">
            {activities.map((item) => (
              <li key={item.org}>
                <strong>
                  {item.org} — {item.title}.{" "}
                </strong>
                <span className="muted">{item.dates}. </span>
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
