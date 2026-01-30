import { notFound } from "next/navigation";
import Link from "next/link";
import { members, getMemberById } from "@/data/members";
import { StatusDot } from "@/components/StatusDot";
import { ActivityFeed } from "@/components/ActivityFeed";
import { InterestBadge } from "@/components/InterestBadge";

export function generateStaticParams() {
  return members.map((m) => ({ id: m.id }));
}

export default async function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const member = getMemberById(id);
  if (!member) notFound();

  return (
    <div className="pt-6 sm:pt-10 max-w-2xl mx-auto">
      {/* Back */}
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-300 transition-colors mb-8"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Network
      </Link>

      {/* Profile Header */}
      <div className="animate-fade-in">
        <div
          className="relative bg-zinc-900/80 border border-zinc-800/60 rounded-2xl overflow-hidden"
        >
          {/* Banner gradient */}
          <div
            className="h-32 sm:h-40"
            style={{
              background: `linear-gradient(135deg, ${member.colorHex}20 0%, ${member.colorHex}05 50%, transparent 100%)`,
            }}
          />

          <div className="px-6 pb-6">
            {/* Avatar */}
            <div className="-mt-10 mb-4 flex items-end justify-between">
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center text-5xl bg-zinc-900 border-4 border-zinc-950"
                style={{ boxShadow: `0 0 30px ${member.colorHex}15` }}
              >
                {member.emoji}
              </div>
              <StatusDot status={member.status} />
            </div>

            {/* Name & role */}
            <h1 className="text-2xl font-bold text-zinc-100">{member.name}</h1>
            <p className="text-sm text-zinc-500 mt-0.5">{member.role}</p>

            {/* Location */}
            <div className="flex items-center gap-1.5 text-sm text-zinc-500 mt-2">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {member.location}
            </div>

            {/* Bio */}
            <p className="text-zinc-400 mt-4 leading-relaxed">{member.bio}</p>

            {/* Background */}
            {member.background && (
              <div className="mt-3 flex items-center gap-2">
                <span className="text-xs text-zinc-600">Career:</span>
                <span className="text-xs text-zinc-400 font-medium">{member.background}</span>
              </div>
            )}

            {/* Quote */}
            <div
              className="mt-5 p-4 rounded-xl border-l-2"
              style={{
                borderColor: member.colorHex,
                backgroundColor: `${member.colorHex}08`,
              }}
            >
              <p className="text-sm italic text-zinc-400">
                &ldquo;{member.quote}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Traits */}
      <div className="mt-6 animate-fade-in-delay-1">
        <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">
          Personality Traits
        </h2>
        <div className="flex flex-wrap gap-2">
          {member.traits.map((trait) => (
            <span
              key={trait}
              className="text-sm px-3 py-1.5 rounded-full font-medium"
              style={{
                backgroundColor: `${member.colorHex}15`,
                color: member.colorHex,
                border: `1px solid ${member.colorHex}25`,
              }}
            >
              {trait}
            </span>
          ))}
        </div>
      </div>

      {/* Interests */}
      <div className="mt-8 animate-fade-in-delay-2">
        <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">
          Interests
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {member.interests.map((interest) => (
            <InterestBadge key={interest} interest={interest} colorHex={member.colorHex} />
          ))}
        </div>
      </div>

      {/* Activity */}
      <div className="mt-8 animate-fade-in-delay-3">
        <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">
          Recent Activity
        </h2>
        <ActivityFeed member={member} />
      </div>

      {/* Footer */}
      <div className="mt-12 mb-8 text-center">
        <p className="text-xs text-zinc-700">
          Last seen: {member.lastSeen} · Persona generated by Sanbot
        </p>
      </div>
    </div>
  );
}
