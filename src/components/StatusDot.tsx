export function StatusDot({ status }: { status: string }) {
  const colors: Record<string, string> = {
    online: "bg-green-500",
    away: "bg-amber-500",
    offline: "bg-zinc-600",
  };

  return (
    <div className="flex items-center gap-1.5">
      <div className={`w-2 h-2 rounded-full ${colors[status] || colors.offline} ${status === "online" ? "status-online" : ""}`} />
      <span className="text-xs text-zinc-500 capitalize">{status}</span>
    </div>
  );
}
