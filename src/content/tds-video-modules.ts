import type { LessonScreen } from "@/lib/lessonTypes"
import { bullets, h, overview, p, q, screen, video } from "@/lib/lessonKit"
import type { QuizQuestion } from "@/lib/lessonTypes"

// TDS Compliance in India — the four video modules (Modules 1–4). Each video
// screen shows the lesson video with its key points; each module ends with a
// knowledge check written only from what the videos teach.
// Videos: public/videos/tds-compliance/<name>.mp4 (+ -720, -480 and .jpg).

const FOLDER = "videos/tds-compliance"

/** A lesson screen: the video, then its key points. */
const lesson = (file: string, title: string, points: string[]): LessonScreen =>
  screen(title, video(`${FOLDER}/${file}.mp4`, title), h("Key points"), bullets(...points))

// Questions are written with the correct option first; this spreads the
// correct answers across positions A–D so they don't all sit in one place.
const ANSWER_SLOTS = [1, 3, 0, 2, 2, 0, 3, 1, 0, 2]
const spread = (questions: QuizQuestion[], offset: number): QuizQuestion[] =>
  questions.map((question, i) => {
    const slot = ANSWER_SLOTS[(i + offset) % ANSWER_SLOTS.length] % question.options.length
    const [correct, ...rest] = question.options
    const options = [...rest.slice(0, slot), correct, ...rest.slice(slot)]
    return { ...question, options, answer: slot }
  })

/** A module's closing knowledge check: 10 questions, pass mark 8. */
const quiz = (moduleNumber: number, written: QuizQuestion[]): LessonScreen => {
  const questions = spread(written, moduleNumber * 3)
  return screen(
    `Module ${moduleNumber} — Knowledge check`,
    p(
      `Answer all ${questions.length} questions, then press Check answers. Score at least 8 out of ${questions.length} to complete the module. The questions are based on this module's videos.`,
    ),
    { type: "knowledge-check", passCount: 8, questions },
  )
}

// ── Module 1 — Introduction to TDS ─────────────────────────────────────────

