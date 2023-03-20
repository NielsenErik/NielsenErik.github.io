import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Link } from "react-router-dom"

const NavBar = () => {
    return (
        <nav class="navbar navbar-expand-lg fixed-top navbarScroll">
            <div class="container">
                <a class="navbar-page" href="#">Erik Nielsen</a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul class="navbar-nav ms-auto">
                        <li class="nav-item active">
                            <a class="nav-link" href="#home">Home</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="#about">About</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="#CV">CV</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="#Sport">Sport</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="#contact">Contact</a>
                        </li>
                    </ul>
                    
                </div>
            </div>
        </nav>
    );
};

export default NavBar;