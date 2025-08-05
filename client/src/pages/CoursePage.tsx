import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useParams, useLocation } from 'wouter';
import { Play, Clock, Download, ExternalLink, ArrowLeft, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useTranslation } from '@/hooks/useTranslation';

interface Lecture {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
}

interface Course {
  title: string;
  courseCode: string;
  university: string;
  instructor: string;
  description: string;
  category: string;
  difficulty: string;
  duration: string;
  rating: number;
  officialUrl: string;
  downloadUrl: string;
  lectures: Lecture[];
  assignments: Array<{
    id: string;
    title: string;
    description: string;
    files: string[];
  }>;
  resources: Array<{
    id: string;
    title: string;
    type: string;
    url: string;
  }>;
}

export default function CoursePage() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const [currentLectureIndex, setCurrentLectureIndex] = useState(0);
  const [completedLectures, setCompletedLectures] = useState<Set<string>>(new Set());
  const { t } = useTranslation();

  const { data: courses, isLoading } = useQuery<Course[]>({
    queryKey: ['/api/courses'],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Find course by ID or courseCode from URL params
  const course = courses?.find(c => 
    c.courseCode === params.courseCode || 
    c.title.toLowerCase().replace(/\s+/g, '-') === params.courseCode
  );

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('course.not_found')}</h1>
        <Button onClick={() => setLocation('/')}>{t('course.back_home')}</Button>
      </div>
    );
  }

  const currentLecture = course.lectures?.[currentLectureIndex];

  const markLectureCompleted = (lectureId: string) => {
    setCompletedLectures(prev => new Set(Array.from(prev).concat(lectureId)));
  };

  const playNextLecture = () => {
    if (currentLectureIndex < (course.lectures?.length || 0) - 1) {
      setCurrentLectureIndex(currentLectureIndex + 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setLocation('/')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            {t('course.back_home')}
          </Button>
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
              {course.title}
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {course.university} • {course.instructor} • {course.lectures?.length || 0} {t('course.lectures')}
            </p>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Main Video Player */}
        <div className="flex-1 bg-black">
          {currentLecture ? (
            <div className="relative h-full">
              <iframe
                src={currentLecture.videoUrl}
                title={currentLecture.title}
                className="w-full h-full"
                allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              />
              
              {/* Video Controls Overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-black/70 text-white p-4 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">
                      {t('course.lecture_prefix')} {currentLectureIndex + 1}: {currentLecture.title}
                    </h3>
                    <p className="text-sm opacity-75 flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      {currentLecture.duration}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => markLectureCompleted(currentLecture.id)}
                      disabled={completedLectures.has(currentLecture.id)}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      {completedLectures.has(currentLecture.id) ? (
                        <>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          {t('course.completed')}
                        </>
                      ) : (
                        t('course.mark_complete')
                      )}
                    </Button>
                    {currentLectureIndex < (course.lectures?.length || 0) - 1 && (
                      <Button
                        onClick={playNextLecture}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        {t('course.next_lecture')} →
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-white">
              <div className="text-center">
                <Play className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">{t('course.select_lecture')}</p>
              </div>
            </div>
          )}
        </div>

        {/* Playlist Sidebar */}
        <div className="w-96 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 flex flex-col">
          {/* Playlist Header */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-semibold text-gray-900 dark:text-white">
                {t('course.playlist')}
              </h2>
              <Badge variant="secondary">
                {course.lectures?.length || 0} {t('course.videos')}
              </Badge>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {t('course.completed')}: {completedLectures.size} / {course.lectures?.length || 0}
            </div>
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2">
              <div 
                className="bg-green-500 h-2 rounded-full transition-all duration-300"
                style={{ 
                  width: `${(completedLectures.size / (course.lectures?.length || 1)) * 100}%` 
                }}
              />
            </div>
          </div>

          {/* Lecture List */}
          <div className="flex-1 overflow-y-auto">
            {course.lectures?.map((lecture, index) => (
              <div
                key={lecture.id}
                onClick={() => setCurrentLectureIndex(index)}
                className={`p-4 border-b border-gray-100 dark:border-gray-700 cursor-pointer transition-colors ${
                  index === currentLectureIndex 
                    ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-l-blue-500' 
                    : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <div className="flex items-start gap-3">
                  {/* Video Number */}
                  <div className={`flex-shrink-0 w-8 h-8 rounded flex items-center justify-center text-sm font-medium ${
                    index === currentLectureIndex
                      ? 'bg-blue-500 text-white'
                      : completedLectures.has(lecture.id)
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
                  }`}>
                    {completedLectures.has(lecture.id) ? (
                      <CheckCircle className="h-4 w-4" />
                    ) : (
                      index + 1
                    )}
                  </div>

                  {/* Lecture Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className={`font-medium text-sm line-clamp-2 ${
                      index === currentLectureIndex 
                        ? 'text-blue-700 dark:text-blue-300' 
                        : 'text-gray-900 dark:text-white'
                    }`}>
                      {lecture.title}
                    </h4>
                    <div className="flex items-center gap-2 mt-1 text-xs text-gray-500 dark:text-gray-400">
                      <Clock className="h-3 w-3" />
                      {lecture.duration}
                      {index === currentLectureIndex && (
                        <Badge variant="outline" className="text-xs">
                          {t('course.now_playing')}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Course Actions */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
            <Button 
              className="w-full" 
              variant="outline"
              onClick={() => window.open(course.officialUrl, '_blank')}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              {t('course.official_page')}
            </Button>
            <Button 
              className="w-full" 
              variant="outline"
              onClick={() => window.open(course.downloadUrl, '_blank')}
            >
              <Download className="h-4 w-4 mr-2" />
              {t('course.download_resources')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}