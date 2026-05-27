import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import type { AppliedInternships } from "@/types/internships.types";
import { useMemo } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";
import {
  buildMonthlyChartData,
  buildStatusChartData,
} from "./dashboard-utils";

interface DashboardChartsProps {
  applications: AppliedInternships[];
}

const statusChartConfig = {
  count: { label: "Applications", color: "hsl(var(--primary))" },
};

const monthlyChartConfig = {
  applications: { label: "Applications", color: "hsl(var(--primary))" },
};

export function DashboardCharts({ applications }: DashboardChartsProps) {
  const statusData = useMemo(
    () => buildStatusChartData(applications),
    [applications],
  );
  const monthlyData = useMemo(
    () => buildMonthlyChartData(applications),
    [applications],
  );

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      <div className="yuva-panel p-6 transition-shadow duration-300 hover:shadow-elevated">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-foreground">
            Application activity
          </h3>
          <p className="text-sm text-muted-foreground">
            Applications submitted over the last 6 months
          </p>
        </div>
        <ChartContainer config={monthlyChartConfig} className="h-[280px] w-full">
          <AreaChart data={monthlyData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="fillApplications" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.35} />
                <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="4 4" className="stroke-border/60" />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
            />
            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
              width={32}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              type="monotone"
              dataKey="applications"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              fill="url(#fillApplications)"
            />
          </AreaChart>
        </ChartContainer>
      </div>

      <div className="yuva-panel p-6 transition-shadow duration-300 hover:shadow-elevated">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-foreground">
            Application status
          </h3>
          <p className="text-sm text-muted-foreground">
            Breakdown of your current applications
          </p>
        </div>
        <ChartContainer config={statusChartConfig} className="h-[280px] w-full">
          <BarChart data={statusData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} strokeDasharray="4 4" className="stroke-border/60" />
            <XAxis
              dataKey="status"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
              interval={0}
              angle={statusData.length > 3 ? -12 : 0}
              textAnchor={statusData.length > 3 ? "end" : "middle"}
              height={statusData.length > 3 ? 56 : 30}
            />
            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
              width={32}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar
              dataKey="count"
              fill="hsl(var(--primary))"
              radius={[8, 8, 0, 0]}
              maxBarSize={48}
            />
          </BarChart>
        </ChartContainer>
      </div>
    </div>
  );
}
