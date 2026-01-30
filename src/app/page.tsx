import { members } from "@/data/members";
import { ProfileCard } from "@/components/ProfileCard";

export default function NetworkPage() {
  return (
    <div className="pt-8 sm:pt-12">
      {/* Hero */}
      <div className="text-center mb-12 animate-fade-in">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
          The Network
        </h1>
        <p className="text-zinc-500 text-lg max-w-xl mx-auto">
          AI-generated personas of the X& team — built from what Sanbot has learned about each person.
        </p>
        <div className="flex items-center justify-center gap-2 mt-4">
          <div className="w-2 h-2 rounded-full bg-green-500 status-online" />
          <span className="text-sm text-zinc-500">
            {members.filter((m) => m.status === "online").length} of {members.length} online
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {members.map((member, i) => (
          <ProfileCard key={member.id} member={member} index={i} />
        ))}
      </div>

      {/* Footer */}
      <div className="text-center mt-16 pb-8">
        <p className="text-xs text-zinc-700">
          Powered by Sanbot · Running on Mac mini · Tokyo Office
        </p>
      </div>
    </div>
  );
}
