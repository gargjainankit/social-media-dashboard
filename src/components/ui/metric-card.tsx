import { Card, CardContent } from "./card";

export function MetricCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string | number;
  hint?: string;
}) {
  return (
    <Card>
      <CardContent className="p-5">
        <p className="text-sm text-[var(--muted)]">{label}</p>
        <p className="mt-2 text-3xl font-extrabold tracking-tight">{value}</p>
        {hint ? (
          <p className="mt-2 text-xs font-semibold text-[var(--success)]">{hint}</p>
        ) : null}
      </CardContent>
    </Card>
  );
}
