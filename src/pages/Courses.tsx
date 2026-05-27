import { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { AiFullStackHero } from "@/components/AiFullStackHero";
import { CourseCatalogCard } from "@/components/courses/CourseCatalogCard";
import { CourseGridSkeleton } from "@/components/courses/CourseCardSkeleton";
import { CoursesCatalogToolbar } from "@/components/courses/CoursesCatalogToolbar";
import { CoursesSectionHeader } from "@/components/courses/CoursesSectionHeader";
import {
  buildCatalog,
  filterAndSortCatalog,
  getTrendingCourses,
} from "@/lib/courses-catalog";
import type {
  CatalogCourse,
  CourseFilterCategory,
  CourseLevelFilter,
  CourseSortOption,
} from "@/types/catalog-course";
import { useCourses } from "@/hooks/useCourses";
import { useSession } from "@/lib/auth-client";
import { useToast } from "@/components/ui/use-toast";
import { BookOpen, Flame, LayoutGrid } from "lucide-react";

const PAGE_SIZE = 12;
const TRENDING_LIMIT = 4;

const DEFAULT_FILTERS = {
  search: "",
  category: "all" as CourseFilterCategory,
  level: "all" as CourseLevelFilter,
  sort: "popular" as CourseSortOption,
};

const Courses = () => {
  const navigate = useNavigate();
  const { data: session } = useSession();
  const { toast } = useToast();
  const { data: coursesData, isLoading } = useCourses();

  const [search, setSearch] = useState(DEFAULT_FILTERS.search);
  const [category, setCategory] = useState(DEFAULT_FILTERS.category);
  const [level, setLevel] = useState(DEFAULT_FILTERS.level);
  const [sort, setSort] = useState(DEFAULT_FILTERS.sort);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const apiCourses = coursesData ?? [];

  const catalog = useMemo(() => buildCatalog(apiCourses), [apiCourses]);

  const filtered = useMemo(
    () => filterAndSortCatalog(catalog, search, category, level, sort),
    [catalog, search, category, level, sort],
  );

  const trendingCourses = useMemo(
    () => getTrendingCourses(filtered, TRENDING_LIMIT),
    [filtered],
  );

  const trendingIds = useMemo(
    () => new Set(trendingCourses.map((c) => c.id)),
    [trendingCourses],
  );

  const allCoursesList = useMemo(
    () => filtered.filter((c) => !trendingIds.has(c.id)),
    [filtered, trendingIds],
  );

  const visibleCourses = allCoursesList.slice(0, visibleCount);
  const hasMore = visibleCount < allCoursesList.length;

  const hasActiveFilters =
    search !== DEFAULT_FILTERS.search ||
    category !== DEFAULT_FILTERS.category ||
    level !== DEFAULT_FILTERS.level ||
    sort !== DEFAULT_FILTERS.sort;

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [search, category, level, sort]);

  const clearFilters = () => {
    setSearch(DEFAULT_FILTERS.search);
    setCategory(DEFAULT_FILTERS.category);
    setLevel(DEFAULT_FILTERS.level);
    setSort(DEFAULT_FILTERS.sort);
  };

  const scrollToCatalog = () => {
    document.getElementById("course-catalog")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleGetStarted = () => {
    if (session) scrollToCatalog();
    else navigate("/auth/candidate/signup");
  };

  const handleEnroll = (course: CatalogCourse) => {
    if (course.redirectUrl) {
      window.open(course.redirectUrl, "_blank", "noopener,noreferrer");
      return;
    }
    if (!session) {
      navigate("/auth/candidate/signup");
      return;
    }
    toast({
      title: "Enrollment confirmed",
      description: `You have enrolled in ${course.title}.`,
    });
  };

  const gridClass =
    "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className="flex min-h-screen min-h-[100dvh] flex-col bg-background">
      <Navbar />

      {/* Hero */}
      <div className="border-b border-border/40 bg-gradient-to-b from-primary/5 to-background px-4 py-5 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1600px]">
          <AiFullStackHero
            compact
            className="rounded-2xl shadow-lg"
            onGetStarted={handleGetStarted}
            onExploreCourses={scrollToCatalog}
          />
        </div>
      </div>

      {/* Catalog */}
      <div
        id="course-catalog"
        className="scroll-mt-16 bg-gradient-to-b from-muted/40 via-background to-background"
      >
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8">
          {/* Page header */}
          <header className="space-y-1.5 pb-2 pt-6 lg:pt-8">
            <div className="flex items-center gap-2 text-primary">
              <BookOpen className="h-5 w-5" />
              <span className="text-sm font-semibold uppercase tracking-wide">
                Learning catalog
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
              Explore professional courses
            </h1>
            <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
              Master in-demand skills with expert-led programs in development,
              data, AI, cloud, and security.
            </p>
          </header>

          {/* Sticky filter bar */}
          <CoursesCatalogToolbar
            search={search}
            onSearchChange={setSearch}
            category={category}
            onCategoryChange={setCategory}
            level={level}
            onLevelChange={setLevel}
            sort={sort}
            onSortChange={setSort}
            resultCount={filtered.length}
            onClearFilters={clearFilters}
            hasActiveFilters={hasActiveFilters}
          />

          <div className="space-y-10 py-8 lg:space-y-12 lg:py-10">
            {/* Trending — equal/larger visual weight */}
            {!isLoading && trendingCourses.length > 0 && (
              <section
                aria-label="Trending courses"
                className="rounded-2xl border border-amber-500/15 bg-gradient-to-br from-amber-500/5 via-card to-card p-5 shadow-sm sm:p-6 lg:p-8"
              >
                <CoursesSectionHeader
                  variant="featured"
                  title="Trending now"
                  description="Most popular courses learners are enrolling in this week"
                  icon={Flame}
                  count={trendingCourses.length}
                />
                <div className={gridClass}>
                  {trendingCourses.map((course) => (
                    <CourseCatalogCard
                      key={`trending-${course.id}`}
                      course={course}
                      onEnroll={handleEnroll}
                      featured
                    />
                  ))}
                </div>
              </section>
            )}

            {/* All courses */}
            <section aria-label="All courses">
              <CoursesSectionHeader
                title="All courses"
                description="Browse the full catalog of professional programs"
                icon={LayoutGrid}
                count={filtered.length}
              />

              {isLoading ? (
                <div className={gridClass}>
                  <CourseGridSkeleton count={8} />
                </div>
              ) : filtered.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
                  <p className="text-lg font-semibold text-foreground">
                    No courses found
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Try adjusting your search or filter options.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-5 rounded-xl"
                    onClick={clearFilters}
                  >
                    Clear all filters
                  </Button>
                </div>
              ) : (
                <>
                  <div className={gridClass}>
                    {(trendingCourses.length > 0
                      ? visibleCourses
                      : filtered.slice(0, visibleCount)
                    ).map((course) => (
                      <CourseCatalogCard
                        key={course.id}
                        course={course}
                        onEnroll={handleEnroll}
                      />
                    ))}
                  </div>

                  {hasMore && (
                    <div className="mt-8 flex justify-center">
                      <Button
                        variant="outline"
                        size="lg"
                        className="min-w-[220px] rounded-xl font-semibold"
                        onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                      >
                        Load more courses
                      </Button>
                    </div>
                  )}

                  {!hasMore &&
                    (trendingCourses.length > 0
                      ? allCoursesList.length
                      : filtered.length) > PAGE_SIZE && (
                      <p className="mt-6 text-center text-sm text-muted-foreground">
                        Showing all{" "}
                        {trendingCourses.length > 0
                          ? allCoursesList.length
                          : filtered.length}{" "}
                        courses
                      </p>
                    )}
                </>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Courses;
