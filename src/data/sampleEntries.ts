import type { LearningEntry } from "../types";

export const sampleEntries: LearningEntry[] = [
  {
    id: "sample-entra-mail-flow",
    date: new Date().toISOString().slice(0, 10),
    title: "Reviewed Exchange mail flow issue",
    skillArea: "Microsoft 365 / Entra / Exchange",
    systemsTools: "Exchange admin center, Microsoft 365 admin center, message trace",
    problemTopic: "User reported delayed outbound email delivery.",
    whatIDid:
      "Checked message trace, verified delivery status, reviewed transport rule behavior, and documented the timeline for escalation.",
    whatILearned:
      "Message trace is strongest when paired with user timestamps and rule context. Delivery status alone does not always explain why a delay felt severe to the user.",
    resultOutcome:
      "Confirmed the message was delivered and gave the user a clear explanation with escalation notes ready if the issue repeats.",
    confidence: "Working",
    tags: ["exchange", "mail-flow", "troubleshooting"],
    resumeBullet:
      "Investigated Microsoft 365 mail flow delays using Exchange message trace and transport rule review, improving issue documentation and user communication.",
    followUpItems:
      "Practice advanced message trace filters and review common transport rule troubleshooting patterns.",
  },
  {
    id: "sample-ninja-patch",
    date: offsetDate(-3),
    title: "Audited endpoint patch status",
    skillArea: "Endpoint Management / NinjaOne",
    systemsTools: "NinjaOne, Windows Update, endpoint inventory",
    problemTopic: "Several workstations appeared behind on Windows updates.",
    whatIDid:
      "Reviewed device patch status, compared online/offline machines, identified failed update attempts, and prepared a short remediation list.",
    whatILearned:
      "Patch compliance reports need context from device uptime and last check-in time before assuming a policy problem.",
    resultOutcome:
      "Created a cleaner list of machines needing attention and separated policy issues from offline-device noise.",
    confidence: "Comfortable",
    tags: ["ninjaone", "patching", "endpoints"],
    resumeBullet:
      "Audited endpoint patch compliance in NinjaOne and identified remediation targets by comparing update status, device uptime, and check-in history.",
    followUpItems:
      "Build a repeatable checklist for endpoint patch audit notes.",
  },
  {
    id: "sample-powershell-users",
    date: offsetDate(-9),
    title: "Practiced PowerShell user lookup",
    skillArea: "PowerShell / Automation",
    systemsTools: "PowerShell, Active Directory module",
    problemTopic: "Needed faster ways to verify user attributes during support tasks.",
    whatIDid:
      "Tested commands for finding users, selecting useful properties, and formatting output for quick review.",
    whatILearned:
      "Small PowerShell snippets can reduce repetitive admin center clicking and make support notes more consistent.",
    resultOutcome:
      "Saved a reusable command pattern for checking user attributes during account troubleshooting.",
    confidence: "Beginner",
    tags: ["powershell", "active-directory", "users"],
    resumeBullet:
      "Used PowerShell to streamline Active Directory user attribute checks, reducing repetitive manual lookup during support workflows.",
    followUpItems:
      "Learn safe filtering patterns and export results to CSV.",
  },
];

function offsetDate(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}
