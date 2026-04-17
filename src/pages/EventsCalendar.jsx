import { useState } from "react";

const SPRINTS = [
  {
    id: 1,
    badge: "SALON",
    badgeColor: "#C2410C",
    title: "Monthly Salon · Toronto",
    desc: "The heartbeat of the Toronto chapter. Members gather for demos, conversation, and open questions about what they are building. Grounded. Un-hyped. Good food.",
    ship: "Informal demos from 2-3 members, paired intros for newcomers, and side conversations that often turn into real collaborations. Leave knowing three people you didn't.",
    date: "May 3, 2026",
    spots: 60,
    spotsLeft: 18,
    builder: { name: "Priya Ramanathan", org: "Toronto Chapter Steward", avatar: "PR" },
    session: "01",
    tags: ["Toronto", "Monthly"],
  },
  {
    id: 2,
    badge: "DEMO NIGHT",
    badgeColor: "#2F6B4E",
    title: "Builders Demo Night · Toronto",
    desc: "Four AICC members each show something they have built in the last 30 days. Real work, working code, honest questions. Anthropic Canada co-hosts.",
    ship: "Four 8-minute demos + open Q&A + open bar. Past demos have led to open-source contributions, partnerships, and two hires.",
    date: "May 17, 2026",
    spots: 80,
    spotsLeft: 24,
    builder: { name: "David Kim", org: "Vancouver Chapter Steward", avatar: "DK" },
    session: "02",
    tags: ["Toronto", "Demo Night"],
  },
  {
    id: 3,
    badge: "ROUNDTABLE",
    badgeColor: "#0E7490",
    title: "Policy × Practice Roundtable · Q2",
    desc: "Quarterly gathering that brings AICC practitioners into the same room as ISED staffers, Open Media, and Canadian AI policy researchers. Chatham House rules.",
    ship: "A short practitioner brief feeds the AICC Institute's Canadian policy contribution. Everyone leaves with at least one new relationship that would have taken months otherwise.",
    date: "Apr 30, 2026",
    spots: 40,
    spotsLeft: 0,
    builder: { name: "Elena Vasquez", org: "Ottawa Chapter Steward", avatar: "EV" },
    session: "03",
    tags: ["Ottawa", "Policy"],
  },
  {
    id: 4,
    badge: "BILINGUE",
    badgeColor: "#6B21A8",
    title: "Montréal Demo Night (bilingue)",
    desc: "La soirée démo mensuelle du chapitre montréalais. Présentations en français et en anglais. Mila researchers often attend. Un vrai rassemblement.",
    ship: "Demos from Montréal-based AICC members, mostly in French with English as needed. Often co-hosted with Mila's practitioner-facing programming. Food is always excellent.",
    date: "May 21, 2026",
    spots: 50,
    spotsLeft: 22,
    builder: { name: "James Okafor", org: "Montréal Chapter Steward", avatar: "JO" },
    session: "04",
    tags: ["Montréal", "Bilingual"],
  },
  {
    id: 5,
    badge: "HACKATHON",
    badgeColor: "#C2410C",
    title: "Pacific AI Hackathon · Vancouver Chapter Launch",
    desc: "The kickoff event for the Vancouver chapter. A weekend hackathon focused on Canadian-first AI infrastructure. Cohere and AWS Canada co-sponsor. 36 hours.",
    ship: "Working demos of whatever teams ship in 36 hours. Past hackathons have produced open-source tools that got adopted by three+ Canadian teams within a month.",
    date: "Jun 6, 2026",
    spots: 80,
    spotsLeft: 45,
    builder: { name: "Priya Ramanathan", org: "Toronto Chapter Steward", avatar: "PR" },
    session: "05",
    tags: ["Vancouver", "Hackathon"],
  },
  {
    id: 6,
    badge: "WORKING GROUP",
    badgeColor: "#0E7490",
    title: "Research × Community Salon · Mila Series",
    desc: "A rolling series where Mila researchers present emerging work to the broader AICC community in language a working practitioner can actually engage with. Fully bilingual.",
    ship: "Research insights translated into practitioner takeaways. Community questions shape what Mila works on next. Co-authorship opportunities arise naturally.",
    date: "Jun 18, 2026",
    spots: 45,
    spotsLeft: 28,
    builder: { name: "Sarah Mitchell", org: "CIFAR · Research Circle", avatar: "SM" },
    session: "06",
    tags: ["Research", "Bilingual"],
  },
  {
    id: 7,
    badge: "COMMUNITY DAY",
    badgeColor: "#2F6B4E",
    title: "Canadian AI Sovereignty Working Session",
    desc: "A full-day working session where AICC members, Open Media, and sovereignty-minded Canadian AI builders collaboratively draft community positions. Not a panel.",
    ship: "A public community brief that feeds into Canadian AI policy conversations. Real positions from real practitioners — not stakeholder-managed talking points.",
    date: "Jun 25, 2026",
    spots: 35,
    spotsLeft: 12,
    builder: { name: "Ahmed Hassan", org: "Sovereignty Working Group", avatar: "AH" },
    session: "07",
    tags: ["Ottawa", "Sovereignty"],
  },
  {
    id: 8,
    badge: "SUMMIT",
    badgeColor: "#C2410C",
    title: "Canadian Chapters Summit · Toronto",
    desc: "The annual gathering of every AICC chapter in Canada. Members, stewards, partners, invited policymakers, and Chappy Asel visiting from the global team. A full day of learning, building, and celebrating.",
    ship: "Keynotes from Canadian AI leaders, member-led demos, policy workshops, chapter steward training, evening reception. Anchor event of the AICC Canada year.",
    date: "Sep 17, 2026",
    spots: 300,
    spotsLeft: 180,
    builder: { name: "Chappy Asel", org: "AI Collective · Visiting", avatar: "CA" },
    session: "08",
    tags: ["Toronto", "Annual Summit"],
  },
];

