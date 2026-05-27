import { Button } from "@/components/ui/button";
import { BookOpen, Briefcase, FileText, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

const actions = [
  {
    label: "Browse Internships",
    icon: Briefcase,
    path: "/internships",
    variant: "default" as const,
  },
  {
    label: "View Courses",
    icon: BookOpen,
    path: "/courses",
    variant: "outline" as const,
  },
  {
    label: "My Applications",
    icon: FileText,
    path: "/candidate-tasks",
    variant: "outline" as const,
  },
  {
    label: "Complete Profile",
    icon: User,
    path: "/profile",
    variant: "outline" as const,
  },
];

export function DashboardQuickActions() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-wrap gap-3">
      {actions.map(({ label, icon: Icon, path, variant }) => (
        <Button
          key={path}
          variant={variant}
          size="default"
          className="gap-2 transition-all duration-200 hover:gap-2.5"
          onClick={() => navigate(path)}
        >
          <Icon className="h-4 w-4" />
          {label}
        </Button>
      ))}
    </div>
  );
}
