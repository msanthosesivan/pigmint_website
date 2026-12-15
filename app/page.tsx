import type { Metadata } from "next";
import Page from "@/components/Page";
import { homeHtml } from "@/lib/templates";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: { absolute: "pigmint | Packaging, solved by design." },
  description: "pigmint is a packaging studio and a unit of Jothi Calendar. We find what's wrong with your pack, then fix it, on screen and on the shelf.",
  alternates: { canonical: "/" },
};

export default function Route() {
  return <Page page="home" body={homeHtml} />;
}
