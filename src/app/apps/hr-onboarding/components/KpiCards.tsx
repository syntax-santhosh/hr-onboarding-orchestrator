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
      iconBg: "bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white shadow-sm shadow-violet-500/25",
      cardStyle: "border-violet-200/80 bg-gradient-to-br from-white to-violet-50/40 hover:border-violet-300",
      accentBar: "bg-gradient-to-r from-violet-500 to-fuchsia-500",
    },
    {
      label: "Pending IT Tickets",
      value: pendingTickets.toString(),
      subtext: "Awaiting IT Admin provisioning",
      icon: Clock,
      iconBg: "bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-sm shadow-amber-500/25",
      cardStyle: "border-amber-200/80 bg-gradient-to-br from-white to-amber-50/40 hover:border-amber-300",
      accentBar: "bg-gradient-to-r from-amber-400 to-orange-500",
    },
    {
      label: "Provisioned Systems",
      value: provisionedSystems.toString(),
      subtext:
        tickets.length > 0
          ? `${Math.round((provisionedSystems / tickets.length) * 100)}% access readiness`
          : "Role-based apps provisioned",
      icon: CheckCircle2,
      iconBg: "bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm shadow-emerald-500/25",
      cardStyle: "border-emerald-200/80 bg-gradient-to-br from-white to-emerald-50/40 hover:border-emerald-300",
      accentBar: "bg-gradient-to-r from-emerald-400 to-teal-500",
    },
    {
      label: "Webhooks Dispatched",
      value: webhooksDispatched.toString(),
      subtext: "Google Sheets, Email & Slack",
      icon: Webhook,
      iconBg: "bg-gradient-to-br from-sky-500 to-cyan-600 text-white shadow-sm shadow-sky-500/25",
      cardStyle: "border-sky-200/80 bg-gradient-to-br from-white to-sky-50/40 hover:border-sky-300",
      accentBar: "bg-gradient-to-r from-sky-400 to-cyan-500",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className={`relative overflow-hidden rounded-2xl border p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${card.cardStyle}`}
          >
            <div className={`absolute inset-x-0 top-0 h-1 ${card.accentBar}`} />
            <div className="flex items-start justify-between pt-1">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {card.label}
                </p>
                <p className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900">
                  {card.value}
                </p>
              </div>
              <div className={`rounded-xl p-2.5 ${card.iconBg}`}>
                <Icon className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-2 text-xs font-medium text-slate-600">{card.subtext}</p>
          </div>
        );
      })}
    </section>
  );
}
