import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Link } from "react-router-dom"

const NavBar = () => {
    return (
        <nav className="nav-bar">
            <a href="/" className="site-title">Home</a>
            <ul>
                <li>
                    <a href="/curriculum">Curriculum</a>
                </li>
                <li>
                    <a href="/sport">Sport</a>
                </li>
            </ul>
        </nav>
    );
};

export default NavBar;