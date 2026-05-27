import { InternshipApplicationStatus } from "@/types/internships.types";
import type { AppliedInternships } from "@/types/internships.types";
import { format, subMonths, startOfMonth, isSameMonth } from "date-fns";

export function formatApplicationStatus(status: string): string {
  switch (status) {
    case InternshipApplicationStatus.SHORTLISTED:
      return "Shortlisted";
    case InternshipApplicationStatus.NOT_SHORTLISTED:
      return "Not Shortlisted";
    case InternshipApplicationStatus.INTERVIEWED:
      return "Interviewed";
    case InternshipApplicationStatus.HIRED:
      return "Hired";
    case InternshipApplicationStatus.APPLIED:
    default:
      return "Applied";
  }
}

export function statusBadgeClass(status: string): string {
  switch (status) {
    case InternshipApplicationStatus.HIRED:
    case InternshipApplicationStatus.SHORTLISTED:
      return "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/20";
    case InternshipApplicationStatus.INTERVIEWED:
      return "bg-primary/15 text-primary border-primary/20";
    case InternshipApplicationStatus.NOT_SHORTLISTED:
      return "bg-destructive/15 text-destructive border-destructive/20";
    default:
      return "bg-muted text-muted-foreground border-border";
  }
}

export function buildStatusChartData(applications: AppliedInternships[]) {
  const counts = new Map<string, number>();

  applications.forEach((app) => {
    const key = app.status || InternshipApplicationStatus.APPLIED;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  });

  if (counts.size === 0) {
    return [{ status: "Applied", count: 0, key: "applied" }];
  }

  return Array.from(counts.entries()).map(([key, count]) => ({
    key,
    status: formatApplicationStatus(key),
    count,
  }));
}

export function buildMonthlyChartData(applications: AppliedInternships[]) {
  const months = Array.from({ length: 6 }, (_, i) =>
    startOfMonth(subMonths(new Date(), 5 - i)),
  );

  return months.map((month) => {
    const count = applications.filter((app) =>
      isSameMonth(new Date(app.createdAt), month),
    ).length;

    return {
      month: format(month, "MMM"),
      applications: count,
    };
  });
}
