import { skillAreas, type LearningEntry } from "../types";

export function downloadJson(entries: LearningEntry[]): void {
  const timestamp = getTimestamp();
  downloadFile(
    `it-skill-log-${timestamp}.json`,
    JSON.stringify(entries, null, 2),
    "application/json",
  );
}

export function downloadMarkdown(entries: LearningEntry[]): void {
  const timestamp = getTimestamp();
  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));
  const sections = skillAreas
    .map((skillArea) => {
      const skillEntries = sorted.filter((entry) => entry.skillArea === skillArea);
      if (skillEntries.length === 0) return "";

      const body = skillEntries
        .map(
          (entry) => `### ${entry.title}

- Date: ${entry.date}
- Confidence: ${entry.confidence}
- Systems/tools: ${entry.systemsTools || "Not recorded"}
- Tags: ${entry.tags.length ? entry.tags.join(", ") : "None"}

Problem or topic:
${entry.problemTopic || "Not recorded"}

What I did:
${entry.whatIDid || "Not recorded"}

What I learned:
${entry.whatILearned || "Not recorded"}

Result/outcome:
${entry.resultOutcome || "Not recorded"}

Resume bullet:
${entry.resumeBullet || "Not recorded"}

Follow-up items:
${entry.followUpItems || "None"}
`,
        )
        .join("\n");

      return `## ${skillArea}\n\n${body}`;
    })
    .filter(Boolean)
    .join("\n");

  const markdown = `# IT Skill Log Career Evidence

Exported: ${new Date().toLocaleString()}
Total entries: ${entries.length}

${sections || "No entries yet."}
`;

  downloadFile(`it-skill-log-career-evidence-${timestamp}.md`, markdown, "text/markdown");
}

function downloadFile(filename: string, contents: string, type: string): void {
  const blob = new Blob([contents], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function getTimestamp(): string {
  return new Date().toISOString().slice(0, 10);
}
