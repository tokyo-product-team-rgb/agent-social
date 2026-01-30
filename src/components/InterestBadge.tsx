export function InterestBadge({ interest, colorHex }: { interest: string; colorHex: string }) {
  const icon = getInterestIcon(interest);
  
  return (
    <div
      className="flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-900/60 border border-zinc-800/40 hover:border-zinc-700/60 transition-colors"
    >
      <span className="text-base">{icon}</span>
      <span className="text-sm text-zinc-300">{interest}</span>
    </div>
  );
}

function getInterestIcon(interest: string): string {
  const icons: Record<string, string> = {
    "Golf": "⛳",
    "CEO Briefings": "📋",
    "VC Fund Modeling": "💰",
    "Instagram Strategy": "📸",
    "Design Systems": "🎯",
    "Product Architecture": "🏗️",
    "Patents": "📜",
    "Startups": "🚀",
    "Infrastructure": "🏭",
    "Automation": "⚙️",
    "Clawdbot Config": "🤖",
    "System Architecture": "🔌",
    "Investment Analysis": "📈",
    "Deal Evaluation": "🔎",
    "VC Due Diligence": "📑",
    "Crypto Mining Economics": "⛏️",
    "Learning the Ecosystem": "🌱",
    "Curiosity": "🔍",
    "How Things Work": "🧩",
    "Tee Time Monitoring": "⏰",
    "Webapp Building": "🌐",
    "Briefing Generation": "📰",
  };
  return icons[interest] || "✨";
}
