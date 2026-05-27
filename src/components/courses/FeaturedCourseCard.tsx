import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { FeaturedTechnologyCourse } from "@/data/featured-courses";
import { DifficultyLevel } from "@/types/courses.types";
import { cn } from "@/lib/utils";
import { Clock, GraduationCap } from "lucide-react";

function difficultyLabel(level: DifficultyLevel): string {
  return level.charAt(0).toUpperCase() + level.slice(1);
}

function difficultyBadgeClass(level: DifficultyLevel): string {
  switch (level) {
    case DifficultyLevel.BEGINNER:
      return "bg-emerald-500/95 text-white border-0 hover:bg-emerald-500/95";
    case DifficultyLevel.ADVANCED:
      return "bg-rose-500/95 text-white border-0 hover:bg-rose-500/95";
    default:
      return "bg-amber-500/95 text-white border-0 hover:bg-amber-500/95";
  }
}

interface FeaturedCourseCardProps {
  course: FeaturedTechnologyCourse;
  onEnroll: (course: FeaturedTechnologyCourse) => void;
}

export function FeaturedCourseCard({ course, onEnroll }: FeaturedCourseCardProps) {
  const Icon = course.icon;

  return (
    <Card
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border-border/60 p-0",
        "shadow-card transition-all duration-300",
        "hover:-translate-y-1.5 hover:border-primary/25 hover:shadow-elevated",
      )}
    >
      {/* Banner */}
      <div className="relative h-44 shrink-0 overflow-hidden sm:h-48">
        <img
          src={course.bannerUrl}
          alt=""
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent" />

        <Badge
          className={cn(
            "absolute left-3 top-3 border-0 text-xs font-semibold shadow-sm",
            course.categoryBadgeClass,
          )}
        >
          {course.category}
        </Badge>

        <Badge
          className={cn(
            "absolute right-3 top-3 text-xs font-semibold shadow-sm",
            difficultyBadgeClass(course.difficultyLevel),
          )}
        >
          {difficultyLabel(course.difficultyLevel)}
        </Badge>

        <div className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-md ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-110">
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <CardContent className="flex flex-1 flex-col gap-4 p-5">
        <div className="space-y-2">
          <h3 className="text-lg font-bold leading-snug text-foreground line-clamp-1">
            {course.title}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2 min-h-[2.5rem]">
            {course.description}
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4 shrink-0 text-primary" />
          <span>{course.duration}</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {course.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary"
            >
              {tech}
            </span>
          ))}
        </div>

        <Button
          className="mt-auto w-full gap-2 rounded-xl font-semibold transition-all duration-300 group-hover:shadow-md"
          onClick={() => onEnroll(course)}
        >
          <GraduationCap className="h-4 w-4" />
          Enroll
        </Button>
      </CardContent>
    </Card>
  );
}
