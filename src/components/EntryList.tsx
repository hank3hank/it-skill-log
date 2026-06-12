import { Search } from "lucide-react";
import { ConfidenceBadge } from "./Dashboard";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select } from "./ui/select";
import { confidenceLevels, skillAreas, type ConfidenceLevel, type LearningEntry, type SkillArea } from "../types";

interface EntryListProps {
  entries: LearningEntry[];
  selectedEntryId: string | null;
  search: string;
  skillFilter: SkillArea | "All";
  confidenceFilter: ConfidenceLevel | "All";
  onSearchChange: (value: string) => void;
  onSkillFilterChange: (value: SkillArea | "All") => void;
  onConfidenceFilterChange: (value: ConfidenceLevel | "All") => void;
  onSelectEntry: (id: string) => void;
}

export function EntryList({
  entries,
  selectedEntryId,
  search,
  skillFilter,
  confidenceFilter,
  onSearchChange,
  onSkillFilterChange,
  onConfidenceFilterChange,
  onSelectEntry,
}: EntryListProps) {
  const filteredEntries = filterEntries(entries, search, skillFilter, confidenceFilter);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Entries</CardTitle>
        <CardDescription>Search, filter, and open your saved learning records.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-3 lg:grid-cols-[1fr_240px_190px]">
          <Label>
            Search
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input className="pl-9" type="search" value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder="Keyword, tool, tag..." />
            </div>
          </Label>
          <Label>
            Skill area
            <Select value={skillFilter} onChange={(event) => onSkillFilterChange(event.target.value as SkillArea | "All")}>
              <option value="All">All skill areas</option>
              {skillAreas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </Select>
          </Label>
          <Label>
            Confidence
            <Select value={confidenceFilter} onChange={(event) => onConfidenceFilterChange(event.target.value as ConfidenceLevel | "All")}>
              <option value="All">All levels</option>
              {confidenceLevels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </Select>
          </Label>
        </div>

        <div className="overflow-hidden rounded-lg border border-border">
          <div className="grid grid-cols-[1fr_120px_170px_130px] gap-4 border-b border-border bg-slate-50 px-4 py-3 text-xs font-semibold uppercase text-muted-foreground max-lg:hidden">
            <span>Entry</span>
            <span>Date</span>
            <span>Skill area</span>
            <span>Confidence</span>
          </div>

          {filteredEntries.length === 0 ? (
            <div className="p-8 text-center">
              <h3 className="text-sm font-semibold text-slate-950">No entries found</h3>
              <p className="mt-1 text-sm text-muted-foreground">Try clearing your search or filters.</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {filteredEntries.map((entry) => (
                <button
                  className={`grid w-full gap-4 px-4 py-4 text-left transition hover:bg-slate-50 lg:grid-cols-[1fr_120px_170px_130px] ${
                    entry.id === selectedEntryId ? "bg-slate-50" : "bg-white"
                  }`}
                  key={entry.id}
                  onClick={() => onSelectEntry(entry.id)}
                >
                  <div>
                    <h3 className="font-semibold text-slate-950">{entry.title}</h3>
                    <p className="mt-1 line-clamp-2 text-sm leading-6 text-muted-foreground">{entry.whatILearned || entry.problemTopic || "No preview yet."}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {entry.tags.length === 0 ? (
                        <Badge variant="secondary">No tags</Badge>
                      ) : (
                        entry.tags.slice(0, 4).map((tag) => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                          </Badge>
                        ))
                      )}
                    </div>
                  </div>
                  <span className="text-sm text-muted-foreground">{entry.date}</span>
                  <div>
                    <Badge variant="outline">{entry.skillArea}</Badge>
                  </div>
                  <div>
                    <ConfidenceBadge confidence={entry.confidence} />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function filterEntries(
  entries: LearningEntry[],
  search: string,
  skillFilter: SkillArea | "All",
  confidenceFilter: ConfidenceLevel | "All",
) {
  const normalizedSearch = search.trim().toLowerCase();

  return entries
    .filter((entry) => {
      const searchable = [
        entry.title,
        entry.skillArea,
        entry.systemsTools,
        entry.problemTopic,
        entry.whatIDid,
        entry.whatILearned,
        entry.resultOutcome,
        entry.confidence,
        entry.tags.join(" "),
        entry.resumeBullet,
        entry.followUpItems,
      ]
        .join(" ")
        .toLowerCase();

      return (
        (!normalizedSearch || searchable.includes(normalizedSearch)) &&
        (skillFilter === "All" || entry.skillArea === skillFilter) &&
        (confidenceFilter === "All" || entry.confidence === confidenceFilter)
      );
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}
