"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Copy,
  Check,
  Mail,
  CheckSquare,
  Square,
  MapPin,
  Calendar,
} from "lucide-react";
import type {
  HireRecord,
  ItAccessTicket,
  OnboardingRole,
} from "../lib/types";

interface OnboardingTrackerTabProps {
  hires: HireRecord[];
  tickets: ItAccessTicket[];
  role: OnboardingRole;
  onToggleHrTask: (hireId: string, taskId: string) => void;
}

export function OnboardingTrackerTab({
  hires,
  tickets,
  role,
  onToggleHrTask,
}: OnboardingTrackerTabProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    hires[0]?.id ?? null
  );
  const [copiedHireId, setCopiedHireId] = useState<string | null>(null);

  const isHr = role === "HR Specialist";

  const handleCopyEmail = async (hire: HireRecord) => {
    const fullText = `Subject: ${hire.welcome_email_subject}\n\n${hire.welcome_email_body}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedHireId(hire.id);
      setTimeout(() => setCopiedHireId(null), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  if (hires.length === 0) {
    return (
      <div className="px-6 py-12 text-center text-sm text-slate-500">
        No onboarding runs yet. Fill out the intake form above or click{" "}
        <strong>Load Sample Hire</strong> to test the workflow.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <th className="w-10 px-4 py-3 sm:px-6" />
            <th className="px-4 py-3">New Hire</th>
            <th className="px-4 py-3">Role &amp; Dept</th>
            <th className="px-4 py-3">Start Date &amp; Location</th>
            <th className="px-4 py-3">Manager</th>
            <th className="px-4 py-3 sm:px-6">Onboarding Progress</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {hires.map((hire) => {
            const isExpanded = expandedId === hire.id;
            const hireTickets = tickets.filter((t) => t.hire_id === hire.id);
            const completedHr = hire.hr_tasks.filter((t) => t.completed).length;
            const provisionedIt = hireTickets.filter(
              (t) => t.status === "Provisioned"
            ).length;
            const totalSteps = hire.hr_tasks.length + hireTickets.length;
            const completedSteps = completedHr + provisionedIt;
            const pct =
              totalSteps > 0
                ? Math.round((completedSteps / totalSteps) * 100)
                : 0;

            return (
              <React.Fragment key={hire.id}>
                <tr
                  onClick={() =>
                    setExpandedId(isExpanded ? null : hire.id)
                  }
                  className="cursor-pointer transition hover:bg-slate-50/70"
                >
                  <td className="px-4 py-3.5 text-slate-400 sm:px-6">
                    {isExpanded ? (
                      <ChevronDown className="h-4 w-4 text-slate-700" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xs font-bold text-white shadow-2xs">
                        {hire.full_name
                          .split(/\s+/)
                          .slice(0, 2)
                          .map((p) => p[0]?.toUpperCase() ?? "")
                          .join("")}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900">
                          {hire.full_name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {hire.personal_email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="font-medium text-slate-800">
                      {hire.role_title}
                    </div>
                    <span
                      className={`mt-0.5 inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        hire.department === "Engineering"
                          ? "bg-violet-100 text-violet-700"
                          : hire.department === "Finance"
                            ? "bg-emerald-100 text-emerald-700"
                            : hire.department === "Sales"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-fuchsia-100 text-fuchsia-700"
                      }`}
                    >
                      {hire.department}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-violet-500" />
                      {hire.start_date}
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-teal-500" />
                      {hire.location}
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-slate-700">
                    {hire.hiring_manager}
                  </td>
                  <td className="px-4 py-3.5 sm:px-6">
                    <div className="flex items-center gap-3">
                      <div className="h-2.5 w-28 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full transition-all ${
                            pct === 100
                              ? "bg-gradient-to-r from-emerald-500 to-teal-500"
                              : "bg-gradient-to-r from-violet-500 via-fuchsia-500 to-amber-500"
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-slate-700">
                        {pct}% ({completedSteps}/{totalSteps})
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500">
                      HR: {completedHr}/{hire.hr_tasks.length} • IT:{" "}
                      {provisionedIt}/{hireTickets.length}
                    </p>
                  </td>
                </tr>

                {isExpanded && (
                  <tr className="bg-slate-50/60">
                    <td colSpan={6} className="px-4 py-5 sm:px-8">
                      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                        {/* HR Onboarding Checklist */}
                        <div className="rounded-xl border border-slate-200 bg-white p-4">
                          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                              HR Onboarding Checklist
                            </h3>
                            <span className="text-[11px] text-slate-500">
                              {isHr ? "Click to check off" : "Read-only (HR only)"}
                            </span>
                          </div>
                          <ul className="mt-3 space-y-2">
                            {hire.hr_tasks.map((task) => (
                              <li key={task.id}>
                                <button
                                  type="button"
                                  disabled={!isHr}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onToggleHrTask(hire.id, task.id);
                                  }}
                                  className={`flex w-full items-start gap-2.5 rounded-lg p-2 text-left text-xs transition ${
                                    isHr
                                      ? "hover:bg-slate-50"
                                      : "cursor-default opacity-80"
                                  }`}
                                >
                                  {task.completed ? (
                                    <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                                  ) : (
                                    <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                                  )}
                                  <span
                                    className={
                                      task.completed
                                        ? "text-slate-400 line-through"
                                        : "text-slate-700"
                                    }
                                  >
                                    {task.label}
                                  </span>
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Day-1 Welcome Email Preview */}
                        <div className="rounded-xl border border-slate-200 bg-white p-4">
                          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                            <div className="flex items-center gap-2">
                              <Mail className="h-4 w-4 text-indigo-600" />
                              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                                Day-1 Welcome Email Draft
                              </h3>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                void handleCopyEmail(hire);
                              }}
                              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                            >
                              {copiedHireId === hire.id ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                                  Copied!
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" />
                                  Copy Email
                                </>
                              )}
                            </button>
                          </div>
                          <div className="mt-3 space-y-2 text-xs">
                            <div className="rounded-md bg-slate-50 px-2.5 py-1.5 font-medium text-slate-800">
                              Subject: {hire.welcome_email_subject}
                            </div>
                            <pre className="max-h-52 overflow-y-auto whitespace-pre-wrap rounded-lg border border-slate-100 bg-slate-50/50 p-3 font-sans text-xs leading-relaxed text-slate-700">
                              {hire.welcome_email_body}
                            </pre>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
