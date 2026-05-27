import { FEATURED_TECHNOLOGY_COURSES } from "@/data/featured-courses";
import type {
  CatalogCourse,
  CourseFilterCategory,
  CourseLevelFilter,
  CourseSortOption,
} from "@/types/catalog-course";
import type { Course } from "@/types/courses.types";
import { DifficultyLevel } from "@/types/courses.types";

const API_GRADIENT_FALLBACKS = [
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
];

function stableRating(id: string): { rating: number; reviewCount: number } {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = id.charCodeAt(i) + ((hash << 5) - hash);
  const normalized = Math.abs(hash % 1000) / 1000;
  return {
    rating: Math.round((4.2 + normalized * 0.75) * 10) / 10,
    reviewCount: 120 + Math.abs(hash % 2800),
  };
}

export function inferFilterCategory(
  title: string,
  category: string | null,
  description: string | null,
): CourseFilterCategory {
  const text = `${title} ${category ?? ""} ${description ?? ""}`.toLowerCase();

  if (/security|cyber|ethical hack/.test(text)) return "security";
  if (/cloud|aws|azure|gcp|kubernetes|devops|docker/.test(text)) return "cloud";
  if (
    /\bai\b|artificial intelligence|generative|llm|prompt|agent|deep learning/.test(
      text,
    )
  )
    return "ai";
  if (
    /data science|machine learning|analytics|pandas|numpy|spark|etl|data eng/.test(
      text,
    )
  )
    return "data-science";

  return "development";
}

function apiCategoryBadge(category: string | null): {
  label: string;
  className: string;
} {
  const filter = inferFilterCategory(category ?? "", category, null);
  switch (filter) {
    case "ai":
      return { label: category ?? "AI", className: "bg-violet-500/90 text-white" };
    case "data-science":
      return { label: category ?? "Data", className: "bg-blue-500/90 text-white" };
    case "cloud":
      return { label: category ?? "Cloud", className: "bg-sky-500/90 text-white" };
    case "security":
      return {
        label: category ?? "Security",
        className: "bg-red-500/90 text-white",
      };
    default:
      return {
        label: category ?? "Development",
        className: "bg-emerald-500/90 text-white",
      };
  }
}

export function featuredToCatalog(): CatalogCourse[] {
  return FEATURED_TECHNOLOGY_COURSES.map((course) => ({
    id: course.id,
    title: course.title,
    description: course.description,
    duration: course.duration,
    difficultyLevel: course.difficultyLevel,
    categoryLabel: course.category,
    categoryBadgeClass: course.categoryBadgeClass,
    filterCategory: course.filterCategory,
    technologies: course.technologies,
    bannerUrl: course.bannerUrl,
    rating: course.rating,
    reviewCount: course.reviewCount,
    isTrending: course.isTrending,
    icon: course.icon,
    source: "featured" as const,
  }));
}

export function apiToCatalog(courses: Course[]): CatalogCourse[] {
  return courses.map((course, index) => {
    const { rating, reviewCount } = stableRating(course.id);
    const badge = apiCategoryBadge(course.category);
    const filterCategory = inferFilterCategory(
      course.title,
      course.category,
      course.description,
    );

    return {
      id: course.id,
      title: course.title,
      description:
        course.description ??
        "Build your skills with this comprehensive course program.",
      duration: course.duration ?? "8 weeks",
      difficultyLevel:
        course.difficultyLevel ?? DifficultyLevel.INTERMEDIATE,
      categoryLabel: badge.label,
      categoryBadgeClass: badge.className,
      filterCategory,
      technologies: course.category ? [course.category] : ["Professional"],
      bannerUrl:
        course.bannerUrl ??
        API_GRADIENT_FALLBACKS[index % API_GRADIENT_FALLBACKS.length],
      rating,
      reviewCount,
      isTrending: reviewCount > 1500,
      redirectUrl: course.redirectUrl,
      source: "api" as const,
    };
  });
}

export function buildCatalog(apiCourses: Course[]): CatalogCourse[] {
  return [...featuredToCatalog(), ...apiToCatalog(apiCourses)];
}

export function filterCatalog(
  courses: CatalogCourse[],
  search: string,
  category: CourseFilterCategory,
  level: CourseLevelFilter = "all",
): CatalogCourse[] {
  const query = search.trim().toLowerCase();

  return courses.filter((course) => {
    if (category !== "all") {
      const matchesCategory =
        course.filterCategory === category ||
        (category === "ai" &&
          /artificial intelligence|generative|llm|ai agents/i.test(
            course.title,
          ));
      if (!matchesCategory) return false;
    }

    if (level !== "all" && course.difficultyLevel !== level) {
      return false;
    }

    if (!query) return true;

    const haystack = [
      course.title,
      course.description,
      course.categoryLabel,
      ...course.technologies,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(query);
  });
}

export function sortCatalog(
  courses: CatalogCourse[],
  sort: CourseSortOption,
): CatalogCourse[] {
  const copy = [...courses];

  switch (sort) {
    case "rating":
      return copy.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    case "title":
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    case "newest":
      return copy.sort((a, b) => {
        if (a.source !== b.source) return a.source === "featured" ? -1 : 1;
        return b.reviewCount - a.reviewCount;
      });
    case "popular":
    default:
      return copy.sort((a, b) => b.reviewCount - a.reviewCount);
  }
}

export function filterAndSortCatalog(
  courses: CatalogCourse[],
  search: string,
  category: CourseFilterCategory,
  level: CourseLevelFilter,
  sort: CourseSortOption,
): CatalogCourse[] {
  return sortCatalog(filterCatalog(courses, search, category, level), sort);
}

export function getTrendingCourses(
  courses: CatalogCourse[],
  limit = 4,
): CatalogCourse[] {
  return [...courses]
    .filter((c) => c.isTrending)
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, limit);
}
