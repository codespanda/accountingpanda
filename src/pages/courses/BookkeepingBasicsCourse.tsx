import { CourseOverview, type CourseDetails } from "@/components/CourseOverview"
import type { CourseModule } from "@/components/CourseModuleAccordion"

const COURSE_PATH = "/learning/bookkeeping/bookkeeping-basics-for-beginners"

export const bookkeepingBasicsModules: CourseModule[] = [
  {
    title: "Module 1 — Introduction to Bookkeeping",
    sections: [
      {
        items: [
          "Lesson 1 — What is bookkeeping?",
          "Lesson 2 — Why is bookkeeping important?",
          "Lesson 3 — Bookkeeping vs. accounting",
          "Lesson 4 — Types of business transactions",
          "Lesson 5 — Types of bookkeeping systems",
          "Lesson 6 — The bookkeeping process and careers",
          "Knowledge check",
        ],
      },
    ],
  },
  {
    title: "Module 2 — Understanding Accounting Terminology",
    sections: [
      {
        items: [
          "Introduction",
          "Lesson 1 — Assets",
          "Lesson 2 — Liabilities",
          "Lesson 3 — Capital and Drawings",
          "Lesson 4 — Revenue and Income",
          "Lesson 5 — Expenses and Expenditure",
          "Lesson 6 — Debtors and Creditors",
          "Lesson 7 — Accounts Receivable and Accounts Payable",
          "Lesson 8 — Profit, Loss and Financial Position",
          "Knowledge check",
        ],
      },
    ],
  },
  {
    title: "Module 3 — Accounting Principles and Concepts",
    sections: [
      {
        items: [
          "Introduction",
          "Lesson 1 — Introduction to Accounting Principles",
          "Lesson 2 — The Business Entity Concept",
          "Lesson 3 — The Going Concern Concept",
          "Lesson 4 — The Money Measurement Concept",
          "Lesson 5 — The Accounting Period Concept",
          "Lesson 6 — The Accrual and Matching Concepts",
          "Lesson 7 — Consistency, Prudence and Materiality",
          "Knowledge check",
        ],
      },
    ],
  },
  {
    title: "Module 4 — Recording Transactions",
    sections: [
      {
        items: [
          "Source documents — invoices, receipts, bills and bank statements",
          "Recording sales and purchases",
          "Cash and credit transactions",
          "Owner investments and withdrawals",
          "Writing journal entries",
          "Posting to the general ledger",
          "Keeping supporting documentation",
        ],
      },
    ],
  },
  {
    title: "Module 5 — Cash, Receivables, Payables and Reconciliation",
    sections: [
      {
        items: [
          "Recording cash and bank transactions",
          "Accounts receivable — invoicing and customer payments",
          "Accounts payable — supplier bills and payments",
          "Reading a bank statement",
          "Preparing a bank reconciliation",
          "Fixing common reconciliation differences",
        ],
      },
    ],
  },
  {
    title: "Module 6 — Trial Balance, Adjustments and Financial Statements",
    sections: [
      {
        items: [
          "Preparing a trial balance",
          "Finding and correcting errors",
          "Basic adjusting entries — accruals, prepayments and depreciation",
          "The income statement",
          "The balance sheet",
          "The cash flow statement",
        ],
      },
    ],
  },
]

const assignments = [
  "Create a chart of accounts",
  "Record transactions",
  "Prepare journal entries",
  "Post a ledger",
  "Reconcile a bank statement",
  "Prepare a trial balance",
  "Prepare financial statements",
]

const course: CourseDetails = {
  slug: "bookkeeping-basics-for-beginners",
  title: "Bookkeeping Basics for Beginners",
  summary:
    "A 6-module beginner bookkeeping course covering the accounting equation, debits and credits, journal entries, ledgers, reconciliation and financial statements — plus a practical project.",
  intro:
    "Learn the fundamentals of bookkeeping step by step — from the accounting equation and debits and credits to recording transactions, reconciling the bank and preparing financial statements.",
  objective:
    "By the end of this course, learners will understand the fundamentals of bookkeeping, record day-to-day financial transactions, manage accounts payable and receivable, reconcile bank accounts, and prepare basic financial statements.",
  level: "Beginner",
  duration: "4 Hours",
  badge: "Bestseller",
  category: { label: "Bookkeeping", href: "/learning/bookkeeping" },
  modules: bookkeepingBasicsModules,
  assignments,
  exercises: "Learners should complete transaction-recording exercises after each major module.",
  finalExam: "30 questions",
  finalPractical: "Complete bookkeeping for one fictional business for one month.",
  startHref: `${COURSE_PATH}/progress`,
}

export function BookkeepingBasicsCourse() {
  return <CourseOverview course={course} path={COURSE_PATH} />
}
