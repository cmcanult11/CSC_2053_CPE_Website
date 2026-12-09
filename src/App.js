"use client";

import { useState } from "react";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Curriculum from "./curriculum/Curriculum";

function App() {
  const [page, setPage] = useState("home");

  function goTo(newPage) {
    if (newPage !== "home" && newPage !== "curriculum") return;

    setPage(newPage);
    window.scrollTo(0, 0);
  }

  const content =
    page === "curriculum" ? <Curriculum /> : <Home goTo={goTo} />;

  return (
    <div className="app">
      <NavBar page={page} goTo={goTo} />
      <main>{content}</main>
      <Footer goTo={goTo} />
    </div>
  );
}

export default App;