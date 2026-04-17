import { useState } from "react";

// ========== AICC DESIGN TOKENS ==========
// Warm, community-first palette. Cream base, deep forest green for depth,
// amber for primary accent. Deliberately grounded and human rather than VC-slick.
const COLORS = {
  bg: "#FAF7F2",                 // warm cream
  surface: "#F3EEE4",
  surfaceHover: "#ECE5D8",
  card: "#FFFFFF",
  cardElevated: "#FDFBF7",
  border: "#E5DFCF",
  borderLight: "#D4CDB8",
  accent: "#C2410C",             // warm amber — primary community color
  accentGlow: "rgba(194, 65, 12, 0.10)",
  accentSoft: "#FEF3E8",
  accentDeep: "#9A3412",
  green: "#2F6B4E",              // forest green — secondary/positive signal
  greenGlow: "rgba(47, 107, 78, 0.10)",
  greenDeep: "#1F4A36",
  amber: "#B45309",
  amberGlow: "rgba(180, 83, 9, 0.10)",
  amberDeep: "#78350F",
  red: "#B91C1C",
  redGlow: "rgba(185, 28, 28, 0.10)",
  redDeep: "#7F1D1D",
  purple: "#6B21A8",
  purpleGlow: "rgba(107, 33, 168, 0.10)",
  purpleDeep: "#4C1D95",
  pink: "#BE185D",
  pinkGlow: "rgba(190, 24, 93, 0.10)",
  cyan: "#0E7490",
  cyanGlow: "rgba(14, 116, 144, 0.10)",
  textPrimary: "#1C1917",         // warm near-black
  textSecondary: "#57534E",
  textMuted: "#78716C",
  textDim: "#A8A29E",
};

// ========== MOCK DATA (V2: expanded with CSD signals, pairing reasoning, co-facilitator track) ==========

const programs = [
  { id: "p1", name: "Toronto Chapter · Monthly Salon", sponsor: "Anthropic Canada", participants: 142, session: 5, status: "active" },
  { id: "p2", name: "Montréal Chapter · Series francophone", sponsor: "Mila · Cohere", participants: 98, session: 3, status: "active" },
  { id: "p3", name: "Vancouver Chapter · Pacific AI Hackathon", sponsor: "AWS Canada", participants: 76, session: 1, status: "launching" },
  { id: "p4", name: "Canada-wide · Policy Roundtable Series", sponsor: "ISED · CIFAR", participants: 64, session: 2, status: "active" },
];

const participants = [
  {
    name: "Priya Ramanathan", company: "Independent researcher · Toronto", avatar: "PR",
    session: 5, progress: 72, status: "on-track",
    aiTools: 4, hoursSaved: 14, lastActive: "2h ago",
    risk: "low", riskScore: 18,
    csdSignals: { variance: "stable", autocorr: "low", recovery: "fast" },
    nextAction: "Presenting at Toronto demo night · May 3",
    triad: "Research circle (with D. Kim, M. Obi)",
    useCases: 3, portfolioViews: 47,
    facilitatorNote: "Strong contributor. Candidate for Chapter Steward role.",
  },
  {
    name: "Marcus Obi", company: "ML Engineer · RBC AI", avatar: "MO",
    session: 5, progress: 65, status: "on-track",
    aiTools: 3, hoursSaved: 9, lastActive: "1d ago",
    risk: "low", riskScore: 24,
    csdSignals: { variance: "stable", autocorr: "low", recovery: "fast" },
    nextAction: "Co-leading agent workflows working group",
    triad: "Research circle (with P. Ramanathan, D. Kim)",
    useCases: 2, portfolioViews: 28,
    facilitatorNote: "Quiet but consistent. Showing up to every event.",
  },
  {
    name: "Fatima Al-Hassan", company: "Founder · Climate AI startup", avatar: "FA",
    session: 4, status: "at-risk", progress: 41,
    aiTools: 2, hoursSaved: 4, lastActive: "5d ago",
    risk: "high", riskScore: 82,
    csdSignals: { variance: "rising", autocorr: "high", recovery: "slow" },
    nextAction: "Chapter steward outreach scheduled. Warm re-engagement.",
    triad: "Climate circle (with S. Mitchell, E. Vasquez)",
    useCases: 1, portfolioViews: 11,
    facilitatorNote: "Engagement falling off. Last event attended was March salon. Not a concern worth pushing — community is voluntary, but worth a gentle touch.",
  },
  {
    name: "James Okafor", company: "Principal Engineer · Shopify", avatar: "JO",
    session: 5, progress: 88, status: "ahead",
    aiTools: 6, hoursSaved: 21, lastActive: "3h ago",
    risk: "low", riskScore: 8,
    csdSignals: { variance: "stable", autocorr: "low", recovery: "fast" },
    nextAction: "Leading June hackathon as Chapter Steward",
    triad: "Builders circle (with A. Hassan, Z. Patel)",
    useCases: 4, portfolioViews: 89,
    facilitatorNote: "Chapter Steward candidate. Consistently shows up, brings friends, ships work.",
  },
  {
    name: "Sarah Mitchell", company: "Policy researcher · CIFAR", avatar: "SM",
    session: 5, progress: 55, status: "on-track",
    aiTools: 3, hoursSaved: 8, lastActive: "12h ago",
    risk: "medium", riskScore: 52,
    csdSignals: { variance: "stable", autocorr: "medium", recovery: "medium" },
    nextAction: "Policy roundtable attendance Thu",
    triad: "Climate circle (with F. Al-Hassan, E. Vasquez)",
    useCases: 2, portfolioViews: 23,
    facilitatorNote: "Bridges researchers and practitioners well. Good at setting tone.",
  },
  {
    name: "David Kim", company: "Indie builder · AI agents", avatar: "DK",
    session: 5, progress: 81, status: "ahead",
    aiTools: 5, hoursSaved: 16, lastActive: "1h ago",
    risk: "low", riskScore: 12,
    csdSignals: { variance: "stable", autocorr: "low", recovery: "fast" },
    nextAction: "Leading Demo Night · May 17",
    triad: "Research circle (with P. Ramanathan, M. Obi)",
    useCases: 3, portfolioViews: 64,
    facilitatorNote: "Chapter Steward candidate. Generous with time and attention.",
  },
  {
    name: "Elena Vasquez", company: "Attorney · AI & the law clinic", avatar: "EV",
    session: 5, progress: 48, status: "at-risk",
    aiTools: 2, hoursSaved: 5, lastActive: "3d ago",
    risk: "medium", riskScore: 61,
    csdSignals: { variance: "rising", autocorr: "medium", recovery: "slow" },
    nextAction: "Invited to co-moderate policy roundtable",
    triad: "Climate circle (with F. Al-Hassan, S. Mitchell)",
    useCases: 1, portfolioViews: 17,
    facilitatorNote: "Wants more policy-first programming. Flag for roundtable lead conversation.",
  },
  {
    name: "Ahmed Hassan", company: "Founder · Canadian AI sovereignty", avatar: "AH",
    session: 5, progress: 70, status: "on-track",
    aiTools: 4, hoursSaved: 12, lastActive: "6h ago",
    risk: "low", riskScore: 22,
    csdSignals: { variance: "stable", autocorr: "low", recovery: "fast" },
    nextAction: "Contributing to Canadian AI Sovereignty white paper",
    triad: "Builders circle (with J. Okafor, Z. Patel)",
    useCases: 2, portfolioViews: 34,
    facilitatorNote: "Strong voice in sovereignty conversations. Good bridge to Open Media.",
  },
];

