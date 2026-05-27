import { FeaturedCourseCard } from "@/components/courses/FeaturedCourseCard";
import {
  FEATURED_TECHNOLOGY_COURSES,
  type FeaturedTechnologyCourse,
} from "@/data/featured-courses";
import { useToast } from "@/components/ui/use-toast";
import { useSession } from "@/lib/auth-client";
import { BookOpen, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function TechnologyCoursesSection() {
  const { data: session } = useSession();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleEnroll = (course: FeaturedTechnologyCourse) => {
    if (!session) {
      navigate("/auth/candidate/signup");
      return;
    }

    toast({
      title: "Enrollment confirmed",
      description: `You have enrolled in ${course.title}. Course materials will be available in your dashboard soon.`,
    });
  };

  return (
    <section
      id="technology-courses"
      className="scroll-mt-24 mb-12 lg:mb-16"
      aria-labelledby="technology-courses-heading"
    >
      <div className="mb-8 flex flex-col gap-3 sm:mb-10 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Professional learning paths
          </div>
          <h2
            id="technology-courses-heading"
            className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
          >
            Technology &amp; Professional Courses
          </h2>
          <p className="text-base text-muted-foreground sm:text-lg">
            Industry-ready programs in AI, data, cloud, security, and modern
            software engineering — taught with hands-on projects and expert
            curricula.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <BookOpen className="h-4 w-4 text-primary" />
          {FEATURED_TECHNOLOGY_COURSES.length} courses available
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {FEATURED_TECHNOLOGY_COURSES.map((course) => (
          <FeaturedCourseCard
            key={course.id}
            course={course}
            onEnroll={handleEnroll}
          />
        ))}
      </div>
    </section>
  );
}