const FEATURES = [
  { icon: "◆", label: "142 active members", sub: "Across 4 Canadian chapters" },
  { icon: "◈", label: "Member-led", sub: "Chapter Stewards, not staff" },
  { icon: "▲", label: "Free to attend", sub: "Most events, always" },
  { icon: "◉", label: "Gallery access", sub: "Share work, find collaborators" },
];

function Avatar({ initials }) {
  return (
    <div
      style={{
        width: 36,
        height: 36,
        borderRadius: "50%",
        background: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 13,
        fontWeight: 700,
        color: "#fff",
        letterSpacing: 0.5,
        flexShrink: 0,
      }}
    >
      {initials}
    </div>
  );
}

function Badge({ text, color }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: 1.2,
        textTransform: "uppercase",
        color: color,
        fontFamily: "'JetBrains Mono', 'SF Mono', monospace",
      }}
    >
      <span
        style={{
          width: 7,
          height: 7,
          borderRadius: "50%",
          background: color,
          boxShadow: `0 0 8px ${color}60`,
        }}
      />
      {text}
    </span>
  );
}

function SessionNumber({ num }) {
  return (
    <span
      style={{
        fontSize: 64,
        fontWeight: 800,
        lineHeight: 1,
        color: "transparent",
        WebkitTextStroke: "1.5px rgba(194,65,12,0.22)",
        fontFamily: "'Space Grotesk', 'DM Sans', system-ui",
        position: "absolute",
        top: 12,
        right: 16,
        userSelect: "none",
        pointerEvents: "none",
      }}
    >
      {num}
    </span>
  );
}

