/** Fixed at 02:14 — this is a late-night desk, not a live clock. */
export function MenuBar() {
  return (
    <div
      className="absolute inset-x-0 top-0 flex h-[5.4cqh] items-center justify-between
                 px-[2.6cqh] font-mono text-[2.5cqh] tracking-wide
                 text-white/45 bg-black/25 backdrop-blur-sm"
    >
      <div className="flex items-center gap-[2cqh]">
        <span className="block h-[2.2cqh] w-[2.2cqh] rounded-[0.5cqh] bg-white/35" />
        <span className="text-white/60">rza</span>
      </div>
      <div className="flex items-center gap-[2.4cqh]">
        <span>EN</span>
        <span className="text-white/60">02:14</span>
      </div>
    </div>
  );
}
