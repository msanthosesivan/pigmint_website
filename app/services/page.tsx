import type { Metadata } from "next";
import Page from "@/components/Page";
import { servicesHtml } from "@/lib/templates";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Services",
  description: "Two ways to work with pigmint: Design only, with print-ready dielines for your own vendor, or Design + Manufacture, end to end to your door.",
  alternates: { canonical: "/services" },
};

export default function Route() {
  return <Page page="services" body={servicesHtml} />;
}
