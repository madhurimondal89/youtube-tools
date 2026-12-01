import { BookOpen, CheckCircle2, AlertTriangle, Lightbulb, ArrowRight } from "lucide-react";
import type { Tool } from "@/lib/tools-registry";
import { getToolGuide } from "@/lib/tool-guides";

interface ToolGuideProps {
  tool: Tool;
}

export function ToolGuide({ tool }: ToolGuideProps) {
  const guide = getToolGuide(tool);

  return (
    <article className="rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-8">
      {/* Overview */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-primary shrink-0" />
          <h2 className="text-lg sm:text-xl font-bold text-foreground">
            About {tool.name}
          </h2>
        </div>
        <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
          {guide.overview.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Step-by-step How to Use */}
      <section className="space-y-3 pt-6 border-t border-border/60">
        <h3 className="text-base font-bold text-foreground">
          How to Use {tool.name}
        </h3>
        <ol className="space-y-2.5 text-sm text-muted-foreground">
          {guide.howItWorks.map((step, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-muted text-foreground font-mono text-xs font-semibold shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span className="leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Practical Example */}
      <section className="space-y-3 pt-6 border-t border-border/60">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-primary shrink-0" />
          <h3 className="text-base font-bold text-foreground">
            Example Workflow
          </h3>
        </div>
        <div className="rounded-xl border border-border/70 bg-muted/20 p-4 space-y-2 text-xs sm:text-sm text-muted-foreground">
          <p>
            <strong className="text-foreground">Input:</strong> {guide.exampleWorkflow.input}
          </p>
          <p className="flex items-start gap-1.5">
            <ArrowRight className="w-3.5 h-3.5 text-primary shrink-0 mt-1" />
            <span>
              <strong className="text-foreground">Result:</strong> {guide.exampleWorkflow.output}
            </span>
          </p>
          <p>
            <strong className="text-foreground">Creator Takeaway:</strong> {guide.exampleWorkflow.takeaway}
          </p>
        </div>
      </section>

      {/* Best Practices */}
      <section className="space-y-3 pt-6 border-t border-border/60">
        <h3 className="text-base font-bold text-foreground">
          Best Practices for Better Results
        </h3>
        <ul className="space-y-2.5 text-sm text-muted-foreground">
          {guide.bestPractices.map((tip, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
              <span className="leading-relaxed">{tip}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Who Should Use It */}
      <section className="space-y-3 pt-6 border-t border-border/60">
        <h3 className="text-base font-bold text-foreground">
          Who Uses {tool.shortName}?
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {guide.useCases.map((uc, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl border border-border/70 bg-muted/20 space-y-1.5"
            >
              <h4 className="font-semibold text-sm text-foreground">{uc.title}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">{uc.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="space-y-3 pt-6 border-t border-border/60">
        <h3 className="text-base font-bold text-foreground">
          Common Mistakes to Avoid
        </h3>
        <ul className="space-y-2.5 text-sm text-muted-foreground">
          {guide.mistakesToAvoid.map((mistake, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-1" />
              <span className="leading-relaxed">{mistake}</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
