import { EmptyState } from "@/components/ui/empty-state";
import { Badge } from "@/components/ui/badge";

const copy: Record<string, { title: string; phase: string; body: string }> = {
  campaigns: {
    title: "Marketing Campaigns",
    phase: "Phase 5",
    body: "Meta campaign analytics, spend, CPL and ROI reporting.",
  },
  reviews: {
    title: "Google Reviews",
    phase: "Phase 5",
    body: "Locations, ratings, AI reply suggestions and sentiment trends.",
  },
  integrations: {
    title: "Integration Center",
    phase: "Phase 3",
    body: "OAuth connect flows for WhatsApp, Meta and Google Business Profile.",
  },
  automations: {
    title: "Automation Engine",
    phase: "Phase 7",
    body: "Visual workflows with triggers, conditions, actions and retries.",
  },
  ai: {
    title: "AI Tools",
    phase: "Phase 6",
    body: "Assistant, reply generator, growth engine and grounded analytics Q&A.",
  },
  analytics: {
    title: "Analytics & Reports",
    phase: "Phase 5",
    body: "Channel performance, conversions and exportable reports.",
  },
  settings: {
    title: "Settings",
    phase: "Phase 2+",
    body: "Organization profile, team, security and billing UI.",
  },
};

export default async function ModulePlaceholderPage({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module } = await params;
  const meta = copy[module] ?? {
    title: module,
    phase: "Later",
    body: "This module is planned in the CentralHub AI roadmap.",
  };

  return (
    <div className="space-y-4">
      <Badge>{meta.phase}</Badge>
      <h2 className="text-2xl font-extrabold">{meta.title}</h2>
      <EmptyState title={`${meta.title} shell ready`} description={meta.body} />
    </div>
  );
}
