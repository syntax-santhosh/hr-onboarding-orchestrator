"use client";

import React from "react";
import { Users, Clock, CheckCircle2, Webhook } from "lucide-react";
import type { HireRecord, ItAccessTicket, WebhookLog } from "../lib/types";

interface KpiCardsProps {
  hires: HireRecord[];
  tickets: ItAccessTicket[];
  webhooks: WebhookLog[];
}

export function KpiCards({ hires, tickets, webhooks }: KpiCardsProps) {
  const activeHires = hires.length;
  const pendingTickets = tickets.filter((t) => t.status === "Pending").length;
  const provisionedSystems = tickets.filter(
    (t) => t.status === "Provisioned"
  ).length;
  const webhooksDispatched = webhooks.length;

  const cards = [
    {
      label: "Active Hires",
      value: activeHires.toString(),
      subtext: "New-hire workflows orchestrated",
      icon: Users,
      iconBg: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Pending IT Tickets",
      value: pendingTickets.toString(),
      subtext: "Awaiting IT Admin provisioning",
      icon: Clock,
      iconBg: "bg-amber-50 text-amber-600",
    },
    {
      label: "Provisioned Systems",
      value: provisionedSystems.toString(),
      subtext:
        tickets.length > 0
          ? `${Math.round((provisionedSystems / tickets.length) * 100)}% access readiness`
          : "Role-based apps provisioned",
      icon: CheckCircle2,
      iconBg: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Webhooks Dispatched",
      value: webhooksDispatched.toString(),
      subtext: "Google Sheets, Email & Slack",
      icon: Webhook,
      iconBg: "bg-slate-100 text-slate-700",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs transition hover:border-slate-300"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500">{card.label}</p>
                <p className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900">
                  {card.value}
                </p>
              </div>
              <div className={`rounded-lg p-2 ${card.iconBg}`}>
                <Icon className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-2 text-xs text-slate-500">{card.subtext}</p>
          </div>
        );
      })}
    </section>
  );
}
