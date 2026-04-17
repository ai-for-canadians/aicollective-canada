import { useState } from "react";

// ========== DATA (V2: expanded taxonomy, challenges, alumni, demo days) ==========

const useCases = [
  {
    id: 1, author: "James O.", company: "Shopify · AICC Toronto", avatar: "JO",
    facets: { industry: "AI Infrastructure", aiTech: "Open Source", problemType: "Trust & Safety", stage: "Published", outcome: "Community tool", builder: "Principal Engineer" },
    title: "Open-source eval harness for Canadian-hosted LLMs",
    challenge: "Canadian teams deploying LLMs on sovereign infrastructure had no shared way to measure safety behaviour, jailbreak resilience, or PIPEDA-aligned refusal patterns. Everyone was building the same thing in isolation.",
    approach: "Built a public, open-source evaluation harness. Tests for 40+ behaviours across jailbreaks, bias patterns, and Canadian privacy edge cases. Community-contributed test cases. MIT licensed. Hosted on GitHub with AICC as maintainer.",
    tools: ["Claude", "Cohere", "GitHub", "Python"],
    outcome: "Adopted by 12 Canadian teams in first 60 days. CIFAR referenced it in their AI governance working paper. Two federal agencies piloting for internal use.",
    impact: { hoursSaved: 0, revenueAttributed: "Public good · 12 teams adopting", timeToValue: "Weekend build" },
    session: 5, likes: 142, comments: 38, portfolioViews: 534,
    featured: true,
    sponsorChallenge: "Trust & Safety Community Challenge",
    linkedBuilderPortfolio: true,
  },
  {
    id: 2, author: "Priya R.", company: "Independent researcher · AICC Toronto", avatar: "PR",
    facets: { industry: "Research", aiTech: "Multimodal Eval", problemType: "Methodology", stage: "Published", outcome: "Research contribution", builder: "Researcher" },
    title: "How Canadian AI teams actually ship: practitioner survey, n=142",
    challenge: "Most AI adoption research focuses on enterprise surveys that miss how small Canadian teams actually integrate AI. The real patterns hide in 10-person teams, not 10,000-person ones.",
    approach: "Surveyed 142 Canadian practitioners across AICC chapters. Qualitative thematic analysis of open-ended responses using Claude. Triangulated against 32 one-hour interviews. Findings published publicly and presented at Policy Roundtable.",
    tools: ["Claude", "Airtable", "Tableau"],
    outcome: "Findings shaped conversations at Ministry of AI policy review. Six teams cited the research in internal adoption roadmaps. Referenced in two CIFAR briefs.",
    impact: { hoursSaved: 0, revenueAttributed: "Research · policy influence", timeToValue: "6 weeks" },
    session: 3, likes: 189, comments: 52, portfolioViews: 812,
    featured: true,
    sponsorChallenge: null,
    linkedBuilderPortfolio: true,
  },
  {
    id: 3, author: "Marcus O.", company: "RBC AI · AICC Toronto", avatar: "MO",
    facets: { industry: "Financial Services", aiTech: "Agent Workflows", problemType: "Internal Adoption", stage: "Production", outcome: "Internal capability", builder: "ML Engineer" },
    title: "Shared agent patterns for Canadian financial services (non-proprietary)",
    challenge: "Financial services teams reinvent the same agent patterns: customer research, compliance pre-check, document review. None of the work is publishable due to internal data — but the patterns themselves are generic.",
    approach: "Refactored three internal workflows into pattern templates stripped of proprietary logic. Published to AICC Gallery with examples. Included PIPEDA-compliant architecture notes. Co-reviewed by three bank AI leads.",
    tools: ["Claude", "Internal infra"],
    outcome: "Three banks adopted the templates. Became starting point for Canadian Bankers Association AI working group discussion.",
    impact: { hoursSaved: 0, revenueAttributed: "Sector-wide benefit", timeToValue: "4 weeks" },
    session: 4, likes: 78, comments: 24, portfolioViews: 256,
    featured: false,
    sponsorChallenge: null,
    linkedBuilderPortfolio: true,
  },
  {
    id: 4, author: "David K.", company: "Indie builder · AICC Vancouver", avatar: "DK",
    facets: { industry: "Builder Tools", aiTech: "Agents", problemType: "Developer Productivity", stage: "Public Beta", outcome: "Public tool", builder: "Indie developer" },
    title: "Local-first agent runtime for builders who care about sovereignty",
    challenge: "Indie builders who want to work with AI but not send everything to US hyperscalers have very few options. Existing agent frameworks assume cloud API access as the default.",
    approach: "Built a local-first agent runtime that works with Ollama, local Cohere deployments, and privacy-preserving cloud calls as a fallback. Everything open source. Documentation-first. Released Apr 2026.",
    tools: ["Rust", "Ollama", "Cohere", "Open source"],
    outcome: "2,400 GitHub stars in first month. Three Canadian startups using in production. Featured in Canadian Independent AI Builders newsletter.",
    impact: { hoursSaved: 0, revenueAttributed: "Community infrastructure", timeToValue: "8 weeks" },
    session: 4, likes: 203, comments: 61, portfolioViews: 921,
    featured: true,
    sponsorChallenge: "Canadian Sovereignty Open Build",
    linkedBuilderPortfolio: true,
  },
  {
    id: 5, author: "Elena V.", company: "AI & the Law Clinic · AICC Ottawa", avatar: "EV",
    facets: { industry: "Policy & Legal", aiTech: "Document Review", problemType: "Policy Research", stage: "Published", outcome: "Policy contribution", builder: "Attorney" },
    title: "Plain-language guide to Bill C-27 for Canadian AI practitioners",
    challenge: "Most Canadian AI practitioners don't have time to read 200 pages of proposed legislation. But Bill C-27 will meaningfully affect what they are building. No one had written a practitioner-first plain-language guide.",
    approach: "Used Claude to parse each clause and draft plain-language summaries. Legal review and editing by the author. Published as a public explainer with practitioner-specific implications. Updated as Bill C-27 evolves.",
    tools: ["Claude", "Notion", "Open access publishing"],
    outcome: "Shared across Canadian policy networks. Referenced by Open Media in their sovereignty campaign. Practitioner feedback driving v2 scope.",
    impact: { hoursSaved: 0, revenueAttributed: "Policy literacy lift", timeToValue: "3 weeks" },
    session: 3, likes: 156, comments: 43, portfolioViews: 478,
    featured: false,
    sponsorChallenge: "Policy × Practice Research Contribution",
    linkedBuilderPortfolio: true,
  },
  {
    id: 6, author: "Sarah M.", company: "CIFAR · AICC Toronto", avatar: "SM",
    facets: { industry: "Research", aiTech: "Evaluation", problemType: "Capability Assessment", stage: "Published", outcome: "Research artifact", builder: "Policy researcher" },
    title: "What Canadian practitioners actually need from frontier model providers",
    challenge: "Frontier model roadmaps get shaped by US enterprise feedback loops. Canadian practitioner needs — bilingual coverage, privacy-sensitive defaults, regulatory alignment — often arrive late or don't arrive at all.",
    approach: "Structured feedback collection across Canadian chapters. Synthesized into a shareable brief for Anthropic, Cohere, and OpenAI model teams. Follow-up conversations facilitated by AICC Institute.",
    tools: ["Claude", "Airtable", "Google Forms"],
    outcome: "Direct conversations opened with two frontier labs. Feedback informed one shipped model behaviour change. Methodology being reused for Q3 round.",
    impact: { hoursSaved: 0, revenueAttributed: "Sovereignty feedback loop", timeToValue: "5 weeks" },
    session: 5, likes: 94, comments: 31, portfolioViews: 314,
    featured: false,
    sponsorChallenge: null,
    linkedBuilderPortfolio: true,
  },
];

