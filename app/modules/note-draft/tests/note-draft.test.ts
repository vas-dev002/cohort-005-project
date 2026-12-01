import { describe, it, expect } from "vitest";
import { describeNoteDraft } from "../index";

describe("describeNoteDraft", () => {
  it("cannot save an empty box when there is no note yet", () => {
    expect(
      describeNoteDraft({ draft: "", savedBody: null, maxLength: 10 })
    ).toEqual({
      length: 0,
      tooLong: false,
      empty: true,
      dirty: false,
      canSave: false,
    });
  });

  it("treats whitespace as empty, with nothing to save", () => {
    const draft = describeNoteDraft({
      draft: "   ",
      savedBody: null,
      maxLength: 10,
    });
    expect(draft.empty).toBe(true);
    expect(draft.dirty).toBe(false);
    expect(draft.canSave).toBe(false);
  });

  it("is saved once the server has stored the trimmed text", () => {
    const draft = describeNoteDraft({
      draft: "  saved\n",
      savedBody: "saved",
      maxLength: 10,
    });
    expect(draft.dirty).toBe(false);
    expect(draft.canSave).toBe(false);
  });

  it("can save text that is over the limit only by its surrounding whitespace", () => {
    const draft = describeNoteDraft({
      draft: ` ${"a".repeat(10)} `,
      savedBody: null,
      maxLength: 10,
    });
    expect(draft.tooLong).toBe(false);
    expect(draft.canSave).toBe(true);
  });

  it("can save new text within the limit", () => {
    expect(
      describeNoteDraft({ draft: "generics", savedBody: null, maxLength: 10 })
    ).toEqual({
      length: 8,
      tooLong: false,
      empty: false,
      dirty: true,
      canSave: true,
    });
  });

  it("allows exactly the limit", () => {
    const draft = describeNoteDraft({
      draft: "a".repeat(10),
      savedBody: null,
      maxLength: 10,
    });
    expect(draft.tooLong).toBe(false);
    expect(draft.canSave).toBe(true);
  });

  it("cannot save one character over the limit", () => {
    const draft = describeNoteDraft({
      draft: "a".repeat(11),
      savedBody: null,
      maxLength: 10,
    });
    expect(draft.length).toBe(11);
    expect(draft.tooLong).toBe(true);
    expect(draft.canSave).toBe(false);
  });

  it("has nothing to save when the box matches the saved note", () => {
    const draft = describeNoteDraft({
      draft: "saved",
      savedBody: "saved",
      maxLength: 10,
    });
    expect(draft.dirty).toBe(false);
    expect(draft.canSave).toBe(false);
  });

  it("can save an edit to the saved note", () => {
    const draft = describeNoteDraft({
      draft: "saved!",
      savedBody: "saved",
      maxLength: 10,
    });
    expect(draft.dirty).toBe(true);
    expect(draft.canSave).toBe(true);
  });
});
