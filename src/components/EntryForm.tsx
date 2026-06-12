import { useMemo, useState, type FormEvent } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { confidenceLevels, skillAreas, type EntryFormData, type LearningEntry } from "../types";

interface EntryFormProps {
  entry: LearningEntry | null;
  onCancel: () => void;
  onSave: (data: EntryFormData, id?: string) => void;
}

const emptyForm: EntryFormData = {
  date: new Date().toISOString().slice(0, 10),
  title: "",
  skillArea: "Microsoft 365 / Entra / Exchange",
  systemsTools: "",
  problemTopic: "",
  whatIDid: "",
  whatILearned: "",
  resultOutcome: "",
  confidence: "Working",
  tags: [],
  resumeBullet: "",
  followUpItems: "",
};

export function EntryForm({ entry, onCancel, onSave }: EntryFormProps) {
  const initialForm = useMemo<EntryFormData>(() => {
    if (!entry) return emptyForm;
    const { id: _id, ...formData } = entry;
    return formData;
  }, [entry]);

  const [form, setForm] = useState<EntryFormData>(initialForm);
  const [tagText, setTagText] = useState(initialForm.tags.join(", "));

  function updateField<K extends keyof EntryFormData>(field: K, value: EntryFormData[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const tags = tagText
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
    onSave({ ...form, tags }, entry?.id);
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <Card>
        <CardHeader>
          <CardTitle>{entry ? "Edit learning entry" : "Add learning entry"}</CardTitle>
          <CardDescription>Capture enough context now so this can become resume or interview evidence later.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <Label>
            Date
            <Input type="date" required value={form.date} onChange={(event) => updateField("date", event.target.value)} />
          </Label>
          <Label>
            Title
            <Input required value={form.title} onChange={(event) => updateField("title", event.target.value)} placeholder="Short description of the work" />
          </Label>
          <Label>
            Skill area
            <Select value={form.skillArea} onChange={(event) => updateField("skillArea", event.target.value as EntryFormData["skillArea"])}>
              {skillAreas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </Select>
          </Label>
          <Label>
            Confidence level
            <Select value={form.confidence} onChange={(event) => updateField("confidence", event.target.value as EntryFormData["confidence"])}>
              {confidenceLevels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </Select>
          </Label>
          <Label className="md:col-span-2">
            Systems/tools involved
            <Input value={form.systemsTools} onChange={(event) => updateField("systemsTools", event.target.value)} placeholder="Exchange admin center, NinjaOne, PowerShell..." />
          </Label>
          <Label className="md:col-span-2">
            Tags
            <Input value={tagText} onChange={(event) => setTagText(event.target.value)} placeholder="exchange, troubleshooting, user-support" />
            <span className="text-xs font-normal text-muted-foreground">Separate tags with commas.</span>
          </Label>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Work notes</CardTitle>
          <CardDescription>Write this like a quick ticket debrief: context, actions, learning, and outcome.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <FieldArea label="Problem or topic" value={form.problemTopic} onChange={(value) => updateField("problemTopic", value)} />
          <FieldArea label="What I did" value={form.whatIDid} onChange={(value) => updateField("whatIDid", value)} />
          <FieldArea label="What I learned" value={form.whatILearned} onChange={(value) => updateField("whatILearned", value)} />
          <FieldArea label="Result/outcome" value={form.resultOutcome} onChange={(value) => updateField("resultOutcome", value)} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Career evidence</CardTitle>
          <CardDescription>Turn the work into future resume and growth material.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <FieldArea
            label="Resume bullet version"
            value={form.resumeBullet}
            onChange={(value) => updateField("resumeBullet", value)}
            helper="Aim for action + tool/system + result. Keep it truthful and specific."
          />
          <FieldArea label="Follow-up items" value={form.followUpItems} onChange={(value) => updateField("followUpItems", value)} />
        </CardContent>
      </Card>

      <div className="flex flex-wrap justify-end gap-3">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Save Entry</Button>
      </div>
    </form>
  );
}

function FieldArea({
  label,
  value,
  onChange,
  helper,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  helper?: string;
}) {
  return (
    <Label>
      {label}
      <Textarea value={value} onChange={(event) => onChange(event.target.value)} rows={4} />
      {helper ? <span className="text-xs font-normal text-muted-foreground">{helper}</span> : null}
    </Label>
  );
}