const module1: LessonScreen[] = [
  overview(
    "Module 1 — Introduction to TDS",
    [
      "A beginner-level start from zero: what tax deducted at source is, why it exists, who is involved, how one transaction moves from invoice to certificate, and how to record it in the books.",
    ],
    [
      "Explain TDS in one sentence and calculate it on a simple payment",
      "List the six purposes of TDS",
      "Identify the deductor, the deductee and the government",
      "Follow the seven steps of the TDS cycle",
      "Pass the four basic TDS journal entries",
      "Tell TDS apart from TCS",
      "Use the key terms: TAN, PAN, challan, return, tax credit statement, certificate and lower deduction certificate",
    ],
  ),
  lesson("m1-lesson-1", "1.1 What is TDS?", [
    "TDS (tax deducted at source): the payer deducts income tax at the prescribed rate before paying, and deposits it with the Central Government.",
    "TDS = payment × rate. Net payment = gross payment − TDS. Example: ₹50,000 at 10% → TDS ₹5,000, the professional receives ₹45,000.",
    "The recipient isn't losing the TDS — it is credited against their tax and claimed in their income tax return.",
    "Don't deduct and forget to deposit, and don't pay the full amount planning to deduct later.",
  ]),
  lesson("m1-lesson-2", "1.2 Why was TDS introduced?", [
    "Six purposes: collect tax when income is paid or credited, reduce evasion, ensure regular collection, improve compliance, create transparent reporting, and reduce the year-end burden.",
    "Payments are reported against the recipient's PAN, so the department can match income.",
    "TDS is not an extra tax — it's an advance collection of tax already due. If too much is deducted, the recipient claims a refund.",
  ]),
  lesson("m1-lesson-3", "1.3 Who is involved in TDS?", [
    "Deductor: the payer who deducts and deposits. Deductee: the recipient whose payment is subject to TDS. Government: collects the tax through the Income Tax Department.",
    "The deductor deducts at the correct rate, deposits by the due date, files the statement and issues the certificate.",
    "The deductee gives a valid PAN, checks the tax credit statement and claims the credit.",
    "The same business can be both: a deductor when paying vendors (TDS Payable, a liability) and a deductee when customers deduct from its invoices (TDS Receivable, an asset).",
  ]),
  lesson("m1-lesson-4", "1.4 How does the TDS process work?", [
    "Seven steps: transaction → check applicability (category, threshold, rate) → deduct → pay the vendor the net amount → deposit with a challan → file the TDS statement → issue the certificate.",
    "Deduct when the amount is credited to the vendor or paid, whichever is earlier.",
    "The job doesn't end at payment — deposit, statement and certificate are what give the vendor the credit.",
  ]),
  lesson("m1-lesson-5", "1.5 TDS accounting entries", [
    "Invoice: Dr Professional Fees ₹50,000, Cr Professional Payable ₹50,000.",
    "Deduction: Dr Professional Payable ₹5,000, Cr TDS Payable ₹5,000.",
    "Payment: Dr Professional Payable ₹45,000, Cr Bank ₹45,000. Deposit: Dr TDS Payable ₹5,000, Cr Bank ₹5,000.",
    "Record the expense at the gross amount. TDS is never the business's expense — it's the vendor's tax, held as a liability until deposited.",
    "When a customer deducts from your invoice, record TDS Receivable as an asset.",
  ]),
  lesson("m1-lesson-6", "1.6 TDS vs TCS", [
    "TDS: the payer deducts from a payment, so the recipient receives less. TCS: the seller collects tax on top of the price, so the buyer pays more.",
    "Under the new Act, TDS is in sections 392 and 393; TCS is in section 394.",
    "Seller's TCS entry: Dr Bank ₹1,01,000, Cr Sales ₹1,00,000, Cr TCS Payable ₹1,000.",
    "In both cases the person who bore the tax gets the credit.",
  ]),
  lesson("m1-lesson-7", "1.7 Important terminology", [
    "TAN: the deductor's 10-character number (4 letters, 5 digits, 1 letter), quoted on every challan, return and certificate.",
    "PAN: the taxpayer's 10-character number (5 letters, 4 digits, 1 letter). A wrong PAN means missing credit or a higher rate.",
    "Challan: the payment record. Return: the statement of deductions. Tax credit statement: Form 26AS (Form 168 under the new rules) shows tax deducted against a PAN.",
    "TDS certificate: proof given to the deductee. Lower deduction certificate: allows deduction at a lower or nil rate.",
  ]),
  lesson("m1-practice", "1.8 Practice and assessment", [
    "Work through the calculation drill, the journal entry drill and the Excel exercise in the video, pausing to try each one first.",
    "Then take the knowledge check on the next screen.",
  ]),
  quiz(1, [
    q(
      "A business pays a professional ₹50,000 and the TDS rate is 10%. How much does the professional receive in the bank?",
      ["₹45,000", "₹50,000", "₹55,000", "₹5,000"],
      0,
      "TDS is ₹50,000 × 10% = ₹5,000, so the net payment is ₹50,000 − ₹5,000 = ₹45,000.",
    ),
    q(
      "A company pays ₹2,00,000 and the TDS rate is 2%. What is the TDS?",
      ["₹4,000", "₹2,000", "₹20,000", "₹40,000"],
      0,
      "₹2,00,000 × 2% = ₹4,000. The net payment is ₹1,96,000.",
    ),
    q(
      "Which statement about TDS is correct?",
      [
        "It's an advance collection of tax the recipient can claim as a credit",
        "It's an extra tax on top of normal income tax",
        "It's an expense of the business that deducts it",
        "It's refunded to the payer at year end",
      ],
      0,
      "TDS isn't an additional tax. The recipient claims it against their own tax, and gets a refund if too much was deducted.",
    ),
    q(
      "Priya Traders pays office rent to Mr Sharma. Who is the deductor?",
      ["Priya Traders", "Mr Sharma", "The Income Tax Department", "Priya Traders' bank"],
      0,
      "The deductor is whoever makes the payment. Mr Sharma, the landlord, is the deductee.",
    ),
    q(
      "In the seven-step TDS cycle, what comes straight after deducting TDS and paying the vendor?",
      ["Depositing the TDS with the government", "Issuing the TDS certificate", "Filing the income tax return", "Checking whether TDS applies"],
      0,
      "After paying the vendor, deposit the TDS with a challan, then file the statement, then issue the certificate.",
    ),
    q(
      "TDS of ₹5,000 is deducted from a ₹50,000 professional invoice. At what amount is Professional Fees expense recorded?",
      ["₹50,000", "₹45,000", "₹55,000", "₹5,000"],
      0,
      "The expense is always the gross amount. The ₹5,000 TDS is the vendor's tax held as a liability, not the business's cost.",
    ),
    q(
      "When the deducted TDS is deposited with the government, which entry is passed?",
      ["Dr TDS Payable, Cr Bank", "Dr Bank, Cr TDS Payable", "Dr TDS Expense, Cr Bank", "Dr Professional Payable, Cr TDS Payable"],
      0,
      "Depositing clears the liability: debit TDS Payable and credit Bank.",
    ),
    q(
      "A customer deducts ₹10,000 TDS from your ₹10,00,000 invoice. How do you record the ₹10,000 in your books?",
      ["As TDS Receivable, an asset", "As TDS Payable, a liability", "As a bad debt", "As a discount allowed"],
      0,
      "Tax deducted from your income is a credit you'll use against your own income tax, so it's an asset (TDS Receivable).",
    ),
    q(
      "A seller adds tax on top of the invoice price and collects it from the buyer. What is this?",
      ["TCS", "TDS", "GST reverse charge", "Advance tax"],
      0,
      "Tax collected at source is collected by the seller over and above the price. TDS reduces a payment instead.",
    ),
    q(
      "Which number must a deductor have before it can deposit TDS or file a TDS statement?",
      ["TAN", "PAN", "GSTIN", "CIN"],
      0,
      "The Tax Deduction and Collection Account Number (TAN) is quoted on every challan, return and certificate.",
    ),
  ]),
]

// ── Module 2 — The new TDS legal framework ─────────────────────────────────

