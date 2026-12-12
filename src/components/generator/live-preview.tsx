import { CompanySettings } from "@/types/company";

export function LivePreview({
  documentName,
  bodyHtml,
  company,
}: {
  documentName: string;
  bodyHtml: string;
  company: CompanySettings;
}) {
  return (
    <div className="rounded-xl border border-border bg-muted/40 p-3 sm:p-6">
      <div
        className="relative mx-auto w-full max-w-[680px] overflow-hidden rounded-sm bg-white p-8 text-[#1c1523] shadow-lg sm:p-10"
        style={{ fontFamily: "Plus Jakarta Sans, ui-sans-serif, sans-serif" }}
      >
        <div className="absolute inset-x-0 top-0 h-[6px] bg-[linear-gradient(90deg,#7d02f0,#e11783,#fc7d10)]" />
        <div className="absolute inset-x-0 bottom-0 h-[4px] bg-[linear-gradient(90deg,#7d02f0,#e11783,#fc7d10)]" />
        <div className="mb-5 flex items-start gap-3">
          {company.logoDataUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={company.logoDataUrl} alt="" className="h-11 w-auto object-contain" />
          )}
          <div>
            <p className="font-display text-lg font-bold">{company.companyName || "Company Name"}</p>
            {company.officeAddress && (
              <p className="text-[11px] text-neutral-500">
                {company.officeAddress.split(/\n+/).map((l) => l.trim()).filter(Boolean).join(", ")}
              </p>
            )}
            <p className="text-[11px] text-neutral-500">
              {[company.gst ? `GSTIN: ${company.gst}` : "", company.companyEmail, company.website, company.phone]
                .filter(Boolean)
                .join("  •  ")}
            </p>
          </div>
        </div>
        <div className="h-[3px] w-full bg-[linear-gradient(90deg,#7d02f0,#e11783,#fc7d10)]" />
        <p className="mt-4 text-center text-sm font-bold uppercase tracking-wide text-[#7c3aed]">
          {documentName}
        </p>

        <div
          className="preview-content mt-6 text-[13px] leading-relaxed"
          dangerouslySetInnerHTML={{ __html: bodyHtml }}
        />

        <div className="mt-10 flex items-center justify-between border-t border-neutral-200 pt-3 text-[10px] text-neutral-400">
          <span>
            {[company.companyName, company.gst ? `GSTIN: ${company.gst}` : "", company.website]
              .filter(Boolean)
              .join(" • ")}
          </span>
          <span>Page 1</span>
        </div>
      </div>
    </div>
  );
}
