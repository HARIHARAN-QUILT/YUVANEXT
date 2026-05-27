import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";

/** Royalty-free: Unsplash — AI / software development workspace */
const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=2400&q=85";

export interface AiFullStackHeroProps {
  className?: string;
  onGetStarted?: () => void;
  onExploreCourses?: () => void;
  compact?: boolean;
}

export function AiFullStackHero({
  className,
  onGetStarted,
  onExploreCourses,
  compact = false,
}: AiFullStackHeroProps) {
  return (
    <section
      className={cn(
        "relative w-full overflow-hidden rounded-2xl shadow-elevated ring-1 ring-border/40 sm:rounded-3xl",
        "animate-in fade-in slide-in-from-bottom-4 duration-700",
        className,
      )}
      aria-label="AI First Full Stack Development"
    >
      {/* Background image */}
      <div className="absolute inset-0" aria-hidden>
        <img
          src={HERO_IMAGE_URL}
          alt=""
          className="h-full w-full object-cover object-center scale-105 transition-transform duration-[8000ms] ease-out hover:scale-110"
          loading="eager"
          fetchPriority="high"
        />
        {/* Multi-layer gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/80 to-primary/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-900/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.35),transparent_55%)]" />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(0 0% 100% / 0.5) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 100% / 0.5) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      {/* Decorative blurs */}
      <div
        className="pointer-events-none absolute -right-20 top-1/4 h-64 w-64 rounded-full bg-primary/30 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-accent/20 blur-3xl"
        aria-hidden
      />

      {/* Content */}
      <div
        className={cn(
          "relative flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-12 lg:px-12",
          compact
            ? "min-h-[280px] sm:min-h-[300px]"
            : "min-h-[min(88vw,420px)] py-14 sm:min-h-[440px] sm:py-16 lg:min-h-[500px] lg:py-20",
        )}
      >
        <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/90 backdrop-blur-md transition-colors hover:bg-white/15">
          <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
          <span className="text-white">AI · Full Stack · Modern Web</span>
        </div>

        <h1 className="max-w-4xl text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[3.25rem]">
          AI First Full Stack Development
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg md:text-xl">
          Build intelligent modern web applications with AI-powered development
          workflows
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <Button
            size="lg"
            className="group h-12 gap-2 rounded-xl bg-white px-8 text-base font-semibold text-slate-900 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/95 hover:shadow-xl active:scale-[0.98]"
            onClick={onGetStarted}
          >
            Get Started
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="group h-12 gap-2 rounded-xl border-white/30 bg-white/10 px-8 text-base font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/20 active:scale-[0.98]"
            onClick={onExploreCourses}
          >
            <BookOpen className="h-4 w-4" />
            Explore Courses
          </Button>
        </div>

        {/* Trust strip */}
        <div className="mt-10 flex flex-wrap gap-6 border-t border-white/10 pt-8 text-sm text-white/60">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            AI-assisted learning paths
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Full stack project workflows
          </span>
          <span className="hidden items-center gap-2 sm:flex">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Industry-ready skills
          </span>
        </div>
      </div>
    </section>
  );
}

export default AiFullStackHero;
