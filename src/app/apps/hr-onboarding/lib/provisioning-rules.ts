import type {
  Department,
  HireRecord,
  ItAccessTicket,
  NewHireInput,
  ProvisioningRule,
  WebhookLog,
} from "./types";

export const DEFAULT_PROVISIONING_RULES: Record<Department, ProvisioningRule> = {
  Engineering: {
    department: "Engineering",
    systems: [
      "GitHub",
      "AWS Sandbox",
      "Jira",
      "Slack (#eng-team)",
      "Google Workspace",
    ],
    hr_tasks: [
      "Verify PAN, Aadhaar & educational transcripts",
      "Collect signed NDA & IP Assignment Agreement",
      "Assign MacBook Pro & hardware asset tag",
      "Schedule Day-1 Engineering Orientation with Hiring Manager",
    ],
    slack_channel: "#eng-team",
  },
  Finance: {
    department: "Finance",
    systems: [
      "Tally Prime",
      "Zoho Books",
      "Google Sheets Ledger",
      "Slack (#finance-ops)",
      "Google Workspace",
    ],
    hr_tasks: [
      "Verify PAN, Aadhaar & background check",
      "Collect signed Confidentiality & SOX Compliance policy",
      "Configure payroll & EPF/UAN onboarding",
      "Schedule Day-1 Finance Controls walkthrough",
    ],
    slack_channel: "#finance-ops",
  },
  Sales: {
    department: "Sales",
    systems: [
      "HubSpot CRM",
      "Apollo",
      "Slack (#sales-pipeline)",
      "Google Workspace",
    ],
    hr_tasks: [
      "Verify PAN, Aadhaar & offer acceptance",
      "Collect signed Variable Commission & Territory Plan",
      "Assign corporate SIM & laptop",
      "Schedule Day-1 Sales Playbook & Pitch Shadowing",
    ],
    slack_channel: "#sales-pipeline",
  },
  "HR / Ops": {
    department: "HR / Ops",
    systems: [
      "Notion",
      "Slack (#people-ops)",
      "Google Workspace",
      "BambooHR",
    ],
    hr_tasks: [
      "Verify PAN, Aadhaar & background verification",
      "Collect signed Data Privacy & PII Handling Policy",
      "Grant People Ops knowledge base access",
      "Schedule Day-1 People Operations sync",
    ],
    slack_channel: "#people-ops",
  },
};

export const SAMPLE_HIRES: NewHireInput[] = [
  {
    full_name: "Ananya Sharma",
    personal_email: "ananya.sharma@gmail.com",
    role_title: "Senior Full-Stack Engineer",
    department: "Engineering",
    hiring_manager: "Vikram Rao",
    start_date: "2027-01-05",
    location: "Bengaluru",
  },
  {
    full_name: "Rohan Deshmukh",
    personal_email: "rohan.deshmukh@outlook.com",
    role_title: "Finance Controller",
    department: "Finance",
    hiring_manager: "Meera Iyer",
    start_date: "2027-01-08",
    location: "Mumbai",
  },
  {
    full_name: "Priya Nair",
    personal_email: "priya.nair@gmail.com",
    role_title: "Enterprise Account Executive",
    department: "Sales",
    hiring_manager: "Arjun Kapoor",
    start_date: "2027-01-12",
    location: "Bengaluru",
  },
];

export function generateWelcomeEmail(
  input: NewHireInput,
  rule: ProvisioningRule
): { subject: string; body: string } {
  const firstName = input.full_name.trim().split(/\s+/)[0] || input.full_name;
  const subject = `Welcome to the Team, ${firstName}! Your Day-1 Onboarding Guide (${input.start_date})`;
  const body = [
    `Hi ${firstName},`,
    "",
    `We are thrilled to welcome you as ${input.role_title} in our ${input.department} team at our ${input.location} office!`,
    "",
    `Here are your Day-1 details:`,
    `• Start Date: ${input.start_date}`,
    `• Hiring Manager: ${input.hiring_manager}`,
    `• Location: ${input.location}`,
    `• Team Channel: ${rule.slack_channel}`,
    "",
    `Our IT team is currently provisioning your access to:`,
    ...rule.systems.map((sys) => `  - ${sys}`),
    "",
    `Please reply with a digital copy of your PAN card and government ID if you haven't uploaded them yet. ${input.hiring_manager} will meet you at 10:00 AM IST on ${input.start_date} for your kickoff.`,
    "",
    `Warm regards,`,
    `People Operations Team`,
  ].join("\n");

  return { subject, body };
}

