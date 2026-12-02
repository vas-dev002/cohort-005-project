import { Link } from "react-router";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "~/components/ui/button";
import { CourseImage } from "~/components/course-image";
import type {
  CatalogueStats,
  FeaturedCourse,
} from "~/modules/landing-page/index.server";

const PROMISES = [
  "Track your progress lesson by lesson",
  "Check what you learned with quizzes",
  "Learn on your own schedule",
];

export function LandingHero({
  stats,
  featuredCourses,
  signedIn,
}: {
  stats: CatalogueStats;
  featuredCourses: FeaturedCourse[];
  signedIn: boolean;
}) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-16 px-6 py-20 lg:grid-cols-[1.1fr_1fr] lg:py-28">
      <div>
        <p className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-sm font-medium text-muted-foreground">
          <span className="size-2 rounded-full bg-primary" />
          {stats.courses} courses · {stats.lessons} lessons
        </p>
        <h1 className="mt-6 text-5xl font-bold tracking-tight sm:text-6xl">
          Learn to code,
          <br />
          <span className="text-muted-foreground">at your own pace.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          Structured courses built by experienced instructors. Track your
          progress, take quizzes, and build real-world skills.
        </p>
        <HeroActions signedIn={signedIn} />
        <PromiseList />
      </div>
      <CourseStack courses={featuredCourses} />
    </section>
  );
}

function HeroActions({ signedIn }: { signedIn: boolean }) {
  return (
    <div className="mt-10 flex flex-wrap items-center gap-4">
      <Button asChild size="lg">
        <Link to="/courses">
          Browse Courses
          <ArrowRight className="ml-2 size-4" />
        </Link>
      </Button>
      <Button asChild size="lg" variant="outline">
        {signedIn ? (
          <Link to="/dashboard">Go to your dashboard</Link>
        ) : (
          <Link to="/signup">Sign up free</Link>
        )}
      </Button>
    </div>
  );
}

function PromiseList() {
  return (
    <ul className="mt-10 space-y-3 text-sm text-muted-foreground">
      {PROMISES.map((promise) => (
        <li key={promise} className="flex items-center gap-3">
          <Check className="size-4 text-primary" />
          {promise}
        </li>
      ))}
    </ul>
  );
}

const STACK_OFFSETS = [
  "z-30",
  "z-20 translate-x-6 -translate-y-6 opacity-80",
  "z-10 translate-x-12 -translate-y-12 opacity-60",
];

function CourseStack({ courses }: { courses: FeaturedCourse[] }) {
  if (courses.length === 0) return null;

  return (
    <div
      className="relative isolate hidden pr-12 pt-12 lg:block"
      aria-hidden="true"
    >
      {courses.map((course, index) => (
        <div
          key={course.id}
          className={`${index === 0 ? "relative" : "absolute inset-0 top-12 right-12"} ${STACK_OFFSETS[index]} overflow-hidden rounded-xl border border-border bg-card shadow-xl`}
        >
          <CourseImage
            src={course.coverImageUrl}
            alt=""
            className="aspect-video w-full object-cover"
          />
          <div className="px-5 py-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {course.categoryName}
            </p>
            <p className="mt-1 font-semibold">{course.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
