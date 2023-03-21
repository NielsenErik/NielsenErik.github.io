import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Link } from "react-router-dom";

const NavBar = () => {
  return (
    <div className="nav-bar">
      <ul className="nav-links">
        <Link className="home-nav" to="/">Erik Nielsen</Link>
        <Link className="about nav" to="/about">About</Link>
        <Link className="project-nav" to="/projects">Projects</Link>
        <Link className="cv-nav" to="/curriculum-vitae">CV</Link>
      </ul>
    </div>
  );
};

export default NavBar;
