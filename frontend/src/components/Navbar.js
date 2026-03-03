import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav style={{ padding: "15px", background: "#222", color: "white" }}>
      
      <h2 style={{ display: "inline", marginRight: "20px" }}>
        DilSeDonate
      </h2>

      <Link to="/" style={{ color: "white", marginRight: "15px" }}>
        Home
      </Link>

      {!isLoggedIn ? (
        <>
          <Link to="/login" style={{ color: "white", marginRight: "15px" }}>
            Login
          </Link>

          <Link to="/register" style={{ color: "white", marginRight: "15px" }}>
            Register
          </Link>
        </>
      ) : (
        <>
          <button
            onClick={handleLogout}
            style={{
              background: "red",
              color: "white",
              border: "none",
              padding: "5px 10px",
              cursor: "pointer",
              marginRight: "15px"
            }}
          >
            Logout
          </button>
        </>
      )}
    </nav>
  );
};

export default Navbar;
