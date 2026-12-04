import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell, pageHead, breadcrumb, Eyebrow } from "@/components/site/shared";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileSpreadsheet, ShieldCheck, Handshake } from "lucide-react";
import teamDrawing from "@/assets/practice-team-drawing.jpg";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () => ({
    ...pageHead("/about", "About PracticeMD — Bespoke dashboards for UK primary care", "PracticeMD builds bespoke dashboards around the reports UK GP practices, PCNs and federations already run. No live system connection, no plugins."),
    scripts: [breadcrumb("/about", "About")],
  }),
  component: AboutPage,
});

const values = [
  { title: "Built around you", text: "Every dashboard starts with your own reports and priorities, not a fixed template.", tint: "bg-sage text-sage-foreground", Icon: FileSpreadsheet },
  { title: "You stay in control", text: "No live connection to your clinical system and no plugins. You choose which reports to share, and data protection is agreed before any real data is used.", tint: "bg-sky text-sky-foreground", Icon: ShieldCheck },
  { title: "Real people, ongoing support", text: "We stay with you after launch and change your dashboard as your practice's needs change.", tint: "bg-peach text-peach-foreground", Icon: Handshake },
];

function AboutPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-7xl 2xl:max-w-[90rem] px-6 py-12 lg:px-10 md:py-20">
        <div className="min-w-0">
          <Eyebrow>About PracticeMD</Eyebrow>
          <h1 className="max-w-3xl font-display text-4xl leading-tight text-primary md:text-5xl">Your reports.<br /><em>A clearer</em> picture.</h1>
        </div>
        <div className="mt-8 grid items-center gap-8 md:grid-cols-2">
        <div data-reveal className="reveal min-w-0">
          <p className="mt-6 text-lg text-muted-foreground">Practice managers and GP partners spend too many evenings wrestling spreadsheets before partner meetings. PracticeMD exists to give that time back.</p>
          <p className="mt-4 text-muted-foreground">We build bespoke dashboards for UK GP practices, PCNs and federations, based on the reports you already run, such as exports from EMIS Web or SystmOne. You get a calm, visual view of appointments, targets, staffing and income, without months of IT set-up.</p>
          <Button asChild variant="brand" className="mt-6 min-h-12 px-6"><Link to="/contact">Meet your next dashboard <ArrowRight /></Link></Button>
        </div>
        <img src={teamDrawing} alt="Hand-drawn illustration of a practice team reviewing a dashboard together" className="w-full rounded-lg" loading="eager" width={1536} height={1024} />
        </div>
      </section>

      <section className="border-y border-border bg-secondary py-12 md:py-16">
        <div className="mx-auto max-w-7xl 2xl:max-w-[90rem] px-6 lg:px-10">
          <Eyebrow dot="bg-rose">What we believe</Eyebrow>
          <h2 className="font-display text-3xl text-primary md:text-4xl">How we work with practices</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} data-reveal className="reveal border-t border-border pt-6">
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-full ${v.tint}`}><v.Icon className="h-5 w-5" /></span>
                <h3 className="mt-4 text-xl font-semibold text-primary">{v.title}</h3>
                <p className="mt-3 text-foreground/80">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-12 md:py-20 lg:px-10">
        <Eyebrow dot="bg-navy">Our story</Eyebrow>
        <h2 className="font-display text-3xl text-primary md:text-4xl">From RotaCare UK to PracticeMD</h2>
        <p className="mt-6 text-muted-foreground">PracticeMD was formerly known as RotaCare UK. We've grown from rotas into dashboards that cover the whole practice, from appointments and QOF to finance and CQC readiness.</p>
        <p className="mt-4 font-medium text-primary">Founded by Yesh Jitesh</p>
        <p className="mt-2 text-sm"><a href="https://www.linkedin.com/company/rotacare-uk/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:text-accent">Follow PracticeMD on LinkedIn</a></p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="brand" className="min-h-12 px-6"><Link to="/contact">Let's talk about your practice</Link></Button>
          <Button asChild variant="pill" className="min-h-12 px-6"><Link to="/demos">Explore the demos <ArrowRight /></Link></Button>
        </div>
      </section>
    </SiteShell>
  );
}
