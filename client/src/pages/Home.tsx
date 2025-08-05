import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Course } from "@shared/schema";
import { YouTubePlaylistLayout } from "@/components/YouTubePlaylistLayout";

export default function Home() {
  const { data: allCourses } = useQuery<Course[]>({
    queryKey: ["/api/courses"],
  });

  const { data: featuredCourses } = useQuery<Course[]>({
    queryKey: ["/api/courses/featured"],
  });

  // Start with first featured course or first course
  const defaultCourse = featuredCourses?.[0] || allCourses?.[0];

  return (
    <YouTubePlaylistLayout 
      defaultCourse={defaultCourse}
      allCourses={allCourses || []}
    />
  );
}
