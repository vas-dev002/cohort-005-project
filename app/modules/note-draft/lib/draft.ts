export type NoteDraft = {
  /** Characters the server would store, shown against the limit. */
  length: number;
  tooLong: boolean;
  empty: boolean;
  /** The draft differs from what was last saved. */
  dirty: boolean;
  canSave: boolean;
};

export function readDraft(
  draft: string,
  savedBody: string | null,
  maxLength: number
): NoteDraft {
  // The save action trims before it checks the limit and stores the body, so
  // judge the trimmed text; otherwise a stray newline reads as unsaved forever.
  const trimmed = draft.trim();
  const length = trimmed.length;
  const tooLong = length > maxLength;
  const empty = length === 0;
  const dirty = trimmed !== (savedBody ?? "");
  return {
    length,
    tooLong,
    empty,
    dirty,
    canSave: dirty && !empty && !tooLong,
  };
}
