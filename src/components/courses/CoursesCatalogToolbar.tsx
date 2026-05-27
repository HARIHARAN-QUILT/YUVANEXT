import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  COURSE_FILTER_OPTIONS,
  COURSE_LEVEL_OPTIONS,
  COURSE_SORT_OPTIONS,
  type CourseFilterCategory,
  type CourseLevelFilter,
  type CourseSortOption,
} from "@/types/catalog-course";
import { cn } from "@/lib/utils";
import { ArrowUpDown, GraduationCap, Search, SlidersHorizontal, X } from "lucide-react";

interface CoursesCatalogToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: CourseFilterCategory;
  onCategoryChange: (value: CourseFilterCategory) => void;
  level: CourseLevelFilter;
  onLevelChange: (value: CourseLevelFilter) => void;
  sort: CourseSortOption;
  onSortChange: (value: CourseSortOption) => void;
  resultCount: number;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
  className?: string;
}

export function CoursesCatalogToolbar({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  level,
  onLevelChange,
  sort,
  onSortChange,
  resultCount,
  onClearFilters,
  hasActiveFilters,
  className,
}: CoursesCatalogToolbarProps) {
  return (
    <div
      className={cn(
        "sticky top-16 z-30 -mx-4 border-y border-border/60 bg-background/95 px-4 py-4 shadow-sm backdrop-blur-md supports-[backdrop-filter]:bg-background/80 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8",
        className,
      )}
    >
      <div className="space-y-3">
        {/* Row 1: Search + result count */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search courses, skills, topics..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="h-11 rounded-xl border-border/60 bg-card pl-10 shadow-sm transition-shadow focus-visible:shadow-md"
            />
          </div>
          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <GraduationCap className="h-4 w-4 text-primary" />
              <span className="font-bold text-foreground">{resultCount}</span>
              results
            </p>
            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                className="h-9 gap-1.5 text-muted-foreground hover:text-foreground"
                onClick={onClearFilters}
              >
                <X className="h-3.5 w-3.5" />
                Clear
              </Button>
            )}
          </div>
        </div>

        {/* Row 2: Filters */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-3">
          <Select
            value={category}
            onValueChange={(v) => onCategoryChange(v as CourseFilterCategory)}
          >
            <SelectTrigger className="h-10 w-full gap-2 rounded-xl border-border/60 bg-card text-sm shadow-sm">
              <SlidersHorizontal className="h-4 w-4 shrink-0 text-muted-foreground" />
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {COURSE_FILTER_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={level}
            onValueChange={(v) => onLevelChange(v as CourseLevelFilter)}
          >
            <SelectTrigger className="h-10 w-full gap-2 rounded-xl border-border/60 bg-card text-sm shadow-sm">
              <GraduationCap className="h-4 w-4 shrink-0 text-muted-foreground" />
              <SelectValue placeholder="Level" />
            </SelectTrigger>
            <SelectContent>
              {COURSE_LEVEL_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={sort}
            onValueChange={(v) => onSortChange(v as CourseSortOption)}
          >
            <SelectTrigger className="h-10 w-full gap-2 rounded-xl border-border/60 bg-card text-sm shadow-sm">
              <ArrowUpDown className="h-4 w-4 shrink-0 text-muted-foreground" />
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {COURSE_SORT_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
