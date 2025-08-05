import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Course } from "@shared/schema";
import { useTranslation } from "@/hooks/useTranslation";
import { 
  BookOpen, 
  Code, 
  Cpu, 
  Brain, 
  Palette, 
  Globe, 
  Shield,
  Calculator,
  Search,
  Menu,
  Users,
  Clock,
  Star,
  ChevronRight,
  Home,
  Settings,
  HelpCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface DashboardLayoutProps {
  onCourseSelect: (course: Course) => void;
}

export function DashboardLayout({ onCourseSelect }: DashboardLayoutProps) {
  const { t } = useTranslation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("dashboard");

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
    { id: "Mathematics", name: t("Mathematics"), icon: Calculator, color: "bg-blue-500", count: 0 },
    { id: "Programming", name: t("Programming"), icon: Code, color: "bg-green-500", count: 0 },
    { id: "Systems", name: t("Systems"), icon: Cpu, color: "bg-purple-500", count: 0 },
    { id: "AI/ML", name: t("AI/ML"), icon: Brain, color: "bg-red-500", count: 0 },
    { id: "Graphics", name: t("Graphics"), icon: Palette, color: "bg-orange-500", count: 0 },
    { id: "Web Development", name: t("Web Development"), icon: Globe, color: "bg-cyan-500", count: 0 },
    { id: "Security", name: t("Security"), icon: Shield, color: "bg-yellow-500", count: 0 },
  ];

  // Count courses by category
  const categoriesWithCounts = categories.map(category => ({
    ...category,
    count: allCourses?.filter(course => course.category === category.id).length || 0
  }));

  const totalCourses = allCourses?.length || 0;
  const totalUniversities = new Set(allCourses?.map(course => course.university)).size || 0;

  const sidebarItems = [
    { id: "dashboard", name: "Dashboard", icon: Home },
    { id: "courses", name: "All Courses", icon: BookOpen },
    { id: "featured", name: "Featured", icon: Star },
    { id: "tools", name: "Developer Tools", icon: Settings },
    { id: "help", name: "Help & Support", icon: HelpCircle },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-white shadow-lg transition-all duration-300 flex flex-col`}>
        {/* Logo */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <BookOpen className="h-5 w-5 text-white" />
            </div>
            {sidebarOpen && (
              <div>
                <h1 className="text-xl font-bold text-gray-900">KellenCS</h1>
                <p className="text-xs text-gray-500">Open Sources</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeSection === item.id
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {sidebarOpen && <span className="text-sm font-medium">{item.name}</span>}
                </button>
              );
            })}
          </div>

          {sidebarOpen && (
            <div className="mt-8">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                Categories
              </h3>
              <div className="space-y-2">
                {categoriesWithCounts.slice(0, 4).map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setActiveSection(`category-${category.id}`)}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className="h-4 w-4" />
                        <span className="text-sm">{category.name}</span>
                      </div>
                      <span className="text-xs text-gray-400">{category.count}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </nav>

        {/* Toggle Button */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center justify-center p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Welcome back to <span className="text-blue-600">KellenCS.io</span>
              </h1>
              <p className="text-gray-600 mt-1">
                Continue exploring the world of computer science and innovation. Your learning journey in CS starts here.
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search courses, topics, or universities..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-80"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6">
          {searchQuery ? (
            <SearchResults searchResults={searchResults} searchQuery={searchQuery} onCourseSelect={onCourseSelect} />
          ) : activeSection === "dashboard" ? (
            <DashboardContent 
              totalCourses={totalCourses}
              totalUniversities={totalUniversities}
              categories={categoriesWithCounts}
              featuredCourses={featuredCourses}
              onCourseSelect={onCourseSelect}
              onSectionChange={setActiveSection}
            />
          ) : activeSection.startsWith("category-") ? (
            <CategoryView 
              categoryId={activeSection.replace("category-", "")}
              onCourseSelect={onCourseSelect}
            />
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">Content for {activeSection} coming soon...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SearchResults({ searchResults, searchQuery, onCourseSelect }: {
  searchResults: Course[] | undefined;
  searchQuery: string;
  onCourseSelect: (course: Course) => void;
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Search Results for "{searchQuery}"
      </h2>
      {searchResults && searchResults.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {searchResults.map((course) => (
            <CourseCard key={course.id} course={course} onCourseSelect={onCourseSelect} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500">No courses found matching your search.</p>
        </div>
      )}
    </div>
  );
}

function DashboardContent({ 
  totalCourses, 
  totalUniversities, 
  categories, 
  featuredCourses, 
  onCourseSelect,
  onSectionChange 
}: {
  totalCourses: number;
  totalUniversities: number;
  categories: any[];
  featuredCourses: Course[] | undefined;
  onCourseSelect: (course: Course) => void;
  onSectionChange: (section: string) => void;
}) {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Courses</p>
              <p className="text-3xl font-bold text-blue-600">{totalCourses}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <BookOpen className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <p className="text-xs text-green-600 mt-2">+6 new this week</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Universities</p>
              <p className="text-3xl font-bold text-green-600">{totalUniversities}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <Users className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <p className="text-xs text-green-600 mt-2">World-class institutions</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Learning Hours</p>
              <p className="text-3xl font-bold text-purple-600">{totalCourses * 40}+</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <Clock className="h-8 w-8 text-purple-600" />
            </div>
          </div>
          <p className="text-xs text-green-600 mt-2">Premium content</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Featured</p>
              <p className="text-3xl font-bold text-orange-600">{featuredCourses?.length || 0}</p>
            </div>
            <div className="bg-orange-100 p-3 rounded-full">
              <Star className="h-8 w-8 text-orange-600" />
            </div>
          </div>
          <p className="text-xs text-green-600 mt-2">Top rated courses</p>
        </div>
      </div>

      {/* Course Categories Grid */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Course Categories</h2>
          <Button variant="ghost" className="text-blue-600 hover:text-blue-700">
            View All <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => onSectionChange(`category-${category.id}`)}
                className="p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all text-left group"
              >
                <div className="flex items-center space-x-3 mb-3">
                  <div className={`p-2 rounded-lg ${category.color} bg-opacity-10`}>
                    <Icon className={`h-6 w-6 text-gray-700 group-hover:${category.color.replace('bg-', 'text-')}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{category.name}</h3>
                    <p className="text-sm text-gray-600">{category.count} courses</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Courses */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Featured Courses</h2>
          <Button variant="ghost" className="text-blue-600 hover:text-blue-700">
            View All <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCourses?.slice(0, 6).map((course) => (
            <CourseCard key={course.id} course={course} onCourseSelect={onCourseSelect} />
          ))}
        </div>
      </div>
    </div>
  );
}

function CategoryView({ categoryId, onCourseSelect }: { categoryId: string; onCourseSelect: (course: Course) => void }) {
  const { data: courses } = useQuery<Course[]>({
    queryKey: ["/api/courses/category", categoryId],
  });

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">{categoryId} Courses</h2>
      {courses ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} onCourseSelect={onCourseSelect} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500">Loading courses...</p>
        </div>
      )}
    </div>
  );
}

function CourseCard({ course, onCourseSelect }: { course: Course; onCourseSelect: (course: Course) => void }) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
         onClick={() => onCourseSelect(course)}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-1">{course.title}</h3>
          <p className="text-sm text-gray-600">{course.university}</p>
        </div>
        {course.featured && (
          <Star className="h-4 w-4 text-yellow-500 fill-current" />
        )}
      </div>
      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{course.description}</p>
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>{course.duration}</span>
        <span className="bg-gray-100 px-2 py-1 rounded">{course.difficulty}</span>
      </div>
    </div>
  );
}