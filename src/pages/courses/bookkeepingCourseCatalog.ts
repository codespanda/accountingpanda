import type { CourseDetails } from "@/components/CourseOverview"
import type { CourseModule } from "@/components/CourseModuleAccordion"

const category = { label: "Bookkeeping", href: "/learning/bookkeeping" }

const mod = (n: number, title: string, items: string[]): CourseModule => ({
  title: `Module ${n} — ${title}`,
  sections: [{ items }],
})

/** Course pages for every bookkeeping course except Bookkeeping Basics, which has its own lessons. */
export const bookkeepingCourseCatalog: CourseDetails[] = [
  {
    slug: "accounts-payable-management",
    title: "Accounts Payable Management",
    summary: "Track vendor bills, due dates, and payments without missing a beat.",
    intro:
      "Run an accounts payable process that pays suppliers on time, protects against duplicate or fraudulent payments, and keeps the books accurate.",
    objective:
      "By the end of this course, learners will set up and manage vendors, record and approve bills, schedule payments, reconcile supplier statements, and report on what the business owes.",
    level: "Intermediate",
    duration: "3.2 Hours",
    category,
    modules: [
      mod(1, "The Accounts Payable Process", [
        "What accounts payable covers",
        "The procure-to-pay cycle",
        "Roles and segregation of duties",
        "Accounts payable as a liability",
      ]),
      mod(2, "Vendor Setup", [
        "Collecting vendor details and tax forms",
        "Payment terms",
        "Verifying bank details",
        "Keeping the vendor list clean",
      ]),
      mod(3, "Recording and Approving Bills", [
        "Entering bills and coding expenses",
        "Purchase orders and three-way matching",
        "Approval workflows",
        "Handling credit notes and refunds",
      ]),
      mod(4, "Paying Suppliers", [
        "Payment runs and scheduling",
        "Early-payment discounts",
        "Payment methods — ACH, cheque and card",
        "Recording payments correctly",
      ]),
      mod(5, "Controls and Fraud Prevention", [
        "Preventing duplicate payments",
        "Detecting fake vendors and bank-detail changes",
        "Reviewing unusual payments",
        "Audit trails and documentation",
      ]),
      mod(6, "Reconciliation and Reporting", [
        "Reconciling supplier statements",
        "The AP aging report",
        "Accrued expenses at month end",
        "Cash flow forecasting from payables",
      ]),
    ],
    assignments: [
      "Set up five vendors with payment terms",
      "Record and code supplier bills",
      "Plan a weekly payment run",
      "Reconcile a supplier statement",
      "Review an AP aging report",
    ],
    finalExam: "30 questions",
    finalPractical: "Manage a month of supplier bills and payments, including an aging report and a supplier reconciliation.",
  },
  {
    slug: "accounts-receivable-and-invoicing",
    title: "Accounts Receivable & Invoicing",
    summary: "Create invoices, track customer balances, and manage collections.",
    intro:
      "Get paid faster with accurate invoices, clear payment terms, and a collections process that keeps customer balances under control.",
    objective:
      "By the end of this course, learners will create accurate invoices, record customer payments, manage overdue balances, reconcile receivables, and report on what customers owe.",
    level: "Intermediate",
    duration: "3.0 Hours",
    category,
    modules: [
      mod(1, "The Accounts Receivable Process", [
        "What accounts receivable covers",
        "The order-to-cash cycle",
        "Credit terms and customer credit checks",
        "Receivables as an asset",
      ]),
      mod(2, "Creating Invoices", [
        "What every invoice should include",
        "Invoice numbering",
        "Recurring and progress invoices",
        "Sales tax on invoices",
      ]),
      mod(3, "Recording Customer Payments", [
        "Applying payments to invoices",
        "Partial payments and overpayments",
        "Deposits and prepayments",
        "Payment processor fees",
      ]),
      mod(4, "Credit Notes and Adjustments", [
        "Issuing credit notes",
        "Refunds",
        "Discounts and write-offs",
        "Customer disputes",
      ]),
      mod(5, "Collections", [
        "Payment reminders that work",
        "Escalating overdue accounts",
        "Payment plans",
        "When to stop extending credit",
      ]),
      mod(6, "Reporting and Bad Debts", [
        "The AR aging report",
        "Days sales outstanding (DSO)",
        "Allowance for doubtful accounts",
        "Writing off bad debts",
      ]),
    ],
    assignments: [
      "Create invoices with correct terms and tax",
      "Apply customer payments",
      "Issue a credit note",
      "Draft a collections reminder sequence",
      "Review an AR aging report",
    ],
    finalExam: "30 questions",
    finalPractical: "Invoice and collect for a month of customer sales, finishing with an aging report and bad-debt review.",
  },
  {
    slug: "month-end-close-process",
    title: "Month-End Close Process",
    summary: "A repeatable checklist for closing the books accurately every month.",
    intro:
      "Build a month-end close that is fast, repeatable and accurate — so the reports owners rely on are ready on time every month.",
    objective:
      "By the end of this course, learners will follow a structured month-end checklist, reconcile key accounts, record accruals and adjustments, review the financial statements, and lock the period.",
    level: "Intermediate",
    duration: "4.0 Hours",
    category,
    modules: [
      mod(1, "Planning the Close", [
        "What the month-end close is for",
        "Building a close checklist",
        "Close calendar and deadlines",
        "Who does what",
      ]),
      mod(2, "Completing the Transactions", [
        "Making sure every transaction is recorded",
        "Clearing uncategorised items",
        "Cut-off for sales and purchases",
      ]),
      mod(3, "Reconciliations", [
        "Bank and credit card accounts",
        "Accounts receivable and payable",
        "Payroll liabilities",
        "Loans and fixed assets",
      ]),
      mod(4, "Accruals and Adjustments", [
        "Accrued expenses and income",
        "Prepaid expenses",
        "Deferred revenue",
        "Depreciation",
        "Inventory adjustments",
      ]),
      mod(5, "Review and Reporting", [
        "Reviewing the balance sheet",
        "Reviewing the profit and loss",
        "Variance analysis against last month and budget",
        "Preparing the month-end report pack",
      ]),
      mod(6, "Closing the Period", [
        "Locking the period in software",
        "Documenting the close",
        "Speeding up the close over time",
      ]),
    ],
    assignments: [
      "Build a month-end close checklist",
      "Complete key account reconciliations",
      "Record month-end accruals",
      "Perform a variance analysis",
      "Prepare a month-end report pack",
    ],
    finalExam: "35 questions",
    finalPractical: "Close one month of books for a small business from checklist to locked period.",
  },
  {
    slug: "advanced-bookkeeping-and-adjusting-entries",
    title: "Advanced Bookkeeping & Adjusting Entries",
    summary: "Accruals, prepayments, depreciation, and other period-end adjustments.",
    intro:
      "Go beyond day-to-day recording to the adjustments that make financial statements accurate — accruals, deferrals, depreciation, inventory and more.",
    objective:
      "By the end of this course, learners will record the period-end adjustments needed for accrual-basis financial statements and prepare an adjusted trial balance ready for reporting.",
    level: "Advanced",
    duration: "4.5 Hours",
    category,
    modules: [
      mod(1, "Accrual Accounting", [
        "Cash basis vs. accrual basis",
        "The matching principle",
        "Revenue recognition basics",
        "Why adjusting entries are needed",
      ]),
      mod(2, "Accruals", [
        "Accrued expenses",
        "Accrued revenue",
        "Reversing entries",
      ]),
      mod(3, "Deferrals", [
        "Prepaid expenses",
        "Deferred (unearned) revenue",
        "Amortising prepayments",
      ]),
      mod(4, "Fixed Assets and Depreciation", [
        "Capitalising vs. expensing",
        "Straight-line depreciation",
        "Declining-balance depreciation",
        "Disposals and write-offs",
        "The fixed asset register",
      ]),
      mod(5, "Inventory and Other Adjustments", [
        "Inventory counts and adjustments",
        "Cost of goods sold",
        "Bad debt allowances",
        "Foreign currency revaluation basics",
      ]),
      mod(6, "From Adjusted Trial Balance to Reports", [
        "Preparing the adjusted trial balance",
        "Closing entries",
        "Preparing financial statements",
        "Review checklist",
      ]),
    ],
    assignments: [
      "Record accruals and reversals",
      "Amortise prepaid expenses",
      "Build a depreciation schedule",
      "Record inventory adjustments",
      "Prepare an adjusted trial balance",
    ],
    finalExam: "40 questions",
    finalPractical: "Make all year-end adjustments for a small business and prepare its financial statements.",
  },
]
