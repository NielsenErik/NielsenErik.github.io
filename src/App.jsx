import { createRoot } from "react-dom/client";
import BrowserRoutes from "./NavBar"

const App = () => {
  return (
    <div>
      <h1>Erik Nielsen</h1>
      <BrowserRoutes />
    </div>
  );
};
const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);