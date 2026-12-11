"use client";

import { Workflow, Package, FileCheck, Truck, Store, PackageCheck } from "lucide-react";
import {
  ProductModuleLayout,
  type ModuleConfig,
  type ModulePageData,
} from "@/components/product/module-layout";
import { moduleName } from "@/lib/brand";
import { ProcurePreview } from "@/components/product/previews/procure-preview";
import { PURCHASE_ORDER } from "@/components/product/demo-fixtures";


const config: ModuleConfig = {
  moduleKey: "procure",
  headline: "Procurement on record. Supplier to issue.",
  description:
    "Every purchase order submitted, reviewed by the department head, sanctioned by the MD, and issued to the supplier through a single system of record. Line items, vendors, and delivery terms — all structured, all traceable.",
  previewPath: `purchase-orders / ${PURCHASE_ORDER.reference}`,
  preview: <ProcurePreview />,

  pillars: [
    {
      icon: Workflow,
      title: "Role-enforced approval chain",
      body:
        "Staff → HOD → MD. Department heads see only their own POs; the MD sees everything over a configurable amount threshold. Separation of duties baked into the workflow, not bolted on.",
    },
    {
      icon: Package,
      title: "Structured line items + totals",
      body:
        "Each PO captures line items with quantities, unit prices, and per-line totals that reconcile automatically. Edit a line and the total recomputes — no broken spreadsheets, no tally errors.",
    },
    {
      icon: FileCheck,
      title: "Supplier directory with bank + compliance",
      planFeature: "vendorCompliance",
      body:
        "Suppliers are first-class records with RC numbers, account details, and verified bank accounts. Reuse across POs and track spend per supplier.",
    },
    {
      icon: Truck,
      title: "Issue-to-supplier PDF generation",
      body:
        "Approved POs produce a formatted supplier-facing PDF — reference, line items, delivery address, signatures — ready to email to the supplier. No formatting trouble, no inconsistent templates.",
    },
    {
      icon: Store,
      title: "Suppliers can see where their order stands",
      everyPlan: true,
      body:
        "Give a supplier their own login: the purchase orders you have sent them, whether each was accepted or declined, the invoice they submitted, and how far the payment has got. It removes the emails asking whether a PO arrived and when the money is coming.",
    },
    {
      icon: PackageCheck,
      title: "Goods received notes, matched three ways",
      everyPlan: true,
      body:
        "Record what actually arrived against what was ordered, then match the purchase order, the goods received note and the invoice before anything is paid. A quantity or price that does not line up is caught before the money moves, not at month-end.",
    },
  ],

  useCases: [
    {
      title: "Centralise procurement across departments",
      body:
        "Operations, Facilities, Admin, and IT all raise POs through the same engine. Cross-department spend visibility for the MD without forcing departments into unfamiliar tools.",
    },
    {
      title: "One supplier, one record",
      body:
        "Suppliers are shared records keyed by RC number and bank account. Reuse an existing supplier across POs instead of recreating it, so spend rolls up to a single trail per supplier.",
    },
    {
      title: "Month-end procurement reports without the chase",
      body:
        "Spend by department, spend by supplier, top-10 suppliers by ticket — all queryable from the dashboard. Export to CSV in one click for board packs and budget reviews.",
    },
    {
      title: "From PO to invoice to payment — one continuous chain of authority",
      body:
        `A PO sanctioned here becomes the supplier's reference. When the invoice arrives, ${moduleName("pay")} references the same PO number. Full traceability from request to bank instruction.`,
    },
    {
      title: "Code every line the way your ledger does",
      planFeature: "budgetCodes",
      body:
        "Each order line carries your own accounting codes — the account, the cost centre, the project or fund — so spend splits across cost centres the way it was ordered, and a required code is checked before the order is submitted.",
    },
    {
      title: "One supplier record for the whole group",
      planFeature: "multiCompanyGroup",
      body:
        "A group keeps a supplier's name, sector and address once, and each company links its own supplier to it. A change reaches every company, and a block switches the supplier off everywhere — while bank accounts, contacts and history stay with the company that pays.",
    },
  ],

  relatedModules: [
    { moduleKey: "pay", desc: "Turn sanctioned POs into paid invoices on the same rails" },
    { moduleKey: "audit", desc: "Every PO decision, every signature — on the audit trail" },
    { moduleKey: "vault", desc: "Store supplier quotes, receipts, and delivery notes alongside each PO" },
  ],
};

export function ProcureModulePage(data: ModulePageData) {
  return <ProductModuleLayout config={config} {...data} />;
}
