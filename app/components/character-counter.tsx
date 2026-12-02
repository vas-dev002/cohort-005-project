import { cn } from "~/lib/utils";

/** "120 / 2000" under a text box, red once the text is over the limit. */
export function CharacterCounter({
  length,
  max,
}: {
  length: number;
  max: number;
}) {
  return (
    <span
      className={cn(
        "ml-auto text-xs",
        length > max ? "text-destructive" : "text-muted-foreground"
      )}
    >
      {length} / {max}
    </span>
  );
}
