"use client";

import { useEffect, useState } from "react";

type Section = "pizzas" | "calendar" | "settings";

const navigation: { id: Section; label: string; icon: string }[] = [
  { id: "pizzas", label: "Pizzas", icon: "◉" },
  { id: "calendar", label: "Calendar", icon: "▦" },
  { id: "settings", label: "Settings", icon: "⚙" },
];

export default function HomePage() {
  const [activeSection, setActiveSection] = useState<Section>("pizzas");
  const [splashComplete, setSplashComplete] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => setSplashComplete(true), 3600);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <main className="app-shell">
      <section className="brand-stage" aria-label="Camion Pizza Mania">
        <div className={`brand-mark ${splashComplete ? "brand-mark--visible" : ""}`}>
          <span className="brand-kicker">CAMION PIZZA</span>
          <span className="brand-name">Mania</span>
          <span className="brand-since">DEPUIS 2012</span>
        </div>
        <div className="stage-content" aria-live="polite">
          {splashComplete && activeSection !== "pizzas" && (
            <p className="section-label">{activeSection === "calendar" ? "Calendar" : "Settings"}</p>
          )}
        </div>
      </section>
      <nav className="bottom-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <button
            className={`nav-item ${activeSection === item.id ? "nav-item--active" : ""}`}
            key={item.id}
            type="button"
            aria-label={item.label}
            aria-current={activeSection === item.id ? "page" : undefined}
            onClick={() => { setSplashComplete(true); setActiveSection(item.id); }}
          >
            <span className="nav-icon" aria-hidden="true">{item.icon}</span>
          </button>
        ))}
      </nav>
    </main>
  );
}
