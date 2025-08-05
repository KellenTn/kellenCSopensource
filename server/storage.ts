import { type Course, type Tool, type InsertCourse, type InsertTool } from "@shared/schema";
import { completeCourses } from "./complete-courses";
import { randomUUID } from "crypto";

export interface IStorage {
  // Courses
  getAllCourses(): Promise<Course[]>;
  getCoursesByCategory(category: string): Promise<Course[]>;
  getFeaturedCourses(): Promise<Course[]>;
  getCourse(id: string): Promise<Course | undefined>;
  searchCourses(query: string): Promise<Course[]>;
  createCourse(course: InsertCourse): Promise<Course>;
  
  // Tools
  getAllTools(): Promise<Tool[]>;
  createTool(tool: InsertTool): Promise<Tool>;
}

export class MemStorage implements IStorage {
  private courses: Map<string, Course>;
  private tools: Map<string, Tool>;

  constructor() {
    this.courses = new Map();
    this.tools = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Use complete courses data directly
    const coursesData: InsertCourse[] = completeCourses;

    const toolsData: InsertTool[] = [
      {
        name: "Git & GitHub",
        description: "Version control essentials and collaborative development workflows",
        icon: "fab fa-git-alt",
        category: "Development",
        url: "#"
      },
      {
        name: "Vim & Emacs",
        description: "Powerful text editors for efficient code editing and development",
        icon: "fas fa-terminal",
        category: "Development",
        url: "#"
      },
      {
        name: "Docker",
        description: "Containerization platform for consistent development environments",
        icon: "fab fa-docker",
        category: "Development",
        url: "#"
      },
      {
        name: "LaTeX",
        description: "Professional document preparation system for academic writing",
        icon: "fas fa-file-code",
        category: "Academic",
        url: "#"
      }
    ];

    // Populate courses
    coursesData.forEach(course => {
      const id = randomUUID();
      this.courses.set(id, { 
        ...course, 
        id,
        instructor: course.instructor || null,
        videoUrl: course.videoUrl || null,
        downloadUrl: course.downloadUrl || null,
        officialUrl: course.officialUrl || null,
        imageUrl: course.imageUrl || null,
        lectures: (course.lectures || []) as any[],
        assignments: (course.assignments || []) as any[],
        resources: (course.resources || []) as any[]
      });
    });

    // Populate tools
    toolsData.forEach(tool => {
      const id = randomUUID();
      this.tools.set(id, { 
        ...tool, 
        id,
        url: tool.url || null
      });
    });
  }

  async getAllCourses(): Promise<Course[]> {
    return Array.from(this.courses.values());
  }

  async getCoursesByCategory(category: string): Promise<Course[]> {
    return Array.from(this.courses.values()).filter(
      course => course.category === category
    );
  }

  async getFeaturedCourses(): Promise<Course[]> {
    return Array.from(this.courses.values()).filter(
      course => course.featured
    );
  }

  async getCourse(id: string): Promise<Course | undefined> {
    return this.courses.get(id);
  }

  async searchCourses(query: string): Promise<Course[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.courses.values()).filter(course =>
      course.title.toLowerCase().includes(lowerQuery) ||
      course.courseCode.toLowerCase().includes(lowerQuery) ||
      course.university.toLowerCase().includes(lowerQuery) ||
      course.description.toLowerCase().includes(lowerQuery) ||
      (course.instructor && course.instructor.toLowerCase().includes(lowerQuery))
    );
  }

  async createCourse(insertCourse: InsertCourse): Promise<Course> {
    const id = randomUUID();
    const course: Course = { 
      ...insertCourse, 
      id,
      instructor: insertCourse.instructor || null,
      videoUrl: insertCourse.videoUrl || null,
      downloadUrl: insertCourse.downloadUrl || null,
      officialUrl: insertCourse.officialUrl || null,
      imageUrl: insertCourse.imageUrl || null,
      lectures: (insertCourse.lectures || []) as any[],
      assignments: (insertCourse.assignments || []) as any[],
      resources: (insertCourse.resources || []) as any[]
    };
    this.courses.set(id, course);
    return course;
  }

  async getAllTools(): Promise<Tool[]> {
    return Array.from(this.tools.values());
  }

  async createTool(insertTool: InsertTool): Promise<Tool> {
    const id = randomUUID();
    const tool: Tool = { 
      ...insertTool, 
      id,
      url: insertTool.url || null
    };
    this.tools.set(id, tool);
    return tool;
  }
}

// Export a singleton instance
export const storage = new MemStorage();