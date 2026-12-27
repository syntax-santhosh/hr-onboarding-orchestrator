"use client";

import React from "react";
import { CheckCircle2, Clock, ArrowRightLeft, Lock } from "lucide-react";
import type { ItAccessTicket, OnboardingRole } from "../lib/types";

interface ItTicketsTabProps {
  tickets: ItAccessTicket[];
  role: OnboardingRole;
  onToggleTicket: (ticketId: string) => void;
}

export function ItTicketsTab({
  tickets,
  role,
  onToggleTicket,
}: ItTicketsTabProps) {
  const isItAdmin = role === "IT Admin";
  const pending = tickets.filter((t) => t.status === "Pending");
  const provisioned = tickets.filter((t) => t.status === "Provisioned");

  if (tickets.length === 0) {
    return (
      <div className="px-6 py-12 text-center text-sm text-slate-500">
        No IT access tickets generated yet. Submit a new hire to auto-create role-based tickets.
      </div>
    );
  }

  const renderColumn = (
    title: string,
    items: ItAccessTicket[],
    variant: "pending" | "provisioned"
  ) => {
    const isPending = variant === "pending";
    return (
      <div
        className={`rounded-2xl border p-4 ${
          isPending
            ? "border-amber-200/80 bg-gradient-to-b from-amber-50/60 to-white"
            : "border-emerald-200/80 bg-gradient-to-b from-emerald-50/60 to-white"
        }`}
      >
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {isPending ? (
              <div className="rounded-lg bg-amber-100 p-1.5 text-amber-600">
                <Clock className="h-4 w-4" />
              </div>
            ) : (
              <div className="rounded-lg bg-emerald-100 p-1.5 text-emerald-600">
                <CheckCircle2 className="h-4 w-4" />
              </div>
            )}
            <h3 className="text-sm font-bold text-slate-900">{title}</h3>
          </div>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
              isPending
                ? "bg-amber-100 text-amber-800"
                : "bg-emerald-100 text-emerald-800"
            }`}
          >
            {items.length}
          </span>
        </div>

        {items.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 bg-white/80 py-8 text-center text-xs text-slate-400">
            No {title.toLowerCase()} tickets
          </div>
        ) : (
          <div className="space-y-2.5">
            {items.map((tkt) => (
              <div
                key={tkt.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-2xs transition hover:border-violet-200"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-slate-900">
                      {tkt.system_name}
                    </span>
                    <span className="rounded-full bg-violet-50 px-2 py-0.5 text-[10px] font-semibold text-violet-700">
                      {tkt.department}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-slate-600">
                    {tkt.hire_name} • {tkt.role_title}
                  </p>
                </div>

                {isItAdmin ? (
                  <button
                    type="button"
                    onClick={() => onToggleTicket(tkt.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                      isPending
                        ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-xs hover:from-emerald-600 hover:to-teal-700"
                        : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <ArrowRightLeft className="h-3.5 w-3.5" />
                    {isPending ? "Mark Provisioned" : "Reopen"}
                  </button>
                ) : (
                  <span
                    title="Switch to IT Admin to provision tickets"
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                      isPending
                        ? "bg-amber-100/80 text-amber-800"
                        : "bg-emerald-100/80 text-emerald-800"
                    }`}
                  >
                    <Lock className="h-3 w-3 opacity-70" />
                    {tkt.status}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="p-4 sm:p-6">
      {!isItAdmin && (
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-600">
          <Lock className="h-3.5 w-3.5 text-slate-500" />
          Read-only view: Switch to <strong>IT Admin</strong> in the top bar to provision tickets.
        </div>
      )}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {renderColumn("Pending", pending, "pending")}
        {renderColumn("Provisioned", provisioned, "provisioned")}
      </div>
    </div>
  );
}
