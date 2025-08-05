import { useQuery } from "@tanstack/react-query";
import { Course } from "@shared/schema";
import { useState } from "react";
import { Link } from "wouter";
import { ChevronRight, BookOpen, Users, Clock, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/useTranslation";

interface ProfessionalCategoriesProps {
  onCourseSelect: (course: Course) => void;
}

export function ProfessionalCategories({ onCourseSelect }: ProfessionalCategoriesProps) {
  const { t } = useTranslation();
  
  const categories = [
    {
      id: "Mathematics",
      name: t("Mathematics"),
      icon: "fas fa-calculator",
      color: "bg-blue-500",
      gradient: "from-blue-500 to-blue-600",
      description: t("Foundation mathematical concepts for computer science"),
      subcategories: ["Calculus", "Linear Algebra", "Discrete Math", "Probability"]
    },
    {
      id: "Programming", 
      name: t("Programming"),
      icon: "fas fa-code",
      color: "bg-green-500",
      gradient: "from-green-500 to-green-600", 
      description: t("Programming languages, algorithms, and software development"),
      subcategories: ["Algorithms", "Data Structures", "Software Engineering", "OOP"]
    },
    {
      id: "Systems",
      name: t("Systems"),
      icon: "fas fa-microchip",
      color: "bg-purple-500",
      gradient: "from-purple-500 to-purple-600",
      description: t("Computer systems, operating systems, and architecture"),
      subcategories: ["Operating Systems", "Computer Architecture", "Distributed Systems", "Networks"]
    },
    {
      id: "AI/ML",
      name: t("AI/ML"),
      icon: "fas fa-brain",
      color: "bg-red-500", 
      gradient: "from-red-500 to-red-600",
      description: t("Artificial intelligence and machine learning technologies"),
      subcategories: ["Machine Learning", "Deep Learning", "Computer Vision", "NLP"]
    },
    {
      id: "Graphics",
      name: t("Graphics"),
      icon: "fas fa-cube",
      color: "bg-orange-500",
      gradient: "from-orange-500 to-orange-600",
      description: t("Computer graphics, rendering, and visualization"),
      subcategories: ["3D Graphics", "Rendering", "Animation", "Game Development"]
    },
    {
      id: "Web Development",
      name: t("Web Development"),
      icon: "fas fa-globe",
      color: "bg-cyan-500",
      gradient: "from-cyan-500 to-cyan-600",
      description: t("Web technologies and full-stack development"),
      subcategories: ["Frontend", "Backend", "Full Stack", "Mobile"]
    },
    {
      id: "Security",
      name: t("Security"),
      icon: "fas fa-shield-alt",
      color: "bg-yellow-500",
      gradient: "from-yellow-500 to-yellow-600",
      description: t("Cybersecurity and information security"),
      subcategories: ["Cryptography", "Network Security", "Web Security", "System Security"]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">
            {t("Professional Course Categories")}
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            {t("Explore world-class computer science courses from top universities, organized by professional domains")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onCourseSelect={onCourseSelect}
            />
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              {t("Complete Learning Pathways")}
            </h3>
            <p className="text-slate-600 mb-6">
              {t("Follow structured learning paths from beginner to advanced levels in each domain")}
            </p>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                  <BookOpen className="h-8 w-8 text-blue-600" />
                </div>
                <h4 className="font-semibold text-slate-900 mb-2">{t("84+ Courses")}</h4>
                <p className="text-sm text-slate-600">{t("From top universities")}</p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                  <Users className="h-8 w-8 text-green-600" />
                </div>
                <h4 className="font-semibold text-slate-900 mb-2">{t("Expert Instructors")}</h4>
                <p className="text-sm text-slate-600">{t("World-renowned professors")}</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                  <Star className="h-8 w-8 text-purple-600" />
                </div>
                <h4 className="font-semibold text-slate-900 mb-2">{t("Complete Materials")}</h4>
                <p className="text-sm text-slate-600">{t("Videos, assignments, resources")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface CategoryCardProps {
  category: {
    id: string;
    name: string;
    icon: string;
    color: string;
    gradient: string;
    description: string;
    subcategories: string[];
  };
  onCourseSelect: (course: Course) => void;
}

function CategoryCard({ category, onCourseSelect }: CategoryCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { t } = useTranslation();
  
  const { data: courses, isLoading } = useQuery<Course[]>({
    queryKey: ["/api/courses/category", category.id],
  });

  const courseCount = courses?.length || 0;
  const featuredCourses = courses?.filter(c => c.featured).length || 0;

  return (
    <div 
      className="group relative bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header with gradient */}
      <div className={`bg-gradient-to-r ${category.gradient} p-6 text-white relative`}>
        <div className="flex items-center justify-between mb-4">
          <div className="bg-white/20 rounded-lg p-3">
            <i className={`${category.icon} text-2xl`}></i>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{courseCount}</div>
            <div className="text-sm opacity-90">{t("courses")}</div>
          </div>
        </div>
        <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
        <p className="text-white/90 text-sm">{category.description}</p>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-6">
          <h4 className="font-semibold text-slate-900 mb-3">{t("Key Areas")}</h4>
          <div className="flex flex-wrap gap-2">
            {category.subcategories.map((sub) => (
              <span 
                key={sub}
                className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm font-medium"
              >
                {t(sub)}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600 flex items-center">
              <Star className="h-4 w-4 mr-1 text-yellow-500" />
              {t("Featured")}
            </span>
            <span className="font-semibold text-slate-900">{featuredCourses}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600 flex items-center">
              <Clock className="h-4 w-4 mr-1 text-blue-500" />
              {t("Total Hours")}
            </span>
            <span className="font-semibold text-slate-900">{courseCount * 40}+</span>
          </div>
        </div>

        {/* Featured Courses Preview */}
        {courses && courses.length > 0 && (
          <div className="mb-6">
            <h5 className="font-medium text-slate-900 mb-3">{t("Featured Courses")}</h5>
            <div className="space-y-2">
              {courses.slice(0, 2).map((course) => (
                <div 
                  key={course.id}
                  className="bg-slate-50 rounded-lg p-3 cursor-pointer hover:bg-slate-100 transition-colors"
                  onClick={() => onCourseSelect(course)}
                >
                  <div className="font-medium text-sm text-slate-900 mb-1">{course.title}</div>
                  <div className="text-xs text-slate-600">{course.university}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <Button 
          className={`w-full bg-gradient-to-r ${category.gradient} hover:opacity-90 transition-all duration-300 text-white font-semibold`}
          onClick={() => {
            // Navigate to category view
            window.location.hash = `#category-${category.id}`;
          }}
        >
          {t("Explore All Courses")}
          <ChevronRight className="h-4 w-4 ml-2" />
        </Button>
      </div>

      {/* Hover effect overlay */}
      <div className={`absolute inset-0 bg-gradient-to-r ${category.gradient} opacity-0 transition-opacity duration-300 ${isHovered ? 'opacity-5' : ''}`} />
    </div>
  );
}