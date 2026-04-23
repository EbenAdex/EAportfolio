import { useEffect, useState } from "react";
import { FaUser, FaCode, FaFolderOpen, FaBriefcase, FaEnvelope, } from "react-icons/fa";
import profileImg from "../assets/Ayomiposi Profile.jpeg";

function Navbar() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const currentTime = new Date().toLocaleTimeString("en-NG", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setTime(currentTime);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <header className="navbar">
      <div className="nav-container">
        <a href="#hero" className="logo" aria-label="Homepage" title="Homepage">
          <span className="logo-wrap">
            <span className="logo-image">
              <img src={profileImg} alt="Ayomiposi profile" />
            </span>
            <span className="logo-text">EbenAdex</span>
          </span>
        </a>

        <nav className="nav-links">
          <a href="#about" aria-label="About section" title="About">
            <FaUser />
          </a>

          <a href="#stack" aria-label="Tech stack section" title="Tech Stack">
            <FaCode />
          </a>

          <a href="#projects" aria-label="Projects section" title="Projects">
            <FaFolderOpen />
          </a>

          <a href="#work" aria-label="Work with me section" title="Work With Me"> 
            <FaBriefcase />
            </a>

          <a href="#contact" aria-label="Contact section" title="Contact">
            <FaEnvelope />
          </a>
        </nav>

        <div className="nav-right">
          <p className="nav-time">{time}</p>

          <a
            href="#contact"
            className="nav-btn"
            aria-label="Go to contact section"
            title="Let's Talk"
          >
            Let&apos;s Talk
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;