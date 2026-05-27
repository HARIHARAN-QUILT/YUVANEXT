import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface CoursesSectionHeaderProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  iconClassName?: string;
  count?: number;
  variant?: "default" | "featured";
  className?: string;
}

export function CoursesSectionHeader({
  title,
  description,
  icon: Icon,
  iconClassName,
  count,
  variant = "default",
  className,
}: CoursesSectionHeaderProps) {
  const isFeatured = variant === "featured";

  return (
    <div
      className={cn(
        "mb-5 flex flex-col gap-2 sm:mb-6 sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className="space-y-1.5">
        <div className="flex items-center gap-2.5">
          {Icon && (
            <div
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-xl",
                isFeatured
                  ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                  : "bg-primary/10 text-primary",
                iconClassName,
              )}
            >
              <Icon className="h-5 w-5" />
            </div>
          )}
          <h2
            className={cn(
              "font-bold tracking-tight text-foreground",
              isFeatured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl",
            )}
          >
            {title}
          </h2>
        </div>
        {description && (
          <p
            className={cn(
              "text-muted-foreground",
              isFeatured ? "text-sm sm:text-base" : "text-sm",
            )}
          >
            {description}
          </p>
        )}
      </div>
      {count !== undefined && (
        <span className="shrink-0 text-sm font-medium text-muted-foreground">
          <span className="font-bold text-foreground">{count}</span> courses
        </span>
      )}
    </div>
  );
}
