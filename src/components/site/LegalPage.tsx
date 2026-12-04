import { Children, cloneElement, isValidElement, type ReactNode } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eyebrow, SiteShell } from "@/components/site/shared";

export const LEGAL_UPDATED = "27 November 2026";
export const CONTACT_EMAIL = "hello@practicemd.uk";

export function LegalPage({ eyebrow, title, intro, image, imageAlt, children }: { eyebrow: string; title: string; intro: string; image?: string; imageAlt?: string; children: ReactNode }) {
  const sections = Children.toArray(children).map((child, i) => {
    if (!isValidElement<{ children?: ReactNode; id?: string; className?: string }>(child)) return { content: child, id: `policy-${i + 1}`, heading: "" };
    const heading = Children.toArray(child.props.children).find((item) => isValidElement(item) && item.type === "h2");
    const label = isValidElement<{ children?: ReactNode }>(heading) ? heading.props.children : "";
    const id = `policy-${i + 1}`;
    return { content: cloneElement(child, { id, className: "scroll-mt-28 border-b border-border pb-8 last:border-0" }), id, heading: typeof label === "string" ? label : "" };
  });
  return (
    <SiteShell>
      <article>
      <header className="border-b border-border bg-secondary/60">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 md:py-16 2xl:max-w-[90rem]">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="max-w-3xl font-display text-4xl leading-tight text-primary md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
        <p className="mt-5 font-mono text-xs text-muted-foreground">Last updated: {LEGAL_UPDATED}</p>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:px-10 md:py-16 2xl:max-w-[90rem]">
        <aside className="min-w-0">
          <div className="lg:sticky lg:top-28">
            <p className="mb-3 font-mono text-xs uppercase text-primary">On this page</p>
            <nav aria-label={`${title} contents`} className="max-h-[45vh] space-y-1 overflow-y-auto border-l border-border">
              {sections.filter((s) => s.heading).map((s) => <a key={s.id} href={`#${s.id}`} className="flex min-h-11 items-center border-l-2 border-transparent px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-accent hover:text-primary focus-visible:outline-2 focus-visible:outline-ring">{s.heading}</a>)}
            </nav>
            {image && <img src={image} alt={imageAlt ?? ""} width={1024} height={768} loading="lazy" className="mt-6 hidden w-full rounded-lg lg:block" />}
            <Button asChild variant="link" className="mt-4 h-auto min-h-11 justify-start whitespace-normal px-0 text-primary"><a href={`mailto:${CONTACT_EMAIL}`}><Mail />Ask us a question <ArrowUpRight /></a></Button>
          </div>
        </aside>
        <div className="max-w-3xl min-w-0 space-y-8 text-base leading-relaxed text-foreground [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:leading-snug [&_h2]:text-primary [&_li]:mt-2 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mt-3 [&_ol]:list-decimal [&_ol]:pl-6">
          {sections.map((s) => s.content)}
        </div>
      </div>
      </article>
    </SiteShell>
  );
}

export function legalSchema(path: string, name: string, description: string) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name,
      description,
      url: `https://practicemd.uk${path}`,
      inLanguage: "en-GB",
      dateModified: "2026-11-27",
      isPartOf: { "@type": "WebSite", name: "PracticeMD", url: "https://practicemd.uk/" },
      publisher: { "@type": "Organization", name: "PracticeMD", alternateName: "RotaCare UK", url: "https://practicemd.uk/", sameAs: ["https://rotacare.uk", "https://www.linkedin.com/company/rotacare-uk/"] },
    }),
  };
}
