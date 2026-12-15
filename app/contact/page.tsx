import type { Metadata } from "next";
import Page from "@/components/Page";
import { contactHtml } from "@/lib/templates";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Contact",
  description: "Tell pigmint about your pack and what's going wrong. Your message goes straight to our WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function Route() {
  return <Page page="contact" body={contactHtml} />;
}