const sponsorChallenges = [
  {
    id: "anthropic-2026",
    sponsor: "Anthropic Canada",
    sponsorLogo: "A",
    title: "Trust & Safety Community Challenge",
    description: "Submit a project, artifact, or research contribution that advances trust and safety in applied AI. Open to all AICC Canada members. Top submissions featured in Anthropic's community blog and invited to present at the Canadian Chapters Summit in June.",
    prize: "Featured in Anthropic community blog · Canadian Chapters Summit presentation slot · Claude API credits",
    deadline: "May 30, 2026",
    submissions: 18,
    participants: 26,
    status: "active",
    color: "#C2410C",
  },
  {
    id: "cohere-2026",
    sponsor: "Cohere",
    sponsorLogo: "C",
    title: "Canadian Sovereignty Open Build",
    description: "Build something meaningful on top of Canadian-hosted, Canadian-governed AI infrastructure. Cohere provides Command model credits and technical mentorship. Aligned with AICC's digital sovereignty conversations.",
    prize: "Cohere API credits · Technical mentorship with Cohere Canada team · Community showcase",
    deadline: "Jun 15, 2026",
    submissions: 9,
    participants: 14,
    status: "active",
    color: "#2F6B4E",
  },
  {
    id: "ised-2026",
    sponsor: "ISED · AI Policy Office",
    sponsorLogo: "I",
    title: "Policy × Practice Research Contribution",
    description: "For AICC members working on the intersection of AI policy and practice: submit a short research brief, case study, or policy recommendation. Selected contributions feed into the AI Collective Institute's Canadian policy brief.",
    prize: "Publication in AICC Institute brief · Policy Roundtable keynote opportunity · Ministry-level introductions",
    deadline: "Coming Q3 2026",
    submissions: 0,
    participants: 0,
    status: "upcoming",
    color: "#0E7490",
  },
  {
    id: "mila-2026",
    sponsor: "Mila · Quebec AI Institute",
    sponsorLogo: "M",
    title: "Research × Community Salon Series",
    description: "A rolling series of working groups where Mila researchers present emerging work to the broader AICC community in non-academic language. Community members submit practitioner questions that shape the next agenda.",
    prize: "Invited to Mila research day · Co-authorship opportunities on practitioner-facing briefs",
    deadline: "Rolling admission",
    submissions: 6,
    participants: 11,
    status: "active",
    color: "#6B21A8",
  },
];

const demoDays = [
  { date: "Jun 11, 2026", title: "Canadian Chapters Summit · Toronto", sessionCount: 1, presenters: 24, audience: "All Canadian chapters · partners · invited policymakers", status: "upcoming", daysAway: 55 },
  { date: "May 17, 2026", title: "Toronto Demo Night · May edition", sessionCount: 1, presenters: 6, audience: "AICC members + friends of the community", status: "upcoming", daysAway: 30 },
  { date: "May 21, 2026", title: "Montréal Demo Night (bilingue)", sessionCount: 1, presenters: 5, audience: "Montréal chapter + Mila researchers", status: "planned", daysAway: 34 },
  { date: "Apr 30, 2026", title: "Policy × Practice Roundtable · Q2", sessionCount: 1, presenters: 4, audience: "Members + ISED staffers + Open Media", status: "upcoming", daysAway: 13 },
];

const alumniActivity = [
  { name: "James O.", chapter: "Toronto", lastAction: "Shared project: Open-source eval harness v2", timeAgo: "2d ago", type: "project" },
  { name: "Priya R.", chapter: "Toronto", lastAction: "Commented on David K.'s local-first agent runtime", timeAgo: "3d ago", type: "comment" },
  { name: "Marcus O.", chapter: "Toronto", lastAction: "Attended April Practitioner Salon", timeAgo: "1w ago", type: "event" },
  { name: "Elena V.", chapter: "Ottawa", lastAction: "Submitted to Policy × Practice Research Contribution", timeAgo: "1w ago", type: "challenge" },
  { name: "David K.", chapter: "Vancouver", lastAction: "Accepted Chapter Steward role · Vancouver", timeAgo: "2w ago", type: "milestone" },
];

const leaderboard = [
  { name: "David Kim", chapter: "Vancouver", points: 892, useCases: 4, comments: 34, challenges: 2, rank: 1 },
  { name: "Priya Ramanathan", chapter: "Toronto", points: 731, useCases: 3, comments: 29, challenges: 1, rank: 2 },
  { name: "James Okafor", chapter: "Toronto", points: 686, useCases: 3, comments: 18, challenges: 1, rank: 3 },
  { name: "Elena Vasquez", chapter: "Ottawa", points: 512, useCases: 2, comments: 16, challenges: 2, rank: 4 },
  { name: "Sarah Mitchell", chapter: "Toronto", points: 477, useCases: 2, comments: 21, challenges: 1, rank: 5 },
  { name: "Marcus Obi", chapter: "Toronto", points: 423, useCases: 2, comments: 12, challenges: 0, rank: 6 },
];

