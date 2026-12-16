import { useEffect } from "react";
import { projects } from "../content";
import { ProjectCard } from "../ProjectCard";

const groups = [
  { id: "now", label: "In progress" },
  { id: "client", label: "Client and product work" },
  { id: "school", label: "University" },
];

export default function Work() {
  useEffect(() => {
    document.title = "Work — Efra Ahsan";
  }, []);

  return (
    <div className="wrap">
      <p className="kicker">Work</p>
      <h1>Projects</h1>
      <p className="lede">
        Client work, university projects, and the engine in progress. Dates are
        included only where they are already on the resume or the project record.
      </p>
      {groups.map((group) => {
        const items = projects.filter((project) => project.group === group.id);
        return (
          <section key={group.id} aria-labelledby={`group-${group.id}`}>
            <h2 className="group-label" id={`group-${group.id}`}>
              {group.label}
            </h2>
            <div className={items.length === 1 ? "cards single" : "cards"}>
              {items.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
