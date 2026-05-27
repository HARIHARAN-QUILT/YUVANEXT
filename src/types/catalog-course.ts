import { DifficultyLevel } from "@/types/courses.types";
import type { LucideIcon } from "lucide-react";

export type CourseFilterCategory =
  | "all"
  | "development"
  | "data-science"
  | "ai"
  | "cloud"
  | "security";

export const COURSE_FILTER_OPTIONS: {
  value: CourseFilterCategory;
  label: string;
}[] = [
  { value: "all", label: "All Categories" },
  { value: "development", label: "Development" },
  { value: "data-science", label: "Data Science" },
  { value: "ai", label: "AI" },
  { value: "cloud", label: "Cloud" },
  { value: "security", label: "Security" },
];

export type CourseLevelFilter = "all" | DifficultyLevel;

export const COURSE_LEVEL_OPTIONS: {
  value: CourseLevelFilter;
  label: string;
}[] = [
  { value: "all", label: "All Levels" },
  { value: DifficultyLevel.BEGINNER, label: "Beginner" },
  { value: DifficultyLevel.INTERMEDIATE, label: "Intermediate" },
  { value: DifficultyLevel.ADVANCED, label: "Advanced" },
];

export type CourseSortOption = "popular" | "rating" | "title" | "newest";

export const COURSE_SORT_OPTIONS: {
  value: CourseSortOption;
  label: string;
}[] = [
  { value: "popular", label: "Most Popular" },
  { value: "rating", label: "Highest Rated" },
  { value: "title", label: "Title (A–Z)" },
  { value: "newest", label: "Newest" },
];

export interface CatalogCourse {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficultyLevel: DifficultyLevel;
  categoryLabel: string;
  categoryBadgeClass: string;
  filterCategory: CourseFilterCategory;
  technologies: string[];
  bannerUrl: string;
  rating: number;
  reviewCount: number;
  isTrending: boolean;
  redirectUrl?: string | null;
  icon?: LucideIcon;
  source: "featured" | "api";
}
