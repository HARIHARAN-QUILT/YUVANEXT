import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Bookmark,
  Briefcase,
  ChevronRight,
  Clock,
  GraduationCap,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useMemo } from "react";
import {
  useRemommendedInternships,
  useSavedInternships,
  useAppliedInternships,
  useSaveAndAppliedCount,
} from "@/hooks/useInternships";

import { useCourses } from "@/hooks/useCourses";
import { useProfile } from "@/hooks/useProfile";
import type {
  Internship,
  SavedInternships,
} from "@/types/internships.types";
import type { Course } from "@/types/courses.types";
import ProfileSidebar from "@/components/ProfileSidebar";
import Navbar from "@/components/Navbar";
import { DashboardStatCard } from "@/components/dashboard/DashboardStatCard";
import { DashboardQuickActions } from "@/components/dashboard/DashboardQuickActions";
import { DashboardCharts } from "@/components/dashboard/DashboardCharts";
import { DashboardApplicationsTable } from "@/components/dashboard/DashboardApplicationsTable";
import { cn } from "@/lib/utils";

const internshipAccents = [
  "border-primary/25 bg-primary/5 hover:border-primary/40",
  "border-secondary-foreground/10 bg-secondary hover:border-primary/30",
  "border-accent/30 bg-accent/5 hover:border-accent/50",
];

const courseGradients = [
  "from-primary/90 to-primary/60",
  "from-accent/90 to-accent/60",
  "from-emerald-600 to-teal-500",
];

