import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Download, Clock, Signal, Star } from "lucide-react";
import { Course } from "@shared/schema";
import { useTranslation } from "@/hooks/useTranslation";

interface CourseCardProps {
  course: Course;
  onWatch: (course: Course) => void;
  size?: "small" | "large";
}

export function CourseCard({ course, onWatch, size = "large" }: CourseCardProps) {
  const isLarge = size === "large";
  const { t } = useTranslation();

  if (!isLarge) {
    return (
      <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <Badge variant="outline" className="text-xs font-medium font-mono">
              {course.courseCode}
            </Badge>
            <div className="flex items-center text-yellow-500 text-xs">
              <Star className="h-3 w-3 fill-current" />
              <span className="ml-1 text-slate-600">{(course.rating / 10).toFixed(1)}</span>
            </div>
          </div>
          <h4 className="font-semibold text-slate-900 mb-2 line-clamp-2">{course.title}</h4>
          <p className="text-sm text-slate-600 mb-3">{course.university}</p>
          <div className="flex gap-2">
            <Button 
              size="sm" 
              className="flex-1 bg-primary-600 text-white hover:bg-primary-700"
              onClick={() => {
                const courseUrl = `/course/${course.courseCode || course.title.toLowerCase().replace(/\s+/g, '-')}`;
                window.location.href = courseUrl;
              }}
            >
              {t('course.watch_all')}
            </Button>
            <Button 
              size="sm" 
              variant="outline" 
              className="bg-slate-100 hover:bg-slate-200"
              onClick={(e) => {
                e.stopPropagation();
                if (course.downloadUrl) {
                  window.open(course.downloadUrl, '_blank');
                } else if (course.officialUrl) {
                  window.open(course.officialUrl, '_blank');
                } else {
                  alert('Download materials available on course website');
                }
              }}
              title="Download course materials"
            >
              <Download className="h-3 w-3" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow">
      {course.imageUrl && (
        <img 
          src={course.imageUrl} 
          alt={course.title}
          className="w-full h-48 object-cover"
        />
      )}
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-2">
          <Badge 
            variant={course.university === "MIT" ? "destructive" : 
                    course.university === "Stanford" ? "default" : 
                    "secondary"}
            className="text-xs font-medium"
          >
            {course.university}
          </Badge>
          <div className="flex items-center text-amber-500">
            <Star className="h-4 w-4 fill-current" />
            <span className="text-slate-600 text-sm ml-1">{(course.rating / 10).toFixed(1)}</span>
          </div>
        </div>
        <h3 className="text-xl font-semibold text-slate-900 mb-2">{course.title}</h3>
        <p className="text-slate-600 mb-4 line-clamp-3">{course.description}</p>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center text-sm text-slate-500">
            <Clock className="h-4 w-4 mr-1" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center text-sm text-slate-500">
            <Signal className="h-4 w-4 mr-1" />
            <span>{course.difficulty}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button 
            className="flex-1 bg-primary-600 hover:bg-primary-700 text-white"
            onClick={() => {
              const courseUrl = `/course/${course.courseCode || course.title.toLowerCase().replace(/\s+/g, '-')}`;
              window.location.href = courseUrl;
            }}
          >
            <Play className="h-4 w-4 mr-2" />
            {t('course.watch_all')}
          </Button>
          <Button 
            variant="outline" 
            className="bg-slate-100 hover:bg-slate-200 text-slate-700"
            onClick={(e) => {
              e.stopPropagation();
              if (course.downloadUrl) {
                window.open(course.downloadUrl, '_blank');
              } else if (course.officialUrl) {
                window.open(course.officialUrl, '_blank');
              } else {
                alert('Download materials available on course website');
              }
            }}
            title="Download course materials"
          >
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