function SprintCard({ sprint, index }) {
  const [hovered, setHovered] = useState(false);
  const isFull = sprint.spotsLeft === 0;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        background: hovered
          ? "linear-gradient(135deg, #FDFBF7, #F3EEE4)"
          : "#FFFFFF",
        border: hovered
          ? "1px solid rgba(194,65,12,0.4)"
          : "1px solid rgba(28,25,23,0.08)",
        borderRadius: 16,
        padding: "28px 24px 24px",
        display: "flex",
        flexDirection: "column",
        gap: 16,
        transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
        transform: hovered ? "translateY(-2px)" : "none",
        boxShadow: hovered
          ? "0 20px 40px rgba(0,0,0,0.3), 0 0 0 1px rgba(194,65,12,0.15)"
          : "0 4px 12px rgba(0,0,0,0.2)",
        overflow: "hidden",
        animation: `fadeSlideIn 0.5s ease ${index * 0.08}s both`,
      }}
    >
      <SessionNumber num={sprint.session} />
      <Badge text={sprint.badge} color={sprint.badgeColor} />
      <div>
        <h3
          style={{
            margin: 0,
            fontSize: 20,
            fontWeight: 700,
            color: "#1C1917",
            lineHeight: 1.3,
            fontFamily: "'Space Grotesk', 'DM Sans', system-ui",
            letterSpacing: -0.3,
            paddingRight: 40,
          }}
        >
          {sprint.title}
        </h3>
        <p
          style={{
            margin: "8px 0 0",
            fontSize: 14,
            color: "rgba(87,83,78,0.85)",
            lineHeight: 1.55,
            fontFamily: "'DM Sans', system-ui",
          }}
        >
          {sprint.desc}
        </p>
      </div>

      {/* WHAT TO EXPECT */}
      <div
        style={{
          background: "rgba(194,65,12,0.06)",
          border: "1px solid rgba(194,65,12,0.12)",
          borderRadius: 10,
          padding: "14px 16px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 8,
          }}
        >
          <span style={{ fontSize: 14 }}>🚀</span>
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              color: "#C2410C",
              fontFamily: "'JetBrains Mono', 'SF Mono', monospace",
            }}
          >
            WHAT TO EXPECT
          </span>
        </div>
        <p
          style={{
            margin: 0,
            fontSize: 13.5,
            color: "rgba(28,25,23,0.85)",
            lineHeight: 1.5,
            fontFamily: "'DM Sans', system-ui",
          }}
        >
          {sprint.ship}
        </p>
      </div>

      {/* Meta row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 13,
          color: "rgba(87,83,78,0.7)",
          fontFamily: "'DM Sans', system-ui",
        }}
      >
        <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <span style={{ fontSize: 14 }}>📅</span> {sprint.date}
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <span style={{ fontSize: 14 }}>👥</span>{" "}
          {isFull ? (
            <span
              style={{
                color: "#EF4444",
                fontWeight: 600,
                fontSize: 11,
                background: "rgba(239,68,68,0.12)",
                padding: "2px 8px",
                borderRadius: 6,
                letterSpacing: 0.5,
              }}
            >
              Full
            </span>
          ) : (
            `${sprint.spotsLeft} spots`
          )}
        </span>
        <div style={{ display: "flex", gap: 6, marginLeft: "auto" }}>
          {sprint.tags.map((t) => (
            <span
              key={t}
              style={{
                fontSize: 11,
                color: "rgba(120,113,108,0.65)",
                background: "rgba(255,255,255,0.04)",
                padding: "2px 8px",
                borderRadius: 6,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div
        style={{
          height: 1,
          background:
            "linear-gradient(90deg, transparent, rgba(28,25,23,0.08), transparent)",
        }}
      />

      {/* Builder + CTA */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Avatar initials={sprint.builder.avatar} />
          <div>
            <div
              style={{
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: 1.2,
                textTransform: "uppercase",
                color: "rgba(120,113,108,0.5)",
                marginBottom: 2,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              Lead Builder
            </div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: "#1C1917",
                fontFamily: "'DM Sans', system-ui",
              }}
            >
              {sprint.builder.name}
            </div>
            <div
              style={{
                fontSize: 12,
                color: "rgba(120,113,108,0.65)",
                fontFamily: "'DM Sans', system-ui",
              }}
            >
              {sprint.builder.org}
            </div>
          </div>
        </div>
        <button
          style={{
            background: isFull
              ? "rgba(28,25,23,0.04)"
              : "#C2410C",
            color: isFull ? "rgba(120,113,108,0.5)" : "#fff",
            border: "none",
            borderRadius: 10,
            padding: "10px 20px",
            fontSize: 14,
            fontWeight: 600,
            cursor: isFull ? "default" : "pointer",
            fontFamily: "'DM Sans', system-ui",
            transition: "all 0.2s ease",
            boxShadow: isFull
              ? "none"
              : "0 4px 12px rgba(194,65,12,0.3)",
            letterSpacing: 0.3,
          }}
        >
          {isFull ? "Waitlist" : "RSVP →"}
        </button>
      </div>
    </div>
  );
}

