import { createRoot } from "react-dom/client";
import { Link, BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import HeroHeader from "./components/Header";
import CV from "./components/CV";
import Projects from "./components/Projects";
import About from "./components/About";

const App = () => {
  return (
    <BrowserRouter>
      <HeroHeader />
      <NavBar />
      <Routes>
        <Route path="/about" component={About} element={<About />} />
        <Route path="/curriculum-vitae" component={CV} element={<CV />} />
        <Route path="/projects" component={Projects} element={<Projects />} />
      </Routes>
    </BrowserRouter>
  );
};
const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);
