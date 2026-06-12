import { sampleEntries } from "../data/sampleEntries";
import type { LearningEntry } from "../types";

const STORAGE_KEY = "it-skill-log.entries.v1";

export function loadEntries(): LearningEntry[] {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    saveEntries(sampleEntries);
    return sampleEntries;
  }

  try {
    const parsed = JSON.parse(stored) as LearningEntry[];
    return Array.isArray(parsed) ? parsed : sampleEntries;
  } catch {
    return sampleEntries;
  }
}

export function saveEntries(entries: LearningEntry[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}
