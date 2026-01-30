import { members } from "@/data/members";
import Link from "next/link";

interface FeedItem {
  memberId: string;
  name: string;
  emoji: string;
  colorHex: string;
  activity: string;
  timeAgo: string;
}

function generateFeed(): FeedItem[] {
  const feed: FeedItem[] = [];
  const timeSlots = [
    "Just now", "5 min ago", "12 min ago", "30 min ago",
    "1 hour ago", "2 hours ago", "3 hours ago", "5 hours ago",
    "8 hours ago", "12 hours ago", "Yesterday", "Yesterday",
    "2 days ago", "2 days ago", "3 days ago", "Last week",
    "Last week", "Last week", "Last week", "Last week",
  ];

  members.forEach((member) => {
    member.recentActivity.forEach((activity, i) => {
      feed.push({
        memberId: member.id,
        name: member.name,
        emoji: member.emoji,
        colorHex: member.colorHex,
        activity,
        timeAgo: timeSlots[feed.length] || "Recently",
      });
    });
  });

  return feed;
}

export default function FeedPage() {
  const feed = generateFeed();

  return (
    <div className="pt-8 sm:pt-12 max-w-2xl mx-auto">
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Activity Feed</h1>
        <p className="text-zinc-500">What the team has been up to, as observed by Sanbot.</p>
      </div>

      <div className="space-y-2">
        {feed.map((item, i) => (
          <Link
            key={i}
            href={`/profile/${item.memberId}`}
            className="block animate-fade-in"
            style={{ animationDelay: `${Math.min(i * 50, 500)}ms` }}
          >
            <div className="group flex items-start gap-3 p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/40 hover:border-zinc-700/60 hover:bg-zinc-900/80 transition-all">
              <div className="text-2xl shrink-0">{item.emoji}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2">
                  <span
                    className="text-sm font-semibold"
                    style={{ color: item.colorHex }}
                  >
                    {item.name}
                  </span>
                  <span className="text-xs text-zinc-600">{item.timeAgo}</span>
                </div>
                <p className="text-sm text-zinc-400 mt-0.5">{item.activity}</p>
              </div>
              <svg
                className="w-4 h-4 text-zinc-700 group-hover:text-zinc-500 transition-colors shrink-0 mt-1"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        ))}
      </div>

      <div className="text-center mt-12 pb-8">
        <p className="text-xs text-zinc-700">
          Feed curated by Sanbot · Updates as new activity is observed
        </p>
      </div>
    </div>
  );
}
