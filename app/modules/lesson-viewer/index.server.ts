/**
 * The data behind a learner's lesson page: the course outline, progress,
 * the discussion thread and the quiz.
 */
export {
  flattenCourseLessons,
  getCourseWithDetails,
  getLessonById,
  getModuleById,
  getUserById,
} from "./lib/course.server";
export {
  calculateWatchProgress,
  getLastWatchPosition,
  getLessonProgress,
  getLessonProgressForCourse,
  markLessonComplete,
  markLessonInProgress,
} from "./lib/progress.server";
export type { RenderedComment } from "./lib/thread.server";
export {
  getCommentById,
  getLessonThread,
  renderThread,
} from "./lib/thread.server";
export {
  computeResult,
  getLessonQuiz,
  getQuizInLesson,
} from "./lib/quiz.server";