const networkStats = {
  totalUseCases: 47,
  totalHoursSaved: "380",
  activeMembers: 142,
  alumniMembers: 238,
  toolsMapped: 26,
  sectorsRepresented: 8,
  challengesActive: 3,
  challengesSubmissions: 33,
  avgRating: 4.8,
  linkedInShares: 412,
};

const facetFilters = {
  industry: ["All", "AI Infrastructure", "Research", "Policy & Legal", "Financial Services", "Builder Tools", "Healthcare"],
  aiTech: ["All", "Open Source", "Agents", "Multimodal Eval", "Document Review", "Local-first runtime"],
  problemType: ["All", "Trust & Safety", "Methodology", "Policy Research", "Developer Productivity", "Capability Assessment", "Internal Adoption"],
  stage: ["All", "Published", "Public Beta", "Production", "Research"],
};

// ========== MAIN COMPONENT ==========
export default function BuildersGallery() {
  const [activeView, setActiveView] = useState("feed");
  const [expandedCase, setExpandedCase] = useState(null);
  const [activeFacets, setActiveFacets] = useState({ industry: "All", aiTech: "All", problemType: "All", stage: "All" });
  const [selectedChallenge, setSelectedChallenge] = useState(null);

  const views = [
    { id: "feed", label: "Use Case Library", icon: "📚" },
    { id: "challenges", label: "Sponsor Challenges", icon: "🎯", badge: sponsorChallenges.filter(c => c.status === "active").length },
    { id: "portfolio", label: "Builder Portfolios", icon: "🎨" },
    { id: "demo-days", label: "Demo Days", icon: "🎪" },
    { id: "alumni", label: "Alumni Network", icon: "🌿" },
    { id: "leaderboard", label: "Leaderboard", icon: "🏆" },
  ];

  return (
    <div style={{
      background: "#FAFBFC",
      minHeight: "100vh",
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      color: "#111827",
    }}>
      {/* ==== HERO HEADER ==== */}
      <div style={{
        background: "linear-gradient(135deg, #C2410C 0%, #9A3412 60%, #1F4A36 100%)",
        padding: "36px 40px 32px",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Decorative grid */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)",
          backgroundSize: "32px 32px",
          pointerEvents: "none",
        }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 28 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, opacity: 0.85, marginBottom: 10 }}>AI COLLECTIVE CANADA · COMMUNITY GALLERY</div>
              <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: -1, marginBottom: 8 }}>The Builders Gallery</div>
              <div style={{ fontSize: 15, opacity: 0.85, maxWidth: 620, lineHeight: 1.5 }}>
                Where Canadian AI builders, researchers, and practitioners share what they are building. Open, public, human-centric work — in service of trust.
              </div>
            </div>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <button style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.25)", color: "#fff", padding: "10px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", backdropFilter: "blur(10px)" }}>
                + Share Project
              </button>
              <button style={{ background: "#fff", border: "none", color: "#C2410C", padding: "10px 16px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
                Join a Challenge
              </button>
            </div>
          </div>

          {/* Network stats strip */}
          <div style={{ display: "flex", gap: 32, flexWrap: "wrap", paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.15)" }}>
            <StatChip value={networkStats.totalUseCases} label="Community projects" />
            <StatChip value={networkStats.totalHoursSaved} label="Members contributing" />
            <StatChip value={networkStats.activeMembers + networkStats.alumniMembers} label="Active members + alumni" />
            <StatChip value={networkStats.sectorsRepresented} label="Disciplines" />
            <StatChip value={networkStats.challengesSubmissions} label="Challenge submissions" />
            <StatChip value={networkStats.linkedInShares} label="Community shares" />
          </div>
        </div>
      </div>

      {/* ==== NAV ==== */}
      <div style={{ background: "#fff", borderBottom: "1px solid #E5E7EB", padding: "0 40px", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", gap: 4, overflowX: "auto" }}>
          {views.map(v => (
            <button
              key={v.id}
              onClick={() => setActiveView(v.id)}
              style={{
                background: "transparent",
                border: "none",
                borderBottom: `2px solid ${activeView === v.id ? "#C2410C" : "transparent"}`,
                color: activeView === v.id ? "#111827" : "#6B7280",
                padding: "16px 18px",
                fontSize: 14,
                fontWeight: activeView === v.id ? 700 : 500,
                cursor: "pointer",
                transition: "all 0.2s ease",
                display: "flex",
                alignItems: "center",
                gap: 8,
                whiteSpace: "nowrap",
              }}
            >
              <span>{v.icon}</span>
              <span>{v.label}</span>
              {v.badge && <span style={{ background: "#FEE2E2", color: "#991B1B", fontSize: 11, fontWeight: 700, padding: "2px 7px", borderRadius: 10 }}>{v.badge}</span>}
            </button>
          ))}
        </div>
      </div>

      {/* ==== MAIN CONTENT ==== */}
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "32px 40px" }}>
        {activeView === "feed" && <FeedView onExpand={setExpandedCase} activeFacets={activeFacets} setActiveFacets={setActiveFacets} />}
        {activeView === "challenges" && <ChallengesView onSelect={setSelectedChallenge} />}
        {activeView === "portfolio" && <PortfoliosView />}
        {activeView === "demo-days" && <DemoDaysView />}
        {activeView === "alumni" && <AlumniView />}
        {activeView === "leaderboard" && <LeaderboardView />}
      </div>

      {/* Modals */}
      {expandedCase && <UseCaseModal useCase={expandedCase} onClose={() => setExpandedCase(null)} />}
      {selectedChallenge && <ChallengeModal challenge={selectedChallenge} onClose={() => setSelectedChallenge(null)} />}
    </div>
  );
}

// ========== REUSABLE ==========
function StatChip({ value, label }) {
  return (
    <div>
      <div style={{ fontSize: 24, fontWeight: 700, lineHeight: 1, letterSpacing: -0.5 }}>{value}</div>
      <div style={{ fontSize: 11, opacity: 0.75, marginTop: 4, letterSpacing: 0.3, textTransform: "uppercase", fontWeight: 500 }}>{label}</div>
    </div>
  );
}

function FacetTag({ label, value }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#F3F4F6", border: "1px solid #E5E7EB", padding: "4px 10px", borderRadius: 14, fontSize: 11, fontWeight: 500 }}>
      <span style={{ color: "#6B7280", textTransform: "uppercase", letterSpacing: 0.5, fontSize: 9, fontWeight: 700 }}>{label}</span>
      <span style={{ color: "#111827" }}>{value}</span>
    </div>
  );
}

