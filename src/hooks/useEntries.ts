import { useEffect, useMemo, useState } from "react";
import { loadEntries, saveEntries } from "../utils/storage";
import type { EntryFormData, LearningEntry } from "../types";

export function useEntries() {
  const [entries, setEntries] = useState<LearningEntry[]>(() => loadEntries());
  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(() => entries[0]?.id ?? null);

  useEffect(() => {
    saveEntries(entries);
  }, [entries]);

  const selectedEntry = useMemo(
    () => entries.find((entry) => entry.id === selectedEntryId) ?? null,
    [entries, selectedEntryId],
  );

  function saveEntry(data: EntryFormData, id?: string): string {
    if (id) {
      setEntries((current) => current.map((entry) => (entry.id === id ? { ...data, id } : entry)));
      setSelectedEntryId(id);
      return id;
    }

    const newEntry = { ...data, id: crypto.randomUUID() };
    setEntries((current) => [newEntry, ...current]);
    setSelectedEntryId(newEntry.id);
    return newEntry.id;
  }

  function deleteEntry(id: string): void {
    const nextEntries = entries.filter((entry) => entry.id !== id);

    setEntries(nextEntries);
    setSelectedEntryId((currentSelectedId) => {
      if (currentSelectedId !== id) return currentSelectedId;
      return nextEntries[0]?.id ?? null;
    });
  }

  return {
    entries,
    selectedEntry,
    selectedEntryId,
    setSelectedEntryId,
    saveEntry,
    deleteEntry,
  };
}
