import {
  Search,
  CircleUserRound,
  MessageSquare,
  HelpCircle,
  Settings,
  LogOut,
  Disc,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";
import { useProfile } from "@/hooks/useProfile";
import { UserRole } from "@/types/profiles.types";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { NotificationDropdown } from "@/components/NotificationDropdown";
import logo from "@/assets/YuvaNext.svg";
import logoName from "@/assets/YuvaNext_name.svg";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const Navbar = () => {
  const { data: session } = authClient.useSession();
  const { data: profileData, isLoading: profileLoading } = useProfile();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [showSignOutDialog, setShowSignOutDialog] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  // Extract profile data
  const profile = profileData;
  const userRole = profile?.role || null;
  const avatarUrl = profile?.avatarUrl || profile?.image || null;
  const userName = profile?.name || session?.user?.email || "User";
  const userEmail = profile?.email || session?.user?.email || "";

  const allNavItems = [
    { name: "Internships", path: "/internships" },
    { name: "Courses", path: "/courses" },
    { name: "Units", path: "/units" },
     { name: "Mentors", path: "/mentor-explorer" },
  ];

  // 1. UPDATED: Hide nav items for both UNIT and MENTOR roles
  const navItems =
    userRole === UserRole.UNIT || userRole === UserRole.Mentor
      ? []
      : allNavItems;

  const isActive = (path: string) => location.pathname === path;

  // 4. Sign Out
  const confirmSignOut = async () => {
    setIsSigningOut(true);
    await authClient.signOut();

    if (userRole === UserRole.UNIT) {
      navigate("/auth/unit/signin");
    } else if (userRole === UserRole.Mentor) {
      navigate("/auth/mentor/signin"); 
    } else {
      navigate("/auth/candidate/signin");
    }

    setMobileMenuOpen(false);
    setShowSignOutDialog(false);
    setIsSigningOut(false);
  };

  const handleProfileClick = () => {
    if (userRole === UserRole.UNIT) {
      navigate("/unit-profile");
    } else if (userRole === UserRole.Mentor) {
      navigate("/mentor-profile"); 
    }else {
      navigate("/profile");
    }
    setMobileMenuOpen(false);
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  // Dynamic dashboard link based on role
 const dashboardLink = 
    userRole === UserRole.UNIT 
      ? "/unit-dashboard" 
      : userRole === UserRole.Mentor 
      ? "/mentor-dashboard" 
      : "/dashboard";

  // 2. UPDATED: Dynamic wrapper classes to push items to the edges for mentors
  const wrapperClasses =
    userRole === UserRole.Mentor
      ? "w-full h-16 px-4 sm:px-8 lg:px-12 flex items-center relative justify-between" // Edge-to-edge layout for mentors
      : "container h-16 px-4 sm:px-6 md:px-8 lg:px-20 flex items-center relative justify-between"; // Standard constrained layout

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-border/60 bg-card/85 backdrop-blur-xl supports-[backdrop-filter]:bg-card/75 shadow-card">
        {/* Applied dynamic wrapper classes here */}
        <div className={wrapperClasses}>
          {/* Logo */}
          <div className="flex w-full items-center">
            <div className="lg:hidden p-3 items-center justify-between">
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden h-9 w-9"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <div className="flex items-center justify-between rounded-full pl-2 sm:pl-3 pr-1 gap-1 sm:gap-2 py-1.5 shadow-sm w-fit">
                  <div className="flex flex-col justify-center space-y-[3px] m-1.5">
                    <div className="h-[3px] w-3 bg-muted-foreground/70 rounded-full self-start"></div>
                    <div className="h-[3px] w-[26px] bg-muted-foreground/70 rounded-full mx-auto"></div>
                    <div className="h-[3px] w-3 bg-muted-foreground/70 rounded-full self-end"></div>
                  </div>
                </div>
              </Button>
            </div>

            {/* Updated link based on userRole */}
            <a href={dashboardLink}>
              <img
                src={logoName}
                className="h-10 w-auto cursor-pointer block md:hidden"
                alt="Mobile Logo"
              />
              <img
                src={logo}
                className="h-12 w-auto cursor-pointer hidden md:block"
                alt="Desktop Logo"
              />
            </a>
          </div>

          {/* Desktop Nav Items */}
          {navItems.length > 0 && (
            <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 items-center space-x-6 xl:space-x-10">
              {navItems.map((item) => (
                <Button
                  key={item.name}
                  variant="ghost"
                  className={`text-sm font-semibold transition-colors ${
                    isActive(item.path)
                      ? "yuva-nav-pill-active"
                      : "text-foreground/80 hover:text-foreground hover:bg-muted/50 rounded-full px-4"
                  }`}
                  onClick={() => navigate(item.path)}
                >
                  {item.name}
                </Button>
              ))}
            </div>
          )}

          {/* Right Side Actions */}
          <div className="flex items-center space-x-2 sm:space-x-4 ml-auto lg:ml-0">
            <NotificationDropdown />

            {/* Desktop User Menu */}
            <div className="hidden lg:block">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center justify-between bg-secondary rounded-full pl-2 sm:pl-3 pr-1 gap-1 sm:gap-2 py-1.5 shadow-sm ring-1 ring-border/50 w-fit hover:ring-primary/30 transition-all">
                    <div className="flex flex-col justify-center space-y-[3px] m-1.5">
                      <div className="h-[3px] w-3 bg-muted-foreground/70 rounded-full self-start"></div>
                      <div className="h-[3px] w-[26px] bg-muted-foreground/70 rounded-full mx-auto"></div>
                      <div className="h-[3px] w-3 bg-muted-foreground/70 rounded-full self-end"></div>
                    </div>

                    <Avatar className="h-10 w-10 border-1 border-white shadow-md">
                      <AvatarImage
                        src={avatarUrl || undefined}
                        alt={userName}
                      />
                      <AvatarFallback className="text-sm bg-secondary text-secondary-foreground">
                        {profileLoading
                          ? "..."
                          : userName?.charAt(0).toUpperCase() ?? "U"}
                      </AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44 rounded-xl border-border/70 shadow-elevated p-1">
                  <DropdownMenuItem
                    onClick={handleProfileClick}
                    className="cursor-pointer rounded-lg hover:!text-primary hover:bg-primary/5 focus:bg-primary/5 transition-colors [&_svg]:hover:!text-primary"
                  >
                    <CircleUserRound className="mr-2 h-4 w-4" />
                    <span>My Profile</span>
                  </DropdownMenuItem>
                  {userRole === UserRole.CANDIDATE && (
                    <DropdownMenuItem
                      onClick={() => navigate("/candidate-tasks")}
                      className="cursor-pointer rounded-lg hover:!text-primary hover:bg-primary/5 focus:bg-primary/5 transition-colors [&_svg]:hover:!text-primary"
                    >
                      <Disc className="mr-2 h-4 w-4" />
                      <span>Applications</span>
                    </DropdownMenuItem>
                  )}

                  <DropdownMenuItem
                    onClick={() => navigate("")}
                    className="cursor-pointer rounded-lg hover:!text-primary hover:bg-primary/5 focus:bg-primary/5 transition-colors [&_svg]:hover:!text-primary"
                  >
                    <MessageSquare className="mr-2 h-4 w-4" />
                    <span>Feedbacks</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => navigate("")}
                    className="cursor-pointer rounded-lg hover:!text-primary hover:bg-primary/5 focus:bg-primary/5 transition-colors [&_svg]:hover:!text-primary"
                  >
                    <HelpCircle className="mr-2 h-4 w-4" />
                    <span>Help</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => navigate("/settings")}
                    className="cursor-pointer rounded-lg hover:!text-primary hover:bg-primary/5 focus:bg-primary/5 transition-colors [&_svg]:hover:!text-primary"
                  >
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => setShowSignOutDialog(true)}
                    className="cursor-pointer text-red-600 focus:bg-transparent focus:text-red-600"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Sign Out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {mobileSearchOpen && (
          <div className="lg:hidden border-t border-border/60 px-4 py-3 bg-card">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search"
                className="pl-10 w-full rounded-full"
                autoFocus
              />
            </div>
          </div>
        )}
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed left-0 top-16 bottom-0 w-72 bg-card shadow-elevated border-r border-border/60 overflow-y-auto">
            <div className="flex flex-col h-full">
              {/* User Section */}
              <div className="p-6 border-b">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-12 w-12 border-2 border-border">
                    <AvatarImage src={avatarUrl || undefined} alt={userName} />
                    <AvatarFallback className="text-sm bg-secondary text-secondary-foreground">
                      {profileLoading
                        ? "..."
                        : userName?.charAt(0).toUpperCase() ?? "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">
                      {userName}
                    </p>
                    <p className="text-xs text-muted-foreground capitalize">
                      {userRole || "Guest"}
                    </p>
                  </div>
                </div>
              </div>

              {navItems.length > 0 && (
                <div className="py-2 border-b">
                  {navItems.map((item) => (
                    <button
                      key={item.name}
                      onClick={() => handleNavigation(item.path)}
                      className={`w-full text-left px-6 py-3 text-sm font-medium transition-colors ${
                        isActive(item.path)
                          ? "text-primary bg-primary/10"
                          : "text-foreground/80 hover:bg-muted/60"
                      }`}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex-1 py-2">
                <button
                  onClick={handleProfileClick}
                  className="w-full text-left px-6 py-3 text-sm text-foreground/80 hover:bg-muted/60 flex items-center transition-colors"
                >
                  <CircleUserRound className="mr-3 h-5 w-5 text-muted-foreground" />
                  My Profile
                </button>
                {userRole === UserRole.CANDIDATE && (
                  <button
                    onClick={() => {
                      navigate("/candidate-tasks");
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-left px-6 py-3 text-sm text-foreground/80 hover:bg-muted/60 flex items-center transition-colors"
                  >
                    <Disc className="mr-3 h-5 w-5 text-muted-foreground" />
                    Applications
                  </button>
                )}
                <button
                  onClick={() => {
                    navigate("");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-6 py-3 text-sm text-foreground/80 hover:bg-muted/60 flex items-center transition-colors"
                >
                  <MessageSquare className="mr-3 h-5 w-5 text-muted-foreground" />
                  Feedbacks
                </button>
                <button
                  onClick={() => {
                    navigate("");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-6 py-3 text-sm text-foreground/80 hover:bg-muted/60 flex items-center transition-colors"
                >
                  <HelpCircle className="mr-3 h-5 w-5 text-muted-foreground" />
                  Help
                </button>
                <button
                  onClick={() => {
                    navigate("/settings");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-6 py-3 text-sm text-foreground/80 hover:bg-muted/60 flex items-center transition-colors"
                >
                  <Settings className="mr-3 h-5 w-5 text-muted-foreground" />
                  Settings
                </button>
                <button
                  onClick={() => setShowSignOutDialog(true)}
                  className="w-full text-left px-6 py-3 text-sm font-medium text-red-600 hover:bg-red-50 flex items-center justify-center mt-4"
                >
                  <LogOut className="mr-2 h-5 w-5" />
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Dialog open={showSignOutDialog} onOpenChange={setShowSignOutDialog}>
        <DialogContent className="sm:max-w-md rounded-2xl p-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-foreground">Sign Out</DialogTitle>
          </DialogHeader>
          
          <div className="py-2">
            <p className="text-sm text-muted-foreground">
              Are you sure you want to sign out of your account?
            </p>
          </div>

          <div className="flex justify-end gap-3 mt-4">
            <Button 
              variant="outline" 
              onClick={() => setShowSignOutDialog(false)} 
              className="rounded-full px-6"
              disabled={isSigningOut}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={confirmSignOut}
              disabled={isSigningOut}
              className="rounded-full px-6"
            >
              {isSigningOut ? "Signing out..." : "Sign Out"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Navbar;