function Avatar({ initials, size = 40, gradient }) {
  const gradients = [
    "linear-gradient(135deg, #2F6B4E, #C2410C)",
    "linear-gradient(135deg, #059669, #10B981)",
    "linear-gradient(135deg, #D97706, #F59E0B)",
    "linear-gradient(135deg, #DC2626, #EC4899)",
    "linear-gradient(135deg, #0891B2, #06B6D4)",
    "linear-gradient(135deg, #C2410C, #BE185D)",
  ];
  const idx = initials.charCodeAt(0) % gradients.length;
  return (
    <div style={{
      width: size, height: size, borderRadius: size * 0.28,
      background: gradient || gradients[idx],
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "#fff", fontSize: size * 0.36, fontWeight: 700, flexShrink: 0,
    }}>
      {initials}
    </div>
  );
}

// ========== FEED / USE CASE LIBRARY ==========
function FeedView({ onExpand, activeFacets, setActiveFacets }) {
  const setFacet = (key, value) => setActiveFacets({ ...activeFacets, [key]: value });

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 28 }}>
      <div>
        {/* Faceted filter bar */}
        <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 12, padding: "18px 22px", marginBottom: 24 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, color: "#6B7280", marginBottom: 12, textTransform: "uppercase" }}>Filter by facet</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 12 }}>
            {Object.entries(facetFilters).map(([key, values]) => (
              <div key={key}>
                <label style={{ fontSize: 10, fontWeight: 600, letterSpacing: 0.5, color: "#9CA3AF", textTransform: "uppercase", display: "block", marginBottom: 4 }}>{key}</label>
                <select
                  value={activeFacets[key]}
                  onChange={e => setFacet(key, e.target.value)}
                  style={{
                    width: "100%", padding: "7px 10px", borderRadius: 6,
                    border: "1px solid #D1D5DB", fontSize: 13,
                    background: "#fff", color: "#111827",
                    fontFamily: "inherit", cursor: "pointer",
                  }}
                >
                  {values.map(v => <option key={v}>{v}</option>)}
                </select>
              </div>
            ))}
          </div>
        </div>

        {/* Use cases */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {useCases.map(uc => <UseCaseCard key={uc.id} uc={uc} onExpand={() => onExpand(uc)} />)}
        </div>
      </div>

      {/* Right rail */}
      <div>
        <div style={{ background: "linear-gradient(135deg, #FDF2F8, #FFF)", border: "1px solid #FBCFE8", borderRadius: 12, padding: "20px 22px", marginBottom: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, color: "#BE185D", marginBottom: 8, textTransform: "uppercase" }}>⭐ Featured this week</div>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 6, lineHeight: 1.35 }}>David Kim's AI Sales Engine hits 500+ portfolio views</div>
          <div style={{ fontSize: 12, color: "#6B7280", lineHeight: 1.5, marginBottom: 12 }}>
            David's local-first agent runtime is driving Canadian Sovereignty Open Build submissions. Accepted Vancouver Chapter Steward role this week.
          </div>
          <button style={{ background: "#BE185D", color: "#fff", border: "none", padding: "7px 14px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Read case →</button>
        </div>

        <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 12, padding: "20px 22px", marginBottom: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 14 }}>Most-used tools</div>
          {[
            { name: "Claude", count: 19, color: "#D97706" },
            { name: "ChatGPT / Custom GPT", count: 15, color: "#10B981" },
            { name: "Zapier", count: 11, color: "#EF4444" },
            { name: "Canva AI", count: 8, color: "#EC4899" },
            { name: "HubSpot", count: 5, color: "#F59E0B" },
            { name: "Lovable / Bolt", count: 4, color: "#8B5CF6" },
          ].map(t => (
            <div key={t.name} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 12 }}>
                <span style={{ fontWeight: 500, color: "#111827" }}>{t.name}</span>
                <span style={{ color: "#6B7280", fontFamily: "ui-monospace, monospace" }}>{t.count}</span>
              </div>
              <div style={{ height: 4, background: "#F3F4F6", borderRadius: 2, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${(t.count / 19) * 100}%`, background: t.color, borderRadius: 2 }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: "linear-gradient(135deg, #EFF6FF, #FFF)", border: "1px solid #BFDBFE", borderRadius: 12, padding: "18px 22px" }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, color: "#2F6B4E", marginBottom: 8, textTransform: "uppercase" }}>📣 New to the Network?</div>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Post your first use case this week</div>
          <div style={{ fontSize: 12, color: "#6B7280", lineHeight: 1.5, marginBottom: 10 }}>
            Use the Builder Portfolio template. Every case becomes a LinkedIn-ready post and portfolio item.
          </div>
          <button style={{ background: "transparent", border: "1px solid #2F6B4E", color: "#2F6B4E", padding: "6px 12px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Start template →</button>
        </div>
      </div>
    </div>
  );
}

function UseCaseCard({ uc, onExpand }) {
  return (
    <div
      onClick={onExpand}
      style={{
        background: "#fff",
        borderRadius: 14,
        border: uc.featured ? "2px solid #C2410C" : "1px solid #E5E7EB",
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.25s ease",
        boxShadow: uc.featured ? "0 4px 20px rgba(124, 58, 237, 0.12)" : "0 1px 3px rgba(0,0,0,0.04)",
      }}
      onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
      onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
    >
      {uc.featured && (
        <div style={{ background: "linear-gradient(90deg, #C2410C, #BE185D)", padding: "5px 20px", display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 10 }}>⭐</span>
          <span style={{ color: "#fff", fontSize: 10, fontWeight: 700, letterSpacing: 1 }}>FEATURED USE CASE</span>
        </div>
      )}

      <div style={{ padding: "20px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <Avatar initials={uc.avatar} size={40} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{uc.author} <span style={{ color: "#9CA3AF", fontWeight: 400 }}>·</span> <span style={{ color: "#6B7280", fontWeight: 500 }}>{uc.company}</span></div>
            <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 2 }}>Spring 2026 · Event {uc.session}</div>
          </div>
          {uc.sponsorChallenge && (
            <span style={{ background: "#FEF3E8", color: "#9A3412", padding: "4px 10px", borderRadius: 4, fontSize: 10, fontWeight: 700, letterSpacing: 0.4 }}>
              🎯 {uc.sponsorChallenge}
            </span>
          )}
        </div>

        <div style={{ fontSize: 17, fontWeight: 700, color: "#111827", marginBottom: 10, letterSpacing: -0.2, lineHeight: 1.35 }}>{uc.title}</div>

        {/* Facet tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
          <FacetTag label="Industry" value={uc.facets.industry} />
          <FacetTag label="Tech" value={uc.facets.aiTech} />
          <FacetTag label="Stage" value={uc.facets.stage} />
          <FacetTag label="Outcome" value={uc.facets.outcome} />
        </div>

        {/* Problem → Approach → Outcome narrative */}
        <div style={{ fontSize: 13, color: "#4B5563", lineHeight: 1.6, marginBottom: 16 }}>
          <span style={{ fontWeight: 700, color: "#111827" }}>Challenge: </span>{uc.challenge}
        </div>

        {/* Impact stats */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, padding: "12px 0", borderTop: "1px solid #F3F4F6", borderBottom: "1px solid #F3F4F6", marginBottom: 14 }}>
          <MiniStat label="Hours / wk saved" value={`${uc.impact.hoursSaved}h`} color="#10B981" />
          <MiniStat label="Revenue / impact" value={uc.impact.revenueAttributed} color="#2F6B4E" />
          <MiniStat label="Time to value" value={uc.impact.timeToValue} color="#C2410C" />
        </div>

        {/* Tools */}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
          {uc.tools.map(t => (
            <span key={t} style={{ background: "#FEF3C7", color: "#92400E", padding: "3px 8px", borderRadius: 4, fontSize: 11, fontWeight: 600 }}>{t}</span>
          ))}
        </div>

        {/* Engagement footer */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12, color: "#6B7280" }}>
          <div style={{ display: "flex", gap: 16 }}>
            <span>👍 {uc.likes}</span>
            <span>💬 {uc.comments}</span>
            <span>👁 {uc.portfolioViews}</span>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button style={{ background: "transparent", border: "1px solid #E5E7EB", color: "#374151", padding: "5px 11px", borderRadius: 5, fontSize: 11, fontWeight: 600, cursor: "pointer" }}>💼 LinkedIn</button>
            <button style={{ background: "#111827", border: "none", color: "#fff", padding: "5px 11px", borderRadius: 5, fontSize: 11, fontWeight: 600, cursor: "pointer" }}>Read full case →</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniStat({ label, value, color }) {
  return (
    <div>
      <div style={{ fontSize: 10, color: "#9CA3AF", letterSpacing: 0.3, textTransform: "uppercase", fontWeight: 600, marginBottom: 3 }}>{label}</div>
      <div style={{ fontSize: 14, fontWeight: 700, color, fontFamily: "ui-monospace, monospace" }}>{value}</div>
    </div>
  );
}

// ========== SPONSOR CHALLENGES VIEW ==========
function ChallengesView({ onSelect }) {
  return (
    <div>
      <div style={{ marginBottom: 24, background: "linear-gradient(135deg, #FEF3C7, #FDF2F8)", border: "1px solid #FBCFE8", borderRadius: 14, padding: "24px 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 24, alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.2, color: "#BE185D", marginBottom: 8, textTransform: "uppercase" }}>🎯 The Challenge-Driven Model</div>
            <div style={{ fontSize: 19, fontWeight: 700, marginBottom: 6, letterSpacing: -0.3 }}>Real problems from real Canadian organizations. Real work from real builders.</div>
            <div style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.6, maxWidth: 700 }}>
              Community challenges connect AICC Canada members to real problems from partners like Anthropic, Cohere, ISED, and Mila. Top submissions become published research, shipped open-source tools, and policy contributions.
            </div>
          </div>
          <button style={{ background: "#BE185D", color: "#fff", border: "none", padding: "12px 20px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" }}>+ Sponsor a Challenge</button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 20 }}>
        {sponsorChallenges.map(c => (
          <div
            key={c.id}
            onClick={() => onSelect(c)}
            style={{
              background: "#fff",
              border: `1px solid ${c.status === "active" ? "#BFDBFE" : "#E5E7EB"}`,
              borderTop: `4px solid ${c.color}`,
              borderRadius: 12,
              padding: "22px 26px",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.06)"}
            onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ fontSize: 32 }}>{c.sponsorLogo}</div>
                <div>
                  <div style={{ fontSize: 10, color: "#9CA3AF", letterSpacing: 0.6, textTransform: "uppercase", fontWeight: 700 }}>SPONSORED BY</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#111827" }}>{c.sponsor}</div>
                </div>
              </div>
              {c.status === "active" ? (
                <span style={{ background: "#D1FAE5", color: "#047857", padding: "4px 10px", borderRadius: 4, fontSize: 10, fontWeight: 700, letterSpacing: 0.6 }}>● ACTIVE</span>
              ) : (
                <span style={{ background: "#F3F4F6", color: "#6B7280", padding: "4px 10px", borderRadius: 4, fontSize: 10, fontWeight: 700, letterSpacing: 0.6 }}>UPCOMING</span>
              )}
            </div>
            <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 10, letterSpacing: -0.2 }}>{c.title}</div>
            <div style={{ fontSize: 13, color: "#4B5563", lineHeight: 1.55, marginBottom: 14 }}>{c.description}</div>

            <div style={{ padding: "12px 14px", background: "#FAFAF7", borderRadius: 8, marginBottom: 14 }}>
              <div style={{ fontSize: 10, color: "#9CA3AF", letterSpacing: 0.4, textTransform: "uppercase", fontWeight: 700, marginBottom: 4 }}>🏆 Prize</div>
              <div style={{ fontSize: 12, color: "#111827", fontWeight: 500 }}>{c.prize}</div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, color: "#6B7280" }}>
              <div style={{ display: "flex", gap: 14 }}>
                <span><strong style={{ color: "#111827" }}>{c.submissions}</strong> submissions</span>
                <span><strong style={{ color: "#111827" }}>{c.participants}</strong> participants</span>
              </div>
              <div style={{ color: c.status === "active" ? "#BE185D" : "#9CA3AF", fontWeight: 600 }}>
                {c.status === "active" ? `Deadline: ${c.deadline}` : c.deadline}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ========== BUILDER PORTFOLIOS ==========
function PortfoliosView() {
  const portfolios = useCases.filter(uc => uc.linkedBuilderPortfolio).reduce((acc, uc) => {
    const key = uc.author;
    if (!acc[key]) acc[key] = { author: uc.author, company: uc.company, avatar: uc.avatar, cases: [] };
    acc[key].cases.push(uc);
    return acc;
  }, {});

  return (
    <div>
      <div style={{ marginBottom: 24, background: "#fff", border: "1px solid #E5E7EB", borderRadius: 14, padding: "22px 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 24, alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.2, color: "#C2410C", marginBottom: 8, textTransform: "uppercase" }}>🎨 Builder Portfolios</div>
            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 6, letterSpacing: -0.3 }}>Every participant leaves the program with a portfolio of public AI work.</div>
            <div style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.55 }}>
              Each project becomes a portfolio entry. Members use these externally to build reputation. AICC uses them internally for Canadian Chapters Summit programming and partner reporting.
            </div>
          </div>
          <button style={{ background: "#C2410C", color: "#fff", border: "none", padding: "10px 18px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}>Export all to LinkedIn</button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
        {Object.values(portfolios).map((p, i) => (
          <div key={i} style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 12, overflow: "hidden" }}>
            <div style={{ padding: "22px 24px 18px", background: "linear-gradient(135deg, #F9FAFB, #fff)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12 }}>
                <Avatar initials={p.avatar} size={52} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#111827" }}>{p.author}</div>
                  <div style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>{p.company}</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 12, padding: "8px 0", borderTop: "1px solid #F3F4F6" }}>
                <div><div style={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>{p.cases.length}</div><div style={{ fontSize: 10, color: "#9CA3AF", fontWeight: 600, letterSpacing: 0.4, textTransform: "uppercase" }}>Use cases</div></div>
                <div style={{ width: 1, background: "#F3F4F6" }} />
                <div><div style={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>{p.cases.reduce((s, c) => s + c.portfolioViews, 0)}</div><div style={{ fontSize: 10, color: "#9CA3AF", fontWeight: 600, letterSpacing: 0.4, textTransform: "uppercase" }}>Views</div></div>
                <div style={{ width: 1, background: "#F3F4F6" }} />
                <div><div style={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>{p.cases.reduce((s, c) => s + c.impact.hoursSaved, 0)}h</div><div style={{ fontSize: 10, color: "#9CA3AF", fontWeight: 600, letterSpacing: 0.4, textTransform: "uppercase" }}>Saved/wk</div></div>
              </div>
            </div>
            <div style={{ padding: "14px 24px" }}>
              {p.cases.map(c => (
                <div key={c.id} style={{ padding: "10px 0", borderTop: "1px solid #F3F4F6", display: "flex", gap: 12, alignItems: "center" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#111827", lineHeight: 1.35 }}>{c.title}</div>
                    <div style={{ fontSize: 11, color: "#6B7280", marginTop: 3 }}>{c.facets.industry} · Session {c.session}</div>
                  </div>
                  <div style={{ fontSize: 11, color: "#10B981", fontWeight: 600, fontFamily: "ui-monospace, monospace" }}>+{c.impact.hoursSaved}h</div>
                </div>
              ))}
            </div>
            <div style={{ padding: "0 24px 18px" }}>
              <button style={{ width: "100%", background: "transparent", border: "1px solid #C2410C", color: "#C2410C", padding: "8px 14px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                View full portfolio →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ========== DEMO DAYS ==========
function DemoDaysView() {
  return (
    <div>
      <div style={{ marginBottom: 24, background: "linear-gradient(135deg, #FEF3C7, #FFF)", border: "1px solid #FDE68A", borderRadius: 14, padding: "24px 28px" }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.2, color: "#B45309", marginBottom: 8, textTransform: "uppercase" }}>🎪 Demo Days</div>
        <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: -0.3, marginBottom: 6 }}>Public showcases where builders present their AI work.</div>
        <div style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.55, maxWidth: 720 }}>
          Demo Nights, Policy Roundtables, and the annual Canadian Chapters Summit are where AICC members present work to peers, partners, and policymakers. Grounded, human-first, anti-hype.
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {demoDays.map((d, i) => (
          <div key={i} style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 12, padding: "22px 26px", display: "grid", gridTemplateColumns: "120px 1fr auto", gap: 24, alignItems: "center" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 11, color: "#9CA3AF", letterSpacing: 0.4, textTransform: "uppercase", fontWeight: 600 }}>{d.date.split(",")[0].split(" ")[0]}</div>
              <div style={{ fontSize: 34, fontWeight: 800, color: "#111827", letterSpacing: -1, lineHeight: 1 }}>{d.date.split(",")[0].split(" ")[1]}</div>
              <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 4 }}>{d.date.split(",")[1].trim()}</div>
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#111827", marginBottom: 6 }}>{d.title}</div>
              <div style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.5, marginBottom: 10 }}>
                {d.presenters ? `${d.presenters} presenters · Session ${d.sessionCount} showcase` : `Session ${d.sessionCount} · Kickoff event`}
              </div>
              <div style={{ display: "flex", gap: 8, fontSize: 12, color: "#6B7280" }}>
                <span style={{ background: "#F3F4F6", padding: "3px 10px", borderRadius: 12 }}>👥 {d.audience}</span>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 11, color: d.status === "upcoming" ? "#BE185D" : "#9CA3AF", fontWeight: 700, letterSpacing: 0.4, textTransform: "uppercase", marginBottom: 10 }}>
                {d.status === "upcoming" ? `In ${d.daysAway} days` : `${d.daysAway} days away`}
              </div>
              <button style={{ background: d.status === "upcoming" ? "#BE185D" : "transparent", border: `1px solid ${d.status === "upcoming" ? "#BE185D" : "#D1D5DB"}`, color: d.status === "upcoming" ? "#fff" : "#374151", padding: "7px 14px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                {d.status === "upcoming" ? "RSVP" : "View details"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ========== ALUMNI NETWORK ==========
function AlumniView() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 28 }}>
      <div>
        <div style={{ marginBottom: 24, background: "linear-gradient(135deg, #ECFDF5, #fff)", border: "1px solid #A7F3D0", borderRadius: 14, padding: "22px 28px" }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.2, color: "#047857", marginBottom: 8, textTransform: "uppercase" }}>🌿 Alumni scaffolding</div>
          <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: -0.3, marginBottom: 6 }}>The Builders Gallery extends beyond the 8 sessions.</div>
          <div style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.55 }}>
            Members who joined in 2024 or earlier continue sharing projects, commenting on new work, attending events, and stewarding new chapters. AICC is built to outlast any single program year.
          </div>
        </div>

        <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 12, overflow: "hidden" }}>
          <div style={{ padding: "18px 24px", borderBottom: "1px solid #E5E7EB", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 15, fontWeight: 700 }}>Recent alumni activity</div>
            <div style={{ fontSize: 11, color: "#9CA3AF", letterSpacing: 0.4 }}>UPDATED LIVE</div>
          </div>
          {alumniActivity.map((a, i) => {
            const iconMap = { "use-case": "📚", comment: "💬", event: "🎪", challenge: "🎯", milestone: "🏆" };
            const colorMap = { "use-case": "#2F6B4E", comment: "#10B981", event: "#F59E0B", challenge: "#EF4444", milestone: "#8B5CF6" };
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 24px", borderTop: i > 0 ? "1px solid #F3F4F6" : "none" }}>
                <div style={{ width: 36, height: 36, borderRadius: 18, background: `${colorMap[a.type]}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>{iconMap[a.type]}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: "#111827" }}><strong>{a.name}</strong> <span style={{ color: "#6B7280" }}>{a.lastAction}</span></div>
                  <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 3 }}>{a.cohort} · {a.timeAgo}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 12, padding: "20px 22px", marginBottom: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Alumni by cohort</div>
          <div style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>2024-25 Members</div>
              <div style={{ fontSize: 11, color: "#10B981", fontWeight: 600 }}>● 18 of 22 active</div>
            </div>
            <div style={{ fontSize: 11, color: "#6B7280", lineHeight: 1.5 }}>Graduated Oct 2026. 82% continued engagement at 90-day mark.</div>
          </div>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#9CA3AF" }}>2026 Members</div>
              <div style={{ fontSize: 11, color: "#9CA3AF", fontWeight: 600 }}>Graduating May 2027</div>
            </div>
          </div>
        </div>

        <div style={{ background: "linear-gradient(135deg, #FEE2E2, #FEF3C7)", border: "1px solid #FECACA", borderRadius: 12, padding: "20px 22px" }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, color: "#991B1B", marginBottom: 8, textTransform: "uppercase" }}>💡 Alumni → Co-facilitator pipeline</div>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8, lineHeight: 1.4 }}>2 longtime members moving into Chapter Steward roles for new chapters.</div>
          <div style={{ fontSize: 12, color: "#6B7280", lineHeight: 1.5 }}>
            James Okafor and David Kim accepted. Shadowing starts Session 1. This is how the program scales past a single practitioner.
          </div>
        </div>
      </div>
    </div>
  );
}

