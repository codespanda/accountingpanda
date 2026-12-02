import { useEffect, useMemo, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { ArrowRight, BadgeCheck, Loader2, Printer, ShieldAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Seo } from "@/components/Seo"
import { CertificateCard } from "@/components/CertificateCard"
import {
  certificateId,
  certificateVerifyUrl,
  decodeCertificate,
  formatCertificateDate,
  verifyCertificate,
  type CertificateDetails,
} from "@/lib/certificateLink"
import type { IssuedCertificate } from "@/lib/useAuth"

/** Public page for a certificate shared by link. */
export function SharedCertificate() {
  const [params] = useSearchParams()
  const certNo = params.get("id")?.trim().toUpperCase() ?? ""
  // Older links carry the details themselves and can't be checked against our records.
  const linked = useMemo(() => (certNo ? null : decodeCertificate(params.get("d"))), [certNo, params])
  const [record, setRecord] = useState<IssuedCertificate | null>(null)
  const [lookup, setLookup] = useState<"idle" | "loading" | "found" | "missing" | "error">(certNo ? "loading" : "idle")

  useEffect(() => {
    if (!certNo) return
    let cancelled = false
    setLookup("loading")
    verifyCertificate(certNo)
      .then((c) => {
        if (cancelled) return
        setRecord(c)
        setLookup(c ? "found" : "missing")
      })
      .catch(() => !cancelled && setLookup("error"))
    return () => {
      cancelled = true
    }
  }, [certNo])

  const details: CertificateDetails | null = record
    ? {
        name: record.fullName,
        courseTitle: record.courseTitle,
        coursePath: record.coursePath,
        totalModules: record.totalModules,
        scorePct: record.scorePct,
        completedAt: record.completedAt,
      }
    : linked

  return (
    <>
      <Seo
        title={details ? `${details.name} — ${details.courseTitle} certificate` : "Shared certificate"}
        description={
          details
            ? `${details.name} completed ${details.courseTitle} on AccountingPanda.`
            : "A certificate of completion from AccountingPanda Learning."
        }
        path="/certificate"
        noIndex
      />

      <section className="container-px pt-4 print:hidden">
        <div className="mx-auto max-w-4xl rounded-[28px] bg-bento-forest px-6 py-10 sm:px-10 lg:px-14">
          <p className="text-sm font-semibold text-white/75">AccountingPanda Learning</p>
          <h1 className="mt-1 text-3xl font-bold leading-tight text-white sm:text-4xl">Certificate of completion</h1>
          {details && <p className="mt-2 text-base text-white/85">{details.courseTitle}</p>}
        </div>
      </section>

      <section className="container-px pt-4 pb-4 print:p-0">
        <div className="mx-auto max-w-4xl rounded-[28px] bg-white px-6 py-10 sm:px-10 lg:px-14 print:max-w-none print:rounded-none print:p-0">
          {lookup === "loading" ? (
            <p className="flex items-center justify-center gap-2 py-16 text-sm text-gray-500">
              <Loader2 className="h-4 w-4 animate-spin" />
              Checking certificate {certNo}…
            </p>
          ) : lookup === "missing" || lookup === "error" ? (
            <div className="flex flex-col items-center py-10 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
                <ShieldAlert className="h-5 w-5" />
              </span>
              <p className="mt-4 text-lg font-semibold text-brand-heading">
                {lookup === "missing" ? "No certificate found" : "We couldn't check this certificate"}
              </p>
              <p className="mt-1 max-w-md text-sm text-gray-500">
                {lookup === "missing"
                  ? `There's no AccountingPanda certificate with the number ${certNo}. Check the number for typos, or ask the person to share their link again.`
                  : "Our certificate records couldn't be reached. Please try again in a moment."}
              </p>
              <Button className="mt-6" asChild>
                <Link to="/learning">Explore our courses</Link>
              </Button>
            </div>
          ) : !details ? (
            <div className="flex flex-col items-center py-10 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                <ShieldAlert className="h-5 w-5" />
              </span>
              <p className="mt-4 text-lg font-semibold text-brand-heading">This certificate link isn't valid</p>
              <p className="mt-1 max-w-md text-sm text-gray-500">
                The link may be incomplete or mistyped. Ask the person who shared it to copy the link again.
              </p>
              <Button className="mt-6" asChild>
                <Link to="/learning">Explore our courses</Link>
              </Button>
            </div>
          ) : (
            <>
              {record ? (
                <div className="mb-6 flex items-start gap-3 rounded-xl bg-bento-mint px-4 py-3 text-sm text-bento-forest print:hidden" role="status">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0" />
                  <p>
                    <span className="font-semibold">Verified.</span> Certificate No. {record.certNo} was issued by AccountingPanda
                    Learning to {record.fullName} on {formatCertificateDate(record.issuedAt)}, and matches our records.
                  </p>
                </div>
              ) : (
                <div className="mb-6 flex items-start gap-3 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900 print:hidden">
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
                  <p>This is an older shared link, so it can't be checked against our records. Newer certificates have a number that can be verified.</p>
                </div>
              )}
              <CertificateCard
                name={details.name}
                courseTitle={details.courseTitle}
                totalModules={details.totalModules}
                scorePct={details.scorePct}
                completedOn={formatCertificateDate(details.completedAt)}
                certificateId={record ? record.certNo : certificateId(details)}
                verifyUrl={record ? certificateVerifyUrl(record.certNo) : undefined}
              />

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between print:hidden">
                <p className="max-w-xl text-xs leading-relaxed text-gray-500">
                  AccountingPanda courses are self-paced, and certificates are
                  generated from the learner's own course record after they pass the course's timed final test.
                </p>
                <div className="flex shrink-0 gap-2">
                  <Button variant="outline" size="sm" onClick={() => window.print()}>
                    <Printer className="h-4 w-4" />
                    Print
                  </Button>
                  <Button size="sm" asChild>
                    <Link to={details.coursePath}>
                      View the course
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
