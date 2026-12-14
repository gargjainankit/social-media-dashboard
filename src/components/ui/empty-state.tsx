import { Card, CardContent } from "./card";

export function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <Card className="border-dashed">
      <CardContent className="flex min-h-48 flex-col items-center justify-center p-8 text-center">
        <p className="text-lg font-bold">{title}</p>
        <p className="mt-2 max-w-md text-sm text-[var(--muted)]">{description}</p>
      </CardContent>
    </Card>
  );
}
