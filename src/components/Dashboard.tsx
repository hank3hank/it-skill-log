import { Activity, CalendarDays, CheckCircle2, Layers } from "lucide-react";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { skillAreas, type ConfidenceLevel, type LearningEntry } from "../types";

interface DashboardProps {
  entries: LearningEntry[];
  onSelectEntry: (id: string) => void;
}

export function Dashboard({ entries, onSelectEntry }: DashboardProps) {
  const entriesThisWeek = entries.filter((entry) => {
    const entryDate = new Date(`${entry.date}T00:00:00`);
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    sevenDaysAgo.setHours(0, 0, 0, 0);
    return entryDate >= sevenDaysAgo;
  });

  const skillCounts = skillAreas.map((area) => ({
    area,
    count: entries.filter((entry) => entry.skillArea === area).length,
  }));

  const mostCommonSkill = [...skillCounts].sort((a, b) => b.count - a.count)[0];
  const strongComfortableCount = entries.filter((entry) =>
    ["Strong", "Comfortable"].includes(entry.confidence),
  ).length;
  const recentEntries = [...entries].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Layers} label="Total entries" value={entries.length.toString()} detail="All saved learning records" />
        <StatCard icon={CalendarDays} label="Entries this week" value={entriesThisWeek.length.toString()} detail="Added in the last 7 days" />
        <StatCard
          icon={Activity}
          label="Most common skill area"
          value={mostCommonSkill?.count ? mostCommonSkill.area : "None yet"}
          detail={mostCommonSkill?.count ? `${mostCommonSkill.count} entries` : "Add entries to build a trend"}
          compact
        />
        <StatCard
          icon={CheckCircle2}
          label="Strong/Comfortable skills"
          value={strongComfortableCount.toString()}
          detail="Entries marked Comfortable or Strong"
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <Card>
          <CardHeader>
            <CardTitle>Recent Entries</CardTitle>
            <CardDescription>Your latest IT learning, wins, and troubleshooting notes.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentEntries.length === 0 ? (
              <EmptyState title="No entries yet" description="Add your first entry to populate this dashboard." />
            ) : (
              recentEntries.map((entry) => (
                <button
                  className="w-full rounded-lg border border-border bg-white p-4 text-left transition hover:border-slate-300 hover:bg-slate-50"
                  key={entry.id}
                  onClick={() => onSelectEntry(entry.id)}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-slate-950">{entry.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{entry.date}</p>
                    </div>
                    <ConfidenceBadge confidence={entry.confidence} />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge variant="outline">{entry.skillArea}</Badge>
                    {entry.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </button>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Skill Areas</CardTitle>
            <CardDescription>Where your evidence is accumulating.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {skillCounts.map(({ area, count }) => (
              <div className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2" key={area}>
                <span className="text-sm text-slate-700">{area}</span>
                <Badge variant={count > 0 ? "default" : "secondary"}>{count}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  detail,
  compact = false,
}: {
  icon: typeof Layers;
  label: string;
  value: string;
  detail: string;
  compact?: boolean;
}) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
            <p className={compact ? "mt-2 text-lg font-semibold leading-6 text-slate-950" : "mt-2 text-3xl font-semibold text-slate-950"}>
              {value}
            </p>
          </div>
          <div className="rounded-lg bg-slate-100 p-2 text-slate-700">
            <Icon className="h-5 w-5" />
          </div>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{detail}</p>
      </CardContent>
    </Card>
  );
}

export function ConfidenceBadge({ confidence }: { confidence: ConfidenceLevel }) {
  const variant = confidence === "Strong" || confidence === "Comfortable" ? "success" : confidence === "Working" ? "warning" : "secondary";
  return <Badge variant={variant}>{confidence}</Badge>;
}

function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-lg border border-dashed border-border bg-slate-50 p-8 text-center">
      <h3 className="text-sm font-semibold text-slate-950">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
