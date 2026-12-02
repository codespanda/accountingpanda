import { lazy, Suspense } from "react"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { ScrollToHash } from "@/components/ScrollToHash"
import { ConsultationProvider } from "@/components/ConsultationDialog"
import { CookieConsent } from "@/components/CookieConsent"
import { AuthGate } from "@/components/AuthGate"
import { AuthProvider } from "@/lib/auth"
import { Login } from "@/pages/Login"
import { Account } from "@/pages/Account"
import { ResetPassword } from "@/pages/ResetPassword"
import { Home } from "@/pages/Home"
import { Blog } from "@/pages/Blog"
import { Learning } from "@/pages/Learning"
import { BookkeepingCourses } from "@/pages/BookkeepingCourses"
import { TaxationCourses } from "@/pages/TaxationCourses"
import { FinancialAccountingCourses } from "@/pages/FinancialAccountingCourses"
import { PayrollCourses } from "@/pages/PayrollCourses"
import { ExcelCourses } from "@/pages/ExcelCourses"
import { BusinessFinanceCourses } from "@/pages/BusinessFinanceCourses"
import { GstIndiaCourse } from "@/pages/courses/GstIndiaCourse"
import { DataBlogPost } from "@/pages/DataBlogPost"
import {
  CatalogAssignmentRoute,
  CatalogCertificateRoute,
  CatalogFinalTestRoute,
  CatalogModuleLessonRoute,
  GstAssignmentRoute,
  GstCertificateRoute,
  GstFinalTestRoute,
  GstModuleLessonRoute,
} from "@/pages/courses/CourseModuleRoutes"
import {
  BookkeepingBasicsAssignment,
  BookkeepingBasicsCertificate,
  BookkeepingBasicsFinalTest,
} from "@/pages/courses/BookkeepingBasicsFinalTest"
import { CatalogCourseDetail } from "@/pages/courses/CatalogCourseDetail"
import { bookkeepingCourseCatalog } from "@/pages/courses/bookkeepingCourseCatalog"
import { taxationCourseCatalog } from "@/pages/courses/taxationCourseCatalog"
import { financialAccountingCourseCatalog } from "@/pages/courses/financialAccountingCourseCatalog"
import { payrollCourseCatalog } from "@/pages/courses/payrollCourseCatalog"
import { excelCourseCatalog } from "@/pages/courses/excelCourseCatalog"
import { businessFinanceCourseCatalog } from "@/pages/courses/businessFinanceCourseCatalog"
import { BookkeepingBasicsCourse } from "@/pages/courses/BookkeepingBasicsCourse"
import { BookkeepingBasicsProgress } from "@/pages/courses/BookkeepingBasicsProgress"
import { BookkeepingBasicsModuleLesson } from "@/pages/courses/BookkeepingBasicsModuleLesson"
import { About } from "@/pages/About"
import { SharedCertificate } from "@/pages/SharedCertificate"
import { FAQ } from "@/pages/FAQ"
import { PrivacyPolicy } from "@/pages/PrivacyPolicy"
import { Terms } from "@/pages/Terms"
import { FinancialPlanningPost } from "@/pages/posts/FinancialPlanningPost"
import { SalesTaxNexusPost } from "@/pages/posts/SalesTaxNexusPost"
import { BASChecklistPost } from "@/pages/posts/BASChecklistPost"
import { PayrollCompliancePost } from "@/pages/posts/PayrollCompliancePost"
import { OutsourceAccountingPost } from "@/pages/posts/OutsourceAccountingPost"
import { QuickBooksVsXeroPost } from "@/pages/posts/QuickBooksVsXeroPost"
import { Form1099Post } from "@/pages/posts/Form1099Post"
import { CPAOutsourcedSupportPost } from "@/pages/posts/CPAOutsourcedSupportPost"
import { AIReplaceAccountantsPost } from "@/pages/posts/AIReplaceAccountantsPost"
import { CPAAiTaxSeasonPost } from "@/pages/posts/CPAAiTaxSeasonPost"
import { AIAgentsVsSoftwarePost } from "@/pages/posts/AIAgentsVsSoftwarePost"
import { AIBankReconciliationPost } from "@/pages/posts/AIBankReconciliationPost"
import { AIFraudDetectionPost } from "@/pages/posts/AIFraudDetectionPost"
import { YearEndChecklistPost } from "@/pages/posts/YearEndChecklistPost"
import { AIVsTraditionalBookkeepingPost } from "@/pages/posts/AIVsTraditionalBookkeepingPost"
import { CashFlowManagementPost } from "@/pages/posts/CashFlowManagementPost"
import { Form1099RulesMistakesPost } from "@/pages/posts/Form1099RulesMistakesPost"
import { MonthlyClosingProcessPost } from "@/pages/posts/MonthlyClosingProcessPost"
import { BankReconciliationMismatchPost } from "@/pages/posts/BankReconciliationMismatchPost"

