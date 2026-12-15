import Motion from "./Motion";
import { getContent, type Content } from "@/lib/content";
import { shellTop, shellBottom } from "@/lib/templates";

/** Renders one public page on the server: shared nav and footer around the page's own HTML. */
export default async function Page({ page, body }: { page: string; body: (c: Content) => string }) {
  const c = await getContent();
  const html = shellTop(c, page) + body(c) + shellBottom(c);
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <Motion page={page} />
    </>
  );
}
