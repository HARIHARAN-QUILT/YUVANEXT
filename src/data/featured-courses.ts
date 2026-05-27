import { DifficultyLevel } from "@/types/courses.types";
import type { CourseFilterCategory } from "@/types/catalog-course";
import type { LucideIcon } from "lucide-react";
import {
  Brain,
  Bot,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Palette,
  Shield,
  Smartphone,
  LineChart,
} from "lucide-react";

export interface FeaturedTechnologyCourse {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficultyLevel: DifficultyLevel;
  category: string;
  categoryBadgeClass: string;
  filterCategory: CourseFilterCategory;
  technologies: string[];
  bannerUrl: string;
  icon: LucideIcon;
  rating: number;
  reviewCount: number;
  isTrending: boolean;
}

export const FEATURED_TECHNOLOGY_COURSES: FeaturedTechnologyCourse[] = [
  {
    id: "featured-data-science",
    title: "Data Science",
    description:
      "Master data analysis, statistical modeling, and visualization pipelines using industry-standard Python tools.",
    duration: "10 weeks",
    difficultyLevel: DifficultyLevel.INTERMEDIATE,
    category: "Data Science",
    categoryBadgeClass: "bg-blue-500/90 text-white",
    filterCategory: "data-science",
    technologies: ["Python", "Pandas", "NumPy", "Machine Learning", "Data Visualization"],
    bannerUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    icon: LineChart,
    rating: 4.8,
    reviewCount: 12450,
    isTrending: true,
  },
  {
    id: "featured-artificial-intelligence",
    title: "Artificial Intelligence",
    description:
      "Build intelligent applications with generative AI, large language models, and autonomous agent workflows.",
    duration: "12 weeks",
    difficultyLevel: DifficultyLevel.INTERMEDIATE,
    category: "AI",
    categoryBadgeClass: "bg-violet-500/90 text-white",
    filterCategory: "ai",
    technologies: ["Generative AI", "LLMs", "Prompt Engineering", "AI Agents"],
    bannerUrl:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    icon: Bot,
    rating: 4.9,
    reviewCount: 18200,
    isTrending: true,
  },
  {
    id: "featured-machine-learning",
    title: "Machine Learning",
    description:
      "Train, evaluate, and deploy predictive models with supervised learning techniques and scikit-learn.",
    duration: "11 weeks",
    difficultyLevel: DifficultyLevel.ADVANCED,
    category: "ML",
    categoryBadgeClass: "bg-purple-600/90 text-white",
    filterCategory: "data-science",
    technologies: ["Scikit-learn", "Regression", "Classification", "Model Training"],
    bannerUrl:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
    icon: Brain,
    rating: 4.7,
    reviewCount: 9800,
    isTrending: false,
  },
  {
    id: "featured-data-engineering",
    title: "Data Engineering",
    description:
      "Design scalable data pipelines, orchestrate ETL jobs, and process big data with modern data stack tools.",
    duration: "12 weeks",
    difficultyLevel: DifficultyLevel.ADVANCED,
    category: "Data Eng",
    categoryBadgeClass: "bg-cyan-600/90 text-white",
    filterCategory: "data-science",
    technologies: ["ETL Pipelines", "Apache Spark", "Airflow", "SQL", "Big Data"],
    bannerUrl:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    icon: Database,
    rating: 4.6,
    reviewCount: 7200,
    isTrending: false,
  },
  {
    id: "featured-full-stack",
    title: "Full Stack Development",
    description:
      "Ship production-ready web apps with React frontends, Node APIs, and MongoDB data layers.",
    duration: "14 weeks",
    difficultyLevel: DifficultyLevel.INTERMEDIATE,
    category: "Web Dev",
    categoryBadgeClass: "bg-emerald-500/90 text-white",
    filterCategory: "development",
    technologies: ["React", "Node.js", "MongoDB", "Express.js"],
    bannerUrl:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    icon: Code2,
    rating: 4.8,
    reviewCount: 15600,
    isTrending: true,
  },
  {
    id: "featured-cloud-computing",
    title: "Cloud Computing",
    description:
      "Deploy resilient cloud-native systems on AWS with containers, Kubernetes, and automated CI/CD pipelines.",
    duration: "10 weeks",
    difficultyLevel: DifficultyLevel.INTERMEDIATE,
    category: "Cloud",
    categoryBadgeClass: "bg-sky-500/90 text-white",
    filterCategory: "cloud",
    technologies: ["AWS", "Docker", "Kubernetes", "CI/CD"],
    bannerUrl:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    icon: Cloud,
    rating: 4.7,
    reviewCount: 11300,
    isTrending: true,
  },
  {
    id: "featured-cyber-security",
    title: "Cyber Security",
    description:
      "Protect systems and networks with defensive strategies, ethical hacking fundamentals, and security tooling.",
    duration: "9 weeks",
    difficultyLevel: DifficultyLevel.INTERMEDIATE,
    category: "Security",
    categoryBadgeClass: "bg-red-500/90 text-white",
    filterCategory: "security",
    technologies: ["Network Security", "Ethical Hacking", "Security Tools"],
    bannerUrl:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
    icon: Shield,
    rating: 4.6,
    reviewCount: 6400,
    isTrending: false,
  },
  {
    id: "featured-mobile-development",
    title: "Mobile App Development",
    description:
      "Create cross-platform mobile experiences with React Native and Flutter for Android and iOS.",
    duration: "10 weeks",
    difficultyLevel: DifficultyLevel.BEGINNER,
    category: "Mobile",
    categoryBadgeClass: "bg-orange-500/90 text-white",
    filterCategory: "development",
    technologies: ["React Native", "Flutter", "Android/iOS"],
    bannerUrl:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
    icon: Smartphone,
    rating: 4.5,
    reviewCount: 5100,
    isTrending: false,
  },
  {
    id: "featured-devops",
    title: "DevOps Engineering",
    description:
      "Automate delivery pipelines with Jenkins, Docker, GitHub Actions, and Linux infrastructure practices.",
    duration: "11 weeks",
    difficultyLevel: DifficultyLevel.ADVANCED,
    category: "DevOps",
    categoryBadgeClass: "bg-slate-700/90 text-white",
    filterCategory: "cloud",
    technologies: ["Jenkins", "Docker", "GitHub Actions", "Linux"],
    bannerUrl:
      "https://images.unsplash.com/photo-1667372393119-3eb6aaff3b69?auto=format&fit=crop&w=1200&q=80",
    icon: GitBranch,
    rating: 4.7,
    reviewCount: 8900,
    isTrending: false,
  },
  {
    id: "featured-ui-ux",
    title: "UI/UX Design",
    description:
      "Craft user-centered interfaces with Figma, wireframes, prototypes, and scalable design systems.",
    duration: "8 weeks",
    difficultyLevel: DifficultyLevel.BEGINNER,
    category: "Design",
    categoryBadgeClass: "bg-pink-500/90 text-white",
    filterCategory: "development",
    technologies: ["Figma", "Wireframing", "Prototyping", "Design Systems"],
    bannerUrl:
      "https://images.unsplash.com/photo-1561070791-03d2c1659152?auto=format&fit=crop&w=1200&q=80",
    icon: Palette,
    rating: 4.8,
    reviewCount: 10200,
    isTrending: false,
  },
];
