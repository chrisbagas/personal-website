export function Chip({ children }: { children: string }) {
  return (
    <span className="rounded border border-border bg-muted px-2.5 py-1 font-mono text-xs text-foreground">
      {children}
    </span>
  );
}
