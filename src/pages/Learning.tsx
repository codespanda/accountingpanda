import { Link } from "react-router-dom"
import {
  GraduationCap,
  Search,
  Award,
  CheckSquare,
  Clock,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Seo } from "@/components/Seo"
import { asset } from "@/lib/asset"
import { CourseCardGrid } from "@/components/CourseCategoryPage"
import { allCourses, popularCourses } from "@/lib/allCourses"

const trustBadges = [
  { icon: Award, label: "Expert Instructors" },
  { icon: CheckSquare, label: "Practical Examples" },
  { icon: Clock, label: "Learn at Your Pace" },
]

export function Learning() {
  return (
    <>
      <Seo
        title="Learning Center"
        description="Practical lessons, real-world examples, and expert guidance to help you build accounting skills with confidence."
        path="/learning"
      />

      {/* Hero */}
      <section className="container-px pt-4">
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 py-16 lg:grid-cols-2 lg:gap-8 lg:py-24 rounded-[28px] bg-bento-forest relative overflow-hidden px-6 sm:px-10 lg:px-14">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold tracking-wide text-white">
              <GraduationCap className="h-3.5 w-3.5" />
              LEARNING CENTER
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight text-white sm:text-5xl">
              Learn Accounting.
              <br />
              <span className="text-white/90">Master Success.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base text-white/85">
              Practical lessons, real-world examples, and expert guidance
              to help you build accounting skills with confidence.
            </p>

            <div className="mt-7 flex max-w-md items-center gap-2 rounded-xl bg-white p-1.5 shadow-lg">
              <Search className="ml-2 h-4 w-4 shrink-0 text-gray-400" />
              <input
                type="text"
                placeholder="What do you want to learn today?"
                className="w-full bg-transparent px-1 py-2 text-sm text-brand-heading placeholder:text-gray-400 focus:outline-none"
                disabled
              />
              <button
                type="button"
                aria-label="Search"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-green text-white transition-colors hover:bg-brand-green-dark"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              {trustBadges.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-white/90">
                  <Icon className="h-4 w-4" />
                  {label}
                </div>
              ))}
            </div>
          </div>

          <div>
            <img
              src={asset("assets/panda-hero.webp")}
              alt="AccountingPanda mascot ready to help you learn accounting"
              width={1120}
              height={747}
              className="mx-auto h-auto w-full max-w-[480px] drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Most popular */}
      <section className="container-px pt-4">
        <div className="mx-auto max-w-7xl rounded-[28px] bg-white px-6 sm:px-10 lg:px-14 py-16 lg:py-20">
          <span className="text-xs font-semibold uppercase tracking-wide text-brand-green">
            Most Popular
          </span>
          <h2 className="mt-2 text-2xl font-bold text-brand-heading sm:text-3xl">
            Top Courses
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            The courses learners start with most.
          </p>
          <div className="mt-8">
            <CourseCardGrid courses={popularCourses} columns={4} />
          </div>
        </div>
      </section>

      {/* All courses */}
      <section className="container-px pt-4">
        <div className="mx-auto max-w-7xl rounded-[28px] bg-white px-6 sm:px-10 lg:px-14 py-16 lg:py-20">
          <span className="text-xs font-semibold uppercase tracking-wide text-brand-green">
            Courses
          </span>
          <h2 className="mt-2 text-2xl font-bold text-brand-heading sm:text-3xl">
            All Courses
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            {allCourses.length} practical courses in bookkeeping, accounting, payroll, tax, Excel and finance.
          </p>
          <div className="mt-8">
            <CourseCardGrid courses={allCourses} />
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="container-px pt-4">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left rounded-[28px] bg-bento-forest px-6 sm:px-10 lg:px-14 py-12 lg:py-14">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-[1.7rem]">
              Ready to Accelerate Your Accounting Skills?
            </h2>
            <p className="mt-2 text-sm text-white/80">
              Join thousands of learners improving their skills and
              advancing their careers.
            </p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Button
              size="lg"
              className="bg-white text-brand-green-dark hover:bg-white/90"
              asChild
            >
              <Link to="/learning">
                Start Learning Free
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <span className="text-xs text-white/70">No credit card required</span>
          </div>
        </div>
      </section>
    </>
  )
}
