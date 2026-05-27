import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function CourseCardSkeleton({ compact }: { compact?: boolean }) {
  return (
    <Card
      className={cn(
        "overflow-hidden rounded-xl border-border/50 p-0",
        compact && "min-w-[260px] shrink-0 sm:min-w-[280px]",
      )}
    >
      <Skeleton className={cn("w-full", compact ? "h-36" : "h-40")} />
      <CardContent className="space-y-2.5 p-4">
        <div className="flex justify-between">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-24" />
        <div className="flex gap-1">
          <Skeleton className="h-5 w-14 rounded" />
          <Skeleton className="h-5 w-14 rounded" />
        </div>
        <Skeleton className="h-9 w-full rounded-lg" />
      </CardContent>
    </Card>
  );
}

export function CourseGridSkeleton({
  count = 8,
  compact,
}: {
  count?: number;
  compact?: boolean;
}) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <CourseCardSkeleton key={i} compact={compact} />
      ))}
    </>
  );
}