const sessions = [
  { num: 1, title: "Trust & AI · Opening Salon", date: "Jan 15", attendance: "136/142", nps: 82, topInsight: "67% of attendees named trust-building with their own teams as top 2026 priority" },
  { num: 2, title: "Builders Demo Night · Toronto", date: "Feb 5", attendance: "129/142", nps: 88, topInsight: "Average 3.2 projects shown publicly for the first time that night" },
  { num: 3, title: "Policy Roundtable · Canadian AI Sovereignty", date: "Feb 26", attendance: "134/142", nps: 91, topInsight: "Highest engagement. Open Media and ISED staffers co-present." },
  { num: 4, title: "Cross-Chapter Hackathon · Build Weekend", date: "Mar 19", attendance: "122/142", nps: 85, topInsight: "34 working projects shipped across Toronto, Montreal, Vancouver." },
  { num: 5, title: "Practitioner Salon · Agent Workflows", date: "Apr 9", attendance: "114/142", nps: null, topInsight: "Current event. 3 at-risk members flagged by engagement model." },
  { num: 6, title: "Policy × Practice · Quarterly Roundtable", date: "Apr 30", attendance: null, nps: null, topInsight: null },
  { num: 7, title: "Builders Demo Night · Montreal (bilingue)", date: "May 21", attendance: null, nps: null, topInsight: null },
  { num: 8, title: "Canadian Chapters Summit · Toronto", date: "Jun 11", attendance: null, nps: null, topInsight: null },
];

const aiInsights = [
  { type: "critical", icon: "⚠", title: "Engagement signal: Fatima Al-Hassan drifting from chapter events",
    body: "Member hasn't attended the last two events. Engagement variance model predicts 82% probability of disengagement within 30 days. Community is voluntary — no pressure — but a warm check-in from a chapter steward is worth a try. Model accuracy in prior chapters: 88.2%.",
    priority: "high", action: "Steward outreach", linkedParticipant: "Fatima Al-Hassan" },
  { type: "pairing", icon: "⇄", title: "Circle recommendation: Vasquez ↔ Kim",
    body: "Elena (policy attorney) and David (indie agent builder) share strong overlap in AI governance questions but haven't crossed paths. Match score: 0.89 (domain complement + conversation style + both active in April events). Cross-discipline pairings produced the strongest reported connection value last quarter.",
    priority: "medium", action: "Create intro", linkedParticipant: "Elena Vasquez" },
  { type: "opportunity", icon: "★", title: "Chapter Steward pipeline: 2 high-contribution members",
    body: "James Okafor and David Kim consistently bring people, ship work, and contribute without being asked. Both match the steward profile for Vancouver chapter launch. Recommendation: invite to co-lead the June hackathon as a trial.",
    priority: "medium", action: "Invite to lead", linkedParticipant: null },
  { type: "insight", icon: "◆", title: "Policy Roundtable drove cohort-wide engagement lift",
    body: "Chapter attendance jumped 40% the week following the Canadian AI Sovereignty roundtable. Open Media and ISED co-presenters surfaced in every post-event conversation for a week. Pattern holds across last three quarters. Lead with policy-forward programming for new chapter launches.",
    priority: "low", action: "Log pattern", linkedParticipant: null },
  { type: "content", icon: "▸", title: "April salon host brief auto-generated",
    body: "Pre-event brief for the April Practitioner Salon on Agent Workflows is ready. Covers: (1) members to warmly introduce (3 newcomers flagged), (2) recurring threads from previous salons worth surfacing, (3) two members with strong agent builds ready to demo informally, (4) suggested opening question. Prep time saved vs manual: ~35 minutes.",
    priority: "low", action: "Review brief", linkedParticipant: null },
];

const sectors = [
  { name: "Builders / Engineers", count: 6, color: "#C2410C" },
  { name: "Researchers", count: 5, color: "#2F6B4E" },
  { name: "Policy & Legal", count: 4, color: "#0E7490" },
  { name: "Founders", count: 3, color: "#6B21A8" },
  { name: "Creatives", count: 3, color: "#BE185D" },
  { name: "Students & Newcomers", count: 3, color: "#B45309" },
];

const impactSummary = {
  totalHoursSaved: 368,
  avgHoursSavedPerWeek: 2.4,
  netAfterRework: 2.1,
  toolsAdopted: 52,
  useCasesDocumented: 19,
  revenueImpactReported: "$127K",
  npsAvg: 87,
  completionProjection: 91,
};

// ========== REUSABLE COMPONENTS ==========

function StatusBadge({ status }) {
  const map = {
    "on-track": { bg: COLORS.greenGlow, color: COLORS.green, label: "On Track" },
    "at-risk": { bg: COLORS.redGlow, color: COLORS.red, label: "At Risk" },
    "ahead": { bg: COLORS.purpleGlow, color: COLORS.purple, label: "Ahead" },
  };
  const s = map[status] || map["on-track"];
  return (
    <span style={{ background: s.bg, color: s.color, padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, letterSpacing: 0.3 }}>
      {s.label}
    </span>
  );
}