const module2: LessonScreen[] = [
  screen(
    "Module 2 — The new TDS legal framework",
    video(`${FOLDER}/m2-intro.mp4`, "Module 2 introduction: The new TDS legal framework"),
    p(
      "An intermediate-level module for tax year 2026-27: how the Income-tax Act, 2025 organises TDS, and how to find the right provision for every business payment.",
    ),
    h("By the end of this module"),
    p("You'll be able to:"),
    bullets(
      "Describe the structure of TDS under the new Act",
      "Explain sections 392, 393, 395, 397 and 398",
      "Identify the three tables of section 393",
      "Tell resident and non-resident payments apart",
      "Apply the correct provision to business transactions",
      "Decide whether the old or the new Act applies",
      "Name the main compliance forms under the Income-tax Rules, 2026",
    ),
  ),
  lesson("m2-lesson-1", "2.1 The structure of the new TDS law", [
    "The 1961 Act had separate sections from 192 to 194T. The 2025 Act consolidates the main TDS provisions into two sections.",
    "Section 392: TDS on salary. Section 393: TDS on other payments. Section 394: TCS.",
    "Section 395: lower or nil deduction certificates. Section 397: higher rates. Section 398: defaults.",
    "The provisions are reorganised, not abolished — think in table entries, not old section numbers.",
  ]),
  lesson("m2-lesson-2", "2.2 Section 392 — TDS on salary", [
    "Salary TDS isn't a flat rate — it's based on the employee's estimated tax for the whole year.",
    "Estimate taxable salary, apply exemptions, deductions and the tax regime, work out the annual tax, then deduct it through the year.",
    "Example: estimated annual tax ₹30,000 → ₹2,500 a month. Entry: Dr Salary Expense ₹80,000, Cr TDS Payable ₹2,500, Cr Salary Payable ₹77,500.",
    "Recalculate after bonuses, raises or new investment proofs. The annual certificate is Form 130.",
  ]),
  lesson("m2-lesson-3", "2.3 Section 393 — the central TDS provision", [
    "Three tables: Table 1 for payments to residents, Table 2 for non-residents, Table 3 for any person.",
    "First question for every payment: is the recipient resident or non-resident?",
    "A table entry gives the serial number, the nature of payment, the person responsible, and the rate and threshold.",
    "Always read the entry and its notes, and check whether a threshold applies per payment or to the year's total.",
  ]),
  lesson("m2-lesson-4", "2.4 Important section 393 payment categories", [
    "Contractor payments (formerly 194C) and professional or technical fees (formerly 194J) sit in the section 393 tables in the entries shown in the video.",
    "Rent, commission, interest and property purchases each have their own entries too.",
    "This is an indicative cross-reference — always verify the payer category, payment description, notes and conditions.",
    "Example: building rent ₹60,000 a month at 10% → TDS ₹6,000, net rent ₹54,000.",
  ]),
  lesson("m2-lesson-5", "2.5 Section 395 — lower or nil deduction certificate", [
    "A recipient whose actual tax is lower can get a certificate from the Assessing Officer for a lower or nil rate.",
    "Example: ₹5,00,000 fees with a 2% certificate → TDS ₹10,000 instead of ₹50,000 at 10%.",
    "Before applying it, check the name and PAN, the nature of payment, the validity period and any amount limit. Above the limit, the normal rate applies.",
    "A vendor saying their tax is low is not a certificate.",
  ]),
  lesson("m2-lesson-6", "2.6 Section 397 — higher TDS in specified cases", [
    "The most common case is a deductee who hasn't furnished a PAN.",
    "Example: normal 10%, higher 20% → ₹10,000 instead of ₹5,000 on ₹50,000.",
    "Don't apply 20% automatically — read section 397 and its exceptions (PAN invalid, inoperative or not furnished can differ).",
    "Collect and verify the PAN before the first payment.",
  ]),
  lesson("m2-lesson-7", "2.7 Section 398 — failure to deduct or deposit", [
    "A deductor who fails to deduct or deposit may be treated as an assessee in default.",
    "Interest: 1% a month or part of a month for not deducting; 1.5% a month or part of a month for not depositing after deduction.",
    "Part of a month counts as a full month: ₹10,000 deducted 10 July, deposited 20 August → 2 months × 1.5% = ₹300.",
    "Section 35B (formerly 40(a)(ia)) can disallow 30% of the expense: ₹5,00,000 fees without TDS → ₹1,50,000 disallowed.",
  ]),
  lesson("m2-lesson-8", "2.8 Transition from the old Act to the new Act", [
    "The new Act applies from 1 April 2026.",
    "The earlier of credit or payment decides the Act: credited 25 March, paid 10 April → old Act; credited 5 April → new Act.",
    "An advance paid on 20 March for an invoice booked on 5 April stays under the old Act.",
    "Don't use old section numbers for new-Act transactions — update your accounting software's TDS master.",
  ]),
  lesson("m2-lesson-9", "2.9 Compliance forms under the new rules", [
    "Form 130: salary TDS certificate. Form 131: certificate for specified non-salary payments.",
    "Form 141: consolidated challan-cum-statement replacing Forms 26QB, 26QC, 26QD and 26QE, with separate schedules.",
    "Form 141 doesn't replace regular quarterly TDS statements.",
    "Keep a compliance calendar with each form, period, due date and status.",
  ]),
  lesson("m2-lesson-10", "2.10 Identifying the correct TDS section", [
    "Eight steps for every invoice: nature of payment → residential status → person responsible → table and serial number → threshold and rate → PAN and certificate → deduction date → record and deposit.",
    "The first four steps find the right entry; the last four apply it correctly.",
    "Avoid old section numbers, ignored thresholds, missed PAN checks, wrong deduction dates and late deposits.",
  ]),
  quiz(2, [
    q(
      "Under the Income-tax Act, 2025, which section covers TDS on salary?",
      ["Section 392", "Section 393", "Section 394", "Section 398"],
      0,
      "Section 392 is salary TDS. Section 393 covers other payments and section 394 covers TCS.",
    ),
    q(
      "Which section of the new Act deals with TCS?",
      ["Section 394", "Section 392", "Section 395", "Section 397"],
      0,
      "Tax collection at source on specified transactions is in section 394.",
    ),
    q(
      "Section 393 has three tables. What decides which table you start with?",
      [
        "Whether the recipient is resident, non-resident, or the entry applies to any person",
        "The size of the payment",
        "The payer's turnover",
        "The month of the payment",
      ],
      0,
      "Table 1 is for residents, Table 2 for non-residents and Table 3 for any person, so residential status comes first.",
    ),
    q(
      "An employee's estimated annual tax is ₹60,000, spread evenly. What is the monthly salary TDS?",
      ["₹5,000", "₹6,000", "₹2,500", "₹60,000"],
      0,
      "₹60,000 ÷ 12 = ₹5,000. It's recalculated if salary or declarations change.",
    ),
    q(
      "A vendor has a valid certificate for 1% on a ₹2,00,000 payment. How much TDS do you deduct?",
      ["₹2,000", "₹20,000", "₹4,000", "Nil"],
      0,
      "With a valid certificate under section 395 covering this payment, deduct at the certified rate: ₹2,00,000 × 1% = ₹2,000.",
    ),
    q(
      "A vendor says their tax is low and asks you to deduct less, but has no certificate. What should you do?",
      ["Deduct at the normal rate", "Deduct nil", "Deduct half the normal rate", "Wait until year end"],
      0,
      "A verbal request is not a lower deduction certificate.",
    ),
    q(
      "TDS of ₹20,000 was deducted but deposited late, and three months are chargeable. What is the interest at 1.5% a month?",
      ["₹900", "₹600", "₹300", "₹1,200"],
      0,
      "₹20,000 × 1.5% × 3 = ₹900. Part of a month counts as a full month.",
    ),
    q(
      "A company pays ₹5,00,000 professional fees without deducting the TDS it should have. How much may be disallowed under section 35B?",
      ["₹1,50,000", "₹5,00,000", "₹50,000", "₹3,50,000"],
      0,
      "30% of the expenditure may be disallowed: ₹5,00,000 × 30% = ₹1,50,000.",
    ),
    q(
      "Fees are credited to a vendor on 30 March 2026 and paid on 2 April 2026. Which Act governs the TDS?",
      ["The Income-tax Act, 1961", "The Income-tax Act, 2025", "Both Acts", "Whichever the vendor chooses"],
      0,
      "The earlier of credit or payment decides. The credit on 30 March came first, so the 1961 Act applies.",
    ),
    q(
      "Which form consolidates the old Forms 26QB, 26QC, 26QD and 26QE?",
      ["Form 141", "Form 130", "Form 131", "Form 140"],
      0,
      "Form 141 is the consolidated challan-cum-statement, with separate schedules. It doesn't replace regular quarterly statements.",
    ),
  ]),
]

