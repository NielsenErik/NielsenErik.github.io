import { Link, BrowserRouter, Routes, Route } from "react-router-dom";

import CV from "./CV";
import About from "./About";
import Projects from "./Projects";

const HeroHeader = () => {
  return (
    <div class="container-header">
      <div class="topnav" id="myTopnav">
        <div class="title-container">
          <Link to="" class="active">
            <h1 class="home-title">Erik Nielsen</h1>
          </Link>
        </div>
        <div class="nav-links-container">
          <Link to="/curriculum-vitae" class="nav-links">
            CV
          </Link>
          <Link to="/projects" class="nav-links">
            Projects
          </Link>
          <Link to="/about" class="nav-links">
            About
          </Link>
        </div>
      </div>
    </div>
  );
};
export default HeroHeader;
