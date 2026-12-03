import type { CourseCard } from "@/components/CourseCategoryPage"
import { toCourseCard } from "@/lib/courseCards"
import { bookkeepingBasicsModules } from "@/pages/courses/BookkeepingBasicsCourse"
import { bookkeepingCourseCatalog } from "@/pages/courses/bookkeepingCourseCatalog"
import { financialAccountingCourseCatalog } from "@/pages/courses/financialAccountingCourseCatalog"
import { payrollCourseCatalog } from "@/pages/courses/payrollCourseCatalog"
import { GST_INDIA_COURSE_PATH, gstIndiaModules } from "@/pages/courses/gstIndiaModules"
import { taxationCourseCatalog } from "@/pages/courses/taxationCourseCatalog"
import { excelCourseCatalog } from "@/pages/courses/excelCourseCatalog"
import { businessFinanceCourseCatalog } from "@/pages/courses/businessFinanceCourseCatalog"

/** The bookkeeping catalog has no images of its own; these match the Bookkeeping page. */
const bookkeepingImages: Record<string, string> = {
  "double-entry-bookkeeping-explained": "assets/course-double-entry.jpg",
  "chart-of-accounts-setup": "assets/course-chart-of-accounts.jpg",
  "recording-journal-entries": "assets/course-journal-entries.jpg",
  "bank-reconciliation-fundamentals": "assets/course-bank-reconciliation.jpg",
  "accounts-payable-management": "assets/course-accounts-payable.jpg",
  "accounts-receivable-and-invoicing": "assets/course-accounts-receivable.jpg",
  "month-end-close-process": "assets/course-month-end-close.jpg",
  "payroll-basics-for-bookkeepers": "assets/course-payroll.jpg",
  "advanced-bookkeeping-and-adjusting-entries": "assets/course-advanced-bookkeeping.jpg",
}

/** Every course on the site, in category order, as card data for the Learning Center. */
export const allCourses: CourseCard[] = [
  {
    title: "Bookkeeping Basics for Beginners",
    image: "assets/course-bookkeeping-basics.jpg",
    body: "Learn the fundamentals of bookkeeping step by step.",
    duration: "4 Hours",
    level: "Beginner",
    badge: "Bestseller",
    modules: bookkeepingBasicsModules.length,
    href: "/learning/bookkeeping/bookkeeping-basics-for-beginners",
  },
  ...bookkeepingCourseCatalog.map((c) => ({
    ...toCourseCard(c, "/learning/bookkeeping"),
    image: c.image ?? bookkeepingImages[c.slug],
  })),
  ...financialAccountingCourseCatalog.map((c) => toCourseCard(c, "/learning/financial-accounting")),
  ...payrollCourseCatalog.map((c) => toCourseCard(c, "/learning/payroll")),
  {
    title: "Learn GST in India — Beginner to Practical Level",
    image: "assets/course-gst-india.jpg",
    body: "Understand India's GST step by step, from CGST, SGST and IGST to input tax credit and filing returns.",
    duration: "4–6 weeks",
    level: "Beginner",
    badge: "New",
    modules: gstIndiaModules.length,
    href: GST_INDIA_COURSE_PATH,
  },
  ...taxationCourseCatalog.map((c) => toCourseCard(c, "/learning/taxation")),
  ...excelCourseCatalog.map((c) => toCourseCard(c, "/learning/excel-for-accountants")),
  ...businessFinanceCourseCatalog.map((c) => toCourseCard(c, "/learning/business-finance")),
]

/** Hand-picked courses shown first on the Learning Center; edit this list to change them. */
const popularCourseHrefs = [
  "/learning/bookkeeping/bookkeeping-basics-for-beginners",
  "/learning/taxation/learn-gst-in-india",
  "/learning/taxation/tds-compliance-in-india",
  "/learning/payroll/payroll-processing-in-india",
]

export const popularCourses: CourseCard[] = popularCourseHrefs.flatMap((href) => {
  const course = allCourses.find((c) => c.href === href)
  return course ? [course] : []
})