// ── Module 3 — TDS on salary (section 392) ─────────────────────────────────

const module3: LessonScreen[] = [
  screen(
    "Module 3 — TDS on salary",
    video(`${FOLDER}/m3-intro.mp4`, "Module 3 introduction: TDS on salary"),
    p(
      "How a payroll accountant works out an employee's taxable salary, estimates the annual tax and deducts monthly TDS under section 392 — then records it and completes the compliance.",
    ),
    h("By the end of this module"),
    p("You'll be able to:"),
    bullets(
      "Identify taxable and exempt salary components, including HRA and LTA",
      "Apply the new and old tax regimes for tax year 2026-27",
      "Apply exemptions, deductions and taxable perquisites",
      "Calculate annual tax and monthly salary TDS, including revisions",
      "Record payroll journal entries",
      "Explain Form 130 and the salary TDS compliance calendar",
      "Build a payroll workbook in Excel",
    ),
  ),
  lesson("m3-lesson-1", "3.1 Understanding salary TDS", [
    "The employer must both calculate and deduct each employee's tax under section 392.",
    "Net salary = gross salary − TDS − other deductions. Example: ₹70,000 − ₹2,000 − ₹4,800 PF = ₹63,200.",
    "PF and TDS are different: PF is social security, TDS is income tax — different accounts and returns.",
    "The employer needs a TAN; the employee gives a PAN.",
  ]),
  lesson("m3-lesson-2", "3.2 Salary components", [
    "Basic salary, DA, bonus, commission and special allowance are generally taxable.",
    "HRA exemption (old regime) is the least of: actual HRA, rent − 10% of salary, and 50% (metro) or 40% (other cities) of salary.",
    "Example: HRA ₹16,000, rent ₹15,000, basic ₹40,000, Chandigarh → least of ₹16,000, ₹11,000, ₹16,000 = ₹11,000 exempt.",
    "HRA and LTA exemptions are generally not available under the default new regime. Don't assume an allowance is exempt from its name.",
  ]),
  lesson("m3-lesson-3", "3.3 The new and old tax regimes", [
    "New regime (default) slabs: up to ₹4L nil, 4–8L 5%, 8–12L 10%, 12–16L 15%, 16–20L 20%, 20–24L 25%, above 24L 30%.",
    "Standard deduction: ₹75,000 (new) or ₹50,000 (old). Rebate up to ₹60,000 where total income is up to ₹12 lakh (new regime).",
    "Old regime (below 60): up to ₹2.5L nil, 2.5–5L 5%, 5–10L 20%, above 10L 30% — with HRA, LTA and investment deductions.",
    "Example: ₹15 lakh salary → ₹97,500 tax under the new regime vs ₹1,73,160 under the old. Always verify the employee's choice.",
  ]),
  lesson("m3-lesson-4", "3.4 Exemptions and deductions", [
    "Separate three things: exempt allowances, deductions from salary, and deductions from gross total income.",
    "Investment deductions under section 123 with Schedule 15 (like the old 80C) are capped at ₹1,50,000 — old regime.",
    "Professional tax is deductible from salary: ₹200 a month = ₹2,400 a year.",
    "Use declared investments for the estimate, then adjust when proofs arrive near year end.",
  ]),
  lesson("m3-lesson-5", "3.5 Taxable perquisites", [
    "A perquisite is a benefit or facility on top of monetary salary — accommodation, a car for personal use, loans, gifts and more.",
    "Taxable perquisites are added to salary income, valued under the prescribed rules — not at the employer's cost.",
    "Employer contributions to PF, pension and superannuation above ₹7,50,000 a year in total are taxable.",
    "Example: ₹12 lakh salary + ₹1,20,000 perquisites = ₹13,20,000 salary income.",
  ]),
  lesson("m3-lesson-6", "3.6 The complete salary TDS calculation", [
    "Annual gross → less standard deduction and eligible deductions → slab tax → rebate → add 4% cess.",
    "₹12,60,000 gross → ₹11,85,000 taxable → ₹58,500 tax, fully rebated → nil TDS.",
    "₹15,00,000 gross → ₹14,25,000 taxable → ₹93,750 + ₹3,750 cess = ₹97,500 → ₹8,125 a month.",
    "After a revision: (new annual tax − TDS already deducted) ÷ remaining months.",
  ]),
  lesson("m3-lesson-7", "3.7 Monthly payroll and journal entries", [
    "Dr Salary Expense (gross); Cr Employee PF Payable, Professional Tax Payable, TDS Payable and Salary Payable (net).",
    "Then pay the net salary, deposit the TDS and deposit the PF — each clears its liability.",
    "The employer's PF share is a separate expense and liability, not an employee deduction.",
    "Payroll register totals must match the journal; reconcile its TDS column with TDS Payable every month.",
  ]),
  lesson("m3-lesson-8", "3.8 Form 130 (formerly Form 16)", [
    "Form 130 is the salary TDS certificate. Part A: employer and employee details. Part B: TDS summary. Part C: salary computation.",
    "Due by 15 June after the tax year — 15 June 2027 for 2026-27.",
    "Downloaded from TRACES only after the quarterly statements are filed and processed. Corrections need a revised statement first.",
  ]),
  lesson("m3-lesson-9", "3.9 The salary TDS compliance calendar", [
    "Deposit salary TDS by the 7th of the next month; March's by 30 April.",
    "Form 138 quarterly salary statements: 31 July, 31 October, 31 January and 31 May.",
    "Issue Form 130 by 15 June.",
    "Late deposit: ₹8,125 deducted 30 April, deposited 20 May → 2 months × 1.5% = ₹243.75.",
  ]),
  lesson("m3-lesson-10", "3.10 Practical Excel payroll workbook", [
    "Four sheets: Employee Master, Monthly Payroll, Annual Tax Calculation and TDS Monthly Summary.",
    "Net salary: =C2-SUM(D2:G2). Taxable income: =B2-C2-D2-E2. Annual tax: =G2-H2+I2.",
    "Monthly TDS: MAX(0, annual tax − prior TDS) ÷ remaining months.",
    "Test it: ₹11,85,000 taxable gives ₹58,500 before rebate; ₹14,25,000 gives ₹93,750.",
  ]),
  quiz(3, [
    q(
      "Gross salary is ₹80,000, TDS is ₹3,000 and employee PF is ₹5,000. What is the net salary?",
      ["₹72,000", "₹77,000", "₹75,000", "₹83,000"],
      0,
      "₹80,000 − ₹3,000 − ₹5,000 = ₹72,000. PF and TDS are separate deductions.",
    ),
    q(
      "Old regime, non-metro city: basic salary ₹30,000, HRA received ₹12,000, rent paid ₹10,000. What is the exempt HRA?",
      ["₹7,000", "₹12,000", "₹10,000", "₹3,000"],
      0,
      "Least of: actual HRA ₹12,000; rent − 10% of salary = ₹10,000 − ₹3,000 = ₹7,000; 40% of salary = ₹12,000. So ₹7,000.",
    ),
    q(
      "Which tax regime is the default for tax year 2026-27?",
      ["The new regime", "The old regime", "Whichever gives less tax", "The one used last year"],
      0,
      "The new regime is the default. An eligible employee can choose the old one, and payroll must verify that choice.",
    ),
    q(
      "What is the standard deduction from salary under the new regime?",
      ["₹75,000", "₹50,000", "₹1,50,000", "₹60,000"],
      0,
      "₹75,000 (or the salary, if lower) under the new regime; ₹50,000 under the old regime.",
    ),
    q(
      "Under the old regime an employee's eligible investments total ₹2,10,000. What is the deduction?",
      ["₹1,50,000", "₹2,10,000", "₹75,000", "Nil"],
      0,
      "Investment deductions under section 123 and Schedule 15 are capped at ₹1,50,000.",
    ),
    q(
      "Monetary salary is ₹10,00,000 and taxable perquisites are ₹1,20,000. What is the gross salary income?",
      ["₹11,20,000", "₹10,00,000", "₹8,80,000", "₹1,20,000"],
      0,
      "Taxable perquisites are added to salary: ₹10,00,000 + ₹1,20,000 = ₹11,20,000.",
    ),
    q(
      "Under the new regime, a resident employee's taxable income is ₹11,00,000 and they're eligible for the rebate. What tax is payable?",
      ["Nil", "₹50,000", "₹55,000", "₹1,10,000"],
      0,
      "Income up to ₹12 lakh gets a rebate of up to ₹60,000. The ₹50,000 slab tax is fully rebated, so nothing is payable.",
    ),
    q(
      "Gross payroll is ₹1,00,000 with TDS ₹5,000 and PF ₹6,000 and no other deductions. How much is credited to Salary Payable?",
      ["₹89,000", "₹95,000", "₹94,000", "₹1,00,000"],
      0,
      "Salary Payable is the net: ₹1,00,000 − ₹5,000 − ₹6,000 = ₹89,000.",
    ),
    q(
      "By when must Form 130 be issued for tax year 2026-27?",
      ["15 June 2027", "31 May 2027", "31 March 2027", "30 April 2027"],
      0,
      "Form 130 is due by 15 June after the tax year, after the Q4 statement has been processed.",
    ),
    q(
      "By when must the TDS deducted from June salary be deposited?",
      ["7 July", "30 June", "15 July", "31 July"],
      0,
      "Salary TDS is deposited by the 7th of the following month (March's by 30 April).",
    ),
  ]),
]

