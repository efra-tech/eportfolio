import { useEffect, useState } from "react";
import { NavLink, Route, Routes, useLocation } from "react-router-dom";
import { profile } from "./content";
import Home from "./pages/Home";
import Work from "./pages/Work";
import Resume from "./pages/Resume";
import Writing from "./pages/Writing";
import NotFound from "./pages/NotFound";

const links = [
  { to: "/work", label: "Work" },
  { to: "/resume", label: "Experience" },
  { to: "/writing", label: "Writing" },
  { to: "/#contact", label: "Contact" },
];

export default function App() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) el.scrollIntoView();
      return;
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header className="site-header">
        <div className="wrap header-inner">
          <NavLink to="/" className="brand" end>
            Efra Ahsan
          </NavLink>
          <button
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <ul id="site-nav" className={open ? "nav-links open" : "nav-links"}>
            {links.map((link) => (
              <li key={link.to}>
                {link.to.startsWith("/#") ? (
                  <a href={link.to}>{link.label}</a>
                ) : (
                  <NavLink to={link.to}>{link.label}</NavLink>
                )}
              </li>
            ))}
            <li>
              <a className="button" href={profile.resume}>
                Resume
              </a>
            </li>
          </ul>
        </div>
      </header>
      <main id="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/portfolio" element={<Work />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/writing" element={<Writing />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <p>
            {profile.name} · {profile.location}
          </p>
          <p>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
      </footer>
    </>
  );
}
