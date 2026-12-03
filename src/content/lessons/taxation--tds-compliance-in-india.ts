import type { CourseLessons } from "@/lib/lessonTypes"
import { tdsVideoModules } from "@/content/tds-video-modules"

// TDS Compliance in India — lesson screens by module index (0 = Module 1).
// Modules 1–4 are video modules (src/content/tds-video-modules.ts). Modules 5–15
// are listed in the catalog; add each one here as its video is ready.

const lessons: CourseLessons = {
  // Written out per module so scripts/prerender-routes.mjs finds each module's page.
  0: [...tdsVideoModules[0]],
  1: [...tdsVideoModules[1]],
  2: [...tdsVideoModules[2]],
  3: [...tdsVideoModules[3]],
}

export default lessons
