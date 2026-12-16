import { Link } from "react-router-dom";
import { useEffect } from "react";

export default function NotFound() {
  useEffect(() => {
    document.title = "Page not found — Efra Ahsan";
  }, []);

  return (
    <div className="wrap">
      <p className="kicker">404</p>
      <h1>That page is not here.</h1>
      <p>
        <Link to="/">Back to the homepage</Link>
      </p>
    </div>
  );
}
