import { useQuery } from "@tanstack/react-query";
import { Course } from "@shared/schema";
import { CourseCard } from "./CourseCard";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

interface CourseCategoriesProps {
  onCourseSelect: (course: Course) => void;
  activeCategory?: string;
}

export function CourseCategories({ onCourseSelect, activeCategory = "all" }: CourseCategoriesProps) {
  // Filter categories based on active selection
  const allCategories = [
    { name: "Mathematics", icon: "fas fa-calculator" },
    { name: "Programming", icon: "fas fa-code" },
    { name: "Systems", icon: "fas fa-microchip" },
    { name: "AI/ML", icon: "fas fa-brain" },
    { name: "Graphics", icon: "fas fa-cube" },
    { name: "Web Development", icon: "fas fa-globe" },
    { name: "Security", icon: "fas fa-shield-alt" }
  ];
  
  const categories = activeCategory === "all" 
    ? allCategories.slice(0, 3) // Show first 3 categories for "all"
    : allCategories.filter(cat => cat.name === activeCategory);

  return (
    <section className="bg-slate-100 py-16" id="categories">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
          {activeCategory === "all" ? "Course Categories" : `${activeCategory} Courses`}
        </h2>
        
        {categories.map((category) => (
          <CategorySection
            key={category.name}
            category={category}
            onCourseSelect={onCourseSelect}
          />
        ))}
      </div>
    </section>
  );
}

interface CategorySectionProps {
  category: { name: string; icon: string };
  onCourseSelect: (course: Course) => void;
}

function CategorySection({ category, onCourseSelect }: CategorySectionProps) {
  const { data: courses, isLoading } = useQuery<Course[]>({
    queryKey: ["/api/courses/category", category.name],
  });

  if (isLoading) {
    return (
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-semibold text-slate-900 flex items-center">
            <i className={`${category.icon} text-primary-600 mr-3`}></i>
            {category.name}
          </h3>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg p-4 animate-pulse">
              <div className="h-4 bg-slate-200 rounded mb-2"></div>
              <div className="h-6 bg-slate-200 rounded mb-2"></div>
              <div className="h-4 bg-slate-200 rounded mb-3"></div>
              <div className="h-8 bg-slate-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-semibold text-slate-900 flex items-center">
          <i className={`${category.icon} text-primary-600 mr-3`}></i>
          {category.name}
        </h3>
        <Button 
          variant="ghost" 
          className="text-primary-600 hover:text-primary-700 font-medium"
          onClick={() => {
            // Filter courses by category and scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          View All <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {courses?.slice(0, 4).map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onWatch={onCourseSelect}
            size="small"
          />
        ))}
      </div>
    </div>
  );
}
