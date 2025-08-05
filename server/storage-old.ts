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
    // Initialize with complete course data - prioritize complete courses
    const coursesData: InsertCourse[] = [
      ...completeCourses,
      // Mathematics
      {
        title: "Calculus",
        courseCode: "MIT18.01/18.02",
        university: "MIT",
        instructor: "David Jerison",
        description: "Comprehensive calculus course covering differential and integral calculus with applications to physics and engineering.",
        category: "Mathematics",
        difficulty: "Intermediate",
        duration: "36 lectures",
        rating: 48,
        featured: true,
        officialUrl: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/",
        videoUrl: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/video_galleries/part-a-definition-and-basic-rules/",
        downloadUrl: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/download/",
        imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [
          { id: "1", title: "Limits and Continuity", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/HfACrKJ_Y2w" },
          { id: "2", title: "Derivatives", duration: "48 minutes", videoUrl: "https://www.youtube.com/embed/9vKqVkMQHKk" },
          { id: "3", title: "Applications of Derivatives", duration: "52 minutes", videoUrl: "https://www.youtube.com/embed/Hm7gzveO1lI" },
          { id: "4", title: "Integration", duration: "55 minutes", videoUrl: "https://www.youtube.com/embed/rfG8ce4nNh0" },
          { id: "5", title: "Fundamental Theorem of Calculus", duration: "47 minutes", videoUrl: "https://www.youtube.com/embed/FnJqaIESC2s" },
          { id: "6", title: "Techniques of Integration", duration: "53 minutes", videoUrl: "https://www.youtube.com/embed/H9eCT6f8EVI" },
          { id: "7", title: "Applications of Integration", duration: "48 minutes", videoUrl: "https://www.youtube.com/embed/x_DCbUWg0BQ" },
          { id: "8", title: "Infinite Series", duration: "51 minutes", videoUrl: "https://www.youtube.com/embed/XIy8m1cKe8I" },
          { id: "9", title: "Taylor Series", duration: "49 minutes", videoUrl: "https://www.youtube.com/embed/3d6DsjIBzJ4" },
          { id: "10", title: "Parametric Equations", duration: "46 minutes", videoUrl: "https://www.youtube.com/embed/SRwNwqSjqxU" }
        ],
        assignments: [
          { id: "1", title: "Problem Set 1", description: "Limits and continuity problems", files: ["pset1.pdf", "solutions1.pdf"] },
          { id: "2", title: "Problem Set 2", description: "Derivatives and applications", files: ["pset2.pdf", "solutions2.pdf"] },
          { id: "3", title: "Problem Set 3", description: "Integration techniques", files: ["pset3.pdf", "solutions3.pdf"] },
          { id: "4", title: "Midterm Exam", description: "Comprehensive midterm examination", files: ["midterm.pdf", "midterm_solutions.pdf"] },
          { id: "5", title: "Final Exam", description: "Final comprehensive examination", files: ["final.pdf", "final_solutions.pdf"] }
        ],
        resources: [
          { id: "1", title: "Course Notes", type: "PDF", url: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/download/" },
          { id: "2", title: "Practice Exams", type: "PDF", url: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/pages/exams/" },
          { id: "3", title: "Problem Sets", type: "PDF", url: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/pages/assignments/" },
          { id: "4", title: "Video Lectures", type: "Video", url: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/video_galleries/" }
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
        officialUrl: "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/",
        videoUrl: "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/video_galleries/video-lectures/",
        downloadUrl: "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/download/",
        imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [
          { id: "1", title: "Introduction to Vectors", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/fNk_zzaMoSs" },
          { id: "2", title: "Matrix Operations", duration: "48 minutes", videoUrl: "https://www.youtube.com/embed/Ws3aJhI8NUo" },
          { id: "3", title: "Solving Linear Systems", duration: "52 minutes", videoUrl: "https://www.youtube.com/embed/eeMJg4uI7o0" },
          { id: "4", title: "Eigenvalues and Eigenvectors", duration: "58 minutes", videoUrl: "https://www.youtube.com/embed/PFDu9oVAE-g" },
          { id: "5", title: "Orthogonality", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/rHonltF77zI" },
          { id: "6", title: "Determinants", duration: "47 minutes", videoUrl: "https://www.youtube.com/embed/Ip3X9LOh2dk" },
          { id: "7", title: "Linear Transformations", duration: "55 minutes", videoUrl: "https://www.youtube.com/embed/kYB8IZa5AuE" },
          { id: "8", title: "Positive Definite Matrices", duration: "49 minutes", videoUrl: "https://www.youtube.com/embed/ojUQk_GNQbQ" },
          { id: "9", title: "Singular Value Decomposition", duration: "53 minutes", videoUrl: "https://www.youtube.com/embed/mBcLRGuAFUk" },
          { id: "10", title: "Principal Component Analysis", duration: "51 minutes", videoUrl: "https://www.youtube.com/embed/FgakZw6K1QQ" }
        ],
        assignments: [
          { id: "1", title: "Problem Set 1", description: "Vector spaces and linear independence", files: ["pset1.pdf", "solutions1.pdf"] },
          { id: "2", title: "Problem Set 2", description: "Matrix operations and elimination", files: ["pset2.pdf", "solutions2.pdf"] },
          { id: "3", title: "Problem Set 3", description: "Eigenvalues and eigenvectors", files: ["pset3.pdf", "solutions3.pdf"] },
          { id: "4", title: "Final Exam", description: "Comprehensive linear algebra exam", files: ["final.pdf", "final_solutions.pdf"] }
        ],
        resources: [
          { id: "1", title: "Gilbert Strang's Textbook", type: "PDF", url: "https://math.mit.edu/~gs/linearalgebra/" },
          { id: "2", title: "Course Videos", type: "Video", url: "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/video_galleries/" },
          { id: "3", title: "Problem Sets", type: "PDF", url: "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/assignments/" },
          { id: "4", title: "MATLAB Exercises", type: "Code", url: "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/related-resources/" }
        ]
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
          { id: "1", title: "Introduction and Peak Finding", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/HtSuA80QTyo" },
          { id: "2", title: "Models of Computation", duration: "48 minutes", videoUrl: "https://www.youtube.com/embed/Zc54gFhdpLA" },
          { id: "3", title: "Insertion Sort and Merge Sort", duration: "52 minutes", videoUrl: "https://www.youtube.com/embed/Kg4bqzAqRBM" },
          { id: "4", title: "Heaps and Heap Sort", duration: "47 minutes", videoUrl: "https://www.youtube.com/embed/B7hVxCmfPtM" },
          { id: "5", title: "Binary Search Trees", duration: "53 minutes", videoUrl: "https://www.youtube.com/embed/9Jry5-82I68" }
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
        officialUrl: "https://cs162.org/",
        videoUrl: "https://archive.org/details/ucberkeley-webcast-PL-XXv-cvA_iBDyz-ba4yDskqMDY6A1w_c",
        downloadUrl: "https://cs162.org/",
        imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [
          { id: "1", title: "Introduction to Operating Systems", duration: "50 minutes" },
          { id: "2", title: "Processes and Threads", duration: "48 minutes" }
        ],
        assignments: [],
        resources: []
      },
      {
        title: "Computer Science 50",
        courseCode: "CS50",
        university: "Harvard",
        instructor: "David J. Malan",
        description: "Harvard University's introduction to computer science and programming, covering C, Python, SQL, HTML, CSS, JavaScript.",
        category: "Programming",
        difficulty: "Beginner",
        duration: "12 lectures",
        rating: 49,
        featured: true,
        officialUrl: "https://cs50.harvard.edu/x/",
        videoUrl: "https://www.youtube.com/embed/8mAITcNt710",
        downloadUrl: "https://cs50.harvard.edu/x/2024/",
        imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [
          { id: "1", title: "Scratch", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/8mAITcNt710" },
          { id: "2", title: "C", duration: "113 minutes", videoUrl: "https://www.youtube.com/embed/e9Eds2Rc_x8" },
          { id: "3", title: "Arrays", duration: "109 minutes", videoUrl: "https://www.youtube.com/embed/mISkNAfWl8k" },
          { id: "4", title: "Algorithms", duration: "117 minutes", videoUrl: "https://www.youtube.com/embed/yb0PY3LX2x8" },
          { id: "5", title: "Memory", duration: "119 minutes", videoUrl: "https://www.youtube.com/embed/9a0SXWBJ4tw" }
        ],
        assignments: [
          { id: "1", title: "Problem Set 1", description: "Hello World and Mario pyramids in C", files: ["pset1.zip"] },
          { id: "2", title: "Problem Set 2", description: "Cryptography and readability analysis", files: ["pset2.zip"] }
        ],
        resources: [
          { id: "1", title: "CS50 Manual", type: "PDF", url: "https://manual.cs50.io/" },
          { id: "2", title: "CS50 IDE", type: "Web Tool", url: "https://ide.cs50.io/" }
        ]
      },
      {
        title: "Deep Learning Specialization",
        courseCode: "Coursera DL",
        university: "Stanford",
        instructor: "Andrew Ng",
        description: "Master Deep Learning, and break into AI. Build neural networks and lead successful machine learning projects.",
        category: "AI/ML",
        difficulty: "Intermediate",
        duration: "25 lectures",
        rating: 48,
        featured: true,
        officialUrl: "https://www.coursera.org/specializations/deep-learning",
        videoUrl: "https://www.youtube.com/embed/CS4cs9xVecg",
        downloadUrl: "https://github.com/kaieye/2022-Machine-Learning-Specialization",
        imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [
          { id: "1", title: "Introduction to Deep Learning", duration: "45 minutes", videoUrl: "https://www.youtube.com/embed/CS4cs9xVecg" },
          { id: "2", title: "Neural Network Basics", duration: "52 minutes", videoUrl: "https://www.youtube.com/embed/aircAruvnKk" },
          { id: "3", title: "Shallow Neural Networks", duration: "48 minutes", videoUrl: "https://www.youtube.com/embed/rMOdrD61IoU" },
          { id: "4", title: "Deep Neural Networks", duration: "55 minutes", videoUrl: "https://www.youtube.com/embed/6M5VXKLf4D4" }
        ],
        assignments: [
          { id: "1", title: "Neural Network Implementation", description: "Build a neural network from scratch", files: ["nn_implementation.py"] }
        ],
        resources: [
          { id: "1", title: "Deep Learning Book", type: "PDF", url: "https://www.deeplearningbook.org/" }
        ]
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
        officialUrl: "https://cs229.stanford.edu/",
        videoUrl: "https://see.stanford.edu/Course/CS229",
        downloadUrl: "https://cs229.stanford.edu/materials.html",
        imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [
          { id: "1", title: "Introduction to Machine Learning", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/UzxYlbK2c7E" },
          { id: "2", title: "Linear Regression", duration: "48 minutes", videoUrl: "https://www.youtube.com/embed/kHwlB_j7Hkc" },
          { id: "3", title: "Logistic Regression", duration: "52 minutes", videoUrl: "https://www.youtube.com/embed/yIYKR4sgzI8" },
          { id: "4", title: "Neural Networks", duration: "65 minutes", videoUrl: "https://www.youtube.com/embed/aircAruvnKk" },
          { id: "5", title: "Support Vector Machines", duration: "58 minutes", videoUrl: "https://www.youtube.com/embed/efR1C6CvhmE" }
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
        officialUrl: "https://rail.eecs.berkeley.edu/deeprlcourse/",
        videoUrl: "https://www.youtube.com/embed/JHrlF10v2Og",
        downloadUrl: "https://rail.eecs.berkeley.edu/deeprlcourse/",
        imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [
          { id: "1", title: "Introduction to RL", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/JHrlF10v2Og" },
          { id: "2", title: "Supervised Learning", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/h7uGyBcIeII" }
        ],
        assignments: [
          { id: "1", title: "Policy Gradients", description: "Implement policy gradient methods", files: ["hw1.zip"] }
        ],
        resources: [
          { id: "1", title: "Course Notes", type: "PDF", url: "https://rail.eecs.berkeley.edu/deeprlcourse/" }
        ]
      },

      // Programming Foundations
      {
        title: "Structure and Interpretation of Computer Programs",
        courseCode: "CS61A",
        university: "UC Berkeley",
        instructor: "John DeNero",
        description: "Introduction to programming and computer science focused on abstraction techniques.",
        category: "Programming",
        difficulty: "Beginner",
        duration: "40 lectures",
        rating: 49,
        featured: true,
        officialUrl: "https://cs61a.org/",
        videoUrl: "https://www.youtube.com/embed/0_LryzvBxFw",
        downloadUrl: "https://cs61a.org/",
        imageUrl: "https://images.unsplash.com/photo-1526379879527-8559ecfcaec0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [
          { id: "1", title: "Functions", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/0_LryzvBxFw" },
          { id: "2", title: "Names", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/slHjvc5o1jM" },
          { id: "3", title: "Control", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/m4nchpK-q8s" },
          { id: "4", title: "Higher-Order Functions", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/eDJl-kNh4rQ" }
        ],
        assignments: [
          { id: "1", title: "Hog", description: "A dice game implementation", files: ["hog.zip"] },
          { id: "2", title: "Maps", description: "Data abstraction project", files: ["maps.zip"] }
        ],
        resources: [
          { id: "1", title: "SICP Textbook", type: "Online Book", url: "https://mitpress.mit.edu/sites/default/files/sicp/index.html" },
          { id: "2", title: "Python Tutor", type: "Tool", url: "http://pythontutor.com/" }
        ]
      },

      // Data Structures and Algorithms
      {
        title: "Data Structures and Algorithms",
        courseCode: "CS61B",
        university: "UC Berkeley",
        instructor: "Josh Hug",
        description: "Advanced programming concepts, data structures, and algorithms.",
        category: "Programming",
        difficulty: "Intermediate",
        duration: "40 lectures",
        rating: 48,
        featured: true,
        officialUrl: "https://sp21.datastructur.es/",
        videoUrl: "https://www.youtube.com/embed/Ih9gpJga4Vc",
        downloadUrl: "https://sp21.datastructur.es/",
        imageUrl: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [
          { id: "1", title: "Intro, Hello World Java", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/Ih9gpJga4Vc" },
          { id: "2", title: "Defining and Using Classes", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/jJZn6QJG9OI" },
          { id: "3", title: "References, Recursion, and Lists", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/ZMhqE85Ky0w" },
          { id: "4", title: "SLLists, Nested Classes, Caching", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/1_LjPP8EPTU" }
        ],
        assignments: [
          { id: "1", title: "Proj 0: 2048", description: "Implementation of 2048 game", files: ["proj0.zip"] },
          { id: "2", title: "Proj 1A: Data Structures", description: "Deque implementation", files: ["proj1a.zip"] }
        ],
        resources: [
          { id: "1", title: "Java Visualizer", type: "Tool", url: "https://cscircles.cemc.uwaterloo.ca/java_visualize/" },
          { id: "2", title: "Princeton Algorithms", type: "Textbook", url: "https://algs4.cs.princeton.edu/home/" }
        ]
      },

      // Computer Systems
      {
        title: "Computer Systems: A Programmer's Perspective",
        courseCode: "15-213",
        university: "CMU",
        instructor: "Randy Bryant, Dave O'Hallaron",
        description: "Introduction to computer systems from a programmer's perspective.",
        category: "Systems",
        difficulty: "Intermediate",
        duration: "30 lectures",
        rating: 49,
        featured: true,
        officialUrl: "https://csapp.cs.cmu.edu/",
        videoUrl: "https://www.youtube.com/embed/ScMxnXq6fbI",
        downloadUrl: "https://csapp.cs.cmu.edu/3e/labs.html",
        imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [
          { id: "1", title: "Course Overview", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/ScMxnXq6fbI" },
          { id: "2", title: "Bits, Bytes, and Integers", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/ktye2QR8xCA" },
          { id: "3", title: "Floating Point", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/PZRI1IfStY0" },
          { id: "4", title: "Machine Prog: Basics", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/fTBcXic_6uY" }
        ],
        assignments: [
          { id: "1", title: "Data Lab", description: "Bit manipulations", files: ["datalab.tar"] },
          { id: "2", title: "Bomb Lab", description: "Binary bomb defusing", files: ["bomblab.tar"] },
          { id: "3", title: "Attack Lab", description: "Code injection attacks", files: ["attacklab.tar"] }
        ],
        resources: [
          { id: "1", title: "CSAPP Textbook", type: "PDF", url: "https://csapp.cs.cmu.edu/" },
          { id: "2", title: "Online Labs", type: "Website", url: "https://csapp.cs.cmu.edu/3e/labs.html" }
        ]
      },

      // Operating Systems
      {
        title: "Operating System Engineering",
        courseCode: "6.S081",
        university: "MIT",
        instructor: "MIT Faculty",
        description: "Design and implementation of operating systems, and their use as a foundation for systems programming.",
        category: "Systems",
        difficulty: "Advanced",
        duration: "25 lectures",
        rating: 48,
        featured: true,
        officialUrl: "https://pdos.csail.mit.edu/6.828/2021/",
        videoUrl: "https://www.youtube.com/embed/L6YqHxYHa7A",
        downloadUrl: "https://pdos.csail.mit.edu/6.828/2021/labs/",
        imageUrl: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [
          { id: "1", title: "Introduction and Examples", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/L6YqHxYHa7A" },
          { id: "2", title: "C and gdb", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/P8Xg0OBY8a0" },
          { id: "3", title: "OS Organization", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/o44d---Dk4o" },
          { id: "4", title: "Page Tables", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/f1Hpjty3TT8" }
        ],
        assignments: [
          { id: "1", title: "Lab: Xv6 and Unix utilities", description: "Basic Unix utilities", files: ["lab1.zip"] },
          { id: "2", title: "Lab: System calls", description: "Adding system calls", files: ["lab2.zip"] },
          { id: "3", title: "Lab: Page tables", description: "Virtual memory implementation", files: ["lab3.zip"] }
        ],
        resources: [
          { id: "1", title: "xv6 Book", type: "PDF", url: "https://pdos.csail.mit.edu/6.828/2021/xv6/book-riscv-rev2.pdf" },
          { id: "2", title: "xv6 Source", type: "GitHub", url: "https://github.com/mit-pdos/xv6-riscv" }
        ]
      },

      // Computer Networks
      {
        title: "Computer Network",
        courseCode: "CS144",
        university: "Stanford",
        instructor: "Keith Winstein, Philip Levis",
        description: "Principles and practice of computer networks, including the Internet protocol suite.",
        category: "Systems",
        difficulty: "Intermediate",
        duration: "20 lectures",
        rating: 47,
        featured: false,
        officialUrl: "https://cs144.github.io/",
        videoUrl: "https://www.youtube.com/embed/r2WZX3U6zZk",
        downloadUrl: "https://cs144.github.io/",
        imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [
          { id: "1", title: "Internet and IP", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/r2WZX3U6zZk" },
          { id: "2", title: "Transport", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/yzEzgH0X3J4" },
          { id: "3", title: "Packet Switching", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/ZBpOhUjvO-4" }
        ],
        assignments: [
          { id: "1", title: "Webget", description: "HTTP client implementation", files: ["lab0.zip"] },
          { id: "2", title: "TCP", description: "TCP implementation", files: ["lab1-4.zip"] }
        ],
        resources: [
          { id: "1", title: "Course Materials", type: "Website", url: "https://cs144.github.io/" }
        ]
      },

      // Database Systems
      {
        title: "Database Systems",
        courseCode: "15-445",
        university: "CMU",
        instructor: "Andy Pavlo",
        description: "Design and implementation of database management systems.",
        category: "Systems",
        difficulty: "Advanced",
        duration: "28 lectures",
        rating: 48,
        featured: true,
        officialUrl: "https://15445.courses.cs.cmu.edu/",
        videoUrl: "https://www.youtube.com/embed/oeYBdghaIjc",
        downloadUrl: "https://15445.courses.cs.cmu.edu/fall2022/project1/",
        imageUrl: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [
          { id: "1", title: "Course Introduction", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/oeYBdghaIjc" },
          { id: "2", title: "Relational Model", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/uikbtpVZS2s" },
          { id: "3", title: "Relational Algebra", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/2XJl4ArOOq8" },
          { id: "4", title: "Storage Models", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/df-l2PxUidI" }
        ],
        assignments: [
          { id: "1", title: "Project 1: Buffer Pool", description: "Buffer pool manager implementation", files: ["project1.zip"] },
          { id: "2", title: "Project 2: B+Trees", description: "B+Tree index implementation", files: ["project2.zip"] }
        ],
        resources: [
          { id: "1", title: "BusTub DBMS", type: "GitHub", url: "https://github.com/cmu-db/bustub" },
          { id: "2", title: "Course Notes", type: "Website", url: "https://15445.courses.cs.cmu.edu/" }
        ]
      },

      // Computer Graphics
      {
        title: "Computer Graphics",
        courseCode: "GAMES101",
        university: "USTC",
        instructor: "Lingqi Yan",
        description: "Introduction to the fundamentals of computer graphics.",
        category: "Graphics",
        difficulty: "Intermediate",
        duration: "20 lectures",
        rating: 49,
        featured: true,
        officialUrl: "https://sites.cs.ucsb.edu/~lingqi/teaching/games101.html",
        videoUrl: "https://www.youtube.com/embed/X1pNEz0A-rw",
        downloadUrl: "https://games-cn.org/forums/topic/allhw/",
        imageUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [
          { id: "1", title: "Overview of Computer Graphics", duration: "85 minutes", videoUrl: "https://www.youtube.com/embed/X1pNEz0A-rw" },
          { id: "2", title: "Review of Linear Algebra", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/bYQBlBhm-XY" },
          { id: "3", title: "Transformation", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/vEH2n8mW7wc" },
          { id: "4", title: "Transformation Cont.", duration: "85 minutes", videoUrl: "https://www.youtube.com/embed/FYrCIn_KFjc" }
        ],
        assignments: [
          { id: "1", title: "Assignment 1", description: "Rotation and Projection", files: ["Assignment1.zip"] },
          { id: "2", title: "Assignment 2", description: "Triangles and Z-buffering", files: ["Assignment2.zip"] }
        ],
        resources: [
          { id: "1", title: "Course Website", type: "Website", url: "https://sites.cs.ucsb.edu/~lingqi/teaching/games101.html" },
          { id: "2", title: "Course Forum", type: "Forum", url: "https://games-cn.org/" }
        ]
      },

      // Web Development
      {
        title: "Full Stack Open",
        courseCode: "Full Stack",
        university: "University of Helsinki",
        instructor: "University of Helsinki",
        description: "Modern web application development with React, Redux, Node.js, MongoDB, GraphQL and TypeScript.",
        category: "Web Development",
        difficulty: "Intermediate",
        duration: "13 parts",
        rating: 48,
        featured: true,
        officialUrl: "https://fullstackopen.com/en/",
        videoUrl: "https://www.youtube.com/embed/1u45kdTWJI8",
        downloadUrl: "https://fullstackopen.com/en/",
        imageUrl: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        lectures: [
          { id: "1", title: "Introduction to React", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/1u45kdTWJI8" },
          { id: "2", title: "JavaScript", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/DHvZLI7Db8E" },
          { id: "3", title: "Programming a server", duration: "100 minutes", videoUrl: "https://www.youtube.com/embed/fBNz5xF-Kx4" },
          { id: "4", title: "Testing Express servers", duration: "85 minutes", videoUrl: "https://www.youtube.com/embed/jF0iMuiJG5Y" }
        ],
        assignments: [
          { id: "1", title: "Part 1", description: "Introduction to React", files: ["part1-exercises.zip"] },
          { id: "2", title: "Part 2", description: "Communicating with server", files: ["part2-exercises.zip"] }
        ],
        resources: [
          { id: "1", title: "Course Material", type: "Website", url: "https://fullstackopen.com/en/" },
          { id: "2", title: "Exercise Submissions", type: "GitHub", url: "https://github.com/fullstack-hy2020" }
        ]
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
      course.description.toLowerCase().includes(lowerQuery)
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

export const storage = new MemStorage();
