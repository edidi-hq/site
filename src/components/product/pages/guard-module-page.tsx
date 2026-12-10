"use client";

import { Copy, Landmark, Split, ListChecks } from "lucide-react";
import { ProductModuleLayout, type ModuleConfig, type ModulePageData } from "@/components/product/module-layout";
import { GuardPreview } from "@/components/product/previews/guard-preview";
import { moduleShortName } from "@/lib/brand";

const INTEGRITY = moduleShortName("guard");

const config: ModuleConfig = {
  moduleKey: "guard",
  headline: "Catch the bad payment before the money moves.",
  description:
    `${INTEGRITY} checks every payment and purchase order as it's submitted and flags the patterns that drain finance teams — duplicate payments, supplier bank-account switches, and amounts split to slip under an approval limit — so a reviewer sees the risk before it's approved, not after the money is gone.`,
  previewPath: `${INTEGRITY.toLowerCase()} / flags`,
  preview: <GuardPreview />,

  pillars: [
    {
      icon: Copy,
      title: "Duplicate payment & invoice detection",
      body:
        "The same payee, amount, and invoice paid twice is flagged the moment it's submitted — on both payment vouchers and purchase orders — before it ever reaches an approver.",
    },
    {
      icon: Landmark,
      title: "Supplier bank-account-change alerts",
      body:
        `When a supplier's account details change, ${INTEGRITY} raises a flag recording who changed them and when. The classic "switch the account the day before payday" trick, put in front of a reviewer instead of missed.`,
    },
    {
      icon: Split,
      title: "Threshold-gaming detection",
      body:
        "A large cost broken into several smaller vouchers to dodge an approval limit is surfaced as structuring — so splitting to stay under the MD's ceiling stops working.",
    },
    {
      icon: ListChecks,
      title: "A review-and-resolve queue",
      body:
        `Every flag lands in a ${INTEGRITY} inbox where a reviewer clears it or escalates it — and each action is written to the tamper-evident audit trail. Detection, review, and resolution in one loop.`,
    },
  ],

  useCases: [
    {
      title: "Flag the account swap before payday",
      body:
        `A supplier's bank account is changed days before a large payment. ${INTEGRITY} flags the change for review before the voucher is approved — the money doesn't leave to the wrong account first.`,
    },
    {
      title: "Answer \"who changed this?\" with certainty",
      body:
        "When a duplicate or a suspicious change surfaces, the flag carries the document, the actor, and the timing — no Slack archaeology, no guesswork for the finance lead or internal audit.",
    },
    {
      title: "Give the risk committee a real control",
      body:
        "Every flag raised, cleared, or escalated is on the audit trail. The board's risk committee sees a working control, not a policy document nobody enforces.",
    },
  ],

  relatedModules: [
    { moduleKey: "pay", desc: `${INTEGRITY} checks every payment voucher as it enters the approval chain` },
    { moduleKey: "procure", desc: "Purchase orders and invoices are screened for duplicates too" },
    { moduleKey: "audit", desc: "Every flag raised or resolved is written to the tamper-evident trail" },
  ],
};

export function GuardModulePage(data: ModulePageData) {
  return <ProductModuleLayout config={config} {...data} />;
}
