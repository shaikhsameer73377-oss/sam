export function TrustBadge({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-border bg-surface-alt px-4 py-2 text-sm font-medium text-ink/70">
      {label}
    </span>
  );
}
