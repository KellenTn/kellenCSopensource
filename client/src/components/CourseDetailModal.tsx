import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Play, Download, Bookmark, Clock, X } from "lucide-react";
import { Course } from "@shared/schema";

interface CourseDetailModalProps {
  course: Course | null;
  open: boolean;
  onClose: () => void;
}

export function CourseDetailModal({ course, open, onClose }: CourseDetailModalProps) {
  if (!course) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between mb-6">
            <div>
              <DialogTitle className="text-2xl font-bold text-slate-900 mb-2">
                {course.title}
              </DialogTitle>
              <p className="text-slate-600">{course.university}</p>
            </div>
          </div>
        </DialogHeader>

        {/* Video Player */}
        <div className="bg-black rounded-lg mb-6 aspect-video relative overflow-hidden">
          {course.lectures && course.lectures.length > 0 && course.lectures[0].videoUrl ? (
            <iframe
              src={course.lectures[0].videoUrl}
              title={course.lectures[0].title}
              className="w-full h-full border-0"
              allowFullScreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            />
          ) : course.videoUrl ? (
            <iframe
              src={course.videoUrl}
              title={`${course.title} - Video Lectures`}
              className="w-full h-full border-0"
              allowFullScreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-white">
              <div className="text-center">
                <Play className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">Video lectures available on course website</p>
                <p className="text-sm opacity-75 mb-4">
                  {course.lectures?.[0]?.title || "Course Introduction"}
                </p>
                {course.officialUrl && (
                  <Button 
                    onClick={() => window.open(course.officialUrl, '_blank')}
                    className="bg-primary-600 hover:bg-primary-700"
                  >
                    Visit Course Website
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Course Navigation Tabs */}
        <Tabs defaultValue="lectures" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="lectures">Lectures</TabsTrigger>
            <TabsTrigger value="assignments">Assignments</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
            <TabsTrigger value="about">About</TabsTrigger>
          </TabsList>

          <TabsContent value="lectures" className="mt-6">
            <div className="grid md:grid-cols-2 gap-4">
              {course.lectures && course.lectures.length > 0 ? (
                course.lectures.map((lecture, index) => (
                  <div
                    key={lecture.id}
                    className="flex items-center p-4 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
                    onClick={() => {
                      if (lecture.videoUrl) {
                        window.open(lecture.videoUrl, '_blank');
                      }
                    }}
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                      <Play className="h-5 w-5 text-primary-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-slate-900">{lecture.title}</h4>
                      <p className="text-sm text-slate-500">{lecture.duration}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        className="text-primary-600 hover:text-primary-700"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (lecture.slides) {
                            window.open(lecture.slides, '_blank');
                          } else if (course.downloadUrl) {
                            window.open(course.downloadUrl, '_blank');
                          }
                        }}
                        title="Download lecture materials"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        className="text-slate-400 hover:text-slate-600"
                        onClick={(e) => {
                          e.stopPropagation();
                          // TODO: Implement bookmark functionality
                          alert('Bookmark feature coming soon!');
                        }}
                        title="Bookmark this lecture"
                      >
                        <Bookmark className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-2 text-center py-8 text-slate-500">
                  No lectures available yet
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="assignments" className="mt-6">
            {course.assignments && course.assignments.length > 0 ? (
              <div className="space-y-4">
                {course.assignments.map((assignment) => (
                  <div key={assignment.id} className="p-4 border border-slate-200 rounded-lg">
                    <h4 className="font-medium text-slate-900 mb-2">{assignment.title}</h4>
                    <p className="text-slate-600 mb-3">{assignment.description}</p>
                    {assignment.dueDate && (
                      <p className="text-sm text-slate-500 mb-3">Due: {assignment.dueDate}</p>
                    )}
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => {
                        if (assignment.files && assignment.files.length > 0) {
                          // In a real implementation, this would download the actual files
                          alert(`Assignment files: ${assignment.files.join(', ')}`);
                        } else if (course.downloadUrl) {
                          window.open(course.downloadUrl, '_blank');
                        } else {
                          alert('Assignment files will be available for download');
                        }
                      }}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download Assignment
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-slate-500">
                No assignments available yet
              </div>
            )}
          </TabsContent>

          <TabsContent value="resources" className="mt-6">
            {course.resources && course.resources.length > 0 ? (
              <div className="space-y-4">
                {course.resources.map((resource) => (
                  <div key={resource.id} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                    <div>
                      <h4 className="font-medium text-slate-900">{resource.title}</h4>
                      <p className="text-sm text-slate-500">{resource.type}</p>
                    </div>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => {
                        if (resource.url && resource.url !== '#') {
                          window.open(resource.url, '_blank');
                        } else if (course.downloadUrl) {
                          window.open(course.downloadUrl, '_blank');
                        } else {
                          alert('Resource will be available for download');
                        }
                      }}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-slate-500">
                No resources available yet
              </div>
            )}
          </TabsContent>

          <TabsContent value="about" className="mt-6">
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">Course Description</h4>
                <p className="text-slate-600">{course.description}</p>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-slate-900 mb-2">Course Information</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Course Code:</span>
                      <span className="font-mono">{course.courseCode}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">University:</span>
                      <span>{course.university}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Instructor:</span>
                      <span>{course.instructor || "N/A"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Difficulty:</span>
                      <Badge variant="outline">{course.difficulty}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Duration:</span>
                      <span>{course.duration}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-2">Links</h4>
                  <div className="space-y-2">
                    {course.officialUrl && (
                      <a 
                        href={course.officialUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="block text-primary-600 hover:text-primary-700 text-sm"
                      >
                        Official Course Page →
                      </a>
                    )}
                    {course.videoUrl && (
                      <a 
                        href={course.videoUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="block text-primary-600 hover:text-primary-700 text-sm"
                      >
                        Video Lectures →
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
