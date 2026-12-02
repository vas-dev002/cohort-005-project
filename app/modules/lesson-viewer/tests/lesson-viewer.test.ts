import { describe, it, expect } from "vitest";
import { flattenCourseLessons } from "../index.server";

// Most of this module reads the app database directly, so only its pure
// functions are tested here. A createLessonViewer(db) factory would open the
// rest to tests.

describe("flattenCourseLessons", () => {
  it("lists every lesson in module order, labelled with its module", () => {
    const course = {
      modules: [
        {
          id: 1,
          title: "Basics",
          lessons: [
            { id: 10, title: "Hello", moduleId: 1 },
            { id: 11, title: "Types", moduleId: 1 },
          ],
        },
        { id: 2, title: "Empty", lessons: [] },
        {
          id: 3,
          title: "Advanced",
          lessons: [{ id: 30, title: "Generics", moduleId: 3 }],
        },
      ],
    };

    expect(flattenCourseLessons(course)).toEqual([
      { id: 10, title: "Hello", moduleId: 1, moduleTitle: "Basics" },
      { id: 11, title: "Types", moduleId: 1, moduleTitle: "Basics" },
      { id: 30, title: "Generics", moduleId: 3, moduleTitle: "Advanced" },
    ]);
  });

  it("is empty for a course with no modules", () => {
    expect(flattenCourseLessons({ modules: [] })).toEqual([]);
  });
});
