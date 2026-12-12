import { DEFAULT_LOGO_DATA_URL } from "@/lib/brand/default-logo";

export interface CompanySettings {
  companyName: string;
  logoDataUrl: string | null;
  stampDataUrl: string | null;
  /** Founder's signature image. Lives only in this browser's localStorage, never in the repo. */
  signatureDataUrl: string | null;
  officeAddress: string;
  gst: string;
  website: string;
  companyEmail: string;
  phone: string;
  authorizedSignatory: string;
  /** Title printed under the signature, e.g. "Founder". */
  signatoryDesignation: string;
  /** Legal owner of the proprietorship, as on the GST certificate. Used in legal documents. */
  proprietorName: string;
  hrName: string;
  ceoName: string;
  defaultSalaryStructure: string;
  brandColor: string;
}

export const DEFAULT_COMPANY_SETTINGS: CompanySettings = {
  companyName: "Trendhona",
  logoDataUrl: DEFAULT_LOGO_DATA_URL,
  stampDataUrl: null,
  signatureDataUrl: null,
  officeAddress:
    "207, 2nd Floor, Vraj Venu Complex, Gotri Samta Road, Near Vuda Char Rasta, Gotri, Vadodara, Gujarat 390021",
  gst: "24KVHPS7844N1ZI",
  website: "www.trendhona.com",
  companyEmail: "hr@trendhona.com",
  phone: "",
  authorizedSignatory: "Aayush Sharma",
  signatoryDesignation: "Founder",
  proprietorName: "Aayush Kaushal Sharma",
  hrName: "",
  ceoName: "Aayush Sharma",
  defaultSalaryStructure: "",
  brandColor: "#7c3aed",
};

/** Values shipped in earlier versions, replaced on load so old browsers pick up the GST address. */
export const LEGACY_DEFAULTS: Partial<Record<keyof CompanySettings, string>> = {
  officeAddress: "Ahmedabad, Gujarat, India",
  // Earlier default for the signatory; the printed name is now the short form.
  ceoName: "Aayush Kaushal Sharma",
  authorizedSignatory: "Aayush Kaushal Sharma",
};
