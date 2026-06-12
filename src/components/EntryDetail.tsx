import { Clipboard, Pencil, Sparkles, Trash2 } from "lucide-react";
import { ConfidenceBadge } from "./Dashboard";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import type { LearningEntry } from "../types";

interface EntryDetailProps {
  entry: LearningEntry | null;
  onEdit: (entry: LearningEntry) => void;
  onDelete: (id: string) => void;
}

export function EntryDetail({ entry, onEdit, onDelete }: EntryDetailProps) {
  if (!entry) {
    return (
      <Card>
        <CardContent className="grid min-h-96 place-items-center p-8 text-center">
          <div>
            <h2 className="text-lg font-semibold text-slate-950">Select an entry</h2>
            <p className="mt-2 text-sm text-muted-foreground">Choose an entry from the list to view the full record.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const aiResumePrompt = buildAiResumeBulletPrompt(entry);

  async function copyResumeBullet() {
    if (!entry?.resumeBullet) return;
    await navigator.clipboard.writeText(entry.resumeBullet);
  }

  async function copyAiResumePrompt() {
    await navigator.clipboard.writeText(aiResumePrompt);
  }

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">{entry.date}</p>
              <CardTitle className="mt-1 text-2xl">{entry.title}</CardTitle>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge variant="outline">{entry.skillArea}</Badge>
                <ConfidenceBadge confidence={entry.confidence} />
                {entry.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => onEdit(entry)}>
                <Pencil className="h-4 w-4" />
                Edit
              </Button>
              <Button variant="destructive" onClick={() => onDelete(entry.id)}>
                <Trash2 className="h-4 w-4" />
                Delete
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid gap-5 xl:grid-cols-2">
        <DetailCard title="Problem or topic" value={entry.problemTopic} />
        <DetailCard title="What I did" value={entry.whatIDid} />
        <DetailCard title="What I learned" value={entry.whatILearned} />
        <DetailCard title="Result/outcome" value={entry.resultOutcome} />
        <DetailCard title="Systems/tools involved" value={entry.systemsTools} />
        <DetailCard title="Follow-up items" value={entry.followUpItems} />
      </div>

      <Card className="border-slate-300 bg-slate-950 text-white">
        <CardHeader>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <CardTitle className="text-white">Resume bullet</CardTitle>
              <CardDescription className="text-slate-300">Use this as your polished career evidence line.</CardDescription>
            </div>
            <Button className="bg-white text-slate-950 hover:bg-slate-100" onClick={copyResumeBullet} disabled={!entry.resumeBullet}>
              <Clipboard className="h-4 w-4" />
              Copy Resume Bullet
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <p className="leading-7 text-slate-100">{entry.resumeBullet || "No resume bullet recorded yet."}</p>
          <p className="mt-3 text-sm text-slate-300">Strong bullets usually use action + tool/system + result.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-slate-500" />
                AI Prompt Helper
              </CardTitle>
              <CardDescription>Copies a private prompt generated from this entry. Nothing is sent automatically.</CardDescription>
            </div>
            <Button variant="outline" onClick={copyAiResumePrompt}>
              <Clipboard className="h-4 w-4" />
              Copy AI Prompt
            </Button>
          </div>
        </CardHeader>
      </Card>
    </div>
  );
}

function DetailCard({ title, value }: { title: string; value: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700">{value || "Not recorded"}</p>
      </CardContent>
    </Card>
  );
}

function buildAiResumeBulletPrompt(entry: LearningEntry): string {
  return `Create one strong resume bullet point using the information below.

Requirements:
- Use this structure when possible: Action verb + tool/system + technical task + business or user outcome.
- Keep it concise, ideally one line.
- Make it sound professional but truthful.
- Make it specific.
- Do not invent metrics, job duties, tools, or outcomes.
- Do not include confidential company, customer, ticket, username, hostname, file path, or IP address details.
- Focus on what I did and the result, not what I learned.
- Avoid vague wording like "helped with," "worked on," or "responsible for."

Information:
Date: ${entry.date}
Title: ${entry.title}
Skill area: ${entry.skillArea}
Systems/tools involved: ${entry.systemsTools || "Not recorded"}
Problem or topic: ${entry.problemTopic || "Not recorded"}
What I did: ${entry.whatIDid || "Not recorded"}
What I learned: ${entry.whatILearned || "Not recorded"}
Result/outcome: ${entry.resultOutcome || "Not recorded"}
Confidence level: ${entry.confidence}
Tags: ${entry.tags.length ? entry.tags.join(", ") : "None"}
Follow-up items: ${entry.followUpItems || "None"}

Return only the resume bullet point.`;
}