function SectionHeader({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
          {title}
        </h2>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {actionLabel && onAction && (
        <Button
          variant="outline"
          size="sm"
          className="shrink-0 gap-1 self-start sm:self-auto"
          onClick={onAction}
        >
          {actionLabel}
          <ChevronRight className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}

const Dashboard = () => {
  const navigate = useNavigate();
  const { data: profile } = useProfile();
  const { data: countsData } = useSaveAndAppliedCount();

  const { data: internshipsData, isLoading: internshipsLoading } =
    useRemommendedInternships();
  const { data: coursesData, isLoading: coursesLoading } = useCourses();
  const { data: savedData } = useSavedInternships();
  const { data: appliedData, isLoading: appliedLoading } =
    useAppliedInternships();

  const recommendedInternships: Internship[] = Array.isArray(internshipsData)
    ? internshipsData
    : [];
  const recommendedCourses: Course[] = Array.isArray(coursesData)
    ? coursesData
    : [];
  const savedInternships: SavedInternships[] = Array.isArray(savedData)
    ? savedData
    : [];
  const appliedInternships = Array.isArray(appliedData) ? appliedData : [];

  const appliedCount = countsData?.appliedCount ?? appliedInternships.length;
  const savedCount = countsData?.savedCount ?? savedInternships.length;
  const profileScore = profile?.profileScore ?? 0;

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  }, []);

  const displayInternships = recommendedInternships.slice(0, 6);
  const displayCourses = recommendedCourses.slice(0, 6);

  return (
    <div className="flex min-h-screen min-h-[100dvh] w-full flex-col bg-background">
      <Navbar />

      <div className="flex w-full flex-1">
        {/* Desktop sidebar */}
        <aside className="dashboard-sidebar hidden shrink-0 lg:flex">
          <div className="flex h-full w-[300px] flex-col overflow-y-auto border-r border-border/60 bg-card/50 px-6 py-8 xl:w-[320px]">
            <ProfileSidebar savedCount={savedCount} />
          </div>
        </aside>

        {/* Main content */}
        <main className="min-w-0 flex-1 overflow-y-auto">
          <div className="dashboard-main mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
            {/* Mobile profile */}
            <div className="mb-8 lg:hidden">
              <ProfileSidebar savedCount={savedCount} />
            </div>

            {/* Page header */}
            <header className="mb-8 space-y-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-primary">
                  {greeting}
                  {profile?.name ? `, ${profile.name.split(" ")[0]}` : ""}
                </p>
                <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Dashboard
                </h1>
                <p className="max-w-2xl text-base text-muted-foreground">
                  Track your applications, discover internships, and grow your
                  career with personalized recommendations.
                </p>
              </div>
              <DashboardQuickActions />
            </header>

            {/* Statistics */}
            <section className="mb-10">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 sm:gap-6">
                <DashboardStatCard
                  title="Applications"
                  value={appliedCount}
                  subtitle="Total submitted"
                  icon={Briefcase}
                  onClick={() => navigate("/candidate-tasks")}
                />
                <DashboardStatCard
                  title="Saved"
                  value={savedCount}
                  subtitle="Internships bookmarked"
                  icon={Bookmark}
                  iconClassName="bg-accent/10 text-accent"
                  onClick={() => navigate("/internships")}
                />
                <DashboardStatCard
                  title="Recommended"
                  value={recommendedInternships.length}
                  subtitle="Matches for you"
                  icon={Sparkles}
                  iconClassName="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  onClick={() => navigate("/recommended-internships")}
                />
                <DashboardStatCard
                  title="Profile score"
                  value={`${profileScore}%`}
                  subtitle="Complete your profile"
                  icon={TrendingUp}
                  trend={profileScore < 100 ? "Improve visibility" : "Looking great"}
                  onClick={() => navigate("/profile")}
                />
              </div>
            </section>

            {/* Charts */}
            <section className="mb-10">
              {appliedLoading ? (
                <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                  <Skeleton className="h-[360px] rounded-2xl" />
                  <Skeleton className="h-[360px] rounded-2xl" />
                </div>
              ) : (
                <DashboardCharts applications={appliedInternships} />
              )}
            </section>

            {/* Recent applications */}
            <section className="mb-10">
              {appliedLoading ? (
                <Skeleton className="h-64 rounded-2xl" />
              ) : (
                <DashboardApplicationsTable applications={appliedInternships} />
              )}
            </section>

            {/* Recommended internships */}
            <section className="mb-10">
              <SectionHeader
                title="Recommended for you"
                description="Internships matched to your profile and interests"
                actionLabel="View all"
                onAction={() => navigate("/recommended-internships")}
              />

              {internshipsLoading ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-44 rounded-2xl" />
                  ))}
                </div>
              ) : displayInternships.length === 0 ? (
                <div className="yuva-panel flex flex-col items-center gap-4 px-6 py-14 text-center">
                  <Briefcase className="h-10 w-10 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    No recommendations yet. Complete your profile to get better
                    matches.
                  </p>
                  <Button onClick={() => navigate("/profile")}>
                    Complete Profile
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {displayInternships.map((internship, idx) => {
                    const daysAgo = Math.floor(
                      (Date.now() -
                        new Date(internship.createdAt).getTime()) /
                        (1000 * 60 * 60 * 24),
                    );

                    return (
                      <Card
                        key={internship.id}
                        className={cn(
                          "group cursor-pointer border-2 p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated",
                          internshipAccents[idx % internshipAccents.length],
                        )}
                        onClick={() =>
                          navigate(
                            `/recommended-internships?id=${internship.id}`,
                          )
                        }
                      >
                        <CardHeader className="space-y-4 p-6 pb-3">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-foreground text-sm font-bold text-background">
                              {internship.createdBy?.avatarUrl ? (
                                <img
                                  src={internship.createdBy.avatarUrl}
                                  alt=""
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                internship.createdBy?.name?.charAt(0)
                              )}
                            </div>
                            <Badge
                              variant="outline"
                              className="shrink-0 bg-card/80 text-xs"
                            >
                              {daysAgo === 0 ? "Today" : `${daysAgo}d ago`}
                            </Badge>
                          </div>
                          <CardTitle className="line-clamp-2 text-base font-semibold leading-snug">
                            {internship.title}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="flex items-center justify-between px-6 pb-6 pt-0">
                          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>{internship.duration || "Not specified"}</span>
                          </div>
                          <ChevronRight className="h-5 w-5 text-primary opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Courses */}
            <section className="mb-10">
              <SectionHeader
                title="Certified Courses for you"
                description="Skill-building courses to strengthen your applications"
                actionLabel="View all"
                onAction={() => navigate("/courses")}
              />

              {coursesLoading ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-72 rounded-2xl" />
                  ))}
                </div>
              ) : displayCourses.length === 0 ? (
                <div className="yuva-panel flex flex-col items-center gap-4 px-6 py-14 text-center">
                  <GraduationCap className="h-10 w-10 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    No courses available right now. Check back soon.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {displayCourses.map((course, idx) => (
                    <Card
                      key={course.id}
                      className="group cursor-pointer overflow-hidden border-border/70 p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated"
                      onClick={() => navigate("/courses")}
                    >
                      <div
                        className={cn(
                          "relative flex h-36 items-center justify-center bg-gradient-to-br",
                          courseGradients[idx % courseGradients.length],
                        )}
                      >
                        {course.bannerUrl ? (
                          <img
                            src={course.bannerUrl}
                            className="absolute inset-0 h-full w-full object-cover"
                            alt=""
                          />
                        ) : (
                          <h3 className="relative z-10 px-4 text-center text-lg font-bold text-white">
                            {course.category || "Course"}
                          </h3>
                        )}
                        <div className="absolute inset-0 bg-foreground/10 opacity-0 transition-opacity group-hover:opacity-100" />
                      </div>
                      <CardContent className="space-y-3 p-6">
                        <h3 className="line-clamp-2 text-base font-semibold leading-snug">
                          {course.title}
                        </h3>
                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          {course.duration || "8 weeks"}
                        </div>
                        <button
                          type="button"
                          className="flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:underline"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (course.redirectUrl) {
                              window.open(course.redirectUrl, "_blank");
                            }
                          }}
                        >
                          Know more
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </section>

            {/* Saved internships */}
            {savedInternships.length > 0 && (
              <section className="pb-8">
                <SectionHeader
                  title="Saved internships"
                  description="Roles you've bookmarked for later"
                  actionLabel="Browse more"
                  onAction={() => navigate("/internships")}
                />
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {savedInternships.slice(0, 4).map((internship) => (
                    <Card
                      key={internship.id}
                      className="cursor-pointer border-border/70 p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated"
                      onClick={() =>
                        navigate(`/internships/${internship.internshipId}`)
                      }
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted font-semibold">
                          {internship.createdBy?.avatarUrl ? (
                            <img
                              src={internship.createdBy.avatarUrl}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            internship.createdBy?.name?.charAt(0)
                          )}
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="truncate font-semibold">
                              {internship.internshipTitle || "Untitled"}
                            </h3>
                            <Badge variant="secondary" className="shrink-0">
                              Saved
                            </Badge>
                          </div>
                          <p className="line-clamp-2 text-sm text-muted-foreground">
                            {internship.internshipDescription ||
                              "No description available"}
                          </p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </section>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
