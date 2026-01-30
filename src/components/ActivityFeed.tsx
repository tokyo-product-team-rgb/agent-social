import { TeamMember } from "@/data/members";

export function ActivityFeed({ member }: { member: TeamMember }) {
  return (
    <div className="space-y-3">
      {member.recentActivity.map((activity, i) => (
        <div
          key={i}
          className="flex items-start gap-3 p-3 rounded-xl bg-zinc-900/50 border border-zinc-800/40 hover:border-zinc-700/50 transition-colors"
        >
          <div
            className="mt-1 w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: member.colorHex }}
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-zinc-300">{activity}</p>
            <p className="text-xs text-zinc-600 mt-1">
              {getTimeAgo(i)}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

function getTimeAgo(index: number): string {
  const times = ["2 hours ago", "Yesterday", "2 days ago", "Last week"];
  return times[index] || "Recently";
}
