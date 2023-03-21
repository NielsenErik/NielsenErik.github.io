import { createRoot } from "react-dom/client";
import { Link, BrowserRouter, Routes, Route } from "react-router-dom";

const HeroHeader = () => {
  return (
    <section class="bgimage" id="home">
      <div class="container-fluid">
        <div class="row">
          <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 hero-text">
            <h2 class="hero_title">Hi, it's me Erik</h2>
            <p class="hero_desc">I am Erik Nielsen</p>
          </div>
        </div>
      </div>
    </section>
  );
};
export default HeroHeader;
