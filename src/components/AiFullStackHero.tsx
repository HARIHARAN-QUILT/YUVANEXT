import { useState, useEffect, useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight, BookOpen, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";

const SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=2400&q=85",
    badge: "AI · Full Stack · Modern Web",
    title: "AI First Full Stack Development",
    description: "Build intelligent modern web applications with AI-powered development workflows",
    accent: "from-slate-950/95 via-slate-900/80 to-primary/40",
    tags: [
      { color: "bg-emerald-400", label: "AI-assisted learning paths" },
      { color: "bg-primary", label: "Full stack project workflows" },
      { color: "bg-accent", label: "Industry-ready skills" },
    ],
  },
  {
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=2400&q=85",
    badge: "Data · Analytics · ML",
    title: "Data Science & Machine Learning",
    description: "Master data pipelines, model training, and deploying AI systems at production scale",
    accent: "from-slate-950/95 via-blue-900/70 to-blue-600/40",
    tags: [
      { color: "bg-blue-400", label: "Hands-on ML projects" },
      { color: "bg-cyan-400", label: "Real-world datasets" },
      { color: "bg-indigo-400", label: "MLOps & deployment" },
    ],
  },
  {
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=2400&q=85",
    badge: "Cloud · DevOps · Security",
    title: "Cloud & DevOps Engineering",
    description: "Architect scalable infrastructure, automate deployments, and secure modern cloud systems",
    accent: "from-slate-950/95 via-violet-900/70 to-violet-600/40",
    tags: [
      { color: "bg-violet-400", label: "AWS · GCP · Azure" },
      { color: "bg-pink-400", label: "CI/CD pipelines" },
      { color: "bg-rose-400", label: "Security best practices" },
    ],
  },
];

const AUTO_INTERVAL = 5000;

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
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const currentRef = useRef(0);

  const goTo = useCallback((index: number) => {
    currentRef.current = index;
    setCurrent(index);
  }, []);

  const prev = () => goTo((currentRef.current - 1 + SLIDES.length) % SLIDES.length);
  const next = () => goTo((currentRef.current + 1) % SLIDES.length);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      const nextIndex = (currentRef.current + 1) % SLIDES.length;
      currentRef.current = nextIndex;
      setCurrent(nextIndex);
    }, AUTO_INTERVAL);
    return () => clearInterval(id);
  }, [paused]);

  const slide = SLIDES[current];

  return (
    <section
      className={cn(
        "relative w-full overflow-hidden rounded-2xl shadow-elevated ring-1 ring-border/40 sm:rounded-3xl",
        className,
      )}
      aria-label="Course highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Sliding track — all slides in a row, translateX moves between them */}
      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {SLIDES.map((s, i) => (
          <div
            key={i}
            className="relative min-w-full"
            aria-hidden={i !== current}
          >
            {/* Background image */}
            <img
              src={s.image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-center scale-105"
              loading={i === 0 ? "eager" : "lazy"}
            />
            {/* Gradients */}
            <div className={cn("absolute inset-0 bg-gradient-to-r", s.accent)} />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-900/30" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.35),transparent_55%)]" />
            {/* Grid texture */}
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(hsl(0 0% 100% / 0.5) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 100% / 0.5) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />

            {/* Decorative blurs */}
            <div className="pointer-events-none absolute -right-20 top-1/4 h-64 w-64 rounded-full bg-primary/30 blur-3xl" aria-hidden />
            <div className="pointer-events-none absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-accent/20 blur-3xl" aria-hidden />

            {/* Slide content */}
            <div
              className={cn(
                "relative z-10 flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-12 lg:px-12",
                compact
                  ? "min-h-[280px] sm:min-h-[300px]"
                  : "min-h-[min(88vw,420px)] py-14 sm:min-h-[440px] sm:py-16 lg:min-h-[500px] lg:py-20",
              )}
            >
              <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/90 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
                <span className="text-white">{s.badge}</span>
              </div>

              <h1 className="max-w-4xl text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[3.25rem]">
                {s.title}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg md:text-xl">
                {s.description}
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
                {s.tags.map((tag, j) => (
                  <span key={j} className="flex items-center gap-2">
                    <span className={cn("h-2 w-2 rounded-full", tag.color)} />
                    {tag.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Prev arrow */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 z-30 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-md transition hover:bg-black/50 sm:left-5"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {/* Next arrow */}
      <button
        onClick={next}
        className="absolute right-3 top-1/2 z-30 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-md transition hover:bg-black/50 sm:right-5"
        aria-label="Next slide"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              i === current ? "w-6 bg-white" : "w-1.5 bg-white/40 hover:bg-white/70",
            )}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default AiFullStackHero;