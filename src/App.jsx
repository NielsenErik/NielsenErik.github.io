import { createRoot } from "react-dom/client";
import { Link, BrowserRouter, Routes, Route } from "react-router-dom";
import "@fontsource/raleway";

import HeroHeader from "./components/Header";
import CV from "./components/CV";
import Projects from "./components/Projects";
import About from "./components/About";

const App = () => {
  return (
    <BrowserRouter>
      <HeroHeader />
      <Routes>
        <Route path="/curriculum-vitae" element={<CV />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
};
const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);
