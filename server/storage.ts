import { type Course, type Tool, type InsertCourse, type InsertTool } from "@shared/schema";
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
    // Initialize with course data from the uploaded content
    const coursesData: InsertCourse[] = [
      // Mathematics
      {
        title: "Calculus",
        courseCode: "MIT18.01/18.02",
        university: "MIT",
        instructor: "MIT Faculty",
        description: "Comprehensive calculus course covering differential and integral calculus with applications.",
        category: "Mathematics",
        difficulty: "Intermediate",
        duration: "36 lectures",
        rating: 48,
        featured: true,
        imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [
          { id: "1", title: "Limits and Continuity", duration: "50 minutes" },
          { id: "2", title: "Derivatives", duration: "48 minutes" },
          { id: "3", title: "Applications of Derivatives", duration: "52 minutes" }
        ],
        assignments: [
          { id: "1", title: "Problem Set 1", description: "Limits and continuity problems", files: [] }
        ],
        resources: [
          { id: "1", title: "Course Notes", type: "PDF", url: "#" }
        ]
      },
      {
        title: "Linear Algebra",
        courseCode: "MIT18.06",
        university: "MIT",
        instructor: "Gilbert Strang",
        description: "Matrix theory and linear algebra emphasizing topics useful in other disciplines.",
        category: "Mathematics",
        difficulty: "Intermediate",
        duration: "34 lectures",
        rating: 49,
        featured: true,
        imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [
          { id: "1", title: "Introduction to Vectors", duration: "50 minutes" },
          { id: "2", title: "Matrix Operations", duration: "48 minutes" }
        ],
        assignments: [],
        resources: []
      },
      {
        title: "Discrete Math and Probability Theory",
        courseCode: "UCB CS70",
        university: "UC Berkeley",
        instructor: "UC Berkeley Faculty",
        description: "Mathematical concepts for computer science including logic, induction, probability.",
        category: "Mathematics",
        difficulty: "Intermediate",
        duration: "42 lectures",
        rating: 46,
        featured: false,
        imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [],
        assignments: [],
        resources: []
      },
      {
        title: "Convex Optimization",
        courseCode: "EE364A",
        university: "Stanford",
        instructor: "Stephen Boyd",
        description: "Convex sets, functions, and optimization problems. Applications to engineering.",
        category: "Mathematics",
        difficulty: "Advanced",
        duration: "25 lectures",
        rating: 47,
        featured: false,
        imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [],
        assignments: [],
        resources: []
      },

      // Programming
      {
        title: "Structure and Interpretation of Computer Programs",
        courseCode: "CS61A",
        university: "UC Berkeley",
        instructor: "UC Berkeley Faculty",
        description: "Introduction to programming and computer science focusing on abstraction techniques.",
        category: "Programming",
        difficulty: "Beginner",
        duration: "40 lectures",
        rating: 48,
        featured: false,
        imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [],
        assignments: [],
        resources: []
      },
      {
        title: "This is CS50x",
        courseCode: "CS50",
        university: "Harvard",
        instructor: "David Malan",
        description: "Introduction to computer science and programming covering C, Python, SQL, HTML, CSS, JavaScript.",
        category: "Programming",
        difficulty: "Beginner",
        duration: "11 lectures",
        rating: 49,
        featured: false,
        imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [],
        assignments: [],
        resources: []
      },
      {
        title: "Standard C++ Programming",
        courseCode: "CS106B",
        university: "Stanford",
        instructor: "Stanford Faculty",
        description: "Advanced programming methodology in C++ with emphasis on engineering software design.",
        category: "Programming",
        difficulty: "Intermediate",
        duration: "28 lectures",
        rating: 47,
        featured: false,
        imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [],
        assignments: [],
        resources: []
      },
      {
        title: "Programming Principles",
        courseCode: "CS220",
        university: "KAIST",
        instructor: "KAIST Faculty",
        description: "Programming principles using Rust focusing on safety and systems programming.",
        category: "Programming",
        difficulty: "Intermediate",
        duration: "32 lectures",
        rating: 46,
        featured: false,
        imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [],
        assignments: [],
        resources: []
      },

      // Systems
      {
        title: "Introduction to Algorithms",
        courseCode: "MIT 6.006",
        university: "MIT",
        instructor: "MIT Faculty",
        description: "Introduction to mathematical analysis of algorithms and data structures.",
        category: "Systems",
        difficulty: "Advanced",
        duration: "24 lectures",
        rating: 49,
        featured: true,
        imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [
          { id: "1", title: "Introduction and Peak Finding", duration: "50 minutes" },
          { id: "2", title: "Models of Computation", duration: "48 minutes" },
          { id: "3", title: "Insertion Sort and Merge Sort", duration: "52 minutes" },
          { id: "4", title: "Heaps and Heap Sort", duration: "47 minutes" }
        ],
        assignments: [
          { id: "1", title: "Problem Set 1", description: "Asymptotic analysis and peak finding", files: [] }
        ],
        resources: [
          { id: "1", title: "Course Textbook", type: "PDF", url: "#" }
        ]
      },
      {
        title: "Operating System",
        courseCode: "UCB CS162",
        university: "UC Berkeley",
        instructor: "UC Berkeley Faculty",
        description: "Operating system design and implementation including processes, scheduling, memory management.",
        category: "Systems",
        difficulty: "Advanced",
        duration: "26 lectures",
        rating: 47,
        featured: true,
        imageUrl: "https://pixabay.com/get/g9e991c4ec0ebc454fd4f352f3aee465a55501ca92a0fdf524a6ac4a320b97f79cf9084acc176b54baab607e61cbcaedd6f055a99df7de08b69fa14ec2375a17a_1280.jpg",
        lectures: [
          { id: "1", title: "Introduction to Operating Systems", duration: "50 minutes" },
          { id: "2", title: "Processes and Threads", duration: "48 minutes" }
        ],
        assignments: [],
        resources: []
      },

      // AI/ML
      {
        title: "Machine Learning",
        courseCode: "CS229",
        university: "Stanford",
        instructor: "Andrew Ng",
        description: "Broad introduction to machine learning and statistical pattern recognition.",
        category: "AI/ML",
        difficulty: "Intermediate",
        duration: "20 lectures",
        rating: 49,
        featured: true,
        imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [
          { id: "1", title: "Introduction to Machine Learning", duration: "50 minutes" },
          { id: "2", title: "Linear Regression", duration: "48 minutes" }
        ],
        assignments: [],
        resources: []
      },
      {
        title: "Convolutional Neural Networks for Visual Recognition",
        courseCode: "CS231n",
        university: "Stanford",
        instructor: "Stanford Faculty",
        description: "Deep learning architectures with focus on computer vision applications.",
        category: "AI/ML",
        difficulty: "Advanced",
        duration: "16 lectures",
        rating: 48,
        featured: false,
        imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [],
        assignments: [],
        resources: []
      },
      {
        title: "Deep Reinforcement Learning",
        courseCode: "CS285",
        university: "UC Berkeley",
        instructor: "Sergey Levine",
        description: "Deep reinforcement learning combining neural networks with reinforcement learning.",
        category: "AI/ML",
        difficulty: "Advanced",
        duration: "24 lectures",
        rating: 47,
        featured: false,
        imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [],
        assignments: [],
        resources: []
      },
      {
        title: "Large Language Model Systems",
        courseCode: "11-868",
        university: "CMU",
        instructor: "CMU Faculty",
        description: "Systems aspects of large language models including training, inference, and deployment.",
        category: "AI/ML",
        difficulty: "Advanced",
        duration: "14 lectures",
        rating: 48,
        featured: false,
        imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [],
        assignments: [],
        resources: []
      }
    ];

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
      this.courses.set(id, { ...course, id });
    });

    // Populate tools
    toolsData.forEach(tool => {
      const id = randomUUID();
      this.tools.set(id, { ...tool, id });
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
      course.description.toLowerCase().includes(lowerQuery)
    );
  }

  async createCourse(insertCourse: InsertCourse): Promise<Course> {
    const id = randomUUID();
    const course: Course = { ...insertCourse, id };
    this.courses.set(id, course);
    return course;
  }

  async getAllTools(): Promise<Tool[]> {
    return Array.from(this.tools.values());
  }

  async createTool(insertTool: InsertTool): Promise<Tool> {
    const id = randomUUID();
    const tool: Tool = { ...insertTool, id };
    this.tools.set(id, tool);
    return tool;
  }
}

export const storage = new MemStorage();
