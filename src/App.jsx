import { Routes, Route, Link } from "react-router-dom";
import ChapterOperations from "./pages/ChapterOperations.jsx";
import EventsCalendar from "./pages/EventsCalendar.jsx";
import BuildersGallery from "./pages/BuildersGallery.jsx";

const DEMOS = [
  {
    to: "/chapter-operations",
    badge: "OPS",
    title: "Chapter Operations",
    desc: "Member dashboard for chapter stewards — session health, RSVPs, working groups, and community signals.",
    accent: "#C2410C",
  },
  {
    to: "/events",
    badge: "CALENDAR",
    title: "Events Calendar",
    desc: "Salons, demo nights, policy roundtables, and hackathons across Toronto, Montréal, Vancouver, and Ottawa.",
    accent: "#2F6B4E",
  },
  {
    to: "/gallery",
    badge: "GALLERY",
    title: "Builders Gallery",
    desc: "What AICC members have actually built — case studies, tools, research, and community contributions.",
    accent: "#6B21A8",
  },
];

function Landing() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#FAF7F2",
        color: "#1C1917",
        fontFamily: "'DM Sans', system-ui",
        padding: "64px 24px 96px",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
      <div style={{ maxWidth: 880, margin: "0 auto" }}>
        <div style={{ marginBottom: 12, animation: "fadeIn 0.4s ease both" }}>
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 2.5,
              textTransform: "uppercase",
              color: "#2F6B4E",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            AI Collective · Canada Edition
          </span>
        </div>
        <h1
          style={{
            fontSize: "clamp(40px, 6vw, 64px)",
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: -2,
            fontFamily: "'Space Grotesk', system-ui",
            margin: "0 0 16px",
            animation: "fadeIn 0.4s ease 0.05s both",
          }}
        >
          Demo surfaces for the{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #C2410C, #9A3412, #2F6B4E)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Canadian chapters.
          </span>
        </h1>
        <p
          style={{
            fontSize: 17,
            color: "rgba(87,83,78,0.8)",
            maxWidth: 620,
            lineHeight: 1.6,
            margin: "0 0 48px",
            animation: "fadeIn 0.4s ease 0.1s both",
          }}
        >
          Three working prototypes for what AICC Canada could look like online — chapter
          operations for stewards, a public events calendar, and a builders gallery of what
          members have actually shipped.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 16,
          }}
        >
          {DEMOS.map((d, i) => (
            <Link
              key={d.to}
              to={d.to}
              style={{
                textDecoration: "none",
                color: "inherit",
                background: "#FFFFFF",
                border: "1px solid rgba(28,25,23,0.08)",
                borderRadius: 16,
                padding: "24px 22px",
                display: "flex",
                flexDirection: "column",
                gap: 12,
                transition: "all 0.2s ease",
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                animation: `fadeIn 0.4s ease ${0.15 + i * 0.06}s both`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.borderColor = `${d.accent}66`;
                e.currentTarget.style.boxShadow = "0 12px 28px rgba(0,0,0,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.borderColor = "rgba(28,25,23,0.08)";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.05)";
              }}
            >
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: 1.8,
                  color: d.accent,
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                {d.badge}
              </span>
              <h3
                style={{
                  margin: 0,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: -0.3,
                  fontFamily: "'Space Grotesk', system-ui",
                }}
              >
                {d.title}
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: 14,
                  color: "rgba(87,83,78,0.8)",
                  lineHeight: 1.55,
                }}
              >
                {d.desc}
              </p>
              <span
                style={{
                  marginTop: "auto",
                  fontSize: 13,
                  fontWeight: 600,
                  color: d.accent,
                }}
              >
                Open demo →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function BackHome() {
  return (
    <Link
      to="/"
      style={{
        position: "fixed",
        top: 16,
        left: 16,
        zIndex: 100,
        fontSize: 12,
        fontWeight: 600,
        letterSpacing: 0.5,
        color: "#1C1917",
        background: "rgba(255,255,255,0.9)",
        backdropFilter: "blur(8px)",
        border: "1px solid rgba(28,25,23,0.1)",
        borderRadius: 8,
        padding: "8px 12px",
        textDecoration: "none",
        fontFamily: "'DM Sans', system-ui",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
      }}
    >
      ← All demos
    </Link>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route
        path="/chapter-operations"
        element={
          <>
            <BackHome />
            <ChapterOperations />
          </>
        }
      />
      <Route
        path="/events"
        element={
          <>
            <BackHome />
            <EventsCalendar />
          </>
        }
      />
      <Route
        path="/gallery"
        element={
          <>
            <BackHome />
            <BuildersGallery />
          </>
        }
      />
    </Routes>
  );
}
