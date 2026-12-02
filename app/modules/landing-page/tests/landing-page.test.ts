import { describe, it, expect, beforeEach } from "vitest";
import { createTestDb, seedBaseData, type TestDb } from "~/test/setup";
import * as schema from "~/db/schema";
import { CourseStatus, UserRole } from "~/db/schema";
import { markdown } from "~/lib/text";
import { createLandingPage } from "../index.server";

let db: TestDb;
let instructorId: number;
let categoryId: number;
let baseCourseId: number;

beforeEach(() => {
  db = createTestDb();
  const base = seedBaseData(db);
  instructorId = base.instructor.id;
  categoryId = base.category.id;
  baseCourseId = base.course.id;
});

// ─── Fixtures ───
// The landing page only reads, so rows go in directly. Kept in one place so a
// schema change touches only this block.

let slugCounter = 0;

function addCourse(
  title: string,
  options: {
    status?: CourseStatus;
    createdAt?: string;
    instructorId?: number;
    categoryId?: number;
  } = {}
) {
  slugCounter += 1;
  return db
    .insert(schema.courses)
    .values({
      title,
      slug: `course-${slugCounter}`,
      description: `${title} description`,
      salesCopy: markdown(title),
      instructorId: options.instructorId ?? instructorId,
      categoryId: options.categoryId ?? categoryId,
      status: options.status ?? CourseStatus.Published,
      createdAt: options.createdAt,
    })
    .returning()
    .get();
}

function addLessons(courseId: number, lessonCount: number) {
  const mod = db
    .insert(schema.modules)
    .values({ courseId, title: "Module", position: 1 })
    .returning()
    .get();
  for (let position = 1; position <= lessonCount; position++) {
    db.insert(schema.lessons)
      .values({ moduleId: mod.id, title: `Lesson ${position}`, position })
      .run();
  }
}

function addInstructor(name: string) {
  return db
    .insert(schema.users)
    .values({
      name,
      email: `${name.toLowerCase().replaceAll(" ", ".")}@example.com`,
      role: UserRole.Instructor,
    })
    .returning()
    .get();
}

function addCategory(name: string) {
  return db
    .insert(schema.categories)
    .values({ name, slug: name.toLowerCase() })
    .returning()
    .get();
}

function landing() {
  return createLandingPage(db).get();
}

describe("featured courses", () => {
  it("lists the three newest published courses, newest first", () => {
    db.update(schema.courses)
      .set({ createdAt: "2025-01-01T00:00:00.000Z" })
      .run();
    addCourse("Oldest", { createdAt: "2026-01-01T00:00:00.000Z" });
    addCourse("Newest", { createdAt: "2026-04-01T00:00:00.000Z" });
    addCourse("Middle", { createdAt: "2026-02-01T00:00:00.000Z" });
    addCourse("Third", { createdAt: "2026-01-15T00:00:00.000Z" });

    expect(landing().featuredCourses.map((c) => c.title)).toEqual([
      "Newest",
      "Middle",
      "Third",
    ]);
  });

  it("leaves out drafts and archived courses", () => {
    addCourse("Draft", {
      status: CourseStatus.Draft,
      createdAt: "2030-01-01T00:00:00.000Z",
    });
    addCourse("Archived", {
      status: CourseStatus.Archived,
      createdAt: "2030-01-01T00:00:00.000Z",
    });

    expect(landing().featuredCourses.map((c) => c.title)).toEqual([
      "Test Course",
    ]);
  });

  it("breaks a tie on creation time by the later course", () => {
    const at = "2030-01-01T00:00:00.000Z";
    addCourse("First added", { createdAt: at });
    addCourse("Second added", { createdAt: at });

    expect(landing().featuredCourses[0].title).toBe("Second added");
  });

  it("gives each course its instructor, category and lesson count", () => {
    const course = addCourse("Counted", {
      createdAt: "2030-01-01T00:00:00.000Z",
    });
    addLessons(course.id, 2);
    addLessons(course.id, 3);
    addLessons(baseCourseId, 4);

    const [featured, base] = landing().featuredCourses;
    expect(featured).toEqual({
      id: course.id,
      title: "Counted",
      slug: course.slug,
      description: "Counted description",
      coverImageUrl: null,
      instructorName: "Test Instructor",
      categoryName: "Programming",
      lessonCount: 5,
    });
    expect(base.lessonCount).toBe(4);
  });

  it("counts zero lessons for a course with none", () => {
    expect(landing().featuredCourses[0].lessonCount).toBe(0);
  });

  it("is empty when nothing is published", () => {
    db.update(schema.courses).set({ status: CourseStatus.Draft }).run();

    expect(landing().featuredCourses).toEqual([]);
  });
});

describe("catalogue stats", () => {
  it("counts published courses, their lessons, instructors and categories", () => {
    const other = addInstructor("Olive Other");
    const design = addCategory("Design");
    const course = addCourse("Second", {
      instructorId: other.id,
      categoryId: design.id,
    });
    addCourse("Third");
    addLessons(baseCourseId, 2);
    addLessons(course.id, 3);

    expect(landing().stats).toEqual({
      courses: 3,
      lessons: 5,
      instructors: 2,
      categories: 2,
    });
  });

  it("ignores everything that belongs only to unpublished courses", () => {
    const other = addInstructor("Olive Other");
    const design = addCategory("Design");
    const draft = addCourse("Draft", {
      status: CourseStatus.Draft,
      instructorId: other.id,
      categoryId: design.id,
    });
    addLessons(draft.id, 7);
    addLessons(baseCourseId, 1);

    expect(landing().stats).toEqual({
      courses: 1,
      lessons: 1,
      instructors: 1,
      categories: 1,
    });
  });

  it("is all zeros for an empty catalogue", () => {
    db.update(schema.courses).set({ status: CourseStatus.Archived }).run();

    expect(landing().stats).toEqual({
      courses: 0,
      lessons: 0,
      instructors: 0,
      categories: 0,
    });
  });
});