export default function AICCEventsCalendar() {
  const [filter, setFilter] = useState("all");

  const filtered =
    filter === "all"
      ? SPRINTS
      : SPRINTS.filter((s) => s.badge === filter);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#FAF7F2",
        color: "#1C1917",
        fontFamily: "'DM Sans', system-ui",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(194,65,12,0.3); border-radius: 3px; }
      `}</style>

      {/* Ambient glow */}
      <div
        style={{
          position: "fixed",
          top: -200,
          left: "50%",
          transform: "translateX(-50%)",
          width: 800,
          height: 600,
          background:
            "radial-gradient(ellipse, rgba(194,65,12,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "fixed",
          bottom: -300,
          right: -200,
          width: 600,
          height: 600,
          background:
            "radial-gradient(ellipse, rgba(16,185,129,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div
        style={{
          maxWidth: 960,
          margin: "0 auto",
          padding: "48px 24px 80px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Now accepting */}
        <div
          style={{
            textAlign: "center",
            marginBottom: 16,
            animation: "fadeSlideIn 0.5s ease both",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 2.5,
              textTransform: "uppercase",
              color: "#2F6B4E",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#2F6B4E",
                boxShadow: "0 0 12px rgba(47,107,78,0.35)",
                animation: "pulse 2s ease infinite",
              }}
            />
            Spring 2026 · Open to the Canadian community
          </span>
        </div>

        {/* Hero */}
        <div
          style={{
            textAlign: "center",
            marginBottom: 48,
            animation: "fadeSlideIn 0.5s ease 0.1s both",
          }}
        >
          <h1
            style={{
              fontSize: "clamp(40px, 6vw, 64px)",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2,
              fontFamily: "'Space Grotesk', system-ui",
              margin: "0 0 16px",
              color: "#1C1917",
            }}
          >
            Canadian AI,{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, #C2410C, #9A3412, #2F6B4E)",
                backgroundSize: "200% 200%",
                animation: "gradientShift 4s ease infinite",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              gathered in person.
            </span>
          </h1>
          <p
            style={{
              fontSize: 17,
              color: "rgba(87,83,78,0.8)",
              maxWidth: 580,
              margin: "0 auto",
              lineHeight: 1.6,
              fontFamily: "'DM Sans', system-ui",
            }}
          >
            Salons, demo nights, policy roundtables, and hackathons across Toronto, Montréal, Vancouver, and Ottawa.
            Grounded in trust, openness, and what it actually means to build AI well in Canada.
          </p>
        </div>

        {/* Feature pills */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 32,
            marginBottom: 56,
            flexWrap: "wrap",
            animation: "fadeSlideIn 0.5s ease 0.2s both",
          }}
        >
          {FEATURES.map((f, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: "rgba(194,65,12,0.08)",
                  border: "1px solid rgba(194,65,12,0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                }}
              >
                {f.icon}
              </div>
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#1C1917",
                  fontFamily: "'Space Grotesk', system-ui",
                }}
              >
                {f.label}
              </span>
              <span
                style={{
                  fontSize: 12,
                  color: "rgba(120,113,108,0.65)",
                  textAlign: "center",
                }}
              >
                {f.sub}
              </span>
            </div>
          ))}
        </div>

        {/* Section header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 24,
            animation: "fadeSlideIn 0.5s ease 0.3s both",
          }}
        >
          <h2
            style={{
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: "rgba(120,113,108,0.65)",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            2026 Events Calendar
          </h2>
          <div style={{ display: "flex", gap: 8 }}>
            {["all", "SALON", "DEMO NIGHT", "ROUNDTABLE", "HACKATHON"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  background:
                    filter === f
                      ? "rgba(194,65,12,0.15)"
                      : "rgba(28,25,23,0.03)",
                  border:
                    filter === f
                      ? "1px solid rgba(194,65,12,0.3)"
                      : "1px solid rgba(28,25,23,0.08)",
                  borderRadius: 8,
                  padding: "6px 14px",
                  fontSize: 12,
                  fontWeight: 600,
                  color:
                    filter === f
                      ? "#C2410C"
                      : "rgba(120,113,108,0.65)",
                  cursor: "pointer",
                  fontFamily: "'DM Sans', system-ui",
                  transition: "all 0.2s ease",
                }}
              >
                {f === "all" ? "All" : f.charAt(0) + f.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Sprints grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(420px, 1fr))",
            gap: 20,
          }}
        >
          {filtered.map((s, i) => (
            <SprintCard key={s.id} sprint={s} index={i} />
          ))}
        </div>

        {/* Footer CTA */}
        <div
          style={{
            textAlign: "center",
            marginTop: 64,
            padding: "40px 32px",
            background: "rgba(194,65,12,0.04)",
            border: "1px solid rgba(194,65,12,0.1)",
            borderRadius: 20,
            animation: "fadeSlideIn 0.5s ease 0.5s both",
          }}
        >
          <p
            style={{
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: "#C2410C",
              marginBottom: 12,
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            AI Collective Canada
          </p>
          <h3
            style={{
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: -0.8,
              color: "#1C1917",
              marginBottom: 12,
              fontFamily: "'Space Grotesk', system-ui",
            }}
          >
            AI is built in conversation. Come join ours.
          </h3>
          <p
            style={{
              fontSize: 15,
              color: "rgba(87,83,78,0.75)",
              maxWidth: 540,
              margin: "0 auto 24px",
              lineHeight: 1.6,
            }}
          >
            AICC Canada is free to join. Most events are free to attend. We
            exist because the conversations happening in public — conference
            keynotes, vendor pitches, LinkedIn threads — miss what's actually
            shaping Canadian AI.
          </p>
          <button
            style={{
              background: "#C2410C",
              color: "#fff",
              border: "none",
              borderRadius: 12,
              padding: "14px 36px",
              fontSize: 16,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "'Space Grotesk', system-ui",
              boxShadow: "0 8px 24px rgba(194,65,12,0.25)",
              letterSpacing: 0.3,
            }}
          >
            Join the Community →
          </button>
        </div>
      </div>
    </div>
  );
}
