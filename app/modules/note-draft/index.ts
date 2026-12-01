import { readDraft, type NoteDraft } from "./lib/draft";

export type { NoteDraft };

/**
 * What the lesson note editor shows for the text in the box: the character
 * count, whether it is over the limit, whether it has unsaved changes, and
 * whether Save should be enabled. The save action rejects an empty note, so
 * an empty draft cannot be saved.
 */
export function describeNoteDraft({
  draft,
  savedBody,
  maxLength,
}: {
  draft: string;
  savedBody: string | null;
  maxLength: number;
}): NoteDraft {
  return readDraft(draft, savedBody, maxLength);
}
