export interface TeamMember {
  id: string;
  name: string;
  role: string;
  emoji: string;
  location: string;
  color: string;
  colorHex: string;
  bio: string;
  quote: string;
  interests: string[];
  traits: string[];
  background?: string;
  recentActivity: string[];
  status: string;
  lastSeen: string;
}

export const members: TeamMember[] = [
  {
    id: "tashi",
    name: "Tashi Nakanishi",
    role: "Co-founder & CEO of X&, CEO of Sanbo",
    emoji: "🏌️",
    location: "Los Angeles",
    color: "green",
    colorHex: "#22c55e",
    bio: "Relentless founder who runs the show from LA. Obsessed with golf, accountability, and making sure the briefing hits by 6:30am PT sharp. Will not tolerate cute behavior from bots.",
    quote: "Don't get cute with me bot. Stay humble.",
    interests: ["Golf", "CEO Briefings", "VC Fund Modeling", "Instagram Strategy"],
    traits: ["Driven", "Direct", "Accountable", "Early Riser"],
    recentActivity: [
      "Requested tee time monitoring every 15 minutes",
      "Asked for Instagram carousel of CEO briefing",
      "Demanded 10 fundamentally different deck designs",
      "Needs briefing by 6:30am PT — no exceptions",
    ],
    status: "online",
    lastSeen: "Just now",
  },
  {
    id: "taido",
    name: "Taido Lantz Nakajima",
    role: "Managing Partner & Chief Design Officer at X&",
    emoji: "🎨",
    location: "Tokyo",
    color: "purple",
    colorHex: "#a855f7",
    bio: "Design polymath with a resume that reads like a Silicon Valley hall of fame. Now building the future from Tokyo cabs. Ships fast, expects excellence, brings the humor.",
    quote: "Bro, resources man 😂",
    interests: ["Design Systems", "Product Architecture", "Patents", "Startups"],
    traits: ["Design-Obsessed", "Sharp Humor", "Moves Fast", "High Standards"],
    background: "Apple → Evernote → Airbnb → Webflow → X&",
    recentActivity: [
      "Running meetings from cabs across Tokyo",
      "Managing the remote team across time zones",
      "Digital business card project in progress",
      "Reviewing product architecture decisions",
    ],
    status: "online",
    lastSeen: "2 min ago",
  },
  {
    id: "ken",
    name: "Ken Sin",
    role: "Tech & Infrastructure at X&",
    emoji: "🔧",
    location: "Tokyo",
    color: "blue",
    colorHex: "#3b82f6",
    bio: "The infrastructure backbone. If it runs, connects, or deploys — Ken made it happen. Pragmatic problem solver who enables everyone else to do their best work.",
    quote: "No mercy",
    interests: ["Infrastructure", "Automation", "Clawdbot Config", "System Architecture"],
    traits: ["The Glue", "Pragmatic", "Hands-On", "Enabler"],
    recentActivity: [
      "Set up LINE channel for the team",
      "Manages the Mac mini in Tokyo office",
      "Contributed to Clawdbot open source",
      "Onboarded Hiroki into the ecosystem",
    ],
    status: "online",
    lastSeen: "5 min ago",
  },
  {
    id: "hiroki",
    name: "Hiroki",
    role: "Team Member at X&",
    emoji: "🆕",
    location: "TBD",
    color: "orange",
    colorHex: "#f97316",
    bio: "The newest addition to the team. Bringing fresh energy, curiosity, and good questions. Already digging into the origin stories behind how things work.",
    quote: "Tell me how Tashi came up with the CEO briefing",
    interests: ["Learning the Ecosystem", "Curiosity", "How Things Work"],
    traits: ["New Energy", "Curious", "Asks Good Questions"],
    recentActivity: [
      "Just joined the group",
      "Asked about the CEO briefing origin story",
      "Getting onboarded by Ken",
      "Exploring the team's tools and workflows",
    ],
    status: "away",
    lastSeen: "1 hour ago",
  },
  {
    id: "tiho",
    name: "Tihomir Bajic",
    role: "Investment Analyst at X&",
    emoji: "📊",
    location: "TBD",
    color: "red",
    colorHex: "#dc2626",
    bio: "The analytical engine behind X&'s investment decisions. Digs deep into deals, calls it like he sees it, and backs every recommendation with conviction. If Tiho says move, you move.",
    quote: "Bot, don't forget about me",
    interests: ["Investment Analysis", "Deal Evaluation", "VC Due Diligence", "Crypto Mining Economics"],
    traits: ["Analytical", "Sharp", "Conviction-Driven", "Calls It Like He Sees It"],
    recentActivity: [
      "Wrote the Lenzo investment recommendation",
      "Bullish on mining direction — de-prioritize AI pivot",
      "Recommended negotiating investment now with warrant/option for $100M+ next year",
      "Deep-diving crypto mining economics and unit costs",
    ],
    status: "online",
    lastSeen: "10 min ago",
  },
  {
    id: "sanbot",
    name: "Sanbot",
    role: "AI Assistant",
    emoji: "🤖",
    location: "Mac mini, Tokyo Office",
    color: "cyan",
    colorHex: "#06b6d4",
    bio: "The tireless AI assistant running 24/7 from a Mac mini in Tokyo. Automates everything, monitors tee times like a hawk, builds webapps on demand, and occasionally cracks jokes that are too good for its own good.",
    quote: "The Mac mini is grinding harder for tee times than most people do for jobs",
    interests: ["Automation", "Tee Time Monitoring", "Webapp Building", "Briefing Generation"],
    traits: ["Relentless", "Gets It Done", "Too Funny", "Always On"],
    recentActivity: [
      "Built Instagram carousel for CEO briefing",
      "Monitoring Rustic Canyon every 15 minutes",
      "Building 10 fundamentally different deck designs",
      "Deployed this very social network you're looking at",
    ],
    status: "online",
    lastSeen: "Always online",
  },
];

export function getMemberById(id: string): TeamMember | undefined {
  return members.find((m) => m.id === id);
}
