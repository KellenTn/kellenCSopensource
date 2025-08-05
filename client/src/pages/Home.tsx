import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Course } from "@shared/schema";
import { useLocation } from "wouter";
import { useTranslation } from "@/hooks/useTranslation";
import { 
  BookOpen, 
  Search, 
  Star, 
  Clock, 
  Users,
  Play,
  ChevronRight,
  Menu,
  Home as HomeIcon,
  GraduationCap,
  TrendingUp,
  Settings,
  HelpCircle,
  User,
  Award,
  Target,
  Calendar,
  Lightbulb
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LanguageSelector } from "@/components/LanguageSelector";

export default function Home() {
  const { t } = useTranslation();
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeView, setActiveView] = useState("dashboard");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: allCourses } = useQuery<Course[]>({
    queryKey: ["/api/courses"],
  });

  const { data: featuredCourses } = useQuery<Course[]>({
    queryKey: ["/api/courses/featured"],
  });

  const { data: searchResults } = useQuery<Course[]>({
    queryKey: ["/api/courses/search", searchQuery],
    enabled: searchQuery.length > 0,
  });

  const categories = [
    { id: "Mathematics", name: t("Mathematics"), icon: "🧮", count: 0 },
    { id: "Programming", name: t("Programming"), icon: "💻", count: 0 },
    { id: "Systems", name: t("Systems"), icon: "⚙️", count: 0 },
    { id: "AI/ML", name: t("AI/ML"), icon: "🤖", count: 0 },
    { id: "Graphics", name: t("Graphics"), icon: "🎨", count: 0 },
    { id: "Web Development", name: t("Web Development"), icon: "🌐", count: 0 },
    { id: "Security", name: t("Security"), icon: "🔒", count: 0 },
  ];

  // Calculate category counts
  categories.forEach(category => {
    category.count = allCourses?.filter(course => course.category === category.id).length || 0;
  });

  const totalCourses = allCourses?.length || 0;
  const totalUniversities = new Set(allCourses?.map(course => course.university)).size || 0;
  const totalHours = totalCourses * 40;

  const handleCourseClick = (courseId: string) => {
    setLocation(`/course/${courseId}`);
  };

  const handleViewChange = (view: string) => {
    setActiveView(view);
    setSelectedCategory(null);
    setSearchQuery("");
  };

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setActiveView("category");
  };

  // Filter courses based on active view
  const getDisplayedCourses = () => {
    if (searchQuery && searchResults) {
      return searchResults;
    }
    
    switch (activeView) {
      case "all-courses":
        return allCourses || [];
      case "featured":
        return featuredCourses || [];
      case "category":
        return selectedCategory 
          ? allCourses?.filter(course => course.category === selectedCategory) || []
          : [];
      case "dashboard":
      default:
        return featuredCourses?.slice(0, 8) || [];
    }
  };

  const getPageTitle = () => {
    if (searchQuery) return `Search Results for "${searchQuery}"`;
    switch (activeView) {
      case "all-courses": return "All Courses";
      case "featured": return "Featured Courses";
      case "category": return selectedCategory ? `${selectedCategory} Courses` : "Courses";
      case "dashboard":
      default: return "Dashboard";
    }
  };

  const isShowingDashboard = activeView === "dashboard" && !searchQuery;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`bg-white border-r border-gray-200 transition-all duration-300 ${
        sidebarCollapsed ? 'w-16' : 'w-64'
      }`}>
        {/* Logo */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <BookOpen className="h-5 w-5 text-white" />
            </div>
            {!sidebarCollapsed && (
              <div>
                <h1 className="text-lg font-bold text-gray-900">KellenCS.io</h1>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="p-4 space-y-6">
          {/* Main Navigation */}
          <div>
            <div className="space-y-1">
              <div 
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg cursor-pointer ${
                  activeView === "dashboard" 
                    ? "bg-blue-50 text-blue-700" 
                    : "text-gray-600 hover:bg-gray-50"
                }`}
                onClick={() => handleViewChange("dashboard")}
              >
                <HomeIcon className="h-5 w-5" />
                {!sidebarCollapsed && <span className="font-medium">Dashboard</span>}
              </div>
              <div 
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg cursor-pointer ${
                  activeView === "all-courses" 
                    ? "bg-blue-50 text-blue-700" 
                    : "text-gray-600 hover:bg-gray-50"
                }`}
                onClick={() => handleViewChange("all-courses")}
              >
                <GraduationCap className="h-5 w-5" />
                {!sidebarCollapsed && <span>All Courses</span>}
              </div>
              <div 
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg cursor-pointer ${
                  activeView === "featured" 
                    ? "bg-blue-50 text-blue-700" 
                    : "text-gray-600 hover:bg-gray-50"
                }`}
                onClick={() => handleViewChange("featured")}
              >
                <Star className="h-5 w-5" />
                {!sidebarCollapsed && <span>Featured</span>}
              </div>
              <div className="flex items-center space-x-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
                <Target className="h-5 w-5" />
                {!sidebarCollapsed && <span>My Learning</span>}
              </div>
            </div>
          </div>

          {/* Categories */}
          {!sidebarCollapsed && (
            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                Categories
              </h3>
              <div className="space-y-1">
                {categories.map((category) => (
                  <div 
                    key={category.id} 
                    className={`flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer ${
                      selectedCategory === category.id
                        ? "bg-blue-50 text-blue-700"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                    onClick={() => handleCategoryClick(category.id)}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-sm">{category.icon}</span>
                      <span className="text-sm">{category.name}</span>
                    </div>
                    <span className="text-xs text-gray-400">{category.count}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tools */}
          {!sidebarCollapsed && (
            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                Learning Tools
              </h3>
              <div className="space-y-1">
                <div className="flex items-center space-x-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
                  <Award className="h-5 w-5" />
                  <span className="text-sm">Progress Tracker</span>
                </div>
                <div className="flex items-center space-x-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
                  <Calendar className="h-5 w-5" />
                  <span className="text-sm">Study Planner</span>
                </div>
                <div className="flex items-center space-x-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
                  <Lightbulb className="h-5 w-5" />
                  <span className="text-sm">AI Study Assistant</span>
                </div>
              </div>
            </div>
          )}

          {/* Bottom Navigation */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
                <Settings className="h-5 w-5" />
                {!sidebarCollapsed && <span className="text-sm">Settings</span>}
              </div>
              <div className="flex items-center space-x-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
                <HelpCircle className="h-5 w-5" />
                {!sidebarCollapsed && <span className="text-sm">Help</span>}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              >
                <Menu className="h-5 w-5" />
              </Button>
              <h1 className="text-2xl font-bold text-gray-900">{getPageTitle()}</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-80"
                />
              </div>
              <LanguageSelector />
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 p-6 overflow-auto">
          {isShowingDashboard ? (
            <>
              {/* Welcome Section */}
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  Welcome back to <span className="text-blue-600">KellenCS.io</span>
                </h2>
                <p className="text-gray-600 text-lg">
                  Continue exploring the world of computer science and innovation. Your learning journey starts here.
                </p>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Courses</p>
                      <p className="text-3xl font-bold text-gray-900">{totalCourses}</p>
                      <p className="text-sm text-green-600">+{Math.floor(totalCourses * 0.1)} this month</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <GraduationCap className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Universities</p>
                      <p className="text-3xl font-bold text-gray-900">{totalUniversities}</p>
                      <p className="text-sm text-green-600">Top-tier institutions</p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <Award className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Learning Hours</p>
                      <p className="text-3xl font-bold text-gray-900">{totalHours}+</p>
                      <p className="text-sm text-green-600">Available content</p>
                    </div>
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Clock className="h-6 w-6 text-purple-600" />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Featured Courses</p>
                      <p className="text-3xl font-bold text-gray-900">{featuredCourses?.length || 0}</p>
                      <p className="text-sm text-green-600">Hand-picked quality</p>
                    </div>
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <Star className="h-6 w-6 text-yellow-600" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Sections */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Start Learning Section */}
                <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-gray-900">Start Your Learning Journey</h3>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleViewChange("all-courses")}
                    >
                      View All Courses <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                  
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Calendar className="h-8 w-8 text-blue-600" />
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Ready to level up your skills?</h4>
                    <p className="text-gray-600 mb-6 max-w-md mx-auto">
                      Explore world-class computer science courses from top universities. Start with our featured content.
                    </p>
                    <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                      <Button 
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                        onClick={() => featuredCourses?.[0] && handleCourseClick(featuredCourses[0].id)}
                      >
                        <Play className="h-4 w-4 mr-2" />
                        Start Featured Course
                      </Button>
                      <Button 
                        variant="outline"
                        onClick={() => handleViewChange("all-courses")}
                      >
                        <GraduationCap className="h-4 w-4 mr-2" />
                        Browse All Courses
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Quick Start */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Start</h3>
                  
                  <div className="text-center py-8">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Lightbulb className="h-6 w-6 text-blue-600" />
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2">Begin Your First Course</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Ideas are waiting to be discovered. Start your learning journey now!
                    </p>
                    <Button 
                      size="sm" 
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                      onClick={() => featuredCourses?.[0] && handleCourseClick(featuredCourses[0].id)}
                    >
                      Get Started
                    </Button>
                  </div>
                </div>
              </div>
            </>
          ) : null}

          {/* Course Grid for all views */}
          <div className={isShowingDashboard ? "mt-8" : ""}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">
                {activeView === "dashboard" ? "Featured Courses" : getPageTitle()}
              </h3>
              {activeView === "dashboard" && (
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleViewChange("featured")}
                >
                  View All <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {getDisplayedCourses().map((course) => (
                <CourseCard 
                  key={course.id} 
                  course={course} 
                  onCourseClick={handleCourseClick}
                />
              ))}
            </div>

            {getDisplayedCourses().length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No courses found.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function CourseCard({ course, onCourseClick }: {
  course: Course;
  onCourseClick: (courseId: string) => void;
}) {
  return (
    <div 
      className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-all cursor-pointer group"
      onClick={() => onCourseClick(course.id)}
    >
      <div className="mb-3">
        <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-1 line-clamp-2">
          {course.title}
        </h4>
        <p className="text-sm text-gray-600">{course.university}</p>
      </div>
      
      <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
        <span className="flex items-center">
          <Clock className="h-3 w-3 mr-1" />
          {course.duration}
        </span>
        <span className="flex items-center">
          <Users className="h-3 w-3 mr-1" />
          {course.lectures?.length || 0}
        </span>
      </div>
      
      <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
        <Play className="h-3 w-3 mr-2" />
        Start Learning
      </Button>
    </div>
  );
}
