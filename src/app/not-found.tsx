import type { Metadata } from "next";
import Link from "next/link";
import { Home, Wrench, ArrowRight } from "lucide-react";
import { TOOLS } from "@/lib/tools-registry";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested YouTube tool or page could not be found.",
  robots: { index: false, follow: true },
};

const POPULAR_TOOLS = TOOLS.filter((t) => t.popular && !t.comingSoon).slice(0, 6);

export default function NotFound() {
  return (
    <div className="min-h-[75dvh] flex items-center justify-center py-16 px-4 sm:px-6">
      <title>Page Not Found | YT Toolkit Pro</title>
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="space-y-3">
          <p className="font-mono text-sm font-semibold text-primary">404</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md mx-auto">
            The page or tool link you requested could not be found. Try one of our popular creator utilities below or return to the homepage.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-card hover:bg-muted/40 text-sm font-semibold text-foreground transition-colors"
          >
            <Wrench className="w-4 h-4" />
            <span>Browse All 60+ Tools</span>
          </Link>
        </div>

        <div className="pt-6 border-t border-border/60 text-left">
          <h2 className="text-xs font-semibold text-muted-foreground mb-3 text-center">
            Popular Creator Tools
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {POPULAR_TOOLS.map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="flex items-center justify-between p-3 rounded-xl border border-border/80 bg-card hover:border-primary/50 hover:bg-muted/20 transition-colors text-xs font-medium text-foreground"
              >
                <span className="truncate">{tool.name}</span>
                <ArrowRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
