import React, { useState } from "react";
import { Button } from "./Button";

type User = {
  name: string;
};

interface HeaderProps {
  user?: User;
  onLogin: () => void;
  onLogout: () => void;
  onCreateAccount: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  onLogin,
  onLogout,
  onCreateAccount,
}) => {
  // Track hover state for each button
  const [hoverButton, setHoverButton] = useState<string | null>(null);

  const getButtonStyle = (buttonName: string) => ({
    backgroundColor: hoverButton === buttonName ? "#333" : "#000",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    padding: "6px 12px",
    marginLeft: "8px",
    cursor: "pointer",
    transition: "background-color 0.3s",
  });

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px 24px",
        borderBottom: "1px solid #eee",
        marginBottom: "24px",
        backgroundColor: "#FAF3E0",
        borderRadius: "10px",
      }}
    >
      <div>
        <h2>My UI Library</h2>
      </div>
      <div>
        {user ? (
          <button
            style={getButtonStyle("logout")}
            onMouseEnter={() => setHoverButton("logout")}
            onMouseLeave={() => setHoverButton(null)}
            onClick={onLogout}
          >
            Log out
          </button>
        ) : (
          <>
            <button
              style={getButtonStyle("login")}
              onMouseEnter={() => setHoverButton("login")}
              onMouseLeave={() => setHoverButton(null)}
              onClick={onLogin}
            >
              Log in
            </button>
            <button
              style={getButtonStyle("signup")}
              onMouseEnter={() => setHoverButton("signup")}
              onMouseLeave={() => setHoverButton(null)}
              onClick={onCreateAccount}
            >
              Sign up
            </button>
          </>
        )}
      </div>
    </header>
  );
};