// ========== LEADERBOARD ==========
function LeaderboardView() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 28 }}>
      <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 14, overflow: "hidden" }}>
        <div style={{ padding: "22px 28px", borderBottom: "1px solid #E5E7EB" }}>
          <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>Builders Leaderboard</div>
          <div style={{ fontSize: 13, color: "#6B7280" }}>Points from use cases, comments, and challenge submissions. Not a zero-sum game — contribution, not competition.</div>
        </div>

        {/* Top 3 podium */}
        <div style={{ padding: "28px 32px", background: "linear-gradient(180deg, #FEFCE8, #fff)", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
          {[leaderboard[1], leaderboard[0], leaderboard[2]].map((p, i) => {
            const medalMap = ["🥈", "🥇", "🥉"];
            const heightMap = [90, 120, 80];
            return (
              <div key={p.name} style={{ textAlign: "center" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                  <div style={{ fontSize: 28 }}>{medalMap[i]}</div>
                  <Avatar initials={p.name.split(" ").map(n => n[0]).join("")} size={56} />
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: "#6B7280" }}>{p.cohort}</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: "#B45309", fontFamily: "ui-monospace, monospace" }}>{p.points}</div>
                  <div style={{ width: "100%", height: heightMap[i], background: `linear-gradient(180deg, ${i === 1 ? "#FDE68A" : "#FEF3C7"}, ${i === 1 ? "#F59E0B" : "#FDE68A"})`, borderRadius: "8px 8px 0 0", marginTop: 8 }} />
                </div>
              </div>
            );
          })}
        </div>

        <div>
          {leaderboard.slice(3).map((p, i) => (
            <div key={p.name} style={{ display: "grid", gridTemplateColumns: "48px 1fr 80px 80px 80px 100px", gap: 16, padding: "14px 28px", borderTop: "1px solid #F3F4F6", alignItems: "center" }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#9CA3AF", fontFamily: "ui-monospace, monospace" }}>#{p.rank}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Avatar initials={p.name.split(" ").map(n => n[0]).join("")} size={32} />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 2 }}>{p.cohort}</div>
                </div>
              </div>
              <div style={{ fontSize: 12, color: "#6B7280", fontFamily: "ui-monospace, monospace", textAlign: "right" }}>{p.useCases} <span style={{ fontSize: 10, color: "#9CA3AF" }}>UC</span></div>
              <div style={{ fontSize: 12, color: "#6B7280", fontFamily: "ui-monospace, monospace", textAlign: "right" }}>{p.comments} <span style={{ fontSize: 10, color: "#9CA3AF" }}>cmt</span></div>
              <div style={{ fontSize: 12, color: "#6B7280", fontFamily: "ui-monospace, monospace", textAlign: "right" }}>{p.challenges} <span style={{ fontSize: 10, color: "#9CA3AF" }}>ch</span></div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#B45309", fontFamily: "ui-monospace, monospace", textAlign: "right" }}>{p.points}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 12, padding: "20px 22px", marginBottom: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>How points work</div>
          <div style={{ fontSize: 12, color: "#6B7280", lineHeight: 1.7 }}>
            <div style={{ marginBottom: 6 }}>📚 Use case published: <strong style={{ color: "#111827" }}>+100</strong></div>
            <div style={{ marginBottom: 6 }}>⭐ Featured use case: <strong style={{ color: "#111827" }}>+50 bonus</strong></div>
            <div style={{ marginBottom: 6 }}>💬 Helpful comment: <strong style={{ color: "#111827" }}>+10</strong></div>
            <div style={{ marginBottom: 6 }}>🎯 Challenge submission: <strong style={{ color: "#111827" }}>+75</strong></div>
            <div style={{ marginBottom: 6 }}>🏆 Challenge winner: <strong style={{ color: "#111827" }}>+200</strong></div>
            <div style={{ marginBottom: 6 }}>💼 LinkedIn share of peer case: <strong style={{ color: "#111827" }}>+25</strong></div>
          </div>
        </div>

        <div style={{ background: "linear-gradient(135deg, #F3E8FF, #fff)", border: "1px solid #DDD6FE", borderRadius: 12, padding: "20px 22px" }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, color: "#C2410C", marginBottom: 8, textTransform: "uppercase" }}>🌟 Top contributor this month</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
            <Avatar initials="DK" size={44} />
            <div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>David Kim</div>
              <div style={{ fontSize: 12, color: "#6B7280" }}>KimTech Solutions</div>
            </div>
          </div>
          <div style={{ fontSize: 12, color: "#4B5563", lineHeight: 1.55 }}>
            4 projects shared, 34 comments, 2 challenge submissions. Accepted Vancouver Chapter Steward role.
          </div>
        </div>
      </div>
    </div>
  );
}

// ========== MODALS ==========
function UseCaseModal({ useCase: uc, onClose }) {
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50, padding: 24 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: 14, width: "100%", maxWidth: 720, maxHeight: "90vh", overflow: "auto" }}>
        {uc.featured && <div style={{ background: "linear-gradient(90deg, #C2410C, #BE185D)", padding: "6px 24px" }}><span style={{ color: "#fff", fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>⭐ FEATURED USE CASE</span></div>}
        <div style={{ padding: "28px 32px", borderBottom: "1px solid #E5E7EB" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
            <Avatar initials={uc.avatar} size={48} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{uc.author}</div>
              <div style={{ fontSize: 12, color: "#6B7280" }}>{uc.company} · Spring 2026 · Event {uc.session}</div>
            </div>
            <button onClick={onClose} style={{ background: "transparent", border: "1px solid #E5E7EB", width: 32, height: 32, borderRadius: 8, cursor: "pointer", fontSize: 16, color: "#6B7280" }}>×</button>
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.4, lineHeight: 1.25 }}>{uc.title}</div>
        </div>

        <div style={{ padding: "24px 32px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
            {Object.entries(uc.facets).map(([k, v]) => <FacetTag key={k} label={k} value={v} />)}
          </div>

          <Section title="Challenge" body={uc.challenge} />
          <Section title="Approach" body={uc.approach} />
          <Section title="Outcome" body={uc.outcome} />

          <div style={{ margin: "20px 0", padding: "16px 20px", background: "#FAFAF7", borderRadius: 10 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.6, color: "#6B7280", marginBottom: 10, textTransform: "uppercase" }}>Impact metrics</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
              <MiniStat label="Hours / wk" value={`${uc.impact.hoursSaved}h`} color="#10B981" />
              <MiniStat label="Revenue" value={uc.impact.revenueAttributed} color="#2F6B4E" />
              <MiniStat label="Time to value" value={uc.impact.timeToValue} color="#C2410C" />
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.6, color: "#6B7280", marginBottom: 10, textTransform: "uppercase" }}>Tools used</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {uc.tools.map(t => <span key={t} style={{ background: "#FEF3C7", color: "#92400E", padding: "6px 12px", borderRadius: 6, fontSize: 12, fontWeight: 600 }}>{t}</span>)}
            </div>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <button style={{ flex: 1, background: "#111827", border: "none", color: "#fff", padding: "12px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>💼 Share to LinkedIn</button>
            <button style={{ flex: 1, background: "#fff", border: "1px solid #D1D5DB", color: "#374151", padding: "12px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Copy case URL</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, body }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.6, color: "#6B7280", marginBottom: 6, textTransform: "uppercase" }}>{title}</div>
      <div style={{ fontSize: 14, color: "#111827", lineHeight: 1.65 }}>{body}</div>
    </div>
  );
}

function ChallengeModal({ challenge: c, onClose }) {
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50, padding: 24 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: 14, width: "100%", maxWidth: 640, maxHeight: "90vh", overflow: "auto", borderTop: `4px solid ${c.color}` }}>
        <div style={{ padding: "28px 32px", borderBottom: "1px solid #E5E7EB" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
            <div style={{ fontSize: 40 }}>{c.sponsorLogo}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: "#9CA3AF", letterSpacing: 0.6, textTransform: "uppercase", fontWeight: 700, marginBottom: 2 }}>SPONSORED BY</div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{c.sponsor}</div>
            </div>
            <button onClick={onClose} style={{ background: "transparent", border: "1px solid #E5E7EB", width: 32, height: 32, borderRadius: 8, cursor: "pointer", fontSize: 16, color: "#6B7280" }}>×</button>
          </div>
          <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: -0.4, marginBottom: 10 }}>{c.title}</div>
          <div style={{ fontSize: 14, color: "#4B5563", lineHeight: 1.6 }}>{c.description}</div>
        </div>
        <div style={{ padding: "24px 32px" }}>
          <Section title="🏆 Prize" body={c.prize} />
          <Section title="📅 Deadline" body={c.deadline} />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, margin: "20px 0", padding: "16px 20px", background: "#FAFAF7", borderRadius: 10 }}>
            <div>
              <div style={{ fontSize: 11, color: "#9CA3AF", fontWeight: 600, letterSpacing: 0.4, textTransform: "uppercase", marginBottom: 4 }}>Submissions so far</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: c.color, fontFamily: "ui-monospace, monospace" }}>{c.submissions}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: "#9CA3AF", fontWeight: 600, letterSpacing: 0.4, textTransform: "uppercase", marginBottom: 4 }}>Participants</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: c.color, fontFamily: "ui-monospace, monospace" }}>{c.participants}</div>
            </div>
          </div>

          <button style={{ width: "100%", background: c.color, color: "#fff", border: "none", padding: "14px 20px", borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
            {c.status === "active" ? "Submit my use case →" : "Get notified when this opens"}
          </button>
        </div>
      </div>
    </div>
  );
}
