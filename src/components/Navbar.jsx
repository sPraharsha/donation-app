import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "center",
      gap: "30px",
      padding: "15px",
      background: "#f5f5f5",
      borderBottom: "1px solid #ddd"
    }}>
      <Link to="/">Home</Link>
      <Link to="/donate">Donate</Link>
      <Link to="/view">View Donations</Link>
      <Link to="/stories">Stories of Hope</Link>
    </nav>
  );
}

export default Navbar;