function RiskBadge({ risk, score }) {
  const map = {
    low: { color: COLORS.green, label: "LOW", bg: COLORS.greenGlow },
    medium: { color: COLORS.amber, label: "MED", bg: COLORS.amberGlow },
    high: { color: COLORS.red, label: "HIGH", bg: COLORS.redGlow },
  };
  const s = map[risk] || map.low;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <span style={{ background: s.bg, color: s.color, padding: "2px 8px", borderRadius: 4, fontSize: 10, fontWeight: 700, letterSpacing: 0.6 }}>
        {s.label}
      </span>
      <span style={{ color: COLORS.textMuted, fontSize: 11, fontFamily: "ui-monospace, monospace" }}>{score}</span>
    </div>
  );
}

function ProgressBar({ value, color, height = 6 }) {
  return (
    <div style={{ width: "100%", height, background: COLORS.border, borderRadius: height / 2, overflow: "hidden" }}>
      <div style={{ width: `${value}%`, height: "100%", background: color || COLORS.accent, borderRadius: height / 2, transition: "width 0.6s ease" }} />
    </div>
  );
}

function MetricCard({ label, value, sub, color, icon, trend }) {
  return (
    <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "20px 24px", flex: 1, minWidth: 180 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <div style={{ fontSize: 12, color: COLORS.textSecondary, letterSpacing: 0.4, textTransform: "uppercase", fontWeight: 600 }}>{label}</div>
        {icon && <div style={{ fontSize: 16, opacity: 0.7 }}>{icon}</div>}
      </div>
      <div style={{ fontSize: 32, fontWeight: 700, color: color || COLORS.textPrimary, lineHeight: 1.1, letterSpacing: -0.5 }}>{value}</div>
      {sub && (
        <div style={{ marginTop: 6, display: "flex", alignItems: "center", gap: 6 }}>
          {trend && (
            <span style={{ fontSize: 11, color: trend.startsWith("+") ? COLORS.green : COLORS.red, fontWeight: 600 }}>{trend}</span>
          )}
          <div style={{ fontSize: 12, color: COLORS.textMuted }}>{sub}</div>
        </div>
      )}
    </div>
  );
}

function Avatar({ initials, size = 36, color }) {
  const colors = [COLORS.accent, COLORS.green, COLORS.purple, COLORS.amber, COLORS.pink, COLORS.cyan];
  const idx = initials.charCodeAt(0) % colors.length;
  return (
    <div style={{
      width: size, height: size, borderRadius: size / 2,
      background: `linear-gradient(135deg, ${color || colors[idx]}, ${colors[(idx + 2) % colors.length]})`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.38, fontWeight: 700, color: "#fff",
      flexShrink: 0,
    }}>
      {initials}
    </div>
  );
}

function CSDSignal({ signals }) {
  // Critical Slowing Down visualization - 3 small indicator dots
  const map = {
    stable: COLORS.green, low: COLORS.green, fast: COLORS.green,
    medium: COLORS.amber,
    rising: COLORS.red, high: COLORS.red, slow: COLORS.red,
  };
  return (
    <div style={{ display: "flex", gap: 4 }}>
      {["variance", "autocorr", "recovery"].map(k => (
        <div key={k} title={`${k}: ${signals[k]}`} style={{
          width: 8, height: 8, borderRadius: 4,
          background: map[signals[k]] || COLORS.textDim,
          boxShadow: signals[k] === "rising" || signals[k] === "high" || signals[k] === "slow" ? `0 0 8px ${COLORS.red}` : "none",
        }} />
      ))}
    </div>
  );
}

// ========== MAIN COMPONENT ==========

export default function BackendDashboardV2() {
  const [activeProgram, setActiveProgram] = useState(programs[0].id);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedParticipant, setSelectedParticipant] = useState(null);
  const [briefOpen, setBriefOpen] = useState(false);

  const currentProgram = programs.find(p => p.id === activeProgram);

  const tabs = [
    { id: "overview", label: "Overview", icon: "◆" },
    { id: "participants", label: "Members", icon: "◇" },
    { id: "ai-engine", label: "AI Signals", icon: "✦" },
    { id: "sessions", label: "Events", icon: "▸" },
    { id: "impact", label: "Reports", icon: "▲" },
    { id: "tier3", label: "Chapters", icon: "▣" },
  ];

  return (
    <div style={{
      background: COLORS.bg,
      minHeight: "100vh",
      color: COLORS.textPrimary,
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    }}>
      {/* ==== HEADER ==== */}
      <div style={{
        background: `linear-gradient(180deg, ${COLORS.surface} 0%, ${COLORS.bg} 100%)`,
        borderBottom: `1px solid ${COLORS.border}`,
        padding: "18px 32px",
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 10,
              background: COLORS.accent,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 13, fontWeight: 800, color: "#fff", letterSpacing: 0.2,
            }}>
              AICC
            </div>
            <div>
              <div style={{ fontSize: 19, fontWeight: 700, letterSpacing: -0.4, color: COLORS.textPrimary }}>AICC Chapter Operations</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>AI Collective Canada · Chapter Health Dashboard</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, background: COLORS.greenGlow, padding: "6px 12px", borderRadius: 20 }}>
              <div style={{ width: 8, height: 8, borderRadius: 4, background: COLORS.green, boxShadow: `0 0 12px ${COLORS.green}` }} />
              <span style={{ fontSize: 12, color: COLORS.green, fontWeight: 600 }}>AI Engine · Online</span>
            </div>
            <Avatar initials="PF" size={36} />
          </div>
        </div>

        {/* Program selector */}
        <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 4 }}>
          {programs.map(p => (
            <button
              key={p.id}
              onClick={() => setActiveProgram(p.id)}
              style={{
                background: activeProgram === p.id ? COLORS.accentGlow : "transparent",
                border: `1px solid ${activeProgram === p.id ? COLORS.accent : COLORS.border}`,
                color: activeProgram === p.id ? COLORS.accent : COLORS.textSecondary,
                padding: "10px 16px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 0.2s ease",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <span>{p.name}</span>
              <span style={{ fontSize: 11, color: COLORS.textMuted, fontWeight: 500 }}>· {p.participants}p · S{p.session}/8</span>
              {p.status === "launching" && <span style={{ fontSize: 10, background: COLORS.amberGlow, color: COLORS.amber, padding: "1px 6px", borderRadius: 3, fontWeight: 700 }}>LAUNCHING</span>}
            </button>
          ))}
        </div>
      </div>

      {/* ==== TABS ==== */}
      <div style={{ borderBottom: `1px solid ${COLORS.border}`, padding: "0 32px", background: COLORS.bg }}>
        <div style={{ display: "flex", gap: 4 }}>
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              style={{
                background: "transparent",
                border: "none",
                borderBottom: `2px solid ${activeTab === t.id ? COLORS.accent : "transparent"}`,
                color: activeTab === t.id ? COLORS.textPrimary : COLORS.textSecondary,
                padding: "14px 18px",
                fontSize: 14,
                fontWeight: activeTab === t.id ? 600 : 500,
                cursor: "pointer",
                transition: "all 0.2s ease",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span style={{ fontSize: 14 }}>{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* ==== MAIN CONTENT ==== */}
      <div style={{ padding: "28px 32px", maxWidth: 1400, margin: "0 auto" }}>
        {activeTab === "overview" && <OverviewTab />}
        {activeTab === "participants" && <ParticipantsTab onSelect={setSelectedParticipant} />}
        {activeTab === "ai-engine" && <AIEngineTab onOpenBrief={() => setBriefOpen(true)} />}
        {activeTab === "sessions" && <SessionsTab />}
        {activeTab === "impact" && <ImpactTab />}
        {activeTab === "tier3" && <Tier3Tab />}
      </div>

      {/* Modals */}
      {selectedParticipant && <ParticipantDetail participant={selectedParticipant} onClose={() => setSelectedParticipant(null)} />}
      {briefOpen && <CoachingBriefModal onClose={() => setBriefOpen(false)} />}
    </div>
  );
}

// ========== OVERVIEW TAB ==========
function OverviewTab() {
  return (
    <>
      {/* Top row: key metrics */}
      <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
        <MetricCard label="Chapter Health" value="87" sub="NPS across 4 completed sessions" color={COLORS.green} icon="💚" trend="+3" />
        <MetricCard label="Active Member Ratio" value="91%" sub="vs. 85% baseline target" color={COLORS.accent} icon="🎯" trend="+6pp" />
        <MetricCard label="Avg events attended" value="2.1h" sub="per member this quarter" color={COLORS.purple} icon="⏱" trend="+0.4h" />
        <MetricCard label="At-Risk Members" value="3" sub="CSD model · 88.2% accuracy" color={COLORS.amber} icon="⚠" />
      </div>

      {/* Two columns */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
        {/* AI Insights feed */}
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "24px 28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 4, letterSpacing: -0.3 }}>AI Engine · Live Insights</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted }}>Updated 3 minutes ago · 5 new signals</div>
            </div>
            <button style={{ background: COLORS.accentGlow, border: `1px solid ${COLORS.accent}`, color: COLORS.accent, padding: "6px 12px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
              View all →
            </button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {aiInsights.slice(0, 4).map((ins, i) => (
              <InsightCard key={i} insight={ins} />
            ))}
          </div>
        </div>

        {/* Cohort composition + ecosystem */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "24px 28px" }}>
            <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 16, letterSpacing: -0.2 }}>Cohort composition</div>
            {sectors.map(s => (
              <div key={s.name} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                  <span style={{ fontSize: 13, color: COLORS.textPrimary }}>{s.name}</span>
                  <span style={{ fontSize: 12, color: COLORS.textMuted, fontFamily: "ui-monospace, monospace" }}>{s.count}</span>
                </div>
                <ProgressBar value={(s.count / 24) * 100} color={s.color} height={4} />
              </div>
            ))}
          </div>

          <div style={{ background: `linear-gradient(135deg, ${COLORS.accentSoft}, ${COLORS.card})`, border: `1px solid ${COLORS.accent}`, borderRadius: 14, padding: "20px 24px" }}>
            <div style={{ fontSize: 11, color: COLORS.accent, fontWeight: 700, letterSpacing: 1.2, marginBottom: 8 }}>FLYWHEEL SIGNAL</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: COLORS.textPrimary, lineHeight: 1.5, marginBottom: 10 }}>
              2 Chapter Steward candidates emerging from Toronto.
            </div>
            <div style={{ fontSize: 12, color: COLORS.textSecondary, lineHeight: 1.5 }}>
              James Okafor and David Kim both scored above 0.8 on Chapter Steward fit. Invite to co-lead the June Vancouver hackathon as a trial run.
            </div>
          </div>
        </div>
      </div>

      {/* Bottom: Session pacing */}
      <div style={{ marginTop: 20, background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "24px 28px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: -0.2 }}>Event pacing · Toronto 2026</div>
          <div style={{ fontSize: 12, color: COLORS.textMuted }}>Event 5 of 8 · Halfway through Canadian Chapters calendar</div>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
          {sessions.map(s => (
            <div key={s.num} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={{
                width: "100%", height: 6, borderRadius: 3,
                background: s.nps ? COLORS.green : s.num === 5 ? COLORS.accent : COLORS.border,
                boxShadow: s.num === 5 ? `0 0 12px ${COLORS.accent}` : "none",
              }} />
              <div style={{ fontSize: 10, color: COLORS.textMuted, fontFamily: "ui-monospace, monospace" }}>{s.num}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// ========== INSIGHT CARD ==========
function InsightCard({ insight }) {
  const map = {
    critical: { color: COLORS.red, bg: COLORS.redGlow, border: COLORS.red },
    pairing: { color: COLORS.purple, bg: COLORS.purpleGlow, border: COLORS.purple },
    opportunity: { color: COLORS.amber, bg: COLORS.amberGlow, border: COLORS.amber },
    insight: { color: COLORS.accent, bg: COLORS.accentGlow, border: COLORS.accent },
    content: { color: COLORS.cyan, bg: COLORS.cyanGlow, border: COLORS.cyan },
  };
  const s = map[insight.type] || map.insight;
  return (
    <div style={{
      background: COLORS.surface,
      border: `1px solid ${COLORS.borderLight}`,
      borderLeft: `3px solid ${s.border}`,
      borderRadius: 8,
      padding: "14px 16px",
      display: "flex",
      gap: 14,
    }}>
      <div style={{
        width: 32, height: 32, borderRadius: 8,
        background: s.bg, display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 14, flexShrink: 0,
      }}>
        {insight.icon}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary, lineHeight: 1.35 }}>{insight.title}</div>
          {insight.action && (
            <button style={{
              background: s.bg, border: `1px solid ${s.border}`, color: s.color,
              padding: "4px 10px", borderRadius: 4, fontSize: 11, fontWeight: 600, cursor: "pointer",
              whiteSpace: "nowrap", marginLeft: 12,
            }}>
              {insight.action} →
            </button>
          )}
        </div>
        <div style={{ fontSize: 12, color: COLORS.textSecondary, lineHeight: 1.55 }}>{insight.body}</div>
      </div>
    </div>
  );
}

// ========== PARTICIPANTS TAB ==========
function ParticipantsTab({ onSelect }) {
  return (
    <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, overflow: "hidden" }}>
      <div style={{ padding: "20px 24px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>All members · 142 active</div>
          <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>CSD signals shown as 3 dots: variance · autocorrelation · recovery</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button style={{ background: "transparent", border: `1px solid ${COLORS.border}`, color: COLORS.textSecondary, padding: "6px 12px", borderRadius: 6, fontSize: 12, fontWeight: 500, cursor: "pointer" }}>Filter: All</button>
          <button style={{ background: COLORS.accentGlow, border: `1px solid ${COLORS.accent}`, color: COLORS.accent, padding: "6px 12px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Export CSV</button>
        </div>
      </div>

      <div style={{ overflow: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: COLORS.surface }}>
              {["Member", "Status", "Engagement", "Risk", "Tools", "Events", "Last active", "Circle"].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "12px 16px", fontSize: 11, fontWeight: 600, color: COLORS.textMuted, letterSpacing: 0.4, textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {participants.map((p, i) => (
              <tr
                key={i}
                onClick={() => onSelect(p)}
                style={{ borderTop: `1px solid ${COLORS.border}`, cursor: "pointer", transition: "background 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.background = COLORS.surfaceHover}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <td style={{ padding: "14px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <Avatar initials={p.avatar} size={32} />
                    <div>
                      <div style={{ fontWeight: 600, color: COLORS.textPrimary, fontSize: 13 }}>{p.name}</div>
                      <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 2 }}>{p.company}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "14px 16px" }}><StatusBadge status={p.status} /></td>
                <td style={{ padding: "14px 16px", minWidth: 130 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ flex: 1 }}>
                      <ProgressBar value={p.progress} color={p.status === "at-risk" ? COLORS.red : p.status === "ahead" ? COLORS.purple : COLORS.accent} />
                    </div>
                    <span style={{ fontSize: 11, color: COLORS.textMuted, fontFamily: "ui-monospace, monospace" }}>{p.progress}%</span>
                  </div>
                </td>
                <td style={{ padding: "14px 16px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <RiskBadge risk={p.risk} score={p.riskScore} />
                    <CSDSignal signals={p.csdSignals} />
                  </div>
                </td>
                <td style={{ padding: "14px 16px", fontFamily: "ui-monospace, monospace", fontSize: 12, color: COLORS.textSecondary }}>{p.aiTools}</td>
                <td style={{ padding: "14px 16px", fontFamily: "ui-monospace, monospace", fontSize: 12, color: COLORS.green, fontWeight: 600 }}>+{p.hoursSaved}h</td>
                <td style={{ padding: "14px 16px", fontSize: 12, color: p.lastActive.includes("d ago") && parseInt(p.lastActive) > 2 ? COLORS.amber : COLORS.textMuted }}>{p.lastActive}</td>
                <td style={{ padding: "14px 16px", fontSize: 11, color: COLORS.textMuted }}>{p.triad.split("(")[0].trim()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ========== AI ENGINE TAB ==========
function AIEngineTab({ onOpenBrief }) {
  return (
    <div>
      {/* Capabilities grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16, marginBottom: 24 }}>
        <CapabilityCard
          icon="📋"
          title="Pre-session coaching briefs"
          status="Ready for Session 6"
          statusColor={COLORS.green}
          body="1-page brief generated 60 min before each session. Covers who to focus on, recurring patterns, commitments, suggested agenda adjustments. BCG research: AI-prepped coaches teach 23% faster; lowest performers see 32% larger gains."
          action="Open Session 6 brief →"
          onAction={onOpenBrief}
          accent={COLORS.accent}
        />
        <CapabilityCard
          icon="⚠"
          title="Critical Slowing Down detection"
          status="3 participants flagged"
          statusColor={COLORS.red}
          body="Engagement variance, autocorrelation, and recovery rate analyzed per participant. Model predicts disengagement 7-10 days in advance with 88.2% accuracy (2025 research). Traffic-light dashboard replaces threshold-based alerts."
          action="View flagged participants →"
          accent={COLORS.red}
        />
        <CapabilityCard
          icon="🔗"
          title="Peer pairing engine"
          status="2 matches ready"
          statusColor={COLORS.purple}
          body="Algorithmic matching weights industry complement, skill gap, accountability style, geographic proximity, and personality fit. Balanced heterogeneity outperforms random pairing by 2.3x in comparable programs."
          action="Review recommended pairs →"
          accent={COLORS.purple}
        />
        <CapabilityCard
          icon="📊"
          title="Automated impact reports"
          status="Sopact integration live"
          statusColor={COLORS.cyan}
          body="Persistent participant IDs from intake through 12-month follow-up. AI coding of open-ended responses. Report prep drops from 6 months to hours. Application scoring from 250hr to 16hr per comparable case study."
          action="Generate Cohort 1 report →"
          accent={COLORS.cyan}
        />
      </div>

      {/* Full insights feed */}
      <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "24px 28px" }}>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 16, letterSpacing: -0.2 }}>All AI signals · last 7 days</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {aiInsights.map((ins, i) => <InsightCard key={i} insight={ins} />)}
        </div>
      </div>
    </div>
  );
}

function CapabilityCard({ icon, title, status, statusColor, body, action, onAction, accent }) {
  return (
    <div style={{
      background: COLORS.card,
      border: `1px solid ${COLORS.border}`,
      borderTop: `3px solid ${accent}`,
      borderRadius: 12,
      padding: "22px 24px",
    }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ fontSize: 28 }}>{icon}</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.textPrimary, letterSpacing: -0.2 }}>{title}</div>
            <div style={{ fontSize: 11, color: statusColor, fontWeight: 600, marginTop: 2, letterSpacing: 0.3 }}>● {status}</div>
          </div>
        </div>
      </div>
      <div style={{ fontSize: 13, color: COLORS.textSecondary, lineHeight: 1.55, marginBottom: 14 }}>
        {body}
      </div>
      <button
        onClick={onAction}
        style={{
          background: "transparent",
          border: `1px solid ${accent}`,
          color: accent,
          padding: "8px 14px",
          borderRadius: 6,
          fontSize: 12,
          fontWeight: 600,
          cursor: "pointer",
          transition: "all 0.2s",
        }}
      >
        {action}
      </button>
    </div>
  );
}

// ========== SESSIONS TAB ==========
function SessionsTab() {
  return (
    <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, overflow: "hidden" }}>
      <div style={{ padding: "20px 24px", borderBottom: `1px solid ${COLORS.border}` }}>
        <div style={{ fontSize: 16, fontWeight: 700 }}>8-session program · July to November 2026</div>
        <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 4 }}>Biweekly cadence · 2-hour sessions · 60-70% hands-on work</div>
      </div>
      <div>
        {sessions.map((s, i) => {
          const isCurrent = s.num === 5;
          const isComplete = s.nps !== null && !isCurrent;
          const isUpcoming = s.attendance === null;
          return (
            <div key={i} style={{
              display: "grid",
              gridTemplateColumns: "80px 1fr 140px 100px 1fr",
              gap: 20,
              padding: "20px 24px",
              borderTop: i > 0 ? `1px solid ${COLORS.border}` : "none",
              background: isCurrent ? COLORS.accentSoft : "transparent",
              alignItems: "center",
            }}>
              <div>
                <div style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: isCurrent ? COLORS.accent : isComplete ? COLORS.greenGlow : COLORS.surface,
                  border: `1px solid ${isCurrent ? COLORS.accent : isComplete ? COLORS.green : COLORS.border}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 18, fontWeight: 700,
                  color: isCurrent ? "#fff" : isComplete ? COLORS.green : COLORS.textMuted,
                }}>
                  {isComplete ? "✓" : s.num}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary }}>{s.title}</div>
                <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 3 }}>{s.date}{isCurrent && " · Happening now"}</div>
              </div>
              <div>
                {s.attendance && (
                  <>
                    <div style={{ fontSize: 11, color: COLORS.textMuted, letterSpacing: 0.3, textTransform: "uppercase", fontWeight: 600 }}>Attendance</div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary, fontFamily: "ui-monospace, monospace", marginTop: 2 }}>{s.attendance}</div>
                  </>
                )}
              </div>
              <div>
                {s.nps !== null && (
                  <>
                    <div style={{ fontSize: 11, color: COLORS.textMuted, letterSpacing: 0.3, textTransform: "uppercase", fontWeight: 600 }}>NPS</div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: s.nps >= 85 ? COLORS.green : COLORS.textPrimary, fontFamily: "ui-monospace, monospace", marginTop: 2 }}>{s.nps}</div>
                  </>
                )}
              </div>
              <div style={{ fontSize: 12, color: COLORS.textSecondary, lineHeight: 1.5 }}>
                {s.topInsight || <span style={{ color: COLORS.textDim, fontStyle: "italic" }}>Not yet started</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ========== IMPACT TAB ==========
function ImpactTab() {
  return (
    <>
      <div style={{ marginBottom: 24, padding: "24px 28px", background: `linear-gradient(135deg, ${COLORS.card}, ${COLORS.surface})`, borderRadius: 14, border: `1px solid ${COLORS.border}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: -0.2 }}>Q2 2026 · Chapter snapshot</div>
          <div style={{ fontSize: 11, color: COLORS.textMuted, letterSpacing: 0.4 }}>AUTO-GENERATED BY SOPACT · UPDATED DAILY</div>
        </div>
        <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 20 }}>Net metrics (rework-adjusted, per Federal Reserve methodology)</div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          <ImpactStat value={`${impactSummary.totalHoursSaved}h`} label="Total hours saved (cohort, to date)" color={COLORS.green} />
          <ImpactStat value={`${impactSummary.netAfterRework}h`} label="Net hours saved / week / participant" color={COLORS.accent} />
          <ImpactStat value={impactSummary.toolsAdopted} label="AI tools adopted across cohort" color={COLORS.purple} />
          <ImpactStat value={impactSummary.revenueImpactReported} label="Reported revenue impact (self-report)" color={COLORS.amber} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "24px 28px" }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Kirkpatrick 4-tier measurement</div>
          {[
            { tier: 1, name: "Reaction", value: `NPS ${impactSummary.npsAvg}`, target: "50+", met: true, note: "Training industry avg: 71" },
            { tier: 2, name: "Learning", value: "24% literacy lift", target: "20%+", met: true, note: "Pre/post assessment" },
            { tier: 3, name: "Behavior (90d)", value: "Projected 68%", target: "60%+", met: true, note: "Weekly AI use; Wharton baseline 33%" },
            { tier: 4, name: "Business Impact", value: "TBD at Session 8", target: "$3.70/$1", met: null, note: "ROI benchmark from AI training studies" },
          ].map(t => (
            <div key={t.tier} style={{ display: "grid", gridTemplateColumns: "40px 1fr 120px 80px", gap: 12, padding: "12px 0", borderBottom: `1px solid ${COLORS.border}`, alignItems: "center" }}>
              <div style={{ width: 32, height: 32, borderRadius: 16, background: COLORS.accentSoft, color: COLORS.accent, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14 }}>{t.tier}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.textPrimary }}>{t.name}</div>
                <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 2 }}>{t.note}</div>
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: t.met ? COLORS.green : t.met === null ? COLORS.textMuted : COLORS.red, fontFamily: "ui-monospace, monospace" }}>{t.value}</div>
              <div style={{ fontSize: 11, color: COLORS.textMuted, fontFamily: "ui-monospace, monospace" }}>Target: {t.target}</div>
            </div>
          ))}
        </div>

        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "24px 28px" }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Report generation</div>
          {[
            { title: "RBC sponsor report (Q4 2026)", status: "Draft ready", statusColor: COLORS.green, description: "Auto-generated from Sopact data. 8-page PDF with NPS, behavior change, qualitative themes, and top 5 case studies." },
            { title: "City of Toronto impact filing", status: "Due Jan 15", statusColor: COLORS.amber, description: "Compliance-oriented output. Persistent participant IDs ensure continuity from intake to 12-month follow-up." },
            { title: "TMU Zone Learning quarterly", status: "Scheduled", statusColor: COLORS.accent, description: "Portfolio-level aggregation across all active programs. Shared with John MacRitchie's office monthly." },
            { title: "Toronto 2026 annual report", status: "In production", statusColor: COLORS.purple, description: "20 featured participant case studies pulled from Builders Network. Used for Cohort 2 marketing and future corporate sponsor pitches." },
          ].map((r, i) => (
            <div key={i} style={{ padding: "14px 0", borderBottom: i < 3 ? `1px solid ${COLORS.border}` : "none" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.textPrimary }}>{r.title}</div>
                <span style={{ fontSize: 11, color: r.statusColor, fontWeight: 600 }}>● {r.status}</span>
              </div>
              <div style={{ fontSize: 12, color: COLORS.textMuted, lineHeight: 1.5 }}>{r.description}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function ImpactStat({ value, label, color }) {
  return (
    <div>
      <div style={{ fontSize: 36, fontWeight: 700, color, letterSpacing: -0.8, lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 8, lineHeight: 1.4 }}>{label}</div>
    </div>
  );
}

// ========== TIER 3 TAB — Parallel cohort view ==========
function Tier3Tab() {
  const tier3Cohorts = [
    { id: "TOR", lead: "Toronto Chapter", facilitator: "Chappy Asel (visiting)", participants: 142, avgProgress: 74, npsAvg: 89, color: COLORS.accent },
    { id: "MTL", lead: "Montréal Chapter", facilitator: "James Okafor (steward)", participants: 98, avgProgress: 68, npsAvg: 85, color: COLORS.green },
    { id: "YVR", lead: "Vancouver Chapter", facilitator: "Priya Ramanathan (steward)", participants: 76, avgProgress: 71, npsAvg: 87, color: COLORS.purple },
    { id: "OTT", lead: "Ottawa Chapter", facilitator: "David Kim (steward)", participants: 64, avgProgress: 79, npsAvg: 91, color: COLORS.cyan },
  ];

  return (
    <>
      <div style={{ marginBottom: 20, padding: "20px 24px", background: `linear-gradient(135deg, ${COLORS.purpleGlow}, ${COLORS.card})`, border: `1px solid ${COLORS.purple}`, borderRadius: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Canadian chapters · 380 members across 4 cities</div>
            <div style={{ fontSize: 12, color: COLORS.textSecondary }}>National chapter view · Toronto + Montréal + Vancouver + Ottawa · Shared programming backbone · Single Canadian Builders Gallery</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ fontSize: 11, color: COLORS.amber, background: COLORS.amberGlow, padding: "4px 10px", borderRadius: 4, fontWeight: 700, letterSpacing: 0.4 }}>LAUNCHING · Session 1 on Jan 22</div>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {tier3Cohorts.map(c => (
          <div key={c.id} style={{
            background: COLORS.card,
            border: `1px solid ${COLORS.border}`,
            borderTop: `3px solid ${c.color}`,
            borderRadius: 12,
            padding: "18px 20px",
          }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: c.color, letterSpacing: -1, marginBottom: 4 }}>{c.id}</div>
            <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 14 }}>{c.participants} members</div>

            <div style={{ fontSize: 11, color: COLORS.textMuted, letterSpacing: 0.4, textTransform: "uppercase", fontWeight: 600, marginBottom: 4 }}>Chapter Steward</div>
            <div style={{ fontSize: 13, color: COLORS.textPrimary, marginBottom: 14 }}>{c.facilitator}</div>

            <div style={{ fontSize: 11, color: COLORS.textMuted, letterSpacing: 0.4, textTransform: "uppercase", fontWeight: 600, marginBottom: 6 }}>Engagement health</div>
            <ProgressBar value={c.avgProgress} color={c.color} />
            <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 4, fontFamily: "ui-monospace, monospace" }}>{c.avgProgress}% active · NPS {c.npsAvg}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Operating pattern */}
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "24px 28px" }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, letterSpacing: -0.2 }}>Monthly salon operating pattern</div>
          {[
            { time: "0:00 – 0:30", event: "Arrivals & paired intros", description: "Newcomers matched with returning members. Two specific prompts that get strangers talking about what they are building.", icon: "◆" },
            { time: "0:30 – 1:20", event: "Demo & discussion", description: "2-3 members show something they have built. Chapter Steward moderates questions.", icon: "▸" },
            { time: "1:20 – 2:00", event: "Open salon", description: "Unstructured gathering. Side conversations, informal demos, cross-chapter hellos over Zoom.", icon: "◈" },
          ].map((s, i) => (
            <div key={i} style={{ display: "flex", gap: 14, padding: "14px 0", borderBottom: i < 2 ? `1px solid ${COLORS.border}` : "none" }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: COLORS.accentGlow, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>{s.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: COLORS.accent, fontFamily: "ui-monospace, monospace", letterSpacing: 0.4, marginBottom: 2, fontWeight: 600 }}>{s.time}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.textPrimary, marginBottom: 4 }}>{s.event}</div>
                <div style={{ fontSize: 12, color: COLORS.textMuted, lineHeight: 1.5 }}>{s.description}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Chapter Steward pipeline */}
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "24px 28px" }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4, letterSpacing: -0.2 }}>Chapter Steward development pipeline</div>
          <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 16 }}>Members showing up consistently, bringing others, and contributing quietly</div>
          {[
            { name: "James Okafor", stage: "Shadowing Montreal steward · June hackathon co-lead", progress: 25, color: COLORS.purple },
            { name: "David Kim", stage: "Leading May Demo Night (Toronto)", progress: 50, color: COLORS.accent },
            { name: "Priya Ramanathan", stage: "Active steward · Vancouver chapter", progress: 75, color: COLORS.green },
            { name: "Chappy Asel", stage: "Global · visiting all Canadian chapters this year", progress: 100, color: COLORS.amber },
          ].map((f, i) => (
            <div key={i} style={{ padding: "12px 0", borderBottom: i < 3 ? `1px solid ${COLORS.border}` : "none" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Avatar initials={f.name.split(" ").map(x => x[0]).join("").slice(0, 2)} size={28} />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.textPrimary }}>{f.name}</div>
                    <div style={{ fontSize: 11, color: COLORS.textMuted }}>{f.stage}</div>
                  </div>
                </div>
                <span style={{ fontSize: 11, color: f.color, fontWeight: 700, fontFamily: "ui-monospace, monospace" }}>{f.progress}%</span>
              </div>
              <ProgressBar value={f.progress} color={f.color} height={4} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// ========== PARTICIPANT DETAIL MODAL ==========
function ParticipantDetail({ participant: p, onClose }) {
  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)",
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 50, padding: 24,
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14,
        width: "100%", maxWidth: 640, maxHeight: "90vh", overflow: "auto",
      }}>
        <div style={{ padding: "24px 28px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", gap: 16 }}>
          <Avatar initials={p.avatar} size={56} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 18, fontWeight: 700 }}>{p.name}</div>
            <div style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 2 }}>{p.company}</div>
          </div>
          <button onClick={onClose} style={{ background: "transparent", border: `1px solid ${COLORS.border}`, color: COLORS.textMuted, width: 32, height: 32, borderRadius: 8, cursor: "pointer", fontSize: 16 }}>×</button>
        </div>

        <div style={{ padding: "24px 28px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 20 }}>
            <DetailStat label="Progress" value={`${p.progress}%`} color={COLORS.accent} />
            <DetailStat label="Tools used" value={p.aiTools} color={COLORS.purple} />
            <DetailStat label="Hours saved" value={`${p.hoursSaved}h`} color={COLORS.green} />
          </div>

          <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "16px 20px", marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: COLORS.textMuted, letterSpacing: 0.4, textTransform: "uppercase", fontWeight: 600, marginBottom: 8 }}>CSD Risk Signal</div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 10 }}>
              <CSDSignal signals={p.csdSignals} />
              <RiskBadge risk={p.risk} score={p.riskScore} />
            </div>
            <div style={{ fontSize: 12, color: COLORS.textSecondary, lineHeight: 1.55 }}>
              Variance: <span style={{ color: COLORS.textPrimary, fontWeight: 600 }}>{p.csdSignals.variance}</span> ·
              Autocorrelation: <span style={{ color: COLORS.textPrimary, fontWeight: 600 }}>{p.csdSignals.autocorr}</span> ·
              Recovery: <span style={{ color: COLORS.textPrimary, fontWeight: 600 }}>{p.csdSignals.recovery}</span>
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: COLORS.textMuted, letterSpacing: 0.4, textTransform: "uppercase", fontWeight: 600, marginBottom: 6 }}>Facilitator note (AI-generated)</div>
            <div style={{ fontSize: 13, color: COLORS.textPrimary, lineHeight: 1.6, background: COLORS.accentSoft, borderLeft: `3px solid ${COLORS.accent}`, padding: "12px 16px", borderRadius: 6 }}>{p.facilitatorNote}</div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: COLORS.textMuted, letterSpacing: 0.4, textTransform: "uppercase", fontWeight: 600, marginBottom: 6 }}>Next recommended action</div>
            <div style={{ fontSize: 13, color: COLORS.textPrimary, lineHeight: 1.5 }}>{p.nextAction}</div>
          </div>

          <div>
            <div style={{ fontSize: 11, color: COLORS.textMuted, letterSpacing: 0.4, textTransform: "uppercase", fontWeight: 600, marginBottom: 6 }}>Triad · Builders Network</div>
            <div style={{ fontSize: 13, color: COLORS.textPrimary, marginBottom: 8 }}>{p.triad}</div>
            <div style={{ fontSize: 12, color: COLORS.textMuted }}>
              {p.useCases} use cases published · {p.portfolioViews} portfolio views
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailStat({ label, value, color }) {
  return (
    <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "14px 16px" }}>
      <div style={{ fontSize: 11, color: COLORS.textMuted, letterSpacing: 0.4, textTransform: "uppercase", fontWeight: 600, marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 700, color, fontFamily: "ui-monospace, monospace" }}>{value}</div>
    </div>
  );
}

