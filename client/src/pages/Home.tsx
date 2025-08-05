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
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LanguageSelector } from "@/components/LanguageSelector";

export default function Home() {
  const { t } = useTranslation();
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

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
    { id: "Mathematics", name: t("Mathematics"), icon: "🧮", color: "bg-blue-500" },
    { id: "Programming", name: t("Programming"), icon: "💻", color: "bg-green-500" },
    { id: "Systems", name: t("Systems"), icon: "⚙️", color: "bg-purple-500" },
    { id: "AI/ML", name: t("AI/ML"), icon: "🤖", color: "bg-red-500" },
    { id: "Graphics", name: t("Graphics"), icon: "🎨", color: "bg-orange-500" },
    { id: "Web Development", name: t("Web Development"), icon: "🌐", color: "bg-cyan-500" },
    { id: "Security", name: t("Security"), icon: "🔒", color: "bg-yellow-500" },
  ];

  const displayedCourses = searchQuery ? searchResults : allCourses;
  const totalCourses = allCourses?.length || 0;
  const totalUniversities = new Set(allCourses?.map(course => course.university)).size || 0;

  const handleCourseClick = (courseId: string) => {
    setLocation(`/course/${courseId}`);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">KellenCS Open Sources</h1>
                <p className="text-sm text-gray-600">World-class computer science education</p>
              </div>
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
              <LanguageSelector />
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Free Access to World-Class CS Education
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            {totalCourses}+ premium computer science, AI, and ML courses from top universities worldwide. 
            Start learning with direct video access - no registration required.
          </p>
          <div className="flex items-center justify-center space-x-8 text-blue-100">
            <div className="text-center">
              <div className="text-3xl font-bold">{totalCourses}+</div>
              <div className="text-sm">Courses</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">{totalUniversities}+</div>
              <div className="text-sm">Universities</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">{totalCourses * 40}+</div>
              <div className="text-sm">Hours</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {searchQuery ? (
          <SearchResults 
            searchResults={searchResults} 
            searchQuery={searchQuery} 
            onCourseClick={handleCourseClick}
          />
        ) : (
          <>
            {/* Featured Courses */}
            <section className="mb-16">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-gray-900">Featured Courses</h3>
                <Button variant="ghost" className="text-blue-600 hover:text-blue-700">
                  View All Featured <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {featuredCourses?.slice(0, 8).map((course) => (
                  <CourseCard 
                    key={course.id} 
                    course={course} 
                    onCourseClick={handleCourseClick}
                    featured
                  />
                ))}
              </div>
            </section>

            {/* Categories */}
            <section className="mb-16">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Browse by Category</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {categories.map((category) => {
                  const categoryCount = allCourses?.filter(course => course.category === category.id).length || 0;
                  return (
                    <div key={category.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center text-2xl`}>
                          {category.icon}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{category.name}</h4>
                          <p className="text-sm text-gray-600">{categoryCount} courses</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* All Courses */}
            <section>
              <h3 className="text-2xl font-bold text-gray-900 mb-8">All Courses</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {allCourses?.map((course) => (
                  <CourseCard 
                    key={course.id} 
                    course={course} 
                    onCourseClick={handleCourseClick}
                  />
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}

function SearchResults({ searchResults, searchQuery, onCourseClick }: {
  searchResults: Course[] | undefined;
  searchQuery: string;
  onCourseClick: (courseId: string) => void;
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-8">
        Search Results for "{searchQuery}"
      </h2>
      {searchResults && searchResults.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {searchResults.map((course) => (
            <CourseCard 
              key={course.id} 
              course={course} 
              onCourseClick={onCourseClick}
            />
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

function CourseCard({ course, onCourseClick, featured = false }: {
  course: Course;
  onCourseClick: (courseId: string) => void;
  featured?: boolean;
}) {
  return (
    <div 
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all cursor-pointer group"
      onClick={() => onCourseClick(course.id)}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
              {course.title}
            </h4>
            {featured && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
          </div>
          <p className="text-sm text-gray-600 mb-2">{course.university}</p>
          <p className="text-sm text-gray-500">{course.instructor}</p>
        </div>
      </div>
      
      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{course.description}</p>
      
      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
        <div className="flex items-center space-x-3">
          <span className="flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            {course.duration}
          </span>
          <span className="flex items-center">
            <Users className="h-4 w-4 mr-1" />
            {course.lectures?.length || 0}
          </span>
        </div>
        <span className="bg-gray-100 px-2 py-1 rounded text-xs font-medium">
          {course.difficulty}
        </span>
      </div>
      
      <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
        <Play className="h-4 w-4 mr-2" />
        Start Learning
      </Button>
    </div>
  );
}