// ── Module 4 — TDS on contractors and subcontractors ───────────────────────

const module4: LessonScreen[] = [
  screen(
    "Module 4 — TDS on contractors and subcontractors",
    video(`${FOLDER}/m4-intro.mp4`, "Module 4 introduction: TDS on contractors and subcontractors"),
    p(
      "Contractor TDS under section 393(1), Table serial number 6, clause (i), read with section 402 (formerly section 194C) — for construction, manufacturing, IT, service and any business that engages contractors.",
    ),
    h("By the end of this module"),
    p("You'll be able to:"),
    bullets(
      "Recognise contractor and subcontractor payments, and who must deduct",
      "Apply the 1% and 2% rates and the ₹30,000 and ₹1,00,000 thresholds",
      "Handle GST, material and labour, and manpower supply invoices",
      "Apply exemptions and special cases",
      "Record the journal entries and keep an Excel TDS register",
      "Deposit and report contractor TDS on time",
    ),
  ),
  lesson("m4-lesson-1", "4.1 What is TDS on contractors?", [
    "TDS deducted by a designated person on payments to a resident contractor for work under a contract.",
    "Example: ₹1,00,000 renovation (before GST) at 2% → TDS ₹2,000, net ₹98,000.",
    "The expense is the full ₹1,00,000 — the TDS is the government's share, not an expense.",
    "Four questions: resident payee? contract for work? designated person? threshold crossed?",
  ]),
  lesson("m4-lesson-2", "4.2 The legal provision under the new Act", [
    "Section 393(1), Table 6, clause (i) — formerly section 194C.",
    "Section 402(10): a contract includes a subcontract. Section 402(11): designated person. Section 402(47)(e) and (f): meaning of work.",
    "Rates (1% individual/HUF, 2% others) and thresholds (₹30,000 single, ₹1,00,000 annual) are unchanged.",
    "From April 2026, quote the new reference, not 194C.",
  ]),
  lesson("m4-lesson-3", "4.3 What payments are covered?", [
    "Construction, repair and maintenance, housekeeping, manufacturing, transport, fabrication, labour supply, packaging and installation contracts.",
    "Professional and technical services generally fall under Table 6, clause (iii), not contractor work.",
    "A painter or cleaning agency is contractor work; a CA, lawyer or consultant isn't. Read the work order — the nature of the work decides.",
  ]),
  lesson("m4-lesson-4", "4.4 Who is a designated person?", [
    "Only a designated person (section 402(11)) must deduct under this entry: governments, local authorities, companies, firms, co-operatives, trusts, universities and more.",
    "Individuals, HUFs, AOPs and BOIs are covered only if last year's turnover exceeded ₹1 crore (business) or ₹50 lakh (profession).",
    "A company is covered whatever its turnover. A home renovation by an individual may get the personal-purpose exception.",
  ]),
  lesson("m4-lesson-5", "4.5 Rates and thresholds", [
    "1% for individuals and HUFs; 2% for firms, LLPs, companies and others.",
    "Thresholds: a single sum over ₹30,000, or an annual total over ₹1,00,000.",
    "Once crossed, TDS applies to the whole sum or aggregate, not just the excess: ₹80,000 to an individual → ₹800.",
    "Four payments to a firm of ₹25,000, ₹25,000, ₹30,000 and ₹25,000 = ₹1,05,000 → 2% = ₹2,100.",
  ]),
  lesson("m4-lesson-6", "4.6 Individual vs company contractor", [
    "Same ₹2,00,000 job: an individual pays ₹2,000 TDS (1%); a company pays ₹4,000 (2%).",
    "Legal status sets the rate, not the trading name — Sharma Constructions could be a proprietorship or a firm.",
    "The 4th character of the PAN shows the holder type: P individual, F firm, C company, H HUF.",
  ]),
  lesson("m4-lesson-7", "4.7 Subcontractors", [
    "A subcontractor is engaged by the main contractor. A subcontract counts as a contract (section 402(10)).",
    "TDS can apply at two levels: the principal deducts from the main contractor, and the main contractor deducts from the subcontractor.",
    "The rate follows the subcontractor's own status: ₹1,50,000 to an individual → 1% = ₹1,500.",
  ]),
  lesson("m4-lesson-8", "4.8 GST in contractor invoices", [
    "When GST on services is shown separately, TDS is on the amount before GST (CBDT Circular 23/2017).",
    "₹1,00,000 + ₹18,000 GST at 2% → TDS ₹2,000, net payment ₹1,16,000.",
    "If GST isn't shown separately, the whole invoice is the base. Don't exclude other charges automatically.",
    "Entry: Dr Contractor Expense ₹1,00,000, Dr Input CGST ₹9,000, Dr Input SGST ₹9,000, Cr Contractor Payable ₹1,18,000.",
  ]),
  lesson("m4-lesson-9", "4.9 Material and labour contracts", [
    "For work specified in section 402(47)(e), separately shown material is excluded from the base; otherwise the whole invoice is the base.",
    "₹40,000 materials + ₹60,000 labour at 2% → ₹1,200 if shown separately, ₹2,000 if not.",
    "Don't apply the exclusion to every works contract. If unsure, deduct on the whole invoice until confirmed.",
  ]),
  lesson("m4-lesson-10", "4.10 Supply of manpower", [
    "From 1 April 2026, work includes supplying manpower to work under the payer's supervision, control or direction.",
    "Manpower agency firm, ₹1,00,000 + GST → TDS ₹2,000 at 2%.",
    "Recruitment fees and independent consultancy aren't manpower supply — check who supervises and pays the workers, and what the agreement says.",
  ]),
  lesson("m4-lesson-11", "4.11 Exemptions and special cases", [
    "Personal-purpose payments by an individual or HUF may be exempt.",
    "Transport operators owning 10 or fewer goods carriages: no deduction with the declaration and PAN.",
    "A section 395 certificate allows a lower or nil rate. A missing PAN can mean 20% under section 397.",
    "₹2,00,000 without a PAN at 20% = ₹40,000, instead of ₹4,000 at 2%.",
  ]),
  lesson("m4-lesson-12", "4.12 Payment and return compliance", [
    "Eight steps: verify invoice → check applicability → calculate → record → pay → deposit → file → reconcile.",
    "Deposit by the 7th of the next month; March's by 30 April.",
    "Quarterly non-salary statement: Form 140 (formerly 26Q) — 31 July, 31 October, 31 January and 31 May. Form 141 is not the normal contractor return.",
  ]),
  lesson("m4-lesson-13", "4.13 Contractor journal entries", [
    "₹2,00,000 + ₹36,000 GST: Dr Building Repair Expense ₹2,00,000, Dr Input CGST ₹18,000, Dr Input SGST ₹18,000, Cr Contractor Payable ₹2,36,000.",
    "Then Dr Contractor Payable ₹4,000, Cr Contractor TDS Payable ₹4,000; pay ₹2,32,000; deposit ₹4,000.",
    "Keep contractor TDS Payable separate so it reconciles with the quarterly statement.",
  ]),
  lesson("m4-lesson-14", "4.14 The Excel contractor TDS register", [
    "Four sheets: Contractor Master, Invoice Register, Monthly TDS Summary and Reconciliation.",
    "Rate: =IF(OR(D2=\"Individual\",D2=\"HUF\"),1%,2%). Annual aggregate with SUMIFS from 1 April.",
    "Threshold flag: basic value over ₹30,000 or aggregate over ₹1,00,000. Outstanding = TDS deducted − TDS deposited.",
  ]),
  lesson("m4-lesson-15", "4.15 Practical case study", [
    "April 2026 invoices: Amit Kumar ₹80,000 (₹800), Sharma Associates ₹1,50,000 (₹3,000), XYZ Pvt Ltd ₹2,00,000 (₹4,000), Raj HUF ₹25,000 (nil), Modern Engineers ₹90,000 (₹1,800).",
    "Total invoices ₹5,45,000; total TDS ₹9,600; net payments ₹5,35,400. Deposit by 7 May.",
    "Keep tracking Raj HUF's annual total — TDS starts once it crosses ₹1,00,000.",
  ]),
  lesson("m4-lesson-16", "4.16 Common mistakes", [
    "Using one rate for everyone, ignoring the annual aggregate, or deducting only on the excess over ₹30,000.",
    "Deducting on separately shown GST, treating every service as contractor work, or ignoring subcontractors.",
    "Quoting 194C for April 2026 onwards, skipping the PAN check, and not reconciling challans.",
    "For contracts spanning March and April 2026, decide the Act invoice by invoice.",
  ]),
  quiz(4, [
    q(
      "A contractor invoice is ₹50,000 before GST and the TDS rate is 2%. What is the net payment (ignoring GST)?",
      ["₹49,000", "₹48,000", "₹50,000", "₹49,500"],
      0,
      "TDS is ₹50,000 × 2% = ₹1,000, so the contractor receives ₹49,000.",
    ),
    q(
      "Which old section does section 393(1), Table 6, clause (i) replace?",
      ["Section 194C", "Section 194J", "Section 194I", "Section 194H"],
      0,
      "Contractor TDS was section 194C. Rates and thresholds are unchanged.",
    ),
    q(
      "A small private limited company pays a housekeeping contractor. Is it a designated person that must deduct (if the other conditions are met)?",
      ["Yes — a company is covered whatever its turnover", "No — only if turnover exceeds ₹1 crore", "No — only government bodies deduct", "Only if the contractor asks"],
      0,
      "The turnover test applies only to individuals, HUFs, AOPs and BOIs. Companies are designated persons.",
    ),
    q(
      "What is the contractor TDS rate for an individual or HUF?",
      ["1%", "2%", "10%", "0.1%"],
      0,
      "1% for individuals and HUFs; 2% for firms, LLPs, companies and others.",
    ),
    q(
      "You pay an individual contractor ₹80,000 in one payment. How much TDS?",
      ["₹800", "₹500", "₹1,600", "Nil"],
      0,
      "It's over the ₹30,000 single-sum threshold, so TDS applies to the whole ₹80,000 at 1% = ₹800.",
    ),
    q(
      "You make four payments to a partnership firm: ₹25,000, ₹25,000, ₹30,000 and ₹25,000. None exceeds ₹30,000. Does TDS apply?",
      [
        "Yes — the ₹1,05,000 total crosses the ₹1,00,000 annual threshold",
        "No — no single payment exceeds ₹30,000",
        "Only on the ₹5,000 above ₹1,00,000",
        "Only on the ₹30,000 payment",
      ],
      0,
      "The annual aggregate is a separate test. Once crossed, TDS applies to the aggregate: ₹1,05,000 × 2% = ₹2,100.",
    ),
    q(
      "A main contractor (a company) pays an individual subcontractor ₹2,00,000. What is the TDS rate?",
      ["1%", "2%", "No TDS on subcontractors", "20%"],
      0,
      "The rate follows the subcontractor's own legal status — an individual, so 1%.",
    ),
    q(
      "An invoice shows contract work ₹50,000 plus GST ₹9,000, separately. At 2%, what is the TDS?",
      ["₹1,000", "₹1,180", "₹590", "₹2,000"],
      0,
      "Separately shown GST on services is excluded from the base: ₹50,000 × 2% = ₹1,000.",
    ),
    q(
      "In the specified manufacturing or supply category, materials ₹40,000 are shown separately and labour is ₹60,000. At 2%, what is the TDS?",
      ["₹1,200", "₹2,000", "₹800", "Nil"],
      0,
      "Separately specified material is excluded in that category, so the base is ₹60,000: × 2% = ₹1,200.",
    ),
    q(
      "In which form is ordinary contractor TDS reported each quarter for 2026-27?",
      ["Form 140", "Form 141", "Form 138", "Form 130"],
      0,
      "Form 140 (formerly 26Q) is the quarterly non-salary statement. Form 141 is for specified challan-cum-statement transactions.",
    ),
  ]),
]

/** Modules 1–4 of TDS Compliance in India, keyed by module index. */
export const tdsVideoModules: Record<number, LessonScreen[]> = {
  0: module1,
  1: module2,
  2: module3,
  3: module4,
}
