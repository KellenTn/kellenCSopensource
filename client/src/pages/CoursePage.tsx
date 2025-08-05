import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Course } from "@shared/schema";
import { YouTubePlaylistLayout } from "@/components/YouTubePlaylistLayout";

export default function CoursePage() {
  const { courseId } = useParams<{ courseId: string }>();

  const { data: allCourses } = useQuery<Course[]>({
    queryKey: ["/api/courses"],
  });

  const selectedCourse = allCourses?.find(course => course.id === courseId);

  if (!selectedCourse) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Course not found</h1>
          <p className="text-gray-400">The requested course could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <YouTubePlaylistLayout 
      selectedCourse={selectedCourse}
      allCourses={allCourses || []}
    />
  );
}