export type NoteDraft = {
  /** Characters typed, shown against the limit. */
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
  const length = draft.length;
  const tooLong = length > maxLength;
  const empty = draft.trim().length === 0;
  const dirty = draft !== (savedBody ?? "");
  return {
    length,
    tooLong,
    empty,
    dirty,
    canSave: dirty && !empty && !tooLong,
  };
}
