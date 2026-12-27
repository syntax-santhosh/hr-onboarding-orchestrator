# Automated Employee Onboarding Orchestrator

**Live App:** [https://hr-onboarding-orchestrator.vercel.app/apps/hr-onboarding](https://hr-onboarding-orchestrator.vercel.app/apps/hr-onboarding)

An end-to-end HR and IT onboarding workflow application that turns a single new-hire intake form into a coordinated onboarding pipeline—automatically generating role-based IT access tickets, personalized Day-1 welcome emails, onboarding checklists, and integration webhook payloads.

## What It Does

- **Single New-Hire Intake**: Collects candidate details (Full Name, Personal Email, Role/Title, Department, Hiring Manager, Start Date, and Location) and orchestrates the full onboarding flow in one submission.
- **Duplicate Prevention (Idempotency)**: Blocks duplicate onboarding runs for the same personal email address and displays an inline warning banner.
- **Role-Based Access Control (RBAC)**:
  - **HR Specialist**: Submits new-hire intake forms, reviews and copies generated Day-1 welcome emails, and checks off HR onboarding tasks.
  - **IT Admin**: Views generated IT access tickets and toggles their provisioning status (`Pending` → `Provisioned`).
- **Deterministic Provisioning Rules Engine**: Maps each department (`Engineering`, `Finance`, `Sales`, `HR / Ops`) to its required IT systems and default HR checklist tasks, with an interactive JSON modal to inspect or customize rules.
- **Day-1 Welcome Email Drafts**: Automatically generates a personalized welcome email listing the new hire's start date, manager, location, team Slack channel, and queued IT systems, complete with one-click copy-to-clipboard.
- **Tabbed Operations Dashboard**:
  - **KPI Summary**: Tracks Active Hires, Pending IT Tickets, Provisioned Systems, and Webhooks Dispatched.
  - **Onboarding Tracker**: Displays each hire's overall completion progress across HR tasks and IT tickets, with expandable checklists and email previews.
  - **IT Access Tickets**: Organizes system access requests into `Pending` and `Provisioned` columns.
  - **Integration & Webhook Logs**: Records formatted `POST` JSON payloads for Google Sheets, Email Service, and Slack (`#new-hires`) with timestamps and `200 OK` status badges.
- **Local Persistence & Demo Mode**: Persists workflow state in `localStorage` and includes a **Load Sample Hire** button for instant testing.
