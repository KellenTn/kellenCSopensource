import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Course } from "@shared/schema";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { CategoryNavigation } from "@/components/CategoryNavigation";
import { FeaturedCourses } from "@/components/FeaturedCourses";
import { CourseCategories } from "@/components/CourseCategories";
import { CourseDetailModal } from "@/components/CourseDetailModal";
import { ToolsSection } from "@/components/ToolsSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const { data: searchResults } = useQuery<Course[]>({
    queryKey: ["/api/courses/search", searchQuery],
    enabled: searchQuery.length > 0,
  });

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleCourseSelect = (course: Course) => {
    setSelectedCourse(course);
  };

  const handleCloseModal = () => {
    setSelectedCourse(null);
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    // Scroll to categories section when category changes
    if (category !== "all") {
      setTimeout(() => {
        document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header onSearch={handleSearch} />
      
      {searchQuery ? (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">
              Search Results for "{searchQuery}"
            </h2>
            {searchResults && searchResults.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {searchResults.map((course) => (
                  <div key={course.id} className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
                    <p className="text-slate-600 mb-4">{course.description}</p>
                    <button 
                      onClick={() => handleCourseSelect(course)}
                      className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                    >
                      View Course
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-slate-500">No courses found matching your search.</p>
              </div>
            )}
          </div>
        </section>
      ) : (
        <>
          <HeroSection />
          <CategoryNavigation 
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
          />
          <section id="courses">
            <FeaturedCourses onCourseSelect={handleCourseSelect} />
          </section>
          <section id="categories">
            <CourseCategories 
              onCourseSelect={handleCourseSelect} 
              activeCategory={activeCategory}
            />
          </section>
          <section id="tools">
            <ToolsSection />
          </section>
        </>
      )}
      
      <Footer />
      
      <CourseDetailModal
        course={selectedCourse}
        open={!!selectedCourse}
        onClose={handleCloseModal}
      />
    </div>
  );
}
