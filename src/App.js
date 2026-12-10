"use client";

import { useState } from "react";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Curriculum from "./curriculum/Curriculum";
import AdviceQuorum from "./advice/AdviceQuorum";
import Peers from "./peers/Peers";

function App() {
  const [page, setPage] = useState("home");

  function goTo(newPage) {
    if (newPage !== "home" && newPage !== "curriculum" && newPage !== "advice" && newPage !== "peers") return;

    setPage(newPage);
    window.scrollTo(0, 0);
  }

  let content;
  if (page === "curriculum") {
    content = <Curriculum />;
  } else if (page === "peers") {
    content = <Peers />;
  } else if (page === "advice") {
    content = <AdviceQuorum />;
  } else {
    content = <Home goTo={goTo} />;
  }

  return (
    <div className="app">
      <NavBar page={page} goTo={goTo} />
      <main>{content}</main>
      <Footer goTo={goTo} />
    </div>
  );
}

export default App;