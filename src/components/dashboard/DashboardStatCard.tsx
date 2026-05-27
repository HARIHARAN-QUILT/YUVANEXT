import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface DashboardStatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  iconClassName?: string;
  trend?: string;
  onClick?: () => void;
}

export function DashboardStatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconClassName,
  trend,
  onClick,
}: DashboardStatCardProps) {
  const Comp = onClick ? "button" : "div";

  return (
    <Comp
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={cn(
        "yuva-panel group flex w-full flex-col gap-4 p-6 text-left transition-all duration-300",
        onClick &&
          "cursor-pointer hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {title}
          </p>
          <p className="text-3xl font-bold tracking-tight text-foreground tabular-nums">
            {typeof value === "number" ? value.toString().padStart(2, "0") : value}
          </p>
          {subtitle && (
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          )}
          {trend && (
            <p className="text-xs font-medium text-primary">{trend}</p>
          )}
        </div>
        <div
          className={cn(
            "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-105",
            iconClassName,
          )}
        >
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </Comp>
  );
}
