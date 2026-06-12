export const skillAreas = [
  "Microsoft 365 / Entra / Exchange",
  "Active Directory / Windows Server",
  "Endpoint Management / NinjaOne",
  "Security / SentinelOne / Proofpoint",
  "Networking / UniFi",
  "Backup / Veeam / Proxmox",
  "PowerShell / Automation",
  "Printers / Hardware",
  "Other",
] as const;

export const confidenceLevels = [
  "Beginner",
  "Working",
  "Comfortable",
  "Strong",
] as const;

export type SkillArea = (typeof skillAreas)[number];
export type ConfidenceLevel = (typeof confidenceLevels)[number];

export interface LearningEntry {
  id: string;
  date: string;
  title: string;
  skillArea: SkillArea;
  systemsTools: string;
  problemTopic: string;
  whatIDid: string;
  whatILearned: string;
  resultOutcome: string;
  confidence: ConfidenceLevel;
  tags: string[];
  resumeBullet: string;
  followUpItems: string;
}

export type EntryFormData = Omit<LearningEntry, "id">;
