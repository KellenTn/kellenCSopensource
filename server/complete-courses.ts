// Complete course data with all lectures, assignments, and resources
export const completeCourses = [
  // Mathematics Courses
  {
    title: "Calculus",
    courseCode: "MIT18.01",
    university: "MIT",
    instructor: "David Jerison",
    description: "Comprehensive calculus course covering differential and integral calculus with applications to physics and engineering.",
    category: "Mathematics",
    difficulty: "Intermediate",
    duration: "36 lectures",
    rating: 48,
    featured: true,
    officialUrl: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/",
    videoUrl: "https://www.youtube.com/embed/HfACrKJ_Y2w",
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

  // Programming Courses  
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
      { id: "4", title: "Higher-Order Functions", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/eDJl-kNh4rQ" },
      { id: "5", title: "Environments", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/kVvBBnLBWQM" },
      { id: "6", title: "Design", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/CXPYWYSq_d0" },
      { id: "7", title: "Function Examples", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/DaQKsC7_9zY" },
      { id: "8", title: "Recursion", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/WbJJUUFJWyY" },
      { id: "9", title: "Tree Recursion", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/sV_4u7aTjwc" },
      { id: "10", title: "Lists", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/4H1q8cDhcrQ" }
    ],
    assignments: [
      { id: "1", title: "Hog", description: "A dice game implementation", files: ["hog.zip", "hog_solutions.zip"] },
      { id: "2", title: "Maps", description: "Data abstraction project", files: ["maps.zip", "maps_solutions.zip"] },
      { id: "3", title: "Ants", description: "Tower defense game", files: ["ants.zip", "ants_solutions.zip"] },
      { id: "4", title: "Scheme", description: "Scheme interpreter", files: ["scheme.zip", "scheme_solutions.zip"] }
    ],
    resources: [
      { id: "1", title: "SICP Textbook", type: "Online Book", url: "https://mitpress.mit.edu/sites/default/files/sicp/index.html" },
      { id: "2", title: "Python Tutor", type: "Tool", url: "http://pythontutor.com/" },
      { id: "3", title: "Course Website", type: "Website", url: "https://cs61a.org/" },
      { id: "4", title: "Discussion Slides", type: "PDF", url: "https://cs61a.org/disc/" }
    ]
  },

  // Systems Courses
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
      { id: "4", title: "Machine Prog: Basics", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/fTBcXic_6uY" },
      { id: "5", title: "Machine Prog: Control", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/CWSMO0L-LGU" },
      { id: "6", title: "Machine Prog: Procedures", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/PdP0RCZq15w" },
      { id: "7", title: "Machine Prog: Data", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/XkyDHk1ePEE" },
      { id: "8", title: "Machine Prog: Advanced", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/cXiHPKfyOKY" },
      { id: "9", title: "The Memory Hierarchy", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/tT8LH6kCgzA" },
      { id: "10", title: "Cache Memories", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/Rz2WKnkrcDg" }
    ],
    assignments: [
      { id: "1", title: "Data Lab", description: "Bit manipulations", files: ["datalab.tar", "datalab_solutions.tar"] },
      { id: "2", title: "Bomb Lab", description: "Binary bomb defusing", files: ["bomblab.tar", "bomblab_solutions.tar"] },
      { id: "3", title: "Attack Lab", description: "Code injection attacks", files: ["attacklab.tar", "attacklab_solutions.tar"] },
      { id: "4", title: "Cache Lab", description: "Cache simulator", files: ["cachelab.tar", "cachelab_solutions.tar"] },
      { id: "5", title: "Shell Lab", description: "Unix shell implementation", files: ["shlab.tar", "shlab_solutions.tar"] },
      { id: "6", title: "Malloc Lab", description: "Dynamic memory allocator", files: ["malloclab.tar", "malloclab_solutions.tar"] }
    ],
    resources: [
      { id: "1", title: "CSAPP Textbook", type: "PDF", url: "https://csapp.cs.cmu.edu/" },
      { id: "2", title: "Online Labs", type: "Website", url: "https://csapp.cs.cmu.edu/3e/labs.html" },
      { id: "3", title: "Lecture Slides", type: "PDF", url: "https://csapp.cs.cmu.edu/3e/courses.html" },
      { id: "4", title: "Practice Problems", type: "PDF", url: "https://csapp.cs.cmu.edu/3e/practice.html" }
    ]
  },

  // AI/ML Courses
  {
    title: "CS229: Machine Learning",
    courseCode: "CS229",
    university: "Stanford",
    instructor: "Andrew Ng",
    description: "Broad introduction to machine learning covering supervised and unsupervised learning.",
    category: "AI/ML",
    difficulty: "Advanced",
    duration: "20 lectures",
    rating: 50,
    featured: true,
    officialUrl: "https://cs229.stanford.edu/",
    videoUrl: "https://www.youtube.com/embed/jGwO_UgTS7I",
    downloadUrl: "https://cs229.stanford.edu/materials.html",
    imageUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction to Machine Learning", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/jGwO_UgTS7I" },
      { id: "2", title: "Linear Regression", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/5u4G23_OohI" },
      { id: "3", title: "Logistic Regression", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/-la3q9d7AKQ" },
      { id: "4", title: "Perceptron & Generalized Linear Models", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/iZTeva0WSTQ" },
      { id: "5", title: "GDA & Naive Bayes", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/nt63k3bfXS0" },
      { id: "6", title: "Support Vector Machines", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/lDwow4aOrtg" },
      { id: "7", title: "Kernels", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/8NYoQiRANpg" },
      { id: "8", title: "Data Splits, Models & Cross-Validation", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/rjbkWSTjHzM" },
      { id: "9", title: "Approximate/Estimation Error & ERM", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/iVOxMcumR4A" },
      { id: "10", title: "Decision Trees and Ensemble Methods", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/wr9gUr-eWdA" }
    ],
    assignments: [
      { id: "1", title: "PS1: Supervised Learning", description: "Linear regression and logistic regression", files: ["ps1.pdf", "ps1.zip", "ps1_solutions.pdf"] },
      { id: "2", title: "PS2: Supervised Learning II", description: "SVM and decision trees", files: ["ps2.pdf", "ps2.zip", "ps2_solutions.pdf"] },
      { id: "3", title: "PS3: Deep Learning", description: "Neural networks and backpropagation", files: ["ps3.pdf", "ps3.zip", "ps3_solutions.pdf"] },
      { id: "4", title: "PS4: Unsupervised Learning", description: "K-means and PCA", files: ["ps4.pdf", "ps4.zip", "ps4_solutions.pdf"] }
    ],
    resources: [
      { id: "1", title: "Course Notes", type: "PDF", url: "https://cs229.stanford.edu/notes2022fall/main_notes.pdf" },
      { id: "2", title: "Section Notes", type: "PDF", url: "https://cs229.stanford.edu/section/" },
      { id: "3", title: "Cheat Sheets", type: "PDF", url: "https://stanford.edu/~shervine/teaching/cs-229/" },
      { id: "4", title: "Final Projects", type: "Website", url: "https://cs229.stanford.edu/projects.html" }
    ]
  },

  // Additional Mathematics Courses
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
    videoUrl: "https://www.youtube.com/embed/fNk_zzaMoSs",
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
      { id: "8", title: "Positive Definite Matrices", duration: "49 minutes", videoUrl: "https://www.youtube.com/embed/ojUQk_GNQbQ" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 1", description: "Vector spaces and linear independence", files: ["pset1.pdf", "solutions1.pdf"] },
      { id: "2", title: "Problem Set 2", description: "Matrix operations and elimination", files: ["pset2.pdf", "solutions2.pdf"] },
      { id: "3", title: "Problem Set 3", description: "Eigenvalues and eigenvectors", files: ["pset3.pdf", "solutions3.pdf"] }
    ],
    resources: [
      { id: "1", title: "Gilbert Strang's Textbook", type: "PDF", url: "https://math.mit.edu/~gs/linearalgebra/" },
      { id: "2", title: "Course Videos", type: "Video", url: "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/video_galleries/" },
      { id: "3", title: "MATLAB Exercises", type: "Code", url: "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/related-resources/" }
    ]
  },

  {
    title: "Discrete Math and Probability Theory",
    courseCode: "CS70",
    university: "UC Berkeley",
    instructor: "UC Berkeley Faculty",
    description: "Mathematical concepts for computer science including logic, induction, probability.",
    category: "Mathematics",
    difficulty: "Intermediate",
    duration: "26 lectures", 
    rating: 47,
    featured: true,
    officialUrl: "https://cs70.org/",
    videoUrl: "https://www.youtube.com/embed/A3Ffwsnad0k",
    downloadUrl: "https://cs70.org/",
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Propositional Logic", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/A3Ffwsnad0k" },
      { id: "2", title: "Proofs", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/L3LMbpZIKhQ" },
      { id: "3", title: "Induction", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/z8HKWUWS-lA" },
      { id: "4", title: "Stable Matching", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/Qcv1IqHWAzg" },
      { id: "5", title: "Graph Theory", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/HmQR8Xy9DeM" },
      { id: "6", title: "Modular Arithmetic", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/nh-6F1vTNpE" }
    ],
    assignments: [
      { id: "1", title: "HW1", description: "Logic and proofs", files: ["hw1.pdf", "hw1_sol.pdf"] },
      { id: "2", title: "HW2", description: "Induction and graphs", files: ["hw2.pdf", "hw2_sol.pdf"] },
      { id: "3", title: "HW3", description: "Modular arithmetic", files: ["hw3.pdf", "hw3_sol.pdf"] }
    ],
    resources: [
      { id: "1", title: "Course Notes", type: "PDF", url: "https://cs70.org/assets/pdf/notes/n0.pdf" },
      { id: "2", title: "Practice Problems", type: "PDF", url: "https://cs70.org/resources/" }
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
      { id: "4", title: "SLLists, Nested Classes, Caching", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/1_LjPP8EPTU" },
      { id: "5", title: "DLLists, Arrays", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/AHfKIVEGgik" },
      { id: "6", title: "ALists, Resizing, vs. SLLists", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/F8Ec5WRWLrU" }
    ],
    assignments: [
      { id: "1", title: "Proj 0: 2048", description: "Implementation of 2048 game", files: ["proj0.zip", "proj0_solution.zip"] },
      { id: "2", title: "Proj 1A: Data Structures", description: "Deque implementation", files: ["proj1a.zip", "proj1a_solution.zip"] },
      { id: "3", title: "Proj 2: Gitlet", description: "Version control system", files: ["proj2.zip", "proj2_solution.zip"] }
    ],
    resources: [
      { id: "1", title: "Java Visualizer", type: "Tool", url: "https://cscircles.cemc.uwaterloo.ca/java_visualize/" },
      { id: "2", title: "Princeton Algorithms", type: "Textbook", url: "https://algs4.cs.princeton.edu/home/" },
      { id: "3", title: "Course Website", type: "Website", url: "https://sp21.datastructur.es/" }
    ]
  },

  // Introduction to Algorithms MIT
  {
    title: "Introduction to Algorithms",
    courseCode: "6.006",
    university: "MIT",
    instructor: "Erik Demaine, Jason Ku",
    description: "Introduction to mathematical analysis of algorithms and data structures.",
    category: "Programming",
    difficulty: "Advanced",
    duration: "24 lectures",
    rating: 49,
    featured: true,
    officialUrl: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/",
    videoUrl: "https://www.youtube.com/embed/HtSuA80QTyo",
    downloadUrl: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/download/",
    imageUrl: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction and Peak Finding", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/HtSuA80QTyo" },
      { id: "2", title: "Models of Computation", duration: "48 minutes", videoUrl: "https://www.youtube.com/embed/Zc54gFhdpLA" },
      { id: "3", title: "Insertion Sort and Merge Sort", duration: "52 minutes", videoUrl: "https://www.youtube.com/embed/Kg4bqzAqRBM" },
      { id: "4", title: "Heaps and Heap Sort", duration: "47 minutes", videoUrl: "https://www.youtube.com/embed/B7hVxCmfPtM" },
      { id: "5", title: "Binary Search Trees", duration: "53 minutes", videoUrl: "https://www.youtube.com/embed/9Jry5-82I68" },
      { id: "6", title: "AVL Trees", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/FNeL18KsWPc" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 1", description: "Asymptotic analysis and peak finding", files: ["ps1.pdf", "ps1_solutions.pdf"] },
      { id: "2", title: "Problem Set 2", description: "Sorting algorithms and data structures", files: ["ps2.pdf", "ps2_solutions.pdf"] },
      { id: "3", title: "Problem Set 3", description: "Hashing and balanced BSTs", files: ["ps3.pdf", "ps3_solutions.pdf"] }
    ],
    resources: [
      { id: "1", title: "CLRS Textbook", type: "PDF", url: "https://mitpress.mit.edu/books/introduction-algorithms-third-edition" },
      { id: "2", title: "Course Materials", type: "Website", url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/" },
      { id: "3", title: "Python Code Examples", type: "GitHub", url: "https://github.com/gzc/CLRS" }
    ]
  },

  // Operating Systems MIT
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
      { id: "4", title: "Page Tables", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/f1Hpjty3TT8" },
      { id: "5", title: "GDB, calling conventions", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/P8Xg0OBY8a0" },
      { id: "6", title: "Isolation & system call entry/exit", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/T26UuauaxWA" }
    ],
    assignments: [
      { id: "1", title: "Lab: Xv6 and Unix utilities", description: "Basic Unix utilities", files: ["lab1.zip", "lab1_solution.zip"] },
      { id: "2", title: "Lab: System calls", description: "Adding system calls", files: ["lab2.zip", "lab2_solution.zip"] },
      { id: "3", title: "Lab: Page tables", description: "Virtual memory implementation", files: ["lab3.zip", "lab3_solution.zip"] }
    ],
    resources: [
      { id: "1", title: "xv6 Book", type: "PDF", url: "https://pdos.csail.mit.edu/6.828/2021/xv6/book-riscv-rev2.pdf" },
      { id: "2", title: "xv6 Source", type: "GitHub", url: "https://github.com/mit-pdos/xv6-riscv" },
      { id: "3", title: "Lab Instructions", type: "Website", url: "https://pdos.csail.mit.edu/6.828/2021/labs/" }
    ]
  },

  // Computer Networks Stanford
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
      { id: "3", title: "Packet Switching", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/ZBpOhUjvO-4" },
      { id: "4", title: "Routing", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/C7_tdBM_MSU" }
    ],
    assignments: [
      { id: "1", title: "Webget", description: "HTTP client implementation", files: ["lab0.zip", "lab0_solution.zip"] },
      { id: "2", title: "TCP", description: "TCP implementation", files: ["lab1-4.zip", "lab1-4_solution.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Materials", type: "Website", url: "https://cs144.github.io/" },
      { id: "2", title: "Sponge Library", type: "GitHub", url: "https://github.com/CS144/sponge" }
    ]
  },

  // Database Systems CMU 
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
      { id: "4", title: "Storage Models", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/df-l2PxUidI" },
      { id: "5", title: "Storage Models & Data Layout", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/MFm05dkAJcQ" }
    ],
    assignments: [
      { id: "1", title: "Project 1: Buffer Pool", description: "Buffer pool manager implementation", files: ["project1.zip", "project1_solution.zip"] },
      { id: "2", title: "Project 2: B+Trees", description: "B+Tree index implementation", files: ["project2.zip", "project2_solution.zip"] },
      { id: "3", title: "Project 3: Query Execution", description: "Query execution engine", files: ["project3.zip", "project3_solution.zip"] }
    ],
    resources: [
      { id: "1", title: "BusTub DBMS", type: "GitHub", url: "https://github.com/cmu-db/bustub" },
      { id: "2", title: "Course Notes", type: "Website", url: "https://15445.courses.cs.cmu.edu/" },
      { id: "3", title: "Database Papers", type: "PDF", url: "https://15445.courses.cs.cmu.edu/fall2022/papers/" }
    ]
  },

  // Computer Graphics GAMES101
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
      { id: "4", title: "Transformation Cont.", duration: "85 minutes", videoUrl: "https://www.youtube.com/embed/FYrCIn_KFjc" },
      { id: "5", title: "Rasterization 1", duration: "87 minutes", videoUrl: "https://www.youtube.com/embed/XYWlPrH65VM" },
      { id: "6", title: "Rasterization 2", duration: "82 minutes", videoUrl: "https://www.youtube.com/embed/mK9R12QVfao" }
    ],
    assignments: [
      { id: "1", title: "Assignment 1", description: "Rotation and Projection", files: ["Assignment1.zip", "Assignment1_solution.zip"] },
      { id: "2", title: "Assignment 2", description: "Triangles and Z-buffering", files: ["Assignment2.zip", "Assignment2_solution.zip"] },
      { id: "3", title: "Assignment 3", description: "Pipeline and Shading", files: ["Assignment3.zip", "Assignment3_solution.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://sites.cs.ucsb.edu/~lingqi/teaching/games101.html" },
      { id: "2", title: "Course Forum", type: "Forum", url: "https://games-cn.org/" },
      { id: "3", title: "Assignment Files", type: "Download", url: "https://games-cn.org/forums/topic/allhw/" }
    ]
  },

  // Artificial Intelligence UC Berkeley
  {
    title: "Introduction to Artificial Intelligence",
    courseCode: "CS188",
    university: "UC Berkeley",
    instructor: "Pieter Abbeel, Dan Klein",
    description: "Basic ideas and techniques underlying the design of intelligent computer systems.",
    category: "AI/ML",
    difficulty: "Intermediate",
    duration: "25 lectures",
    rating: 48,
    featured: true,
    officialUrl: "https://inst.eecs.berkeley.edu/~cs188/fa22/",
    videoUrl: "https://www.youtube.com/embed/16Dir4QqCUg",
    downloadUrl: "https://inst.eecs.berkeley.edu/~cs188/fa22/",
    imageUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/16Dir4QqCUg" },
      { id: "2", title: "Uninformed Search", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/j1G1mWTOEeg" },
      { id: "3", title: "Informed Search", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/Mlwrx7hbKPs" },
      { id: "4", title: "CSPs", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/hJ9WOiueJes" },
      { id: "5", title: "Game Trees", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/jaFRyzp7yWw" }
    ],
    assignments: [
      { id: "1", title: "Project 1: Search", description: "Search algorithms for Pacman", files: ["search.zip", "search_solution.zip"] },
      { id: "2", title: "Project 2: Multi-Agent Search", description: "Adversarial search", files: ["multiagent.zip", "multiagent_solution.zip"] },
      { id: "3", title: "Project 3: Reinforcement Learning", description: "RL for Pacman", files: ["reinforcement.zip", "reinforcement_solution.zip"] }
    ],
    resources: [
      { id: "1", title: "Russell & Norvig Textbook", type: "PDF", url: "http://aima.cs.berkeley.edu/" },
      { id: "2", title: "Course Website", type: "Website", url: "https://inst.eecs.berkeley.edu/~cs188/fa22/" },
      { id: "3", title: "Lecture Slides", type: "PDF", url: "https://inst.eecs.berkeley.edu/~cs188/fa22/lectures/" }
    ]
  },

  // CS50 Harvard
  {
    title: "This is CS50x",
    courseCode: "CS50",
    university: "Harvard",
    instructor: "David J. Malan",
    description: "Introduction to computer science and the art of programming.",
    category: "Programming",
    difficulty: "Beginner",
    duration: "11 lectures",
    rating: 49,
    featured: true,
    officialUrl: "https://cs50.harvard.edu/x/2023/",
    videoUrl: "https://www.youtube.com/embed/YoXxevp1WRQ",
    downloadUrl: "https://cs50.harvard.edu/x/2023/",
    imageUrl: "https://images.unsplash.com/photo-1526379879527-8559ecfcaec0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Scratch", duration: "127 minutes", videoUrl: "https://www.youtube.com/embed/YoXxevp1WRQ" },
      { id: "2", title: "C", duration: "128 minutes", videoUrl: "https://www.youtube.com/embed/F9bmrLBJoQY" },
      { id: "3", title: "Arrays", duration: "123 minutes", videoUrl: "https://www.youtube.com/embed/tI_tIZFyKBw" },
      { id: "4", title: "Algorithms", duration: "117 minutes", videoUrl: "https://www.youtube.com/embed/yb0PY3LX2x8" },
      { id: "5", title: "Memory", duration: "119 minutes", videoUrl: "https://www.youtube.com/embed/AcWIE9qazLI" },
      { id: "6", title: "Data Structures", duration: "149 minutes", videoUrl: "https://www.youtube.com/embed/X8h4dq9Hzq8" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 1", description: "C programming basics", files: ["pset1.zip", "pset1_solutions.zip"] },
      { id: "2", title: "Problem Set 2", description: "Arrays and cryptography", files: ["pset2.zip", "pset2_solutions.zip"] },
      { id: "3", title: "Problem Set 3", description: "Algorithms and sorting", files: ["pset3.zip", "pset3_solutions.zip"] }
    ],
    resources: [
      { id: "1", title: "CS50 Manual", type: "PDF", url: "https://manual.cs50.io/" },
      { id: "2", title: "CS50 IDE", type: "Tool", url: "https://ide.cs50.io/" },
      { id: "3", title: "Course Notes", type: "Website", url: "https://cs50.harvard.edu/x/2023/notes/" }
    ]
  },

  // AI/ML Courses - Core Machine Learning
  {
    title: "Machine Learning",
    courseCode: "CS229",
    university: "Stanford",
    instructor: "Andrew Ng",
    description: "Broad introduction to machine learning and statistical pattern recognition.",
    category: "AI/ML",
    difficulty: "Advanced",
    duration: "20 lectures",
    rating: 49,
    featured: true,
    officialUrl: "https://cs229.stanford.edu/",
    videoUrl: "https://www.youtube.com/embed/jGwO_UgTS7I",
    downloadUrl: "https://cs229.stanford.edu/materials.html",
    imageUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction", duration: "78 minutes", videoUrl: "https://www.youtube.com/embed/jGwO_UgTS7I" },
      { id: "2", title: "Linear Regression", duration: "78 minutes", videoUrl: "https://www.youtube.com/embed/4b4MUYve_U8" },
      { id: "3", title: "Locally Weighted Regression", duration: "78 minutes", videoUrl: "https://www.youtube.com/embed/het9HFqo1TQ" },
      { id: "4", title: "Logistic Regression", duration: "78 minutes", videoUrl: "https://www.youtube.com/embed/-la3q9d7AKQ" },
      { id: "5", title: "Perceptron & Generalized Linear Model", duration: "78 minutes", videoUrl: "https://www.youtube.com/embed/iZTeva0WSTQ" },
      { id: "6", title: "Naive Bayes", duration: "78 minutes", videoUrl: "https://www.youtube.com/embed/DNvwfNEiKvw" },
      { id: "7", title: "Support Vector Machines", duration: "78 minutes", videoUrl: "https://www.youtube.com/embed/lDwow4aOrtg" },
      { id: "8", title: "Data Splits, Models & Cross-Validation", duration: "78 minutes", videoUrl: "https://www.youtube.com/embed/rjbkWSTjHzM" },
      { id: "9", title: "Decision Trees and Ensemble Methods", duration: "78 minutes", videoUrl: "https://www.youtube.com/embed/wr9gUr-eWdA" },
      { id: "10", title: "Neural Networks", duration: "78 minutes", videoUrl: "https://www.youtube.com/embed/MfIjxPh6Pys" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 1", description: "Supervised Learning", files: ["ps1.pdf", "ps1.zip"] },
      { id: "2", title: "Problem Set 2", description: "Supervised Learning II", files: ["ps2.pdf", "ps2.zip"] },
      { id: "3", title: "Problem Set 3", description: "Deep Learning & Unsupervised Learning", files: ["ps3.pdf", "ps3.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Notes", type: "PDF", url: "https://cs229.stanford.edu/notes/" },
      { id: "2", title: "Cheat Sheets", type: "PDF", url: "https://stanford.edu/~shervine/teaching/cs-229/" },
      { id: "3", title: "Final Projects", type: "Website", url: "https://cs229.stanford.edu/projects.html" }
    ]
  },

  {
    title: "Neural Networks: Zero to Hero",
    courseCode: "NNZtoH",
    university: "Andrej Karpathy",
    instructor: "Andrej Karpathy",
    description: "A course on neural networks, from scratch, in code.",
    category: "AI/ML",
    difficulty: "Intermediate",
    duration: "8 lectures",
    rating: 50,
    featured: true,
    officialUrl: "https://karpathy.ai/zero-to-hero.html",
    videoUrl: "https://www.youtube.com/embed/VMj-3S1tku0",
    downloadUrl: "https://github.com/karpathy/nn-zero-to-hero",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Micrograd", duration: "101 minutes", videoUrl: "https://www.youtube.com/embed/VMj-3S1tku0" },
      { id: "2", title: "MakeMore Part 1", duration: "116 minutes", videoUrl: "https://www.youtube.com/embed/PaCmpygFfXo" },
      { id: "3", title: "MakeMore Part 2", duration: "119 minutes", videoUrl: "https://www.youtube.com/embed/TCH_1BHY58I" },
      { id: "4", title: "MakeMore Part 3", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/P6sfmUTpUmc" },
      { id: "5", title: "MakeMore Part 4", duration: "88 minutes", videoUrl: "https://www.youtube.com/embed/q8SA3rM6ckI" },
      { id: "6", title: "MakeMore Part 5", duration: "86 minutes", videoUrl: "https://www.youtube.com/embed/t3YJ5hKiMQ0" },
      { id: "7", title: "GPT from Scratch", duration: "124 minutes", videoUrl: "https://www.youtube.com/embed/kCc8FmEb1nY" },
      { id: "8", title: "GPT Tokenizer", duration: "102 minutes", videoUrl: "https://www.youtube.com/embed/zduSFxRajkE" }
    ],
    assignments: [
      { id: "1", title: "Micrograd Exercise", description: "Build your own autograd engine", files: ["micrograd.zip"] },
      { id: "2", title: "MakeMore Exercises", description: "Character-level language modeling", files: ["makemore.zip"] },
      { id: "3", title: "GPT Exercise", description: "Build GPT from scratch", files: ["nanoGPT.zip"] }
    ],
    resources: [
      { id: "1", title: "GitHub Repository", type: "Code", url: "https://github.com/karpathy/nn-zero-to-hero" },
      { id: "2", title: "MicroGrad", type: "Code", url: "https://github.com/karpathy/micrograd" },
      { id: "3", title: "NanoGPT", type: "Code", url: "https://github.com/karpathy/nanoGPT" }
    ]
  },

  {
    title: "CS188: Introduction to Artificial Intelligence",
    courseCode: "CS188",
    university: "UC Berkeley",
    instructor: "Dan Klein, Pieter Abbeel",
    description: "Introduction to artificial intelligence covering search, game playing, Markov decision processes, reinforcement learning, Bayesian networks, and machine learning.",
    category: "AI/ML",
    difficulty: "Intermediate",
    duration: "25 lectures",
    rating: 48,
    featured: true,
    officialUrl: "https://inst.eecs.berkeley.edu/~cs188/",
    videoUrl: "https://www.youtube.com/embed/16Dir4QqCUg",
    downloadUrl: "https://inst.eecs.berkeley.edu/~cs188/",
    imageUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/16Dir4QqCUg" },
      { id: "2", title: "Uninformed Search", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/dWBkOgEWSi8" },
      { id: "3", title: "Informed Search", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/9go90tZZZkw" },
      { id: "4", title: "CSP I", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/hJ9WOiueJes" },
      { id: "5", title: "CSP II", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/WmQfHO7llkI" },
      { id: "6", title: "Game Trees", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/8Ddep_7FBJ4" },
      { id: "7", title: "Expectimax", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/jaFRyzp7yWw" },
      { id: "8", title: "Markov Decision Processes", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/Oxqyu6zGxGE" },
      { id: "9", title: "Reinforcement Learning", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/w33Lplx49_A" },
      { id: "10", title: "Probability", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/VcEeqP81tfs" }
    ],
    assignments: [
      { id: "1", title: "Search", description: "Implement search algorithms", files: ["search.zip"] },
      { id: "2", title: "Multi-Agent Search", description: "Adversarial search algorithms", files: ["multiagent.zip"] },
      { id: "3", title: "Reinforcement Learning", description: "Q-learning and value iteration", files: ["reinforcement.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://inst.eecs.berkeley.edu/~cs188/" },
      { id: "2", title: "Lecture Slides", type: "PDF", url: "https://inst.eecs.berkeley.edu/~cs188/fa23/assets/" },
      { id: "3", title: "Projects", type: "Code", url: "https://inst.eecs.berkeley.edu/~cs188/fa23/projects/" }
    ]
  },

  {
    title: "CS231n: Convolutional Neural Networks for Visual Recognition",
    courseCode: "CS231n",
    university: "Stanford",
    instructor: "Fei-Fei Li, Justin Johnson, Serena Yeung",
    description: "Deep learning for computer vision. Image classification, object detection, segmentation, and generative models.",
    category: "AI/ML",
    difficulty: "Advanced",
    duration: "16 lectures",
    rating: 49,
    featured: true,
    officialUrl: "http://cs231n.stanford.edu/",
    videoUrl: "https://www.youtube.com/embed/OoUX-nOEjG0",
    downloadUrl: "http://cs231n.stanford.edu/",
    imageUrl: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction to CNN for Visual Recognition", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/OoUX-nOEjG0" },
      { id: "2", title: "Image Classification", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/8jXIAWg_yHU" },
      { id: "3", title: "Loss Functions and Optimization", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/h7iBpEHGVNc" },
      { id: "4", title: "Backpropagation and Neural Networks", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/d14TUNcbn1k" },
      { id: "5", title: "Convolutional Neural Networks", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/bNb2fEVKeEo" },
      { id: "6", title: "Training Neural Networks I", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/wEoyxE0GP2M" },
      { id: "7", title: "Training Neural Networks II", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/74ArDXs-lfs" },
      { id: "8", title: "Deep Learning Software", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/6SlgtELqOWc" },
      { id: "9", title: "CNN Architectures", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/DAOcjicFr1Y" },
      { id: "10", title: "Recurrent Neural Networks", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/6niqTuYFZLQ" }
    ],
    assignments: [
      { id: "1", title: "Assignment 1", description: "Image Classification, kNN, SVM, Softmax, Neural Network", files: ["assignment1.zip"] },
      { id: "2", title: "Assignment 2", description: "Fully-Connected Nets, Batch Normalization, Dropout, ConvNets", files: ["assignment2.zip"] },
      { id: "3", title: "Assignment 3", description: "Image Captioning with RNNs, Network Visualization, Style Transfer", files: ["assignment3.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Notes", type: "Website", url: "http://cs231n.github.io/" },
      { id: "2", title: "Lecture Slides", type: "PDF", url: "http://cs231n.stanford.edu/slides/" },
      { id: "3", title: "Assignments", type: "Code", url: "http://cs231n.stanford.edu/assignments.html" }
    ]
  },

  {
    title: "CS224n: Natural Language Processing with Deep Learning",
    courseCode: "CS224n",
    university: "Stanford",
    instructor: "Christopher Manning",
    description: "Natural language processing with deep learning methods including word vectors, neural machine translation, and question answering.",
    category: "AI/ML", 
    difficulty: "Advanced",
    duration: "18 lectures",
    rating: 49,
    featured: true,
    officialUrl: "http://web.stanford.edu/class/cs224n/",
    videoUrl: "https://www.youtube.com/embed/8rXD5-xhemo",
    downloadUrl: "http://web.stanford.edu/class/cs224n/",
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction and Word Vectors", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/8rXD5-xhemo" },
      { id: "2", title: "Word Vectors 2 and Word Senses", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/kEMJRjEdNzM" },
      { id: "3", title: "Neural Networks", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/8CWyBNX6eDo" },
      { id: "4", title: "Backpropagation", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/yLYHDSv-288" },
      { id: "5", title: "Linguistic Structure: Dependency Parsing", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/nC9_RfjYwqA" },
      { id: "6", title: "Language Models and RNNs", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/iWea12EAu6U" },
      { id: "7", title: "Vanishing Gradients, Fancy RNNs", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/QEw0qEa0E50" },
      { id: "8", title: "Translation, Seq2Seq, Attention", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/XXtpJxZBa2c" },
      { id: "9", title: "Practical Tips for Projects", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/fyqm8fRDgl0" },
      { id: "10", title: "Question Answering", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/yIdF-17HwSk" }
    ],
    assignments: [
      { id: "1", title: "Assignment 1", description: "Exploring Word Vectors", files: ["a1.zip"] },
      { id: "2", title: "Assignment 2", description: "word2vec", files: ["a2.zip"] },
      { id: "3", title: "Assignment 3", description: "Dependency Parsing", files: ["a3.zip"] },
      { id: "4", title: "Assignment 4", description: "Neural Machine Translation", files: ["a4.zip"] },
      { id: "5", title: "Assignment 5", description: "Self-Attention, Transformers, and Pretraining", files: ["a5.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "http://web.stanford.edu/class/cs224n/" },
      { id: "2", title: "Lecture Notes", type: "PDF", url: "http://web.stanford.edu/class/cs224n/readings/" },
      { id: "3", title: "Final Projects", type: "Website", url: "http://web.stanford.edu/class/cs224n/project.html" }
    ]
  },

  {
    title: "Deep Learning",
    courseCode: "DL Specialization",
    university: "Coursera",
    instructor: "Andrew Ng",
    description: "Complete deep learning specialization covering neural networks, CNNs, RNNs, and practical deep learning.",
    category: "AI/ML",
    difficulty: "Intermediate",
    duration: "25 lectures",
    rating: 48,
    featured: true,
    officialUrl: "https://www.coursera.org/specializations/deep-learning",
    videoUrl: "https://www.youtube.com/embed/CS4cs9xVecg",
    downloadUrl: "https://www.coursera.org/specializations/deep-learning",
    imageUrl: "https://images.unsplash.com/photo-1555949963-f7fe82b87399?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "What is a Neural Network?", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/CS4cs9xVecg" },
      { id: "2", title: "Supervised Learning with Neural Networks", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/BYGpKPY9pO0" },
      { id: "3", title: "Why is Deep Learning taking off?", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/n1ViNeWhC24" },
      { id: "4", title: "Binary Classification", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/eqEc66RFY0I" },
      { id: "5", title: "Logistic Regression", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/hjrYrynGWGA" },
      { id: "6", title: "Gradient Descent", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/uJryes5Vk1o" },
      { id: "7", title: "Neural Network Basics", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/aircAruvnKk" },
      { id: "8", title: "Shallow Neural Networks", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/rMOdrD61IoU" },
      { id: "9", title: "Deep Neural Networks", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/H3g26EVADgY" },
      { id: "10", title: "Convolutional Neural Networks", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/ArPaAX_PhIs" }
    ],
    assignments: [
      { id: "1", title: "Neural Networks Basics", description: "Implement basic neural network from scratch", files: ["week1.zip"] },
      { id: "2", title: "Shallow Neural Networks", description: "Build and train shallow neural networks", files: ["week2.zip"] },
      { id: "3", title: "Deep Neural Networks", description: "Implement deep neural networks", files: ["week3.zip"] },
      { id: "4", title: "CNN Applications", description: "Convolutional neural network projects", files: ["week4.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Materials", type: "Website", url: "https://www.coursera.org/specializations/deep-learning" },
      { id: "2", title: "Andrew Ng Notes", type: "PDF", url: "https://www.deeplearning.ai/" },
      { id: "3", title: "Programming Assignments", type: "Code", url: "https://github.com/Kulbear/deep-learning-coursera" }
    ]
  },

  // Graphics Courses
  {
    title: "GAMES101: Introduction to Computer Graphics",
    courseCode: "GAMES101",
    university: "UCSB",
    instructor: "Lingqi Yan",
    description: "Comprehensive introduction to computer graphics covering rendering, geometry, and animation.",
    category: "Graphics",
    difficulty: "Intermediate",
    duration: "20 lectures",
    rating: 49,
    featured: true,
    officialUrl: "https://sites.cs.ucsb.edu/~lingqi/teaching/games101.html",
    videoUrl: "https://www.youtube.com/embed/poakHMHIHzQ",
    downloadUrl: "https://sites.cs.ucsb.edu/~lingqi/teaching/games101.html",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Overview of Computer Graphics", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/poakHMHIHzQ" },
      { id: "2", title: "Review of Linear Algebra", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/kYB8IZa5AuE" },
      { id: "3", title: "Transformation", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/Nqjn_1BLg2w" },
      { id: "4", title: "Transformation Cont.", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/3OH_ixYcSBg" },
      { id: "5", title: "Rasterization 1", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/CrtZ8MlVDgI" },
      { id: "6", title: "Rasterization 2", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/wBOeLh1Pmt8" },
      { id: "7", title: "Shading 1", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/X_lBCZJ2AUE" },
      { id: "8", title: "Shading 2", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/fGUlFZ6SQrI" },
      { id: "9", title: "Shading 3", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/MSpHkMfRz_0" },
      { id: "10", title: "Geometry 1", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/EqKSEfhPQnM" }
    ],
    assignments: [
      { id: "1", title: "Assignment 0", description: "Getting started with computer graphics", files: ["hw0.zip"] },
      { id: "2", title: "Assignment 1", description: "Rotation and projection", files: ["hw1.zip"] },
      { id: "3", title: "Assignment 2", description: "Rasterization", files: ["hw2.zip"] },
      { id: "4", title: "Assignment 3", description: "Pipeline and shading", files: ["hw3.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://sites.cs.ucsb.edu/~lingqi/teaching/games101.html" },
      { id: "2", title: "Lecture Slides", type: "PDF", url: "https://sites.cs.ucsb.edu/~lingqi/teaching/games101.html" },
      { id: "3", title: "Assignments", type: "Code", url: "https://github.com/HazelnutCZ/GAMES101" }
    ]
  },

  // Large Language Models 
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
    featured: true,
    officialUrl: "https://llmsystem.github.io/",
    videoUrl: "https://www.youtube.com/embed/zMZckZh8c4w",
    downloadUrl: "https://llmsystem.github.io/",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction to LLM Systems", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/zMZckZh8c4w" },
      { id: "2", title: "Transformer Architecture", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/EQg_9SdUJ6M" },
      { id: "3", title: "Training Infrastructure", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/1z_HbKF2xkI" },
      { id: "4", title: "Distributed Training", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/nGHJOqjsGR8" },
      { id: "5", title: "Model Optimization", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/VgKGmcQ7fJ0" },
      { id: "6", title: "Inference Systems", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/C8kmp7M4cMw" },
      { id: "7", title: "Serving at Scale", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/hNYCMlBgQOM" },
      { id: "8", title: "Memory Management", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/YUUKdDfZOyM" }
    ],
    assignments: [
      { id: "1", title: "Project 1", description: "LLM Training Pipeline", files: ["project1.zip"] },
      { id: "2", title: "Project 2", description: "Inference Optimization", files: ["project2.zip"] },
      { id: "3", title: "Project 3", description: "Distributed Systems", files: ["project3.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://llmsystem.github.io/" },
      { id: "2", title: "Lecture Notes", type: "PDF", url: "https://llmsystem.github.io/lectures.html" },
      { id: "3", title: "Projects", type: "Code", url: "https://llmsystem.github.io/projects.html" }
    ]
  }
];