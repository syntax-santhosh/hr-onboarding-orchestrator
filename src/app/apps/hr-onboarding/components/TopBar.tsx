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
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
              Automated Employee Onboarding Orchestrator
            </h1>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
              <Shield className="h-3.5 w-3.5 text-indigo-600" />
              RBAC Enforced
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Single intake to Day-1 welcome email, role-based IT tickets &amp; integration webhooks
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Role Switcher Toggle */}
          <div
            className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5"
            role="group"
            aria-label="Role Switcher"
          >
            <button
              type="button"
              onClick={() => onRoleChange("HR Specialist")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                role === "HR Specialist"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              HR Specialist
            </button>
            <button
              type="button"
              onClick={() => onRoleChange("IT Admin")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                role === "IT Admin"
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Laptop className="h-3.5 w-3.5" />
              IT Admin
            </button>
          </div>

          <button
            type="button"
            onClick={onLoadSampleHire}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs transition hover:bg-slate-50"
          >
            <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
            <UserPlus className="h-3.5 w-3.5 text-indigo-600 hidden sm:inline" />
            Load Sample Hire
          </button>

          <button
            type="button"
            onClick={onOpenRulesModal}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white shadow-xs transition hover:bg-slate-800"
          >
            <Braces className="h-3.5 w-3.5" />
            Provisioning Rules JSON
          </button>
        </div>
      </div>
    </header>
  );
}
