import { useQuery } from "@tanstack/react-query";
import { Course } from "@shared/schema";
import { CourseCard } from "./CourseCard";

interface FeaturedCoursesProps {
  onCourseSelect: (course: Course) => void;
}

export function FeaturedCourses({ onCourseSelect }: FeaturedCoursesProps) {
  const { data: featuredCourses, isLoading } = useQuery<Course[]>({
    queryKey: ["/api/courses/featured"],
  });

  if (isLoading) {
    return (
      <section className="py-16" id="courses">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Featured Courses</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Hand-picked courses that provide the best learning experience from top universities
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl shadow-lg p-6 animate-pulse">
                <div className="w-full h-48 bg-slate-200 rounded-lg mb-4"></div>
                <div className="h-4 bg-slate-200 rounded mb-2"></div>
                <div className="h-6 bg-slate-200 rounded mb-2"></div>
                <div className="h-16 bg-slate-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Featured Courses</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Hand-picked courses that provide the best learning experience from top universities
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCourses?.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onWatch={onCourseSelect}
              size="large"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
