import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import favicon from "../assets/Favicon.png";

const links = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Journey", "journey"],
  ["Contact", "contact"],
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.35;
      let currentSection = "home";

      links.forEach(([, id]) => {
        const section = document.getElementById(id);

        if (section && section.getBoundingClientRect().top <= marker) {
          currentSection = id;
        }
      });

      setActiveSection(currentSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });

    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div
        className="logo"
        role="button"
        tabIndex={0}
        aria-label="Go to home"
        onClick={() => scrollToSection("home")}
      >
        <img src={favicon} alt="KG.EXE" />
      </div>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        {links.map(([name, id]) => (
          <button
            key={id}
            className={activeSection === id ? "active" : ""}
            aria-current={activeSection === id ? "page" : undefined}
            onClick={() => scrollToSection(id)}
          >
            {name}
          </button>
        ))}
      </div>

      <button
        className="menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle Menu"
      >
        {menuOpen ? <X size={26} /> : <Menu size={26} />}
      </button>
    </nav>
  );
}

export default Navbar;