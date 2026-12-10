"use client";

import { useState } from "react";

const links = [
  { id: "home", label: "Home" },
  { id: "curriculum", label: "Curriculum" },
  { id: "peers", label: "PEERs"},
  { id: "advice", label: "Advice Quorum" },
];

function NavBar(props) {
  const [menuOpen, setMenuOpen] = useState(false);

  function handleClick(event, id) {
    event.preventDefault();
    props.goTo(id);
    setMenuOpen(false);
  }

  return (
    <header className="vu-header">
      <nav className="navbar navbar-expand-lg navbar-dark">
        <div className="container">
          <a
            className="navbar-brand vu-brand"
            href="#home"
            onClick={(e) => handleClick(e, "home")}
          >
            NOVA <span className="vu-brand-accent">CpE</span> HUB
          </a>

          <button
            className="navbar-toggler"
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className={
              menuOpen ? "collapse navbar-collapse show" : "collapse navbar-collapse"
            }
          >
            <ul className="navbar-nav ml-auto">
              {links.map((link) => (
                <li className="nav-item" key={link.id}>
                  <a
                    href={"#" + link.id}
                    className={props.page === link.id ? "nav-link active" : "nav-link"}
                    onClick={(e) => handleClick(e, link.id)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      <div className="vu-subbar">
        <div className="container">
          College of Engineering &nbsp;/&nbsp; Computer Engineering
        </div>
      </div>
    </header>
  );
}

export default NavBar;