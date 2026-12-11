import { Link } from "@tanstack/react-router";
import wembleyParkLogo from "@/assets/wembley-park-logo.png.asset.json";

export function TrustedByStrip() {
  return (
    <section aria-label="Trusted by" className="mt-8 border-y border-border bg-background/95 py-5">
      <p className="text-center font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">Trusted by</p>
      <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-6">
        <div className="min-w-0 text-center">
          <div className="inline-flex rounded-full border border-border bg-white px-5 py-3">
            <img src={wembleyParkLogo.url} alt="Wembley Park Medical Centre" width={900} height={252} loading="lazy" className="h-10 w-auto max-w-full object-contain" />
          </div>
          <p className="mt-2 text-sm font-medium text-foreground">Wembley Park Medical Centre</p>
        </div>
        <Link to="/contact" className="inline-flex min-h-11 items-center rounded-full px-3 text-sm text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">+ Your practice next</Link>
      </div>
    </section>
  );
}