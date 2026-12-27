"use client";

import React, { useState } from "react";
import { X, RotateCcw, Save, Braces } from "lucide-react";
import type { Department, ProvisioningRule } from "../lib/types";
import { DEFAULT_PROVISIONING_RULES } from "../lib/provisioning-rules";

interface RulesModalProps {
  isOpen: boolean;
  rules: Record<Department, ProvisioningRule>;
  onClose: () => void;
  onSave: (nextRules: Record<Department, ProvisioningRule>) => void;
}

export function RulesModal({
  isOpen,
  rules,
  onClose,
  onSave,
}: RulesModalProps) {
  const [jsonText, setJsonText] = useState(() => JSON.stringify(rules, null, 2));
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSave = () => {
    try {
      const parsed = JSON.parse(jsonText) as Record<Department, ProvisioningRule>;
      const requiredDepts: Department[] = [
        "Engineering",
        "Finance",
        "Sales",
        "HR / Ops",
      ];
      for (const dept of requiredDepts) {
        if (
          !parsed[dept] ||
          !Array.isArray(parsed[dept].systems) ||
          !Array.isArray(parsed[dept].hr_tasks)
        ) {
          setError(
            `Invalid schema: "${dept}" must include "systems" and "hr_tasks" arrays.`
          );
          return;
        }
      }
      onSave(parsed);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid JSON syntax.");
    }
  };

  const handleReset = () => {
    setJsonText(JSON.stringify(DEFAULT_PROVISIONING_RULES, null, 2));
    setError("");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-violet-100 bg-gradient-to-r from-violet-50/60 via-white to-teal-50/60 px-6 py-4 rounded-t-2xl">
          <div className="flex items-center gap-2.5">
            <div className="rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 p-2 text-white shadow-xs">
              <Braces className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Deterministic Provisioning Rules Engine
              </h2>
              <p className="text-xs text-slate-600">
                Inspect or customize department-to-IT-system and HR task templates
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <textarea
            value={jsonText}
            onChange={(e) => {
              setJsonText(e.target.value);
              if (error) setError("");
            }}
            spellCheck={false}
            rows={18}
            className="w-full rounded-xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-emerald-300 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          {error && (
            <p className="mt-2 text-xs font-medium text-rose-600">{error}</p>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 px-6 py-4">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset to Defaults
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:from-violet-700 hover:to-fuchsia-700"
            >
              <Save className="h-3.5 w-3.5" />
              Save Rules
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
