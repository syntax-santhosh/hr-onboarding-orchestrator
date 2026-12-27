"use client";

import React from "react";
import { AlertTriangle, Lock, Send, ShieldAlert } from "lucide-react";
import type {
  Department,
  NewHireInput,
  OnboardingRole,
  ProvisioningRule,
} from "../lib/types";

interface IntakeFormProps {
  form: NewHireInput;
  onChange: (next: NewHireInput) => void;
  onSubmit: (e: React.FormEvent) => void;
  role: OnboardingRole;
  isDuplicateEmail: boolean;
  rules: Record<Department, ProvisioningRule>;
}

const DEPARTMENTS: Department[] = ["Engineering", "Finance", "Sales", "HR / Ops"];

export function IntakeForm({
  form,
  onChange,
  onSubmit,
  role,
  isDuplicateEmail,
  rules,
}: IntakeFormProps) {
  const isHr = role === "HR Specialist";
  const selectedRule = rules[form.department];

  const updateField = <K extends keyof NewHireInput>(
    key: K,
    value: NewHireInput[K]
  ) => {
    onChange({ ...form, [key]: value });
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            New-Hire Onboarding Intake
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Submitting triggers role-based IT tickets, a personalized Day-1 welcome email, and integration webhooks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {selectedRule.systems.map((sys) => (
            <span
              key={sys}
              className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600"
            >
              {sys}
            </span>
          ))}
        </div>
      </div>

      {/* RBAC Notice for IT Admin */}
      {!isHr && (
        <div className="mt-4 flex items-center gap-2.5 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-800">
          <Lock className="h-4 w-4 shrink-0 text-amber-600" />
          <span>
            RBAC Notice: <strong>IT Admin</strong> role is read-only for new-hire intake. Switch to{" "}
            <strong>HR Specialist</strong> to submit new hires.
          </span>
        </div>
      )}

      {/* Idempotency Warning Banner */}
      {isDuplicateEmail && (
        <div className="mt-4 flex items-center gap-2.5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800">
          <ShieldAlert className="h-4 w-4 shrink-0 text-rose-600" />
          <span>
            Idempotency Guard: Onboarding has already been triggered for{" "}
            <strong className="underline">{form.personal_email}</strong>. Duplicate workflow prevented.
          </span>
        </div>
      )}

      <form onSubmit={onSubmit} className="mt-4 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label
              htmlFor="hire-full-name"
              className="block text-xs font-medium text-slate-700"
            >
              Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              id="hire-full-name"
              type="text"
              required
              disabled={!isHr}
              value={form.full_name}
              onChange={(e) => updateField("full_name", e.target.value)}
              placeholder="e.g., Ananya Sharma"
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:bg-slate-50 disabled:text-slate-500"
            />
          </div>

          <div>
            <label
              htmlFor="hire-email"
              className="block text-xs font-medium text-slate-700"
            >
              Personal Email <span className="text-rose-500">*</span>
            </label>
            <input
              id="hire-email"
              type="email"
              required
              disabled={!isHr}
              value={form.personal_email}
              onChange={(e) => updateField("personal_email", e.target.value)}
              placeholder="e.g., ananya@gmail.com"
              className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 disabled:bg-slate-50 disabled:text-slate-500 ${
                isDuplicateEmail
                  ? "border-rose-300 focus:border-rose-500 focus:ring-rose-500/20"
                  : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/20"
              }`}
            />
          </div>

          <div>
            <label
              htmlFor="hire-role"
              className="block text-xs font-medium text-slate-700"
            >
              Role / Title <span className="text-rose-500">*</span>
            </label>
            <input
              id="hire-role"
              type="text"
              required
              disabled={!isHr}
              value={form.role_title}
              onChange={(e) => updateField("role_title", e.target.value)}
              placeholder="e.g., Senior Engineer"
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:bg-slate-50 disabled:text-slate-500"
            />
          </div>

          <div>
            <label
              htmlFor="hire-dept"
              className="block text-xs font-medium text-slate-700"
            >
              Department <span className="text-rose-500">*</span>
            </label>
            <select
              id="hire-dept"
              disabled={!isHr}
              value={form.department}
              onChange={(e) =>
                updateField("department", e.target.value as Department)
              }
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:bg-slate-50 disabled:text-slate-500"
            >
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="hire-manager"
              className="block text-xs font-medium text-slate-700"
            >
              Hiring Manager <span className="text-rose-500">*</span>
            </label>
            <input
              id="hire-manager"
              type="text"
              required
              disabled={!isHr}
              value={form.hiring_manager}
              onChange={(e) => updateField("hiring_manager", e.target.value)}
              placeholder="e.g., Vikram Rao"
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:bg-slate-50 disabled:text-slate-500"
            />
          </div>

          <div>
            <label
              htmlFor="hire-start-date"
              className="block text-xs font-medium text-slate-700"
            >
              Start Date <span className="text-rose-500">*</span>
            </label>
            <input
              id="hire-start-date"
              type="date"
              required
              disabled={!isHr}
              value={form.start_date}
              onChange={(e) => updateField("start_date", e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:bg-slate-50 disabled:text-slate-500"
            />
          </div>

          <div>
            <label
              htmlFor="hire-location"
              className="block text-xs font-medium text-slate-700"
            >
              Location <span className="text-rose-500">*</span>
            </label>
            <input
              id="hire-location"
              type="text"
              required
              disabled={!isHr}
              value={form.location}
              onChange={(e) => updateField("location", e.target.value)}
              placeholder="Bengaluru"
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:bg-slate-50 disabled:text-slate-500"
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              disabled={!isHr || isDuplicateEmail}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {isDuplicateEmail ? (
                <>
                  <AlertTriangle className="h-4 w-4" />
                  Duplicate Email
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Launch Onboarding
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