export function orchestrateNewHire(
  input: NewHireInput,
  rules: Record<Department, ProvisioningRule>
): {
  hire: HireRecord;
  tickets: ItAccessTicket[];
  webhooks: WebhookLog[];
} {
  const now = new Date().toISOString();
  const hireId = `hire-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const rule = rules[input.department] ?? DEFAULT_PROVISIONING_RULES[input.department];
  const email = generateWelcomeEmail(input, rule);

  const hire: HireRecord = {
    ...input,
    id: hireId,
    created_at: now,
    welcome_email_subject: email.subject,
    welcome_email_body: email.body,
    hr_tasks: rule.hr_tasks.map((label, idx) => ({
      id: `${hireId}-task-${idx + 1}`,
      label,
      completed: false,
    })),
  };

  const tickets: ItAccessTicket[] = rule.systems.map((systemName, idx) => ({
    id: `tkt-${Date.now()}-${idx + 1}-${Math.random().toString(36).slice(2, 5)}`,
    hire_id: hireId,
    hire_name: input.full_name,
    hire_email: input.personal_email,
    department: input.department,
    role_title: input.role_title,
    system_name: systemName,
    status: "Pending",
    created_at: now,
    provisioned_at: null,
  }));

  const webhooks: WebhookLog[] = [
    {
      id: `wh-sheets-${Date.now()}-1`,
      hire_id: hireId,
      hire_name: input.full_name,
      target: "Google Sheets",
      endpoint: "https://sheets.googleapis.com/v4/spreadsheets/onboarding-tracker/values/A1:append",
      method: "POST",
      status_code: 200,
      timestamp: now,
      payload: {
        range: "Hires!A:H",
        values: [
          [
            hireId,
            input.full_name,
            input.personal_email,
            input.role_title,
            input.department,
            input.hiring_manager,
            input.start_date,
            input.location,
          ],
        ],
      },
    },
    {
      id: `wh-email-${Date.now()}-2`,
      hire_id: hireId,
      hire_name: input.full_name,
      target: "Email Service",
      endpoint: "https://api.postmarkapp.com/email",
      method: "POST",
      status_code: 200,
      timestamp: now,
      payload: {
        From: "onboarding@company.in",
        To: input.personal_email,
        Subject: email.subject,
        TextBody: email.body,
        Tag: "day1-welcome",
      },
    },
    {
      id: `wh-slack-${Date.now()}-3`,
      hire_id: hireId,
      hire_name: input.full_name,
      target: "Slack (#new-hires)",
      endpoint: "https://hooks.slack.com/services/T00000/B00000/NEW_HIRES",
      method: "POST",
      status_code: 200,
      timestamp: now,
      payload: {
        channel: "#new-hires",
        username: "Onboarding Orchestrator",
        blocks: [
          {
            type: "section",
            text: {
              type: "mrkdwn",
              text: `🎉 Please join us in welcoming *${input.full_name}* joining as *${input.role_title}* (${input.department}) in *${input.location}* on *${input.start_date}*! Reporting to ${input.hiring_manager}.`,
            },
          },
          {
            type: "context",
            elements: [
              {
                type: "mrkdwn",
                text: `IT Systems queued: ${rule.systems.join(", ")}`,
              },
            ],
          },
        ],
      },
    },
  ];

  return { hire, tickets, webhooks };
}
