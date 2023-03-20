import { createRoot } from "react-dom/client";
import BrowserRoutes from "./NavBar"
import HeroHeader from "./Header";

const App = () => {
  return (
    <div>
      <HeroHeader />
      <BrowserRoutes />
    </div>
  );
};
const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);