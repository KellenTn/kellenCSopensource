import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Course } from "@shared/schema";
import { useTranslation } from "@/hooks/useTranslation";
import { 
  Play, 
  Download, 
  Clock, 
  BookOpen, 
  Search,
  Menu,
  Home,
  Star,
  ChevronDown,
  ExternalLink
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LanguageSelector } from "@/components/LanguageSelector";

interface YouTubePlaylistLayoutProps {
  defaultCourse?: Course;
  allCourses: Course[];
}

export function YouTubePlaylistLayout({ defaultCourse, allCourses }: YouTubePlaylistLayoutProps) {
  const { t } = useTranslation();
  const [selectedCourse, setSelectedCourse] = useState<Course | undefined>(defaultCourse);
  const [selectedLecture, setSelectedLecture] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllCourses, setShowAllCourses] = useState(false);

  useEffect(() => {
    if (defaultCourse && !selectedCourse) {
      setSelectedCourse(defaultCourse);
    }
  }, [defaultCourse, selectedCourse]);

  const { data: searchResults } = useQuery<Course[]>({
    queryKey: ["/api/courses/search", searchQuery],
    enabled: searchQuery.length > 0,
  });

  const categories = [
    { id: "Mathematics", name: t("Mathematics"), icon: "🧮" },
    { id: "Programming", name: t("Programming"), icon: "💻" },
    { id: "Systems", name: t("Systems"), icon: "⚙️" },
    { id: "AI/ML", name: t("AI/ML"), icon: "🤖" },
    { id: "Graphics", name: t("Graphics"), icon: "🎨" },
    { id: "Web Development", name: t("Web Development"), icon: "🌐" },
    { id: "Security", name: t("Security"), icon: "🔒" },
  ];

  const currentLecture = selectedCourse?.lectures?.[selectedLecture];
  const totalLectures = selectedCourse?.lectures?.length || 0;

  const displayedCourses = searchQuery ? searchResults : 
    showAllCourses ? allCourses : allCourses.filter(c => c.featured).slice(0, 10);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Top Navigation Bar */}
      <div className="bg-black border-b border-gray-800 px-4 py-3">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-6 w-6 text-red-500" />
              <span className="text-xl font-bold text-white">KellenCS</span>
              <span className="text-sm text-gray-400">Open Sources</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-900 border-gray-700 text-white placeholder-gray-400 focus:border-red-500"
              />
            </div>
            <LanguageSelector />
          </div>
        </div>
      </div>

      <div className="flex max-w-7xl mx-auto">
        {/* Main Video Player Area */}
        <div className="flex-1 p-4">
          {selectedCourse && currentLecture ? (
            <div className="space-y-4">
              {/* Video Player */}
              <div className="aspect-video bg-black rounded-lg overflow-hidden">
                <iframe
                  width="100%"
                  height="100%"
                  src={currentLecture.videoUrl}
                  title={currentLecture.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>

              {/* Video Info */}
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h1 className="text-2xl font-bold text-white mb-2">
                      {currentLecture.title}
                    </h1>
                    <div className="flex items-center space-x-4 text-gray-400 text-sm">
                      <span>{selectedCourse.university}</span>
                      <span>•</span>
                      <span>{selectedCourse.instructor}</span>
                      <span>•</span>
                      <span>{currentLecture.duration}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="bg-gray-800 text-white border-gray-600 hover:bg-gray-700"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="bg-gray-800 text-white border-gray-600 hover:bg-gray-700"
                      onClick={() => window.open(selectedCourse.officialUrl, '_blank')}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Course Page
                    </Button>
                  </div>
                </div>

                <div className="bg-gray-900 rounded-lg p-4">
                  <h2 className="text-lg font-semibold text-white mb-2">{selectedCourse.title}</h2>
                  <p className="text-gray-300 text-sm mb-3">{selectedCourse.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-400">
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {selectedCourse.duration}
                    </span>
                    <span>•</span>
                    <span>{selectedCourse.difficulty}</span>
                    <span>•</span>
                    <span>{totalLectures} lectures</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <BookOpen className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                <h2 className="text-xl font-semibold text-gray-400 mb-2">
                  Select a course to start learning
                </h2>
                <p className="text-gray-500">Choose from 84+ world-class courses</p>
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar - Course Playlist */}
        <div className="w-96 bg-gray-900 border-l border-gray-800">
          {/* Course Selection */}
          <div className="border-b border-gray-800 p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-white">
                {selectedCourse ? 'Course Lectures' : 'Available Courses'}
              </h3>
              {selectedCourse && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedCourse(undefined)}
                  className="text-gray-400 hover:text-white"
                >
                  <Home className="h-4 w-4" />
                </Button>
              )}
            </div>
            
            {selectedCourse && (
              <div className="text-sm text-gray-400 mb-3">
                {selectedLecture + 1} / {totalLectures} • {selectedCourse.university}
              </div>
            )}
          </div>

          <div className="h-[calc(100vh-180px)] overflow-y-auto">
            {selectedCourse ? (
              /* Lecture Playlist */
              <div className="space-y-1 p-2">
                {selectedCourse.lectures?.map((lecture, index) => (
                  <div
                    key={lecture.id}
                    onClick={() => setSelectedLecture(index)}
                    className={`flex items-start space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${
                      index === selectedLecture
                        ? 'bg-red-600 text-white'
                        : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                    }`}
                  >
                    <div className="flex-shrink-0 w-8 h-8 bg-gray-700 rounded flex items-center justify-center text-sm font-medium">
                      {index === selectedLecture ? (
                        <Play className="h-4 w-4" />
                      ) : (
                        index + 1
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm leading-5 line-clamp-2">
                        {lecture.title}
                      </h4>
                      <div className="flex items-center mt-1 text-xs opacity-75">
                        <Clock className="h-3 w-3 mr-1" />
                        {lecture.duration}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Course Selection */
              <div className="space-y-1 p-2">
                {/* Category Filter */}
                <div className="mb-4 space-y-2">
                  <Button
                    variant="ghost"
                    className="w-full justify-between text-gray-300 hover:text-white hover:bg-gray-800"
                    onClick={() => setShowAllCourses(!showAllCourses)}
                  >
                    {showAllCourses ? 'Show Featured Only' : 'Show All Courses'}
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </div>

                {displayedCourses?.map((course) => (
                  <div
                    key={course.id}
                    onClick={() => {
                      setSelectedCourse(course);
                      setSelectedLecture(0);
                    }}
                    className="flex items-start space-x-3 p-3 rounded-lg cursor-pointer bg-gray-800 hover:bg-gray-700 transition-colors"
                  >
                    <div className="flex-shrink-0 w-16 h-12 bg-gray-700 rounded flex items-center justify-center">
                      <Play className="h-4 w-4 text-gray-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-medium text-sm text-white leading-5 line-clamp-2">
                          {course.title}
                        </h4>
                        {course.featured && (
                          <Star className="h-3 w-3 text-yellow-500 fill-current flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-gray-400 mb-1">{course.university}</p>
                      <div className="flex items-center text-xs text-gray-500">
                        <span>{course.lectures?.length || 0} lectures</span>
                        <span className="mx-1">•</span>
                        <span>{course.difficulty}</span>
                      </div>
                    </div>
                  </div>
                ))}
                
                {!showAllCourses && (
                  <Button
                    variant="ghost"
                    className="w-full mt-4 text-gray-400 hover:text-white hover:bg-gray-800"
                    onClick={() => setShowAllCourses(true)}
                  >
                    View All {allCourses.length} Courses
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}