import type { Metadata } from "next";
import Page from "@/components/Page";
import { makeHtml } from "@/lib/templates";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "What we make",
  description: "Six things a pack can do for your business. Folding cartons, rigid boxes, pouches, paper bags, corrugated boxes and more, sorted by the job they do.",
  alternates: { canonical: "/what-we-make" },
};

export default function Route() {
  return <Page page="what-we-make" body={makeHtml} />;
}
