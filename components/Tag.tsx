// Server Component — reusable across all sections
export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 border border-white/10 rounded-full px-4 py-1.5 text-sm font-medium text-white/60">
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ background: "var(--color-lime)" }}
      />
      {children}
    </div>
  );
}
