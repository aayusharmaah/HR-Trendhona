"use client";

import * as React from "react";
import { Upload, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { CompanySettings } from "@/types/company";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Settings live in localStorage (about 5 MB per site), so large phone photos of a
 * signature or stamp are scaled down to 800px on the long side before saving.
 * PNGs stay PNG so transparency survives.
 */
async function fileToDataUrl(file: File): Promise<string> {
  const original = await readAsDataUrl(file);
  const img = new Image();
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = original;
  });
  const MAX = 800;
  const scale = Math.min(1, MAX / Math.max(img.width, img.height));
  if (scale === 1 && original.length < 400_000) return original;

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) return original;
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return file.type === "image/png" ? canvas.toDataURL("image/png") : canvas.toDataURL("image/jpeg", 0.9);
}

function ImageUploadField({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: string | null;
  onChange: (dataUrl: string | null) => void;
  hint?: string;
}) {
  const inputRef = React.useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      <div className="flex items-center gap-3">
        <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt={label} className="h-full w-full object-contain" />
          ) : (
            <Upload className="h-5 w-5 text-muted-foreground" />
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg"
          className="hidden"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            onChange(await fileToDataUrl(file));
          }}
        />
        <Button type="button" variant="outline" size="sm" onClick={() => inputRef.current?.click()}>
          Upload
        </Button>
        {value && (
          <Button type="button" variant="ghost" size="sm" onClick={() => onChange(null)}>
            <Trash2 className="h-3.5 w-3.5" /> Remove
          </Button>
        )}
      </div>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function CompanySettingsForm({
  initial,
  onSave,
}: {
  initial: CompanySettings;
  onSave: (settings: CompanySettings) => void;
}) {
  const [form, setForm] = React.useState<CompanySettings>(initial);

  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm(initial);
  }, [initial]);

  function set<K extends keyof CompanySettings>(key: K, value: CompanySettings[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSave() {
    try {
      onSave(form);
      toast.success("Company settings saved");
    } catch {
      // localStorage quota exceeded, usually from very large images
      toast.error("Couldn't save. Try smaller logo, stamp or signature images.");
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Company Identity</CardTitle>
          <CardDescription>Appears on the letterhead of every generated document.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label>Company Name</Label>
            <Input value={form.companyName} onChange={(e) => set("companyName", e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>Website</Label>
            <Input value={form.website} onChange={(e) => set("website", e.target.value)} />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label>Office Address</Label>
            <Textarea
              rows={2}
              value={form.officeAddress}
              onChange={(e) => set("officeAddress", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Company Email</Label>
            <Input value={form.companyEmail} onChange={(e) => set("companyEmail", e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>Phone</Label>
            <Input value={form.phone} onChange={(e) => set("phone", e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>GST Number</Label>
            <Input value={form.gst} onChange={(e) => set("gst", e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>Default Salary Structure Notes</Label>
            <Input
              value={form.defaultSalaryStructure}
              onChange={(e) => set("defaultSalaryStructure", e.target.value)}
              placeholder="e.g. Basic 40% / HRA 20% / Special Allowance 40%"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Signatories</CardTitle>
          <CardDescription>Used to sign off letters automatically.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label>HR Name</Label>
            <Input value={form.hrName} onChange={(e) => set("hrName", e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>Founder Name (signs certificates)</Label>
            <Input value={form.ceoName} onChange={(e) => set("ceoName", e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>Title Under Signature</Label>
            <Input
              value={form.signatoryDesignation}
              onChange={(e) => set("signatoryDesignation", e.target.value)}
              placeholder="Founder"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Proprietor (legal name on GST certificate)</Label>
            <Input value={form.proprietorName} onChange={(e) => set("proprietorName", e.target.value)} />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label>Authorized Signatory (for legal documents)</Label>
            <Input
              value={form.authorizedSignatory}
              onChange={(e) => set("authorizedSignatory", e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Branding Assets</CardTitle>
          <CardDescription>Shown in the live preview and on generated PDFs.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <ImageUploadField
            label="Company Logo"
            value={form.logoDataUrl}
            onChange={(v) => set("logoDataUrl", v)}
          />
          <ImageUploadField
            label="Company Stamp"
            value={form.stampDataUrl}
            onChange={(v) => set("stampDataUrl", v)}
          />
          <ImageUploadField
            label="Founder Signature"
            value={form.signatureDataUrl}
            onChange={(v) => set("signatureDataUrl", v)}
            hint="PNG with a transparent or white background works best. Saved only in this browser, never uploaded to the code."
          />
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button variant="brand" size="lg" onClick={handleSave}>
          <Save className="h-4 w-4" />
          Save Settings
        </Button>
      </div>
    </div>
  );
}