// The blog studio (and its editor) loads separately so it isn't part of the
// public site's main bundle.
const BlogStudio = lazy(() => import("@/pages/BlogStudio").then((m) => ({ default: m.BlogStudio })))

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AuthProvider>
      <ConsultationProvider>
      <div className="min-h-screen bg-bento-canvas">
        <ScrollToHash />
        <div className="contents print:hidden">
          <Navbar />
        </div>
        <main>
          <AuthGate>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<DataBlogPost />} />
            <Route
              path="/blog-studio-k7p3x9"
              element={
                <Suspense fallback={<div className="min-h-[60vh]" />}>
                  <BlogStudio />
                </Suspense>
              }
            />
            <Route
              path="/blog/how-financial-planning-helps-your-business-grow-faster"
              element={<FinancialPlanningPost />}
            />
            <Route
              path="/blog/us-sales-tax-nexus-in-2026"
              element={<SalesTaxNexusPost />}
            />
            <Route
              path="/blog/bas-preparation-checklist-for-australian-businesses"
              element={<BASChecklistPost />}
            />
            <Route
              path="/blog/payroll-superannuation-common-compliance-traps-in-australia"
              element={<PayrollCompliancePost />}
            />
            <Route
              path="/blog/when-should-a-growing-business-outsource-its-accounting"
              element={<OutsourceAccountingPost />}
            />
            <Route
              path="/blog/quickbooks-vs-xero-which-fits-your-business-in-2026"
              element={<QuickBooksVsXeroPost />}
            />
            <Route
              path="/blog/1099-reporting-deadlines-you-cant-afford-to-miss"
              element={<Form1099Post />}
            />
            <Route
              path="/blog/how-cpa-firms-use-outsourced-support-during-tax-season"
              element={<CPAOutsourcedSupportPost />}
            />
            <Route
              path="/blog/will-ai-replace-accountants-in-2026"
              element={<AIReplaceAccountantsPost />}
            />
            <Route
              path="/blog/how-cpa-firms-can-use-ai-during-tax-season"
              element={<CPAAiTaxSeasonPost />}
            />
            <Route
              path="/blog/ai-agents-vs-accounting-software-whats-the-difference"
              element={<AIAgentsVsSoftwarePost />}
            />
            <Route
              path="/blog/ai-powered-bank-reconciliation-how-it-works"
              element={<AIBankReconciliationPost />}
            />
            <Route
              path="/blog/how-ai-can-detect-accounting-errors-and-fraud"
              element={<AIFraudDetectionPost />}
            />
            <Route
              path="/blog/year-end-accounting-checklist-for-small-businesses"
              element={<YearEndChecklistPost />}
            />
            <Route
              path="/blog/ai-vs-traditional-bookkeeping-which-is-better-for-small-businesses"
              element={<AIVsTraditionalBookkeepingPost />}
            />
            <Route
              path="/blog/how-to-improve-cash-flow-management-practical-strategies-for-business-growth"
              element={<CashFlowManagementPost />}
            />
            <Route
              path="/blog/1099-reporting-deadlines-rules-and-common-mistakes-businesses-should-know"
              element={<Form1099RulesMistakesPost />}
            />
            <Route
              path="/blog/monthly-closing-process-a-complete-guide-for-businesses"
              element={<MonthlyClosingProcessPost />}
            />
            <Route
              path="/blog/why-your-bank-reconciliation-doesnt-match-and-what-its-really-telling-you"
              element={<BankReconciliationMismatchPost />}
            />
            <Route path="/learning" element={<Learning />} />
            <Route path="/learning/bookkeeping" element={<BookkeepingCourses />} />
            <Route
              path="/learning/bookkeeping/:courseSlug"
              element={
                <CatalogCourseDetail catalog={bookkeepingCourseCatalog} basePath="/learning/bookkeeping" />
              }
            />
            <Route
              path="/learning/bookkeeping/:courseSlug/modules/:moduleNumber"
              element={<CatalogModuleLessonRoute catalog={bookkeepingCourseCatalog} basePath="/learning/bookkeeping" />}
            />
            <Route
              path="/learning/bookkeeping/:courseSlug/certificate"
              element={<CatalogCertificateRoute catalog={bookkeepingCourseCatalog} basePath="/learning/bookkeeping" />}
            />
            <Route
              path="/learning/bookkeeping/:courseSlug/final-test"
              element={<CatalogFinalTestRoute catalog={bookkeepingCourseCatalog} basePath="/learning/bookkeeping" />}
            />
            <Route
              path="/learning/bookkeeping/:courseSlug/assignment"
              element={<CatalogAssignmentRoute catalog={bookkeepingCourseCatalog} basePath="/learning/bookkeeping" />}
            />
            <Route path="/learning/taxation" element={<TaxationCourses />} />
            <Route path="/learning/payroll" element={<PayrollCourses />} />
            <Route
              path="/learning/payroll/:courseSlug"
              element={<CatalogCourseDetail catalog={payrollCourseCatalog} basePath="/learning/payroll" />}
            />
            <Route
              path="/learning/payroll/:courseSlug/modules/:moduleNumber"
              element={<CatalogModuleLessonRoute catalog={payrollCourseCatalog} basePath="/learning/payroll" />}
            />
            <Route
              path="/learning/payroll/:courseSlug/certificate"
              element={<CatalogCertificateRoute catalog={payrollCourseCatalog} basePath="/learning/payroll" />}
            />
            <Route
              path="/learning/payroll/:courseSlug/final-test"
              element={<CatalogFinalTestRoute catalog={payrollCourseCatalog} basePath="/learning/payroll" />}
            />
            <Route
              path="/learning/payroll/:courseSlug/assignment"
              element={<CatalogAssignmentRoute catalog={payrollCourseCatalog} basePath="/learning/payroll" />}
            />
            <Route path="/learning/excel-for-accountants" element={<ExcelCourses />} />
            <Route
              path="/learning/excel-for-accountants/:courseSlug"
              element={
                <CatalogCourseDetail catalog={excelCourseCatalog} basePath="/learning/excel-for-accountants" />
              }
            />
            <Route
              path="/learning/excel-for-accountants/:courseSlug/modules/:moduleNumber"
              element={<CatalogModuleLessonRoute catalog={excelCourseCatalog} basePath="/learning/excel-for-accountants" />}
            />
            <Route
              path="/learning/excel-for-accountants/:courseSlug/certificate"
              element={<CatalogCertificateRoute catalog={excelCourseCatalog} basePath="/learning/excel-for-accountants" />}
            />
            <Route
              path="/learning/excel-for-accountants/:courseSlug/final-test"
              element={<CatalogFinalTestRoute catalog={excelCourseCatalog} basePath="/learning/excel-for-accountants" />}
            />
            <Route
              path="/learning/excel-for-accountants/:courseSlug/assignment"
              element={<CatalogAssignmentRoute catalog={excelCourseCatalog} basePath="/learning/excel-for-accountants" />}
            />
            <Route path="/learning/business-finance" element={<BusinessFinanceCourses />} />
            <Route
              path="/learning/business-finance/:courseSlug"
              element={
                <CatalogCourseDetail catalog={businessFinanceCourseCatalog} basePath="/learning/business-finance" />
              }
            />
            <Route
              path="/learning/business-finance/:courseSlug/modules/:moduleNumber"
              element={<CatalogModuleLessonRoute catalog={businessFinanceCourseCatalog} basePath="/learning/business-finance" />}
            />
            <Route
              path="/learning/business-finance/:courseSlug/certificate"
              element={<CatalogCertificateRoute catalog={businessFinanceCourseCatalog} basePath="/learning/business-finance" />}
            />
            <Route
              path="/learning/business-finance/:courseSlug/final-test"
              element={<CatalogFinalTestRoute catalog={businessFinanceCourseCatalog} basePath="/learning/business-finance" />}
            />
            <Route
              path="/learning/business-finance/:courseSlug/assignment"
              element={<CatalogAssignmentRoute catalog={businessFinanceCourseCatalog} basePath="/learning/business-finance" />}
            />
            <Route path="/learning/financial-accounting" element={<FinancialAccountingCourses />} />
            <Route
              path="/learning/financial-accounting/:courseSlug"
              element={
                <CatalogCourseDetail
                  catalog={financialAccountingCourseCatalog}
                  basePath="/learning/financial-accounting"
                />
              }
            />
            <Route
              path="/learning/financial-accounting/:courseSlug/modules/:moduleNumber"
              element={<CatalogModuleLessonRoute catalog={financialAccountingCourseCatalog} basePath="/learning/financial-accounting" />}
            />
            <Route
              path="/learning/financial-accounting/:courseSlug/certificate"
              element={<CatalogCertificateRoute catalog={financialAccountingCourseCatalog} basePath="/learning/financial-accounting" />}
            />
            <Route
              path="/learning/financial-accounting/:courseSlug/final-test"
              element={<CatalogFinalTestRoute catalog={financialAccountingCourseCatalog} basePath="/learning/financial-accounting" />}
            />
            <Route
              path="/learning/financial-accounting/:courseSlug/assignment"
              element={<CatalogAssignmentRoute catalog={financialAccountingCourseCatalog} basePath="/learning/financial-accounting" />}
            />
            <Route
              path="/learning/taxation/learn-gst-in-india"
              element={<GstIndiaCourse />}
            />
            <Route
              path="/learning/taxation/learn-gst-in-india/progress"
              element={<Navigate to="/learning/taxation/learn-gst-in-india" replace />}
            />
            <Route
              path="/learning/taxation/learn-gst-in-india/modules/:moduleNumber"
              element={<GstModuleLessonRoute />}
            />
            <Route
              path="/learning/taxation/learn-gst-in-india/certificate"
              element={<GstCertificateRoute />}
            />
            <Route
              path="/learning/taxation/learn-gst-in-india/final-test"
              element={<GstFinalTestRoute />}
            />
            <Route
              path="/learning/taxation/learn-gst-in-india/assignment"
              element={<GstAssignmentRoute />}
            />
            <Route
              path="/learning/taxation/:courseSlug"
              element={
                <CatalogCourseDetail catalog={taxationCourseCatalog} basePath="/learning/taxation" />
              }
            />
            <Route
              path="/learning/taxation/:courseSlug/modules/:moduleNumber"
              element={<CatalogModuleLessonRoute catalog={taxationCourseCatalog} basePath="/learning/taxation" />}
            />
            <Route
              path="/learning/taxation/:courseSlug/certificate"
              element={<CatalogCertificateRoute catalog={taxationCourseCatalog} basePath="/learning/taxation" />}
            />
            <Route
              path="/learning/taxation/:courseSlug/final-test"
              element={<CatalogFinalTestRoute catalog={taxationCourseCatalog} basePath="/learning/taxation" />}
            />
            <Route
              path="/learning/taxation/:courseSlug/assignment"
              element={<CatalogAssignmentRoute catalog={taxationCourseCatalog} basePath="/learning/taxation" />}
            />
            <Route
              path="/learning/bookkeeping/bookkeeping-basics-for-beginners"
              element={<BookkeepingBasicsCourse />}
            />
            <Route
              path="/learning/bookkeeping/bookkeeping-basics-for-beginners/progress"
              element={<BookkeepingBasicsProgress />}
            />
            <Route
              path="/learning/bookkeeping/bookkeeping-basics-for-beginners/modules/:moduleNumber"
              element={<BookkeepingBasicsModuleLesson />}
            />
            <Route
              path="/learning/bookkeeping/bookkeeping-basics-for-beginners/certificate"
              element={<BookkeepingBasicsCertificate />}
            />
            <Route
              path="/learning/bookkeeping/bookkeeping-basics-for-beginners/final-test"
              element={<BookkeepingBasicsFinalTest />}
            />
            <Route
              path="/learning/bookkeeping/bookkeeping-basics-for-beginners/assignment"
              element={<BookkeepingBasicsAssignment />}
            />
            <Route path="/certificate" element={<SharedCertificate />} />
            <Route path="/about" element={<About />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/login" element={<Login />} />
            <Route path="/account" element={<Account />} />
            <Route path="/reset-password" element={<ResetPassword />} />
          </Routes>
          </AuthGate>
        </main>
        <div className="contents print:hidden">
          <Footer />
          <CookieConsent />
        </div>
      </div>
      </ConsultationProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
