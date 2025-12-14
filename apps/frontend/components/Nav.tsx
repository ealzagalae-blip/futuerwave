import React from "react";

export default function Nav() {
  return (
    <nav
      style={{
        display: "flex",
        gap: "1rem",
        padding: "1rem",
        borderBottom: "1px solid #ddd",
      }}
    >
      <a href="#">Home</a>
      <a href="#services">Services</a>
      <a href="#case-studies">Case Studies</a>
      <a href="#contact">Contact</a>
    </nav>
  );
}
