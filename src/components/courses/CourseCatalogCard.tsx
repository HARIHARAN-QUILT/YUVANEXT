import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { CatalogCourse } from "@/types/catalog-course";
import { DifficultyLevel } from "@/types/courses.types";
import { cn } from "@/lib/utils";
import { Clock, GraduationCap, Star, TrendingUp } from "lucide-react";

function difficultyLabel(level: DifficultyLevel): string {
  return level.charAt(0).toUpperCase() + level.slice(1);
}

function levelBadgeClass(level: DifficultyLevel): string {
  switch (level) {
    case DifficultyLevel.BEGINNER:
      return "bg-emerald-500/95 text-white border-0";
    case DifficultyLevel.ADVANCED:
      return "bg-rose-500/95 text-white border-0";
    default:
      return "bg-amber-500/95 text-white border-0";
  }
}

interface CourseCatalogCardProps {
  course: CatalogCourse;
  onEnroll: (course: CatalogCourse) => void;
  /** Highlight trending / featured courses with equal or larger presence */
  featured?: boolean;
  className?: string;
}

export function CourseCatalogCard({
  course,
  onEnroll,
  featured = false,
  className,
}: CourseCatalogCardProps) {
  const Icon = course.icon;

  return (
    <Card
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-xl border-border/50 bg-card p-0",
        "shadow-sm transition-all duration-300",
        "hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg",
        featured &&
          "ring-1 ring-amber-500/25 shadow-md hover:ring-amber-500/40 hover:shadow-xl",
        className,
      )}
    >
      <div
        className={cn(
          "relative shrink-0 overflow-hidden",
          featured ? "h-44 sm:h-48" : "h-40 sm:h-44",
        )}
      >
        <img
          src={course.bannerUrl}
          alt=""
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

        <Badge
          className={cn(
            "absolute left-3 top-3 border-0 text-xs font-semibold",
            course.categoryBadgeClass,
          )}
        >
          {course.categoryLabel}
        </Badge>

        {course.isTrending && (
          <Badge className="absolute right-3 top-3 gap-1 border-0 bg-amber-500 text-xs font-bold text-white shadow-sm">
            <TrendingUp className="h-3.5 w-3.5" />
            Trending
          </Badge>
        )}

        {Icon && (
          <div className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-sm ring-1 ring-white/20">
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>

      <CardContent className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
          <div className="flex items-center gap-1 font-semibold text-amber-500">
            <Star className="h-4 w-4 fill-amber-500" />
            <span>{course.rating.toFixed(1)}</span>
            <span className="font-normal text-muted-foreground">
              ({course.reviewCount.toLocaleString()})
            </span>
          </div>
          <Badge
            className={cn("text-[10px] font-semibold sm:text-xs", levelBadgeClass(course.difficultyLevel))}
          >
            {difficultyLabel(course.difficultyLevel)}
          </Badge>
        </div>

        <h3 className="min-h-[2.75rem] text-base font-bold leading-snug text-foreground line-clamp-2 sm:text-lg">
          {course.title}
        </h3>

        <p className="min-h-[2.5rem] text-xs leading-relaxed text-muted-foreground line-clamp-2 sm:text-sm">
          {course.description}
        </p>

        <div className="flex items-center gap-1.5 text-xs text-muted-foreground sm:text-sm">
          <Clock className="h-4 w-4 shrink-0 text-primary" />
          <span>{course.duration}</span>
        </div>

        <div className="flex min-h-[1.75rem] flex-wrap gap-1.5">
          {course.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-muted/80 px-2 py-0.5 text-[10px] font-medium text-muted-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary sm:text-xs"
            >
              {tech}
            </span>
          ))}
          {course.technologies.length > 3 && (
            <span className="rounded-md bg-muted/80 px-2 py-0.5 text-[10px] text-muted-foreground sm:text-xs">
              +{course.technologies.length - 3}
            </span>
          )}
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
