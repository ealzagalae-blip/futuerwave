import React from "react";
import Nav from "../components/Nav";
import AIChatbotPlaceholder from "../components/AIChatbotPlaceholder";

export default function Page() {
  return (
    <main>
      <Nav />
      <section style={{ padding: "4rem", textAlign: "center" }}>
        <h1>Future Wave: AI-Powered ICT & Digital Transformation</h1>
        <p>
          We build AI-enabled systems, modern web applications, and Microsoft
          365 integrations for enterprise customers.
        </p>
      </section>
      <footer style={{ padding: "2rem", borderTop: "1px solid #eee" }}>
        <AIChatbotPlaceholder />
      </footer>
    </main>
  );
}
