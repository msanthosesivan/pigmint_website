import type { Metadata } from "next";
import Page from "@/components/Page";
import { aboutHtml } from "@/lib/templates";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "About",
  description: "pigmint is a new packaging studio and a unit of Jothi Calendar, with 30+ years of experience behind it.",
  alternates: { canonical: "/about" },
};

export default function Route() {
  return <Page page="about" body={aboutHtml} />;
}
