import type { CatalogueStats } from "~/modules/landing-page/index.server";

export function CatalogueStatsStrip({ stats }: { stats: CatalogueStats }) {
  const figures = [
    { value: stats.courses, label: "Published courses" },
    { value: stats.lessons, label: "Lessons to work through" },
    { value: stats.instructors, label: "Instructors teaching" },
    { value: stats.categories, label: "Subjects covered" },
  ];

  return (
    <section className="border-y border-border bg-muted/50">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-10 px-6 py-14 lg:grid-cols-4">
        {figures.map((figure) => (
          <div
            key={figure.label}
            className="flex flex-col-reverse border-l-2 border-primary/20 pl-6"
          >
            <dt className="mt-1 text-sm text-muted-foreground">
              {figure.label}
            </dt>
            <dd className="text-4xl font-bold tracking-tight">
              {figure.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
