import { fq } from "@/lib/finalTest"

// Final test bank for TDS Compliance in India — separate from the module
// knowledge checks. The correct answer is listed first; the test shuffles the
// options.

export default [
  // Modules 1–2 (videos: introduction and the new legal framework)
  fq("A consultant is paid ₹80,000 and the TDS rate is 10%. How much does the consultant receive?", "₹72,000", ["₹80,000", "₹8,000", "₹88,000"], "₹80,000 − ₹8,000 TDS."),
  fq("A company is a deductor when it pays vendors. What is it when its customers deduct TDS from its invoices?", "A deductee", ["A collector", "An assessee in default", "A designated person"], "The same business can play both roles."),
  fq("What is the last step of the seven-step TDS cycle?", "Issuing the TDS certificate", ["Paying the vendor", "Depositing the TDS", "Filing the statement"], "Transaction, check, deduct, pay, deposit, file, then certify."),
  fq("How many characters does a TAN have?", "10 — four letters, five digits and one letter", ["10 — five letters, four digits and one letter", "15", "12 digits"], "A PAN is five letters, four digits and one letter."),
  fq("An advance is paid to a contractor on 20 March 2026 and the invoice is booked on 5 April 2026. Which Act governs the TDS?", "The Income-tax Act, 1961", ["The Income-tax Act, 2025", "Both", "Neither — advances have no TDS"], "The earlier of credit or payment decides; the payment came first."),
  fq("TDS of ₹10,000 deducted on 10 July is deposited on 20 August. What interest is due?", "₹300", ["₹150", "₹100", "₹450"], "Two months (or parts) × 1.5% × ₹10,000."),

  // Modules 3–4 (videos: salary and contractor TDS)
  fq("Under the new regime, what is the tax rate on income between ₹8 lakh and ₹12 lakh?", "10%", ["5%", "15%", "20%"], "Tax year 2026-27 slabs."),
  fq("An employee's gross salary is ₹15,00,000 under the new regime. What is the monthly TDS if spread evenly?", "₹8,125", ["₹7,813", "₹12,500", "Nil"], "₹14,25,000 taxable → ₹93,750 + 4% cess = ₹97,500 ÷ 12."),
  fq("Six months of ₹8,125 TDS have been deducted, then the estimated annual tax rises to ₹1,05,300. What is the new monthly TDS?", "₹9,425", ["₹8,775", "₹8,125", "₹17,550"], "(₹1,05,300 − ₹48,750) ÷ 6 remaining months."),
  fq("By when must the Q4 (January–March) quarterly TDS statement be filed?", "31 May", ["30 April", "15 June", "31 March"], "Q1 31 July, Q2 31 October, Q3 31 January, Q4 31 May."),
  fq("An individual's business turnover last year was ₹80 lakh. Must they deduct contractor TDS under Table 6, clause (i)?", "Generally no — they aren't a designated person", ["Yes, always", "Only at 2%", "Only on GST"], "Individuals are covered only above ₹1 crore (business) or ₹50 lakh (profession)."),
  fq("What does the fourth character 'F' in a contractor's PAN tell you?", "It's a firm, so the 2% rate applies", ["It's an individual — 1%", "It's foreign — no TDS", "It's a company — 1%"], "P individual, F firm, C company, H HUF."),

  // Modules 5–9 (professional fees, rent, other payments, rates and thresholds)
  fq("A company pays a housekeeping company contractor ₹40,000 a month. What TDS is deducted each month?", "₹800", ["₹400", "₹4,000", "Nil"], "2% for a company contractor."),
  fq("What TDS applies to a ₹2,00,000 fee for technical services (cloud server management)?", "₹4,000", ["₹20,000", "₹2,000", "Nil"], "2% for technical services."),
  fq("A freelance designer is paid ₹45,000 in professional fees in the year. Why is no TDS deducted?", "It's below the ₹50,000 threshold", ["Designers are exempt", "It's a technical fee", "TDS is optional"], "Track cumulative totals."),
  fq("A buyer purchases ₹80 lakh of laptops from one supplier in the year. What TDS applies?", "₹3,000", ["₹8,000", "₹80,000", "₹50,000"], "0.1% on the ₹30 lakh above ₹50 lakh."),
  fq("A designer without a PAN is paid ₹60,000 in professional fees. What TDS applies?", "₹12,000", ["₹6,000", "₹1,200", "Nil"], "20% instead of 10%."),
  fq("What does a buyer need before applying a treaty rate on a non-resident payment?", "A tax residency certificate and other required documents", ["Nothing", "The payee's GSTIN", "A bank guarantee"], "Otherwise the Act's rate applies."),

  // Modules 10–11 (accounting entries, challan and payment)
  fq("By when must a company deposit TDS deducted in August 2026?", "7 September 2026", ["31 August 2026", "15 September 2026", "30 September 2026"], "7th of the next month."),
  fq("By when must a company deposit TDS deducted in March 2027?", "30 April 2027", ["7 April 2027", "31 March 2027", "31 May 2027"], "The March exception."),
  fq("What's the interest on ₹50,000 TDS deducted on 5 August and deposited on 10 October?", "₹2,250", ["₹1,500", "₹750", "₹1,000"], "1.5% × 3 months."),
  fq("How do government deductors paying from government accounts deposit TDS?", "By book entry", ["By challan at month end", "In cash", "They don't deposit"], "Generally the same day."),
  fq("When TDS is deducted from a CA firm's fee, which account is credited for the TDS?", "TDS payable — professional fees", ["Professional fees", "Bank", "Revenue"], "Until deposited."),
  fq("Is interest on late TDS a deductible business expense?", "No", ["Yes", "Only for companies", "Only in March"], "It must be paid before filing."),

  // Modules 12–13 (returns, forms, certificates and reconciliation)
  fq("Which form is the non-resident TDS statement from 2026-27?", "Form 144", ["Form 140", "Form 138", "Form 27Q"], "Formerly 27Q."),
  fq("When is the Q3 statement for 2026-27 due?", "31 January 2027", ["31 December 2026", "15 January 2027", "31 March 2027"], "October–December quarter."),
  fq("What late fee applies when a Q2 Form 140 is filed 20 days late?", "₹4,000", ["₹2,000", "₹200", "₹10,000"], "₹200 × 20."),
  fq("Where are Form 131 certificates downloaded from?", "TRACES", ["The GST portal", "The MCA portal", "Excel"], "So they match the filed statement."),
  fq("What penalty may apply for failing to file or filing an incorrect statement?", "₹10,000 to ₹1,00,000", ["₹200 only", "₹50 a day", "Nil"], "Separate from the late fee."),
  fq("Which quarterly salary statement includes the full-year computation?", "Q4", ["Q1", "Q2", "Q3"], "January–March."),

  // Module 14 (defaults, interest and penalties)
  fq("A company deducted ₹15,000 TDS but TRACES shows a short payment default. What's the most likely cause?", "A challan typed as ₹12,000 instead of ₹15,000", ["A missing PAN", "A late statement", "A wrong rate"], "Pay the difference."),
  fq("A deductor finds a short deduction of ₹16,000. What should it do?", "Deposit it with interest and file a correction", ["Ignore it", "Recover it from the next employee", "File GSTR-9"], "Then check TRACES."),
  fq("Which TRACES feature checks deductee PANs before filing?", "PAN verification", ["Consolidated file", "Justification report", "Form 168"], "Avoid PAN errors."),
  fq("What can happen if TDS defaults remain unpaid?", "The deductor can be treated as an assessee in default", ["Nothing", "The deductee pays", "The bank pays"], "With interest and penalties."),
  fq("What's the first step in a correction statement?", "Download the consolidated file from TRACES", ["File Form 130", "Pay GST", "Email the vendor"], "Start from the latest filed data."),
  fq("What should a TDS checklist confirm at each payment?", "TDS applicability, rate, threshold and PAN", ["Only the amount", "The vendor's GST rate", "Nothing"], "Prevention first."),
]
