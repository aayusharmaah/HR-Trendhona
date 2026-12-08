import { DocumentTypeDefinition, FieldConfig } from "@/types/document";
import {
  candidateNameField,
  collegeField,
  courseField,
  departmentField,
  joiningDateField,
  endDateField,
  internshipDurationField,
} from "@/lib/templates/common-fields";

const internshipRoleField: FieldConfig = {
  key: "designation",
  label: "Internship Role",
  type: "text",
  required: true,
  placeholder: "Creator Partnerships Intern",
  group: "Role",
};

const keyContributionsField: FieldConfig = {
  key: "key_contributions",
  label: "Key Work / Contributions",
  type: "textarea",
  required: false,
  placeholder: "onboarded 120+ creators and handled outreach for 8 brand campaigns",
  group: "Performance",
  helpText: "Optional. Write it as a phrase; it is added after \"During the internship, [name] ...\"",
};

const performanceField: FieldConfig = {
  key: "performance",
  label: "Overall Performance",
  type: "select",
  required: false,
  options: [
    { label: "Excellent", value: "excellent" },
    { label: "Very good", value: "very good" },
    { label: "Good", value: "good" },
    { label: "Satisfactory", value: "satisfactory" },
  ],
  group: "Performance",
  helpText: "Leave blank to keep the certificate neutral.",
};

export const internshipCompletionCertificate: DocumentTypeDefinition = {
  id: "internship-completion",
  name: "Internship Completion Certificate",
  shortName: "Internship Certificate",
  description: "Certifies successful completion of an internship.",
  category: "Offboarding",
  icon: "ScrollText",
  available: true,
  fields: [
    candidateNameField,
    { ...collegeField, group: "Candidate" },
    { ...courseField, group: "Candidate" },
    internshipRoleField,
    departmentField,
    joiningDateField,
    endDateField,
    internshipDurationField,
    keyContributionsField,
    performanceField,
  ],
  defaultTemplate: `
<p>Certificate No.: {{certificate_no}}<br/>Date: {{today_formatted}}</p>
<h2 style="text-align:center">TO WHOM IT MAY CONCERN</h2>
<p>This is to certify that <strong>{{candidate_name}}</strong>{{education_clause}} has successfully completed an internship with <strong>{{company_name}}</strong> as <strong>{{designation}}</strong>{{department_clause}}, from <strong>{{joining_date_formatted}}</strong> to <strong>{{end_date_formatted}}</strong>, a period of {{internship_duration}}.</p>
<p>{{contributions_clause}}</p>
<p>{{performance_clause}}</p>
<p>We thank {{candidate_name}} for the contribution made to {{company_name}} and wish them every success in their future endeavours.</p>
<p>For {{company_name}},</p>
{{signature_block}}
`.trim(),
};
