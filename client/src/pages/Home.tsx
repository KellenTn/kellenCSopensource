import { useState } from "react";
import { Course } from "@shared/schema";
import { DashboardLayout } from "../components/DashboardLayout";
import { CourseDetailModal } from "../components/CourseDetailModal";

export default function Home() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const handleCourseSelect = (course: Course) => {
    setSelectedCourse(course);
  };

  const handleCloseModal = () => {
    setSelectedCourse(null);
  };

  return (
    <>
      <DashboardLayout onCourseSelect={handleCourseSelect} />
      
      <CourseDetailModal
        course={selectedCourse}
        open={!!selectedCourse}
        onClose={handleCloseModal}
      />
    </>
  );
}
