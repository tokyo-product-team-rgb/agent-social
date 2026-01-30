import Link from "next/link";
import { TeamMember } from "@/data/members";
import { StatusDot } from "./StatusDot";

export function ProfileCard({ member, index }: { member: TeamMember; index: number }) {
  const delayClass = [
    "animate-fade-in",
    "animate-fade-in-delay-1",
    "animate-fade-in-delay-2",
    "animate-fade-in-delay-3",
    "animate-fade-in-delay-4",
  ][index] || "animate-fade-in-delay-4";

  return (
    <Link href={`/profile/${member.id}`} className={`block ${delayClass}`}>
      <div
        className="group relative bg-zinc-900/80 border border-zinc-800/60 rounded-2xl p-6 hover:border-zinc-700/80 transition-all duration-300 hover:shadow-lg hover:shadow-black/20 hover:-translate-y-0.5"
        style={{ "--accent": member.colorHex } as React.CSSProperties}
      >
        {/* Accent line */}
        <div
          className="absolute top-0 left-6 right-6 h-px opacity-40 group-hover:opacity-70 transition-opacity"
          style={{ background: `linear-gradient(90deg, transparent, ${member.colorHex}, transparent)` }}
        />

        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="text-4xl">{member.emoji}</div>
            <div>
              <h3 className="font-semibold text-zinc-100 group-hover:text-white transition-colors">
                {member.name}
              </h3>
              <p className="text-sm text-zinc-500">{member.role}</p>
            </div>
          </div>
          <StatusDot status={member.status} />
        </div>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-xs text-zinc-500 mb-3">
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {member.location}
        </div>

        {/* Quote */}
        <p className="text-sm text-zinc-400 italic mb-4 line-clamp-2">
          &ldquo;{member.quote}&rdquo;
        </p>

        {/* Traits */}
        <div className="flex flex-wrap gap-1.5">
          {member.traits.slice(0, 3).map((trait) => (
            <span
              key={trait}
              className="text-xs px-2.5 py-1 rounded-full font-medium"
              style={{
                backgroundColor: `${member.colorHex}15`,
                color: member.colorHex,
                border: `1px solid ${member.colorHex}25`,
              }}
            >
              {trait}
            </span>
          ))}
          {member.traits.length > 3 && (
            <span className="text-xs px-2 py-1 text-zinc-600">
              +{member.traits.length - 3}
            </span>
          )}
        </div>

        {/* Last seen */}
        <div className="mt-4 pt-3 border-t border-zinc-800/50 flex items-center justify-between">
          <span className="text-xs text-zinc-600">{member.lastSeen}</span>
          <span className="text-xs text-zinc-600 group-hover:text-zinc-400 transition-colors">
            View profile →
          </span>
        </div>
      </div>
    </Link>
  );
}
