import React, { Component } from "react";
import ReactMarkdown from "react-markdown";
import { Link, BrowserRouter, Routes, Route } from "react-router-dom";

const About = () => {
  return (
    <Link to={"/about"} className="about">
      <div class="div-page">
        <h1>About Me</h1>
      </div>
      <div></div>
    </Link>
  );
};
export default About;
