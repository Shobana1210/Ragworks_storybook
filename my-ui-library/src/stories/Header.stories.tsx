// Header.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import "./Head.css";
import "./header.css";

/* -------------------------------
   Header Component
-------------------------------- */
interface HeaderProps {
  user?: { name: string };
  onLogin?: () => void;
  onLogout?: () => void;
  onCreateAccount?: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogin, onLogout, onCreateAccount }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <header className={`header ${darkMode ? "dark" : "light"}`}>
      {/* Logo / App Name */}
      <div className="header-logo">
        <img
          src="Navbar logo.png" // Replace with your logo
          alt="UI Library"
          className="logo-img"
        />
        <span className="logo-text">My UI Library</span>
      </div>

      {/* Hamburger (only in Default navbar) */}
      {!user && !onLogin && !onLogout && !onCreateAccount && (
        <button
          className="hamburger"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      )}

      {/* Default Navbar */}
      {!user && !onLogin && !onLogout && !onCreateAccount && (
        <nav className={`navbar ${isMenuOpen ? "open" : ""}`}>
          <ul className="navbar-links">
            <li><a href="#">Home</a></li>
            <li><a href="#">Products</a></li>
            <li><a href="#">Features</a></li>
            <li><a href="#">About</a></li>
          </ul>

          <div className="navbar-right">
            {/* Search box */}
            <div className="search-box">
              <input type="text" placeholder="Search" />
              <button className="search-btn">🔍</button>
            </div>

            {/* Theme toggle */}
            <button
              className="theme-toggle"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label="Toggle theme"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
          </div>
        </nav>
      )}

      {/* Logged In */}
      {user && (
        <div className="auth-buttons">
          <button className="btn login" onClick={onLogin}>Log in</button>
          <button className="btn signup" onClick={onCreateAccount}>Sign up</button>
        </div>
      )}

      {/* Logged Out */}
      {!user && (onLogin || onCreateAccount) && (
        <div className="auth-buttons">
         <button className="btn logout" onClick={onLogout}>Log out</button>
        </div>
      )}
    </header>
  );
};

/* -------------------------------
   Storybook Meta Config
-------------------------------- */
const meta: Meta<typeof Header> = {
  title: "Components/Header",
  component: Header,
};
export default meta;

type Story = StoryObj<typeof Header>;

/* -------------------------------
   Stories
-------------------------------- */
export const Default: Story = {
  render: () => <Header />,
};

export const LoggedIn: Story = {
  args: {
    user: { name: "John Doe" },
    onLogout: () => console.log("Log out clicked"),
  },
};

export const LoggedOut: Story = {
  args: {
    onLogin: () => console.log("Log in clicked"),
    onCreateAccount: () => console.log("Sign up clicked"),
  },
};
