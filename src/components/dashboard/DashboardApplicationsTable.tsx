import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { AppliedInternships } from "@/types/internships.types";
import { format } from "date-fns";
import { ArrowRight, Inbox } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  formatApplicationStatus,
  statusBadgeClass,
} from "./dashboard-utils";

interface DashboardApplicationsTableProps {
  applications: AppliedInternships[];
}

export function DashboardApplicationsTable({
  applications,
}: DashboardApplicationsTableProps) {
  const navigate = useNavigate();
  const recent = [...applications]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 8);

  return (
    <div className="yuva-panel overflow-hidden transition-shadow duration-300 hover:shadow-elevated">
      <div className="flex flex-col gap-4 border-b border-border/60 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            Recent applications
          </h3>
          <p className="text-sm text-muted-foreground">
            Your latest internship applications and their status
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="shrink-0 gap-2"
          onClick={() => navigate("/candidate-tasks")}
        >
          View all
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      {recent.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted">
            <Inbox className="h-7 w-7 text-muted-foreground" />
          </div>
          <p className="text-sm font-medium text-foreground">No applications yet</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Browse internships and apply to see your applications listed here.
          </p>
          <Button onClick={() => navigate("/internships")} className="mt-2">
            Browse Internships
          </Button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-6">Internship</TableHead>
                <TableHead>Unit</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Applied on</TableHead>
                <TableHead className="pr-6 text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recent.map((app) => (
                <TableRow
                  key={app.id}
                  className="cursor-pointer transition-colors"
                  onClick={() => navigate(`/internships/${app.internshipId}`)}
                >
                  <TableCell className="pl-6 font-medium max-w-[200px] truncate">
                    {app.internshipTitle || "Untitled"}
                  </TableCell>
                  <TableCell className="text-muted-foreground max-w-[160px] truncate">
                    {app.createdBy?.name || "—"}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={statusBadgeClass(app.status)}
                    >
                      {formatApplicationStatus(app.status)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground whitespace-nowrap">
                    {format(new Date(app.createdAt), "MMM d, yyyy")}
                  </TableCell>
                  <TableCell className="pr-6 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-primary hover:text-primary"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/internships/${app.internshipId}`);
                      }}
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
