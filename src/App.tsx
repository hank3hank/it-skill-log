import {
  Download,
  FileText,
  LayoutDashboard,
  ListChecks,
  PlusCircle,
  ServerCog,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { ConfidenceBadge, Dashboard } from "./components/Dashboard";
import { EntryDetail } from "./components/EntryDetail";
import { EntryForm } from "./components/EntryForm";
import { EntryList } from "./components/EntryList";
import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { useEntries } from "./hooks/useEntries";
import { cn } from "./lib/utils";
import { downloadJson, downloadMarkdown } from "./utils/export";
import type { ConfidenceLevel, EntryFormData, LearningEntry, SkillArea } from "./types";

type Page = "dashboard" | "entries" | "add" | "resume" | "export";
type Mode = "view" | "add" | "edit";

const pageMeta: Record<Page, { title: string; subtitle: string }> = {
  dashboard: {
    title: "Dashboard",
    subtitle: "A quick view of your IT learning momentum and strongest evidence.",
  },
  entries: {
    title: "Entries",
    subtitle: "Search, review, edit, and maintain your learning records.",
  },
  add: {
    title: "Add Entry",
    subtitle: "Capture a new troubleshooting note, work win, or skill-building moment.",
  },
  resume: {
    title: "Resume Bullets",
    subtitle: "Review the career evidence lines you have already drafted.",
  },
  export: {
    title: "Export",
    subtitle: "Back up your local data as JSON or a readable Markdown evidence document.",
  },
};

function App() {
  const { entries, selectedEntry, selectedEntryId, setSelectedEntryId, saveEntry, deleteEntry } = useEntries();
  const [page, setPage] = useState<Page>("dashboard");
  const [mode, setMode] = useState<Mode>("view");
  const [search, setSearch] = useState("");
  const [skillFilter, setSkillFilter] = useState<SkillArea | "All">("All");
  const [confidenceFilter, setConfidenceFilter] = useState<ConfidenceLevel | "All">("All");

  const meta = pageMeta[page];

  function openEntry(id: string) {
    setSelectedEntryId(id);
    setMode("view");
    setPage("entries");
  }

  function startAddEntry() {
    setMode("add");
    setPage("add");
  }

  function handleSave(data: EntryFormData, id?: string) {
    saveEntry(data, id);
    setMode("view");
    setPage("entries");
  }

  function handleDelete(id: string) {
    const entry = entries.find((item) => item.id === id);
    if (!entry || !window.confirm(`Delete "${entry.title}"?`)) return;
    deleteEntry(id);
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <Sidebar activePage={page} onNavigate={(nextPage) => {
          setPage(nextPage);
          setMode(nextPage === "add" ? "add" : "view");
        }} />

        <div className="min-w-0">
          <header className="sticky top-0 z-10 border-b border-border bg-white/90 px-5 py-4 backdrop-blur lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-semibold tracking-normal text-slate-950">{meta.title}</h1>
                <p className="mt-1 text-sm text-muted-foreground">{meta.subtitle}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" onClick={() => downloadJson(entries)}>
                  <Download className="h-4 w-4" />
                  JSON
                </Button>
                <Button variant="outline" onClick={() => downloadMarkdown(entries)}>
                  <FileText className="h-4 w-4" />
                  Markdown
                </Button>
                <Button onClick={startAddEntry}>
                  <PlusCircle className="h-4 w-4" />
                  Add Entry
                </Button>
              </div>
            </div>
          </header>

          <main className="px-5 py-6 lg:px-8">
            {page === "dashboard" ? <Dashboard entries={entries} onSelectEntry={openEntry} /> : null}

            {page === "entries" ? (
              <div className="grid gap-6 2xl:grid-cols-[minmax(0,1fr)_520px]">
                <EntryList
                  entries={entries}
                  selectedEntryId={selectedEntryId}
                  search={search}
                  skillFilter={skillFilter}
                  confidenceFilter={confidenceFilter}
                  onSearchChange={setSearch}
                  onSkillFilterChange={setSkillFilter}
                  onConfidenceFilterChange={setConfidenceFilter}
                  onSelectEntry={openEntry}
                />
                {mode === "edit" ? (
                  <EntryForm key={selectedEntry?.id ?? "edit"} entry={selectedEntry} onCancel={() => setMode("view")} onSave={handleSave} />
                ) : (
                  <EntryDetail
                    entry={selectedEntry}
                    onEdit={(entry) => {
                      setSelectedEntryId(entry.id);
                      setMode("edit");
                    }}
                    onDelete={handleDelete}
                  />
                )}
              </div>
            ) : null}

            {page === "add" ? <EntryForm key="add" entry={null} onCancel={() => setPage("entries")} onSave={handleSave} /> : null}
            {page === "resume" ? <ResumeBullets entries={entries} onSelectEntry={openEntry} /> : null}
            {page === "export" ? <ExportPanel entries={entries} /> : null}
          </main>
        </div>
      </div>
    </div>
  );
}

function Sidebar({ activePage, onNavigate }: { activePage: Page; onNavigate: (page: Page) => void }) {
  const items = [
    { page: "dashboard" as const, label: "Dashboard", icon: LayoutDashboard },
    { page: "entries" as const, label: "Entries", icon: ListChecks },
    { page: "add" as const, label: "Add Entry", icon: PlusCircle },
    { page: "resume" as const, label: "Resume Bullets", icon: Sparkles },
    { page: "export" as const, label: "Export", icon: Download },
  ];

  return (
    <aside className="border-b border-border bg-white lg:min-h-screen lg:border-b-0 lg:border-r">
      <div className="flex items-center gap-3 px-5 py-5">
        <div className="rounded-lg bg-slate-950 p-2 text-white">
          <ServerCog className="h-5 w-5" />
        </div>
        <div>
          <p className="font-semibold text-slate-950">IT Skill Log</p>
          <p className="text-xs text-muted-foreground">Local career evidence</p>
        </div>
      </div>
      <nav className="flex gap-2 overflow-x-auto px-3 pb-4 lg:grid lg:overflow-visible lg:pb-0">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              className={cn(
                "flex min-w-fit items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950",
                activePage === item.page && "bg-slate-950 text-white hover:bg-slate-950 hover:text-white",
              )}
              key={item.page}
              onClick={() => onNavigate(item.page)}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

function ResumeBullets({ entries, onSelectEntry }: { entries: LearningEntry[]; onSelectEntry: (id: string) => void }) {
  const entriesWithBullets = entries.filter((entry) => entry.resumeBullet.trim());

  return (
    <Card>
      <CardHeader>
        <CardTitle>Resume Bullets</CardTitle>
        <CardDescription>Saved bullet versions from your learning entries.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {entriesWithBullets.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border bg-slate-50 p-8 text-center">
            <h3 className="text-sm font-semibold text-slate-950">No resume bullets yet</h3>
            <p className="mt-1 text-sm text-muted-foreground">Add a resume bullet to an entry and it will appear here.</p>
          </div>
        ) : (
          entriesWithBullets.map((entry) => (
            <button
              className="w-full rounded-lg border border-border bg-white p-4 text-left transition hover:border-slate-300 hover:bg-slate-50"
              key={entry.id}
              onClick={() => onSelectEntry(entry.id)}
            >
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline">{entry.skillArea}</Badge>
                <ConfidenceBadge confidence={entry.confidence} />
                <span className="text-sm text-muted-foreground">{entry.date}</span>
              </div>
              <p className="mt-3 leading-7 text-slate-800">{entry.resumeBullet}</p>
            </button>
          ))
        )}
      </CardContent>
    </Card>
  );
}

function ExportPanel({ entries }: { entries: LearningEntry[] }) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Export JSON</CardTitle>
          <CardDescription>Best for backups and future import support. Preserves all fields exactly.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={() => downloadJson(entries)}>
            <Download className="h-4 w-4" />
            Export JSON
          </Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Export Markdown</CardTitle>
          <CardDescription>Creates a readable career evidence document grouped by skill area.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" onClick={() => downloadMarkdown(entries)}>
            <FileText className="h-4 w-4" />
            Export Markdown
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default App;