// ========== COACHING BRIEF MODAL ==========
function CoachingBriefModal({ onClose }) {
  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)",
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 50, padding: 24,
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14,
        width: "100%", maxWidth: 680, maxHeight: "90vh", overflow: "auto",
      }}>
        <div style={{ padding: "20px 28px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 11, color: COLORS.accent, fontWeight: 700, letterSpacing: 1.2, marginBottom: 4 }}>AUTO-DRAFTED EVENT BRIEF</div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>Apr Salon · Policy × Practice Roundtable</div>
            <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 3 }}>Apr 30 · Generated 1h ago · Edit before the event</div>
          </div>
          <button onClick={onClose} style={{ background: "transparent", border: `1px solid ${COLORS.border}`, color: COLORS.textMuted, width: 32, height: 32, borderRadius: 8, cursor: "pointer", fontSize: 16 }}>×</button>
        </div>

        <div style={{ padding: "24px 28px" }}>
          <BriefSection title="🔥 Priority participants this session" color={COLORS.red}>
            <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.8, fontSize: 13, color: COLORS.textPrimary }}>
              <li><strong>Fatima Al-Hassan</strong> — Re-engaging after missed Session 5. Reached via SMS; confirmed attending. Pair with Sarah M. for table work.</li>
              <li><strong>Elena Vasquez</strong> — Struggling with automation carryover from last session. Pair with David K. as AI engine recommended.</li>
              <li><strong>James Okafor</strong> — Ready to co-present finance use case. Budget 5 min at 1:25 for his demo.</li>
            </ul>
          </BriefSection>

          <BriefSection title="📌 Unfinished commitments to surface" color={COLORS.amber}>
            <div style={{ fontSize: 13, color: COLORS.textPrimary, lineHeight: 1.7 }}>
              5 members committed to shipping something public by Salon 5. 3 shipped. 2 did not. In opening triad check-in, have triads surface what blocked the unshipped work — likely a time constraint, not a skill gap.
            </div>
          </BriefSection>

          <BriefSection title="⚠ Recurring blocker (2 cohorts running)" color={COLORS.purple}>
            <div style={{ fontSize: 13, color: COLORS.textPrimary, lineHeight: 1.7 }}>
              Members who are new to the community often hang back during salons. Budget 8-10 minutes at the start for paired intro conversations — two specific prompts that get strangers talking about what they are building, not where they work. Consistently produces stronger second-event attendance.
            </div>
          </BriefSection>

          <BriefSection title="💡 Suggested agenda adjustment" color={COLORS.green}>
            <div style={{ fontSize: 13, color: COLORS.textPrimary, lineHeight: 1.7 }}>
              Standard Session 6 agenda is 20 min concept, 30 min guided, 30 min pick-your-problem, 20 min debrief. Recommended: swap to 10 min concept, 15 min live demo of the blocker above, 30 min guided, 30 min pick-your-problem, 15 min debrief. Adds practical unblock, keeps total time.
            </div>
          </BriefSection>

          <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
            <button style={{ flex: 1, background: COLORS.accent, color: "#fff", border: "none", padding: "12px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              Export to Notion
            </button>
            <button style={{ flex: 1, background: "transparent", color: COLORS.textPrimary, border: `1px solid ${COLORS.border}`, padding: "12px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              Edit before session
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function BriefSection({ title, color, children }) {
  return (
    <div style={{ marginBottom: 18, padding: "14px 18px", background: COLORS.surface, borderLeft: `3px solid ${color}`, borderRadius: 6 }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 8 }}>{title}</div>
      {children}
    </div>
  );
}
