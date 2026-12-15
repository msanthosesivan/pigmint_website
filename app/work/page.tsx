import type { Metadata } from "next";
import Page from "@/components/Page";
import { workHtml } from "@/lib/templates";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Work",
  description: "Selected packaging work from pigmint. Not just boxes: problems that got solved, from carry boxes to shelf-ready cartons.",
  alternates: { canonical: "/work" },
};

export default function Route() {
  return <Page page="work" body={workHtml} />;
}
