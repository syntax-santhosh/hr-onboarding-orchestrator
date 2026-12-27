"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  Laptop,
  Webhook,
  X,
} from "lucide-react";
import { TopBar } from "./components/TopBar";
import { KpiCards } from "./components/KpiCards";
import { IntakeForm } from "./components/IntakeForm";
import { RulesModal } from "./components/RulesModal";
import { OnboardingTrackerTab } from "./components/OnboardingTrackerTab";
import { ItTicketsTab } from "./components/ItTicketsTab";
import { WebhookLogsTab } from "./components/WebhookLogsTab";
import {
  DEFAULT_PROVISIONING_RULES,
  SAMPLE_HIRES,
  orchestrateNewHire,
} from "./lib/provisioning-rules";
import type {
  Department,
  HireRecord,
  ItAccessTicket,
  NewHireInput,
  OnboardingRole,
  ProvisioningRule,
  WebhookLog,
} from "./lib/types";

const STORAGE_KEY = "hr_onboarding_orchestrator_v1";

type DashboardTab = "tracker" | "tickets" | "webhooks";

interface PersistedOnboardingState {
  role: OnboardingRole;
  hires: HireRecord[];
  tickets: ItAccessTicket[];
  webhooks: WebhookLog[];
  rules: Record<Department, ProvisioningRule>;
}

interface ToastState {
  id: number;
  type: "success" | "error";
  message: string;
}

const EMPTY_FORM: NewHireInput = {
  full_name: "",
  personal_email: "",
  role_title: "",
  department: "Engineering",
  hiring_manager: "",
  start_date: "2027-01-05",
  location: "Bengaluru",
};

