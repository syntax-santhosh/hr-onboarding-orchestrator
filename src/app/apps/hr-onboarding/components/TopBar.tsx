"use client";

import React from "react";
import {
  Users,
  Shield,
  UserPlus,
  Braces,
  Laptop,
  Sparkles,
} from "lucide-react";
import type { OnboardingRole } from "../lib/types";

interface TopBarProps {
  role: OnboardingRole;
  onRoleChange: (role: OnboardingRole) => void;
  onLoadSampleHire: () => void;
  onOpenRulesModal: () => void;
}

export function TopBar({
  role,
  onRoleChange,
  onLoadSampleHire,
  onOpenRulesModal,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-violet-200/70 bg-white/90 backdrop-blur-md">
      <div className="h-1 w-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-teal-400" />
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-600 to-amber-500 text-white shadow-md shadow-violet-500/20">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="flex flex-col gap-0.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="bg-gradient-to-r from-slate-900 via-violet-900 to-fuchsia-800 bg-clip-text text-lg font-bold tracking-tight text-transparent sm:text-xl">
                Automated Employee Onboarding Orchestrator
              </h1>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                <Shield className="h-3 w-3 text-emerald-600" />
                RBAC Enforced
              </span>
            </div>
            <p className="text-xs text-slate-600">
              Single intake to Day-1 welcome email, role-based IT tickets &amp; integration webhooks
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Role Switcher Toggle */}
          <div
            className="inline-flex rounded-xl border border-violet-200/80 bg-violet-50/70 p-1"
            role="group"
            aria-label="Role Switcher"
          >
            <button
              type="button"
              onClick={() => onRoleChange("HR Specialist")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                role === "HR Specialist"
                  ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-sm shadow-violet-500/25"
                  : "text-slate-600 hover:text-violet-900"
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              HR Specialist
            </button>
            <button
              type="button"
              onClick={() => onRoleChange("IT Admin")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                role === "IT Admin"
                  ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-sm shadow-teal-500/25"
                  : "text-slate-600 hover:text-teal-900"
              }`}
            >
              <Laptop className="h-3.5 w-3.5" />
              IT Admin
            </button>
          </div>

          <button
            type="button"
            onClick={onLoadSampleHire}
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 px-3.5 py-2 text-xs font-semibold text-amber-800 shadow-2xs transition hover:border-amber-300 hover:from-amber-100 hover:to-orange-100"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
            <UserPlus className="hidden h-3.5 w-3.5 text-orange-600 sm:inline" />
            Load Sample Hire
          </button>

          <button
            type="button"
            onClick={onOpenRulesModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-violet-950"
          >
            <Braces className="h-3.5 w-3.5 text-teal-400" />
            Provisioning Rules JSON
          </button>
        </div>
      </div>
    </header>
  );
}
