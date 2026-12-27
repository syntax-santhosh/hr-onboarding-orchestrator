"use client";

import React from "react";
import { CheckCircle2, FileSpreadsheet, Mail, MessageSquare } from "lucide-react";
import type { IntegrationTarget, WebhookLog } from "../lib/types";

interface WebhookLogsTabProps {
  logs: WebhookLog[];
}

function targetIcon(target: IntegrationTarget) {
  switch (target) {
    case "Google Sheets":
      return <FileSpreadsheet className="h-4 w-4 text-emerald-600" />;
    case "Email Service":
      return <Mail className="h-4 w-4 text-indigo-600" />;
    case "Slack (#new-hires)":
      return <MessageSquare className="h-4 w-4 text-fuchsia-600" />;
  }
}

export function WebhookLogsTab({ logs }: WebhookLogsTabProps) {
  if (logs.length === 0) {
    return (
      <div className="px-6 py-12 text-center text-sm text-slate-500">
        No webhooks dispatched yet. Submit a new hire to inspect simulated HTTP POST payloads.
      </div>
    );
  }

  return (
    <div className="space-y-4 p-4 sm:p-6">
      {logs.map((log) => (
        <div
          key={log.id}
          className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-4 py-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              {targetIcon(log.target)}
              <span className="text-xs font-semibold text-slate-900">
                {log.target}
              </span>
              <span className="rounded bg-slate-200/70 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-700">
                {log.method}
              </span>
              <span className="truncate font-mono text-[11px] text-slate-500">
                {log.endpoint}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                <CheckCircle2 className="h-3 w-3" />
                {log.status_code} OK
              </span>
              <span className="text-[11px] text-slate-400">
                {new Date(log.timestamp).toLocaleString("en-IN", {
                  dateStyle: "short",
                  timeStyle: "medium",
                })}
              </span>
            </div>
          </div>

          <pre className="max-h-56 overflow-auto bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-200">
            {JSON.stringify(log.payload, null, 2)}
          </pre>
        </div>
      ))}
    </div>
  );
}