export default function HrOnboardingPage() {
  const [role, setRole] = useState<OnboardingRole>("HR Specialist");
  const [hires, setHires] = useState<HireRecord[]>([]);
  const [tickets, setTickets] = useState<ItAccessTicket[]>([]);
  const [webhooks, setWebhooks] = useState<WebhookLog[]>([]);
  const [rules, setRules] = useState<Record<Department, ProvisioningRule>>(
    DEFAULT_PROVISIONING_RULES
  );

  const [form, setForm] = useState<NewHireInput>(EMPTY_FORM);
  const [sampleCursor, setSampleCursor] = useState(0);
  const [activeTab, setActiveTab] = useState<DashboardTab>("tracker");
  const [isRulesOpen, setIsRulesOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const showToast = useCallback((type: "success" | "error", message: string) => {
    setToast({ id: Date.now(), type, message });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4500);
    return () => clearTimeout(timer);
  }, [toast]);

  // Hydrate from localStorage on mount
  useEffect(() => {
    queueMicrotask(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<PersistedOnboardingState>;
          if (parsed.role) setRole(parsed.role);
          if (Array.isArray(parsed.hires)) setHires(parsed.hires);
          if (Array.isArray(parsed.tickets)) setTickets(parsed.tickets);
          if (Array.isArray(parsed.webhooks)) setWebhooks(parsed.webhooks);
          if (parsed.rules) setRules(parsed.rules);
        }
      } catch {
        // Ignore corrupted localStorage
      } finally {
        setHydrated(true);
      }
    });
  }, []);

  // Persist to localStorage
  useEffect(() => {
    if (!hydrated) return;
    const payload: PersistedOnboardingState = {
      role,
      hires,
      tickets,
      webhooks,
      rules,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [hydrated, role, hires, tickets, webhooks, rules]);

  const isDuplicateEmail = useMemo(() => {
    const candidate = form.personal_email.trim().toLowerCase();
    if (!candidate) return false;
    return hires.some(
      (h) => h.personal_email.trim().toLowerCase() === candidate
    );
  }, [form.personal_email, hires]);

  const handleLoadSampleHire = () => {
    const nextSample = SAMPLE_HIRES[sampleCursor % SAMPLE_HIRES.length];
    setForm(nextSample);
    setSampleCursor((prev) => prev + 1);
    showToast(
      "success",
      `Pre-filled intake form for ${nextSample.full_name} (${nextSample.department}).`
    );
  };

  const handleSubmitHire = (e: React.FormEvent) => {
    e.preventDefault();
    if (role !== "HR Specialist") {
      showToast("error", "Only HR Specialists can submit new-hire workflows.");
      return;
    }

    const trimmedEmail = form.personal_email.trim();
    if (!form.full_name.trim() || !trimmedEmail || !form.role_title.trim()) {
      showToast("error", "Please fill in all required new-hire fields.");
      return;
    }

    if (isDuplicateEmail) {
      showToast(
        "error",
        `Duplicate onboarding blocked for ${trimmedEmail}.`
      );
      return;
    }

    const { hire, tickets: newTickets, webhooks: newWebhooks } =
      orchestrateNewHire(
        {
          ...form,
          full_name: form.full_name.trim(),
          personal_email: trimmedEmail,
          role_title: form.role_title.trim(),
          hiring_manager: form.hiring_manager.trim(),
          location: form.location.trim() || "Bengaluru",
        },
        rules
      );

    setHires((prev) => [hire, ...prev]);
    setTickets((prev) => [...newTickets, ...prev]);
    setWebhooks((prev) => [...newWebhooks, ...prev]);
    setForm(EMPTY_FORM);

    showToast(
      "success",
      `Onboarding launched for ${hire.full_name}: ${newTickets.length} IT tickets & 3 webhooks dispatched.`
    );
  };

  const handleToggleHrTask = (hireId: string, taskId: string) => {
    if (role !== "HR Specialist") return;
    setHires((prev) =>
      prev.map((hire) =>
        hire.id !== hireId
          ? hire
          : {
              ...hire,
              hr_tasks: hire.hr_tasks.map((task) =>
                task.id === taskId
                  ? { ...task, completed: !task.completed }
                  : task
              ),
            }
      )
    );
  };

  const handleToggleTicket = (ticketId: string) => {
    if (role !== "IT Admin") {
      showToast("error", "Only IT Admins can provision IT access tickets.");
      return;
    }
    setTickets((prev) =>
      prev.map((tkt) => {
        if (tkt.id !== ticketId) return tkt;
        const nextStatus =
          tkt.status === "Pending" ? "Provisioned" : "Pending";
        return {
          ...tkt,
          status: nextStatus,
          provisioned_at:
            nextStatus === "Provisioned" ? new Date().toISOString() : null,
        };
      })
    );
  };

  const tabs: Array<{
    id: DashboardTab;
    label: string;
    count: number;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      id: "tracker",
      label: "Onboarding Tracker",
      count: hires.length,
      icon: ClipboardList,
    },
    {
      id: "tickets",
      label: "IT Access Tickets",
      count: tickets.length,
      icon: Laptop,
    },
    {
      id: "webhooks",
      label: "Integration & Webhook Logs",
      count: webhooks.length,
      icon: Webhook,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50/80 via-white to-teal-50/70 text-slate-900">
      <TopBar
        role={role}
        onRoleChange={setRole}
        onLoadSampleHire={handleLoadSampleHire}
        onOpenRulesModal={() => setIsRulesOpen(true)}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-md">
          <div
            className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs font-semibold shadow-lg ${
              toast.type === "error"
                ? "border-rose-200 bg-rose-50 text-rose-800"
                : "border-emerald-200 bg-emerald-50 text-emerald-800"
            }`}
          >
            {toast.type === "error" ? (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            )}
            <span className="flex-1">{toast.message}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="rounded p-0.5 hover:bg-black/5"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <KpiCards hires={hires} tickets={tickets} webhooks={webhooks} />

        <IntakeForm
          form={form}
          onChange={setForm}
          onSubmit={handleSubmitHire}
          role={role}
          isDuplicateEmail={isDuplicateEmail}
          rules={rules}
        />

        {/* Tabbed Dashboard */}
        <section className="overflow-hidden rounded-2xl border border-violet-200/80 bg-white/95 shadow-sm shadow-violet-500/5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-violet-100 bg-gradient-to-r from-violet-50/50 via-white to-teal-50/50 px-4 py-3 sm:px-6">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                      isActive
                        ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-sm shadow-violet-500/25"
                        : "text-slate-600 hover:bg-violet-50 hover:text-violet-900"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                        isActive
                          ? "bg-white/25 text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600">
              Active Role:
              <strong
                className={`font-semibold ${
                  role === "HR Specialist" ? "text-violet-700" : "text-teal-700"
                }`}
              >
                {role}
              </strong>
            </span>
          </div>

          {activeTab === "tracker" && (
            <OnboardingTrackerTab
              hires={hires}
              tickets={tickets}
              role={role}
              onToggleHrTask={handleToggleHrTask}
            />
          )}

          {activeTab === "tickets" && (
            <ItTicketsTab
              tickets={tickets}
              role={role}
              onToggleTicket={handleToggleTicket}
            />
          )}

          {activeTab === "webhooks" && <WebhookLogsTab logs={webhooks} />}
        </section>
      </main>

      <RulesModal
        key={isRulesOpen ? "rules-open" : "rules-closed"}
        isOpen={isRulesOpen}
        rules={rules}
        onClose={() => setIsRulesOpen(false)}
        onSave={(nextRules) => {
          setRules(nextRules);
          showToast("success", "Provisioning rules updated.");
        }}
      />
    </div>
  );
}
