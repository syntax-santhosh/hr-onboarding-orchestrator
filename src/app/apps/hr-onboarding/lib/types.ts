export type OnboardingRole = "HR Specialist" | "IT Admin";

export type Department = "Engineering" | "Finance" | "Sales" | "HR / Ops";

export interface ProvisioningRule {
  department: Department;
  systems: string[];
  hr_tasks: string[];
  slack_channel: string;
}

export interface OnboardingTask {
  id: string;
  label: string;
  completed: boolean;
}

export interface NewHireInput {
  full_name: string;
  personal_email: string;
  role_title: string;
  department: Department;
  hiring_manager: string;
  start_date: string;
  location: string;
}

export interface HireRecord extends NewHireInput {
  id: string;
  created_at: string;
  welcome_email_subject: string;
  welcome_email_body: string;
  hr_tasks: OnboardingTask[];
}

export type TicketStatus = "Pending" | "Provisioned";

export interface ItAccessTicket {
  id: string;
  hire_id: string;
  hire_name: string;
  hire_email: string;
  department: Department;
  role_title: string;
  system_name: string;
  status: TicketStatus;
  created_at: string;
  provisioned_at: string | null;
}

export type IntegrationTarget = "Google Sheets" | "Email Service" | "Slack (#new-hires)";

export interface WebhookLog {
  id: string;
  hire_id: string;
  hire_name: string;
  target: IntegrationTarget;
  endpoint: string;
  method: "POST";
  status_code: 200;
  timestamp: string;
  payload: Record<string, unknown>;
}
