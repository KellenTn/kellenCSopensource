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
  },

  // Missing Semester
  {
    title: "The Missing Semester of Your CS Education",
    courseCode: "MIT-Missing-Semester",
    university: "MIT",
    instructor: "Anish Athalye, Jon Gjengset, Jose Javier",
    description: "Tools and techniques for computer science that most courses don't teach: shell, vim, git, debugging, profiling, etc.",
    category: "Programming",
    difficulty: "Beginner",
    duration: "11 lectures",
    rating: 50,
    featured: true,
    officialUrl: "https://missing.csail.mit.edu/",
    videoUrl: "https://www.youtube.com/embed/Z56Jmr9Z34Q",
    downloadUrl: "https://missing.csail.mit.edu/",
    imageUrl: "https://images.unsplash.com/photo-1629904853716-f0bc54eea481?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Course Overview + The Shell", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/Z56Jmr9Z34Q" },
      { id: "2", title: "Shell Tools and Scripting", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/kgII-YWo3Zw" },
      { id: "3", title: "Editors (Vim)", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/a6Q8Na575qc" },
      { id: "4", title: "Data Wrangling", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/sz_dsktIjt4" },
      { id: "5", title: "Command-line Environment", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/e8BO_dYxk5c" },
      { id: "6", title: "Version Control (Git)", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/2sjqTHE0zok" },
      { id: "7", title: "Debugging and Profiling", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/l812pUnKxME" },
      { id: "8", title: "Metaprogramming", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/_Ms1Z4xfqv4" },
      { id: "9", title: "Security and Cryptography", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/tjwobAmnKTo" },
      { id: "10", title: "Potpourri", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/JZjXnb6d2tc" },
      { id: "11", title: "Q&A", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/Wz50FvGG6xU" }
    ],
    assignments: [
      { id: "1", title: "Shell Exercises", description: "Practice with shell commands and scripting", files: ["shell_exercises.md"] },
      { id: "2", title: "Vim Configuration", description: "Configure your vim editor", files: ["vimrc_template"] },
      { id: "3", title: "Git Exercises", description: "Version control practice", files: ["git_exercises.md"] },
      { id: "4", title: "Debugging Lab", description: "Debug programs using various tools", files: ["debug_lab.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://missing.csail.mit.edu/" },
      { id: "2", title: "Lecture Notes", type: "Website", url: "https://missing.csail.mit.edu/2020/" },
      { id: "3", title: "Exercises", type: "Website", url: "https://missing.csail.mit.edu/2020/" }
    ]
  },

  // Harvard CS50
  {
    title: "This is CS50x",
    courseCode: "Harvard CS50",
    university: "Harvard",
    instructor: "David J. Malan",
    description: "Introduction to computer science and programming with C, Python, SQL, JavaScript, CSS, HTML.",
    category: "Programming",
    difficulty: "Beginner",
    duration: "11 weeks",
    rating: 49,
    featured: true,
    officialUrl: "https://cs50.harvard.edu/x/",
    videoUrl: "https://www.youtube.com/embed/YoXxevp1WRQ",
    downloadUrl: "https://cs50.harvard.edu/x/",
    imageUrl: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Scratch", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/YoXxevp1WRQ" },
      { id: "2", title: "C", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/e9Eds2Rc_x8" },
      { id: "3", title: "Arrays", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/mISkNAfWl8k" },
      { id: "4", title: "Algorithms", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/yb0PY3LX2x8" },
      { id: "5", title: "Memory", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/NKTfNv2T0FE" },
      { id: "6", title: "Data Structures", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/4IrUAqYKjIA" },
      { id: "7", title: "Python", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/5Jppcxc1Qzc" },
      { id: "8", title: "SQL", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/Wb0DM9I8RDo" },
      { id: "9", title: "HTML, CSS, JavaScript", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/2VauFS071pg" },
      { id: "10", title: "Flask", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/zdgYw-3tzfI" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 1", description: "C programming basics", files: ["pset1.zip"] },
      { id: "2", title: "Problem Set 2", description: "Arrays and algorithms", files: ["pset2.zip"] },
      { id: "3", title: "Problem Set 3", description: "Memory management", files: ["pset3.zip"] },
      { id: "4", title: "Problem Set 4", description: "Data structures", files: ["pset4.zip"] },
      { id: "5", title: "Final Project", description: "Capstone project", files: ["final_project.zip"] }
    ],
    resources: [
      { id: "1", title: "CS50 IDE", type: "Tool", url: "https://ide.cs50.io/" },
      { id: "2", title: "CS50 Library", type: "Code", url: "https://cs50.readthedocs.io/" },
      { id: "3", title: "Problem Sets", type: "Website", url: "https://cs50.harvard.edu/x/psets/" }
    ]
  },

  // MIT Linear Algebra
  {
    title: "Linear Algebra",
    courseCode: "MIT18.06",
    university: "MIT",
    instructor: "Gilbert Strang",
    description: "Basic subject on matrix theory and linear algebra with applications to economics, statistics, and engineering.",
    category: "Mathematics",
    difficulty: "Intermediate",
    duration: "35 lectures",
    rating: 49,
    featured: true,
    officialUrl: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    videoUrl: "https://www.youtube.com/embed/ZK3O402wf1c",
    downloadUrl: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/download/",
    imageUrl: "https://images.unsplash.com/photo-1509228468518-180dd4864904?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "The Geometry of Linear Equations", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/ZK3O402wf1c" },
      { id: "2", title: "Elimination with Matrices", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/QVKj3LADCnA" },
      { id: "3", title: "Multiplication and Inverse Matrices", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/FX4C-JpTFgY" },
      { id: "4", title: "Factorization into A = LU", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/MsIvs_6vC38" },
      { id: "5", title: "Transposes, Permutations, Spaces R^n", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/JibVXBElKL0" },
      { id: "6", title: "Column Space and Nullspace", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/8o5Cmfpeo6g" },
      { id: "7", title: "Solving Ax = 0: Pivot Variables, Special Solutions", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/VqP2tREMvt0" },
      { id: "8", title: "Solving Ax = b: Row Reduced Form R", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/9Q1q7s1jTzU" },
      { id: "9", title: "Independence, Basis, and Dimension", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/yjBerM5jWsc" },
      { id: "10", title: "The Four Fundamental Subspaces", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/nHlE7EgJFds" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 1", description: "Systems of linear equations", files: ["ps1.pdf", "ps1_sol.pdf"] },
      { id: "2", title: "Problem Set 2", description: "Matrix operations", files: ["ps2.pdf", "ps2_sol.pdf"] },
      { id: "3", title: "Problem Set 3", description: "Vector spaces", files: ["ps3.pdf", "ps3_sol.pdf"] },
      { id: "4", title: "Exam 1", description: "Midterm examination", files: ["exam1.pdf", "exam1_sol.pdf"] }
    ],
    resources: [
      { id: "1", title: "Introduction to Linear Algebra", type: "Book", url: "https://math.mit.edu/~gs/linearalgebra/" },
      { id: "2", title: "Course Notes", type: "PDF", url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/" },
      { id: "3", title: "MATLAB", type: "Software", url: "https://www.mathworks.com/products/matlab.html" }
    ]
  },

  // Stanford CS229 Machine Learning
  {
    title: "Machine Learning",
    courseCode: "Stanford CS229",
    university: "Stanford",
    instructor: "Andrew Ng",
    description: "Broad introduction to machine learning and statistical pattern recognition.",
    category: "AI/ML",
    difficulty: "Intermediate",
    duration: "20 lectures",
    rating: 50,
    featured: true,
    officialUrl: "http://cs229.stanford.edu/",
    videoUrl: "https://www.youtube.com/embed/jGwO_UgTS7I",
    downloadUrl: "http://cs229.stanford.edu/",
    imageUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/jGwO_UgTS7I" },
      { id: "2", title: "Linear Regression", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/4b4MUYve_U8" },
      { id: "3", title: "Logistic Regression", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/-la3q9d7AKQ" },
      { id: "4", title: "Regularization and Model Selection", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/rjbkWSTjHzM" },
      { id: "5", title: "Support Vector Machines", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/lDwow4aOrtg" },
      { id: "6", title: "Unsupervised Learning", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/Ev8YbxPu_bQ" },
      { id: "7", title: "K-means", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/hDmNF9JG3lo" },
      { id: "8", title: "EM Algorithm", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/tw6cmL5STuY" },
      { id: "9", title: "Neural Networks", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/MfIjxPh6Pys" },
      { id: "10", title: "Deep Learning", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/6g4O5UOH304" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 1", description: "Supervised learning", files: ["ps1.zip"] },
      { id: "2", title: "Problem Set 2", description: "Unsupervised learning", files: ["ps2.zip"] },
      { id: "3", title: "Problem Set 3", description: "Neural networks", files: ["ps3.zip"] },
      { id: "4", title: "Final Project", description: "Machine learning project", files: ["final_project.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Notes", type: "PDF", url: "http://cs229.stanford.edu/notes/" },
      { id: "2", title: "Problem Sets", type: "PDF", url: "http://cs229.stanford.edu/problem-sets/" },
      { id: "3", title: "Python Libraries", type: "Code", url: "https://scikit-learn.org/" }
    ]
  },

  // CMU 15-213 Computer Systems
  {
    title: "Computer Systems: A Programmer's Perspective",
    courseCode: "CMU 15-213",
    university: "CMU",
    instructor: "Randal E. Bryant, David R. O'Hallaron",
    description: "Introduces students to computer systems from the perspective of a programmer.",
    category: "Systems",
    difficulty: "Intermediate",
    duration: "26 lectures",
    rating: 49,
    featured: true,
    officialUrl: "http://csapp.cs.cmu.edu/",
    videoUrl: "https://www.youtube.com/embed/ScMxnXq6fbI",
    downloadUrl: "http://csapp.cs.cmu.edu/",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Course Introduction", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/ScMxnXq6fbI" },
      { id: "2", title: "Bits, Bytes, and Integers", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/fvZ0y8T0tXg" },
      { id: "3", title: "Floating Point", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/PZRI1IfStY0" },
      { id: "4", title: "Machine Programming: Basics", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/DrBNHbl8zds" },
      { id: "5", title: "Machine Programming: Control", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/WUOHHq2YGLo" },
      { id: "6", title: "Machine Programming: Procedures", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/c4iKTBKhvD4" },
      { id: "7", title: "Machine Programming: Data", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/xX7BrMGKu5c" },
      { id: "8", title: "Machine Programming: Advanced", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/3_RQvQdKMQE" },
      { id: "9", title: "Program Optimization", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/Ix8bkKltqAw" },
      { id: "10", title: "The Memory Hierarchy", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/4VaXwNk0HnE" }
    ],
    assignments: [
      { id: "1", title: "Data Lab", description: "Bit manipulation", files: ["datalab.zip"] },
      { id: "2", title: "Bomb Lab", description: "Binary bomb defusing", files: ["bomblab.zip"] },
      { id: "3", title: "Attack Lab", description: "Code injection attacks", files: ["attacklab.zip"] },
      { id: "4", title: "Cache Lab", description: "Cache simulator", files: ["cachelab.zip"] },
      { id: "5", title: "Shell Lab", description: "Unix shell", files: ["shlab.zip"] }
    ],
    resources: [
      { id: "1", title: "Computer Systems: A Programmer's Perspective", type: "Book", url: "http://csapp.cs.cmu.edu/" },
      { id: "2", title: "Lab Assignments", type: "Code", url: "http://csapp.cs.cmu.edu/3e/labs.html" },
      { id: "3", title: "Practice Problems", type: "PDF", url: "http://csapp.cs.cmu.edu/3e/practice-problems.html" }
    ]
  },

  // MIT 6.824 Distributed Systems
  {
    title: "Distributed Systems",
    courseCode: "MIT 6.824",
    university: "MIT",
    instructor: "Robert Morris",
    description: "Core distributed systems concepts including consistency, fault tolerance, replication, and transactions.",
    category: "Systems",
    difficulty: "Advanced",
    duration: "22 lectures",
    rating: 48,
    featured: true,
    officialUrl: "https://pdos.csail.mit.edu/6.824/",
    videoUrl: "https://www.youtube.com/embed/cQP8WApzIQQ",
    downloadUrl: "https://pdos.csail.mit.edu/6.824/",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/cQP8WApzIQQ" },
      { id: "2", title: "RPC and Threads", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/gA4YXUJX7t8" },
      { id: "3", title: "GFS", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/EpIgvowZr00" },
      { id: "4", title: "Primary-Backup Replication", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/M_teob23ZzY" },
      { id: "5", title: "Go, Threads, and Raft", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/64Hkki3NdSI" },
      { id: "6", title: "Fault Tolerance: Raft (1)", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/YbZ3zDzDnrw" },
      { id: "7", title: "Fault Tolerance: Raft (2)", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/RHDP_KCrjUc" },
      { id: "8", title: "Zookeeper", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/pbmyrNjzdDk" },
      { id: "9", title: "More Replication, CRAQ", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/YdOKwBpRkns" },
      { id: "10", title: "Cloud Replicated DB, Aurora", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/jJSh54J1s5o" }
    ],
    assignments: [
      { id: "1", title: "Lab 1: MapReduce", description: "Implement MapReduce", files: ["lab1.zip"] },
      { id: "2", title: "Lab 2: Raft", description: "Implement Raft consensus", files: ["lab2.zip"] },
      { id: "3", title: "Lab 3: KV Raft", description: "Key/value service on Raft", files: ["lab3.zip"] },
      { id: "4", title: "Lab 4: Sharded KV", description: "Sharded key/value service", files: ["lab4.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Schedule", type: "Website", url: "https://pdos.csail.mit.edu/6.824/schedule.html" },
      { id: "2", title: "Lab Assignments", type: "Code", url: "https://pdos.csail.mit.edu/6.824/labs/" },
      { id: "3", title: "Papers", type: "PDF", url: "https://pdos.csail.mit.edu/6.824/papers/" }
    ]
  },

  // UCB CS61C Computer Architecture  
  {
    title: "Great Ideas in Computer Architecture",
    courseCode: "UCB CS61C",
    university: "UC Berkeley",
    instructor: "Dan Garcia, Nick Weaver",
    description: "Machine structures including representation of numbers, assembly language, C programming, and operating systems.",
    category: "Systems",
    difficulty: "Intermediate",
    duration: "30 lectures",
    rating: 47,
    featured: true,
    officialUrl: "https://cs61c.org/",
    videoUrl: "https://www.youtube.com/embed/gJJUUFyuvvg",
    downloadUrl: "https://cs61c.org/",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Course Introduction", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/gJJUUFyuvvg" },
      { id: "2", title: "Number Representation", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/31g0YE61PLQ" },
      { id: "3", title: "C Intro, Pointers", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/Ps8jOj7diA0" },
      { id: "4", title: "C Arrays, Strings, More Pointers", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/SecwQBt8SJE" },
      { id: "5", title: "C Memory Management", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/7K6N4ZkGeH4" },
      { id: "6", title: "RISC-V Assembly Language", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/HU7U7TkN6l8" },
      { id: "7", title: "RISC-V Functions", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/iyoO5Vo3Uf4" },
      { id: "8", title: "RISC-V Instruction Formats", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/KG-sI0OjqoY" },
      { id: "9", title: "Synchronous Digital Systems", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/Lqe2k3vVIAM" },
      { id: "10", title: "Combinational Logic", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/4BkxLjjdKZg" }
    ],
    assignments: [
      { id: "1", title: "Project 1: 61C Binary", description: "Number representation", files: ["proj1.zip"] },
      { id: "2", title: "Project 2: CS61Classify", description: "Assembly and C", files: ["proj2.zip"] },
      { id: "3", title: "Project 3: BearMaps", description: "CPU performance", files: ["proj3.zip"] },
      { id: "4", title: "Project 4: NUMC", description: "Performance optimization", files: ["proj4.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://cs61c.org/" },
      { id: "2", title: "RISC-V Reference", type: "PDF", url: "https://riscv.org/specifications/" },
      { id: "3", title: "Venus Simulator", type: "Tool", url: "https://venus.cs61c.org/" }
    ]
  },

  // CS50P: CS50's Introduction to Programming with Python
  {
    title: "CS50's Introduction to Programming with Python",
    courseCode: "CS50P",
    university: "Harvard",
    instructor: "David J. Malan",
    description: "An introduction to programming using Python, for students with or without prior programming experience.",
    category: "Programming",
    difficulty: "Beginner",
    duration: "10 weeks",
    rating: 48,
    featured: false,
    officialUrl: "https://cs50.harvard.edu/python/",
    videoUrl: "https://www.youtube.com/embed/nLRL_NcnK-4",
    downloadUrl: "https://cs50.harvard.edu/python/",
    imageUrl: "https://images.unsplash.com/photo-1526379879527-8559ecfcaec0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Functions, Variables", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/nLRL_NcnK-4" },
      { id: "2", title: "Conditionals", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/1yUn3qiKdmU" },
      { id: "3", title: "Loops", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/2BH8IvPh57Y" },
      { id: "4", title: "Exceptions", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/N4mEzFDjqtA" },
      { id: "5", title: "Libraries", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/Hlmn6bqDnTo" },
      { id: "6", title: "Unit Tests", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/tIrcxwLqzjQ" },
      { id: "7", title: "File I/O", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/oGGa5vhqfJ4" },
      { id: "8", title: "Regular Expressions", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/K8L6KVGG-7o" },
      { id: "9", title: "Object-Oriented Programming", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/e4fwY9ZsxPw" },
      { id: "10", title: "Et Cetera", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/Kjn1eOhWJuQ" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 0", description: "Functions and variables", files: ["pset0.zip"] },
      { id: "2", title: "Problem Set 1", description: "Conditionals", files: ["pset1.zip"] },
      { id: "3", title: "Problem Set 2", description: "Loops", files: ["pset2.zip"] },
      { id: "4", title: "Problem Set 3", description: "Exceptions", files: ["pset3.zip"] },
      { id: "5", title: "Final Project", description: "Python programming project", files: ["final_project.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://cs50.harvard.edu/python/" },
      { id: "2", title: "VS Code for CS50", type: "Tool", url: "https://code.cs50.io/" },
      { id: "3", title: "Python Documentation", type: "Website", url: "https://docs.python.org/" }
    ]
  },

  // MIT 6.100L: Introduction to CS and Programming using Python
  {
    title: "Introduction to CS and Programming using Python",
    courseCode: "MIT6.100L",
    university: "MIT",
    instructor: "Ana Bell, Eric Grimson",
    description: "Introduction to computer science and programming for students with little or no programming experience using Python.",
    category: "Programming",
    difficulty: "Beginner",
    duration: "25 lectures",
    rating: 47,
    featured: false,
    officialUrl: "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/",
    videoUrl: "https://www.youtube.com/embed/nykOeWgQcHM",
    downloadUrl: "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/download/",
    imageUrl: "https://images.unsplash.com/photo-1526379879527-8559ecfcaec0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "What is Computation?", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/nykOeWgQcHM" },
      { id: "2", title: "Branching and Iteration", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/0jljZRnHwOI" },
      { id: "3", title: "String Manipulation, Guess and Check, Approximations, Bisection", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/SE4P7IVCunE" },
      { id: "4", title: "Decomposition, Abstractions, Functions", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/MjbuarJ7SE0" },
      { id: "5", title: "Tuples, Lists, Aliasing, Mutability, Cloning", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/RvRKT-jXvko" },
      { id: "6", title: "Recursion, Dictionaries", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/WPSeyjX1-4s" },
      { id: "7", title: "Testing, Debugging, Exceptions, Assertions", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/9H6muyZjms0" },
      { id: "8", title: "Object Oriented Programming", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/-DP1i2ZU9gk" },
      { id: "9", title: "Python Classes and Inheritance", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/FlGjISF3l78" },
      { id: "10", title: "Understanding Program Efficiency, Part 1", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/o9nW0uBqvEo" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 0", description: "Getting started with Python", files: ["ps0.zip"] },
      { id: "2", title: "Problem Set 1", description: "Basic programming concepts", files: ["ps1.zip"] },
      { id: "3", title: "Problem Set 2", description: "Simple programs", files: ["ps2.zip"] },
      { id: "4", title: "Problem Set 3", description: "Structured types", files: ["ps3.zip"] },
      { id: "5", title: "Problem Set 4", description: "Good programming practices", files: ["ps4.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Notes", type: "PDF", url: "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/" },
      { id: "2", title: "Python Documentation", type: "Website", url: "https://docs.python.org/" },
      { id: "3", title: "Problem Sets", type: "Code", url: "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/assignments/" }
    ]
  },

  // Duke University: Introductory C Programming Specialization
  {
    title: "Introductory C Programming Specialization",
    courseCode: "Duke C Programming",
    university: "Duke University",
    instructor: "Andrew D. Hilton, Anne Bracy",
    description: "Develop programming skills in C while learning fundamental computer science concepts.",
    category: "Programming",
    difficulty: "Beginner",
    duration: "4 courses",
    rating: 46,
    featured: false,
    officialUrl: "https://www.coursera.org/specializations/c-programming",
    videoUrl: "https://www.youtube.com/embed/PK-0rnqhR04",
    downloadUrl: "https://www.coursera.org/specializations/c-programming",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Programming Fundamentals", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/PK-0rnqhR04" },
      { id: "2", title: "Writing, Running, and Fixing Code in C", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/co0b0xLEuRM" },
      { id: "3", title: "Reading and Writing Data", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/78LtwmF4UrA" },
      { id: "4", title: "Interacting with the User and System", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/NKfQ_f8LEPw" },
      { id: "5", title: "Pointers, Arrays, and Recursion", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/zuegQmMdy8M" },
      { id: "6", title: "Understanding and Using C Pointers", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/h-HBipu_1P0" },
      { id: "7", title: "Arrays and Strings", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/7mOJN1c618E" },
      { id: "8", title: "Uses of Pointers in C", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/R0qIYWo8igs" }
    ],
    assignments: [
      { id: "1", title: "Programming Assignment 1", description: "Basic C programming", files: ["pa1.zip"] },
      { id: "2", title: "Programming Assignment 2", description: "Arrays and pointers", files: ["pa2.zip"] },
      { id: "3", title: "Programming Assignment 3", description: "File I/O", files: ["pa3.zip"] },
      { id: "4", title: "Capstone Project", description: "C programming capstone", files: ["capstone.zip"] }
    ],
    resources: [
      { id: "1", title: "C Programming Language", type: "Book", url: "https://www.amazon.com/Programming-Language-2nd-Brian-Kernighan/dp/0131103628" },
      { id: "2", title: "GCC Compiler", type: "Tool", url: "https://gcc.gnu.org/" },
      { id: "3", title: "Course Materials", type: "Website", url: "https://www.coursera.org/specializations/c-programming" }
    ]
  },

  // Stanford CS106L: Standard C++ Programming
  {
    title: "Standard C++ Programming",
    courseCode: "Stanford CS106L",
    university: "Stanford",
    instructor: "Avery Wang",
    description: "Advanced features of the C++ programming language and the Standard Template Library.",
    category: "Programming",
    difficulty: "Intermediate",
    duration: "10 lectures",
    rating: 46,
    featured: false,
    officialUrl: "http://web.stanford.edu/class/cs106l/",
    videoUrl: "https://www.youtube.com/embed/jjEKRCTEb1s",
    downloadUrl: "http://web.stanford.edu/class/cs106l/",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Course Overview", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/jjEKRCTEb1s" },
      { id: "2", title: "Stream I/O", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/d4tSE2w53ts" },
      { id: "3", title: "Sequence Containers", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/7DTlWPgX6zs" },
      { id: "4", title: "Associative Containers and Iterators", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/fFbUwfAhWtI" },
      { id: "5", title: "Advanced Containers", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/mXuPJSvqzYA" },
      { id: "6", title: "Templates and Iterators", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/f0zMKRHEaUA" },
      { id: "7", title: "Template Classes", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/qb7C7pR_3zM" },
      { id: "8", title: "Template Metaprogramming", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/Es4f5d2KLKE" },
      { id: "9", title: "Functions and Lambdas", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/JtUZmkvroKg" },
      { id: "10", title: "Operators", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/BnMnozsSPmQ" }
    ],
    assignments: [
      { id: "1", title: "Assignment 1", description: "STL basics", files: ["assign1.zip"] },
      { id: "2", title: "Assignment 2", description: "Templates", files: ["assign2.zip"] },
      { id: "3", title: "Assignment 3", description: "Advanced C++", files: ["assign3.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "http://web.stanford.edu/class/cs106l/" },
      { id: "2", title: "C++ Reference", type: "Website", url: "https://en.cppreference.com/" },
      { id: "3", title: "STL Documentation", type: "Website", url: "https://www.cplusplus.com/reference/stl/" }
    ]
  },

  // Stanford CS106B/X
  {
    title: "Programming Abstractions",
    courseCode: "Stanford CS106B/X",
    university: "Stanford",
    instructor: "Mehran Sahami, Keith Schwarz",
    description: "Advanced programming methodology and data abstraction using C++.",
    category: "Programming",
    difficulty: "Intermediate",
    duration: "28 lectures",
    rating: 47,
    featured: false,
    officialUrl: "https://web.stanford.edu/class/cs106b/",
    videoUrl: "https://www.youtube.com/embed/NcZ2cu7gc-A",
    downloadUrl: "https://web.stanford.edu/class/cs106b/",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Welcome Back!", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/NcZ2cu7gc-A" },
      { id: "2", title: "Functions", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/469gJ_u9Bb4" },
      { id: "3", title: "Strings", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/kZlMLTNbj2k" },
      { id: "4", title: "Containers", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/HItJEk2-vf8" },
      { id: "5", title: "Grids", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/Un7SJBSE8O0" },
      { id: "6", title: "Big-O and Recursion Intro", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/8e3FhJZJKKY" },
      { id: "7", title: "Recursive Backtracking", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/78t_yHuGg-0" },
      { id: "8", title: "Recursive Backtracking con't", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/p-gpaIGRCQI" },
      { id: "9", title: "Classes and Objects", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/jYaKUwqJaMQ" },
      { id: "10", title: "Dynamic Memory", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/CSVRA4_xOkw" }
    ],
    assignments: [
      { id: "1", title: "Assignment 1", description: "C++ warmup", files: ["assign1.zip"] },
      { id: "2", title: "Assignment 2", description: "Serafini", files: ["assign2.zip"] },
      { id: "3", title: "Assignment 3", description: "Recursion", files: ["assign3.zip"] },
      { id: "4", title: "Assignment 4", description: "Backtracking", files: ["assign4.zip"] },
      { id: "5", title: "Assignment 5", description: "Priority queue", files: ["assign5.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://web.stanford.edu/class/cs106b/" },
      { id: "2", title: "Stanford C++ Libraries", type: "Code", url: "https://web.stanford.edu/class/cs106b/assignments.html" },
      { id: "3", title: "Programming Abstractions in C++", type: "Book", url: "https://web.stanford.edu/class/cs106b/textbook.html" }
    ]
  },

  // MIT 6.092: Introduction To Programming In Java
  {
    title: "Introduction To Programming In Java",
    courseCode: "MIT 6.092",
    university: "MIT",
    instructor: "Eugene Charniak, Peter Szolovits",
    description: "An introduction to programming in Java for students without prior programming experience.",
    category: "Programming",
    difficulty: "Beginner",
    duration: "7 lectures",
    rating: 45,
    featured: false,
    officialUrl: "https://ocw.mit.edu/courses/6-092-introduction-to-programming-in-java-january-iap-2010/",
    videoUrl: "https://www.youtube.com/embed/V87V-AKtOPs",
    downloadUrl: "https://ocw.mit.edu/courses/6-092-introduction-to-programming-in-java-january-iap-2010/download/",
    imageUrl: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Variables, Types, Expressions", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/V87V-AKtOPs" },
      { id: "2", title: "Control Flow", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/j-NeGwz5DhI" },
      { id: "3", title: "Arrays and Objects", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/MEhVa7Ybph8" },
      { id: "4", title: "Classes and Methods", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/OJDBYp31w8c" },
      { id: "5", title: "Access Control, Class Scope, Packages", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/rKKGBiJb1a8" },
      { id: "6", title: "Design, Debugging, Inheritance", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/UbF-O6Y1JLI" },
      { id: "7", title: "Interfaces, Exceptions, Files", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/D0k5-E1M-Kw" }
    ],
    assignments: [
      { id: "1", title: "Assignment 1", description: "Basic Java programming", files: ["assignment1.zip"] },
      { id: "2", title: "Assignment 2", description: "Object-oriented programming", files: ["assignment2.zip"] },
      { id: "3", title: "Assignment 3", description: "Advanced Java features", files: ["assignment3.zip"] },
      { id: "4", title: "Final Project", description: "Java application", files: ["final_project.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Notes", type: "PDF", url: "https://ocw.mit.edu/courses/6-092-introduction-to-programming-in-java-january-iap-2010/" },
      { id: "2", title: "Java Documentation", type: "Website", url: "https://docs.oracle.com/javase/" },
      { id: "3", title: "Java Development Kit", type: "Tool", url: "https://www.oracle.com/java/technologies/downloads/" }
    ]
  },

  // Stanford CS110L: Safety in Systems Programming
  {
    title: "Safety in Systems Programming",
    courseCode: "Stanford CS110L",
    university: "Stanford",
    instructor: "Ryan Eberhardt, Julio Ballista",
    description: "Principles of safety in systems programming using Rust.",
    category: "Programming",
    difficulty: "Intermediate",
    duration: "20 lectures",
    rating: 46,
    featured: false,
    officialUrl: "https://reberhardt.com/cs110l/",
    videoUrl: "https://www.youtube.com/embed/O5vzLKg7y-k",
    downloadUrl: "https://reberhardt.com/cs110l/",
    imageUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Welcome to Rust!", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/O5vzLKg7y-k" },
      { id: "2", title: "Memory Safety", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/P2mooqNMxMs" },
      { id: "3", title: "Error Handling", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/2z3R7Sy8gxg" },
      { id: "4", title: "Ownership", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/TM_Egg_OUV4" },
      { id: "5", title: "Structs and Traits", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/LU8bwxJ3bdc" },
      { id: "6", title: "Smart Pointers", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/8M0QfLUDaaA" },
      { id: "7", title: "Threads and Locks", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/2E4dUUrJEcA" },
      { id: "8", title: "Channels and Actors", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/b4mS5UPHh20" },
      { id: "9", title: "Async Programming", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/ThjvMReOXYM" },
      { id: "10", title: "Unsafe Rust", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/DG-VLezRkYQ" }
    ],
    assignments: [
      { id: "1", title: "Assignment 1", description: "Getting started with Rust", files: ["assign1.zip"] },
      { id: "2", title: "Assignment 2", description: "Ownership and borrowing", files: ["assign2.zip"] },
      { id: "3", title: "Assignment 3", description: "Concurrency", files: ["assign3.zip"] },
      { id: "4", title: "Assignment 4", description: "Systems programming", files: ["assign4.zip"] },
      { id: "5", title: "Final Project", description: "Rust systems project", files: ["final_project.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://reberhardt.com/cs110l/" },
      { id: "2", title: "The Rust Programming Language", type: "Book", url: "https://doc.rust-lang.org/book/" },
      { id: "3", title: "Rust Documentation", type: "Website", url: "https://doc.rust-lang.org/" }
    ]
  },

  // KAIST CS220: Programming Principles
  {
    title: "Programming Principles",
    courseCode: "KAIST CS220",
    university: "KAIST",
    instructor: "Jeehoon Kang",
    description: "Foundational programming principles using Rust programming language.",
    category: "Programming",
    difficulty: "Intermediate",
    duration: "16 lectures",
    rating: 45,
    featured: false,
    officialUrl: "https://kaist-cp.github.io/cs220/",
    videoUrl: "https://www.youtube.com/embed/Ffc6-kR9_AE",
    downloadUrl: "https://kaist-cp.github.io/cs220/",
    imageUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/Ffc6-kR9_AE" },
      { id: "2", title: "Rust Basics", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/6T5xWqABG8E" },
      { id: "3", title: "Ownership", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/VFIOSWy93H0" },
      { id: "4", title: "References and Borrowing", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/5-c9ZkPOUJQ" },
      { id: "5", title: "Structs and Enums", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/aA-2HpPm9-c" },
      { id: "6", title: "Pattern Matching", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/OqIp_UZyB3M" },
      { id: "7", title: "Traits", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/I6K8OJnTr1I" },
      { id: "8", title: "Generics and Lifetimes", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/o5g3Z5Pk8rI" },
      { id: "9", title: "Error Handling", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/cMdddkzCh8k" },
      { id: "10", title: "Collections", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/iI6v-vXKEjw" }
    ],
    assignments: [
      { id: "1", title: "Assignment 1", description: "Rust fundamentals", files: ["hw1.zip"] },
      { id: "2", title: "Assignment 2", description: "Memory management", files: ["hw2.zip"] },
      { id: "3", title: "Assignment 3", description: "Data structures", files: ["hw3.zip"] },
      { id: "4", title: "Assignment 4", description: "Advanced Rust", files: ["hw4.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://kaist-cp.github.io/cs220/" },
      { id: "2", title: "Rust Book", type: "Book", url: "https://doc.rust-lang.org/book/" },
      { id: "3", title: "Rustlings Exercises", type: "Code", url: "https://github.com/rust-lang/rustlings" }
    ]
  },

  // KAIST CS431: Concurrent Programming
  {
    title: "Concurrent Programming",
    courseCode: "KAIST CS431",
    university: "KAIST",
    instructor: "Jeehoon Kang",
    description: "Principles and practice of concurrent programming.",
    category: "Programming",
    difficulty: "Advanced",
    duration: "16 lectures",
    rating: 47,
    featured: false,
    officialUrl: "https://kaist-cp.github.io/cs431/",
    videoUrl: "https://www.youtube.com/embed/dqQZnWJQDwM",
    downloadUrl: "https://kaist-cp.github.io/cs431/",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/dqQZnWJQDwM" },
      { id: "2", title: "Background", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/JHxwvKGQ4cQ" },
      { id: "3", title: "Arc and Mutex", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/YDqjYO7Kh38" },
      { id: "4", title: "Channels", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/kT3FjVh5vCY" },
      { id: "5", title: "Atomics", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/PrPQhgudI78" },
      { id: "6", title: "Lock-free Programming", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/H1jArLDhNJ8" },
      { id: "7", title: "Memory Ordering", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/8oHKUASwq8c" },
      { id: "8", title: "Hazard Pointers", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/1DKOX2dOmck" },
      { id: "9", title: "Optimistic Concurrency", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/fhGg5Hqd2-4" },
      { id: "10", title: "Verification", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/z7TfLUQ2-Qo" }
    ],
    assignments: [
      { id: "1", title: "Homework 1", description: "Basic concurrency", files: ["hw1.zip"] },
      { id: "2", title: "Homework 2", description: "Atomics and lock-free", files: ["hw2.zip"] },
      { id: "3", title: "Homework 3", description: "Memory ordering", files: ["hw3.zip"] },
      { id: "4", title: "Homework 4", description: "Advanced concurrency", files: ["hw4.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://kaist-cp.github.io/cs431/" },
      { id: "2", title: "Concurrency Notes", type: "PDF", url: "https://kaist-cp.github.io/cs431/notes/" },
      { id: "3", title: "Rust Nomicon", type: "Book", url: "https://doc.rust-lang.org/nomicon/" }
    ]
  },

  // Cornell CS3110: OCaml Programming Correct + Efficient + Beautiful
  {
    title: "OCaml Programming Correct + Efficient + Beautiful",
    courseCode: "Cornell CS3110",
    university: "Cornell",
    instructor: "Michael Clarkson",
    description: "Functional programming and data structures using OCaml.",
    category: "Programming",
    difficulty: "Intermediate",
    duration: "26 lectures",
    rating: 46,
    featured: false,
    officialUrl: "https://cs3110.github.io/textbook/",
    videoUrl: "https://www.youtube.com/embed/MUcka_SvhLo",
    downloadUrl: "https://cs3110.github.io/textbook/",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/MUcka_SvhLo" },
      { id: "2", title: "Functions", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/6z28ZWBqmT8" },
      { id: "3", title: "Data and Pattern Matching", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/tVN3-2DJWjE" },
      { id: "4", title: "Higher-order Functions", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/bJqB3vQJDZ4" },
      { id: "5", title: "Modules", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/kw1L9HO1pxc" },
      { id: "6", title: "Testing", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/qm1JTlRNvJQ" },
      { id: "7", title: "Mutability", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/jLyXM-yIpUI" },
      { id: "8", title: "Promises", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/WK5rGxIKGQI" },
      { id: "9", title: "Specification", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/QL6RhAmqe44" },
      { id: "10", title: "Abstraction", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/V6R8wEwQLJg" }
    ],
    assignments: [
      { id: "1", title: "Assignment 1", description: "OCaml basics", files: ["a1.zip"] },
      { id: "2", title: "Assignment 2", description: "Data structures", files: ["a2.zip"] },
      { id: "3", title: "Assignment 3", description: "Higher-order programming", files: ["a3.zip"] },
      { id: "4", title: "Assignment 4", description: "Modules and testing", files: ["a4.zip"] },
      { id: "5", title: "Final Project", description: "Large-scale OCaml project", files: ["final.zip"] }
    ],
    resources: [
      { id: "1", title: "CS 3110 Textbook", type: "Book", url: "https://cs3110.github.io/textbook/" },
      { id: "2", title: "OCaml Documentation", type: "Website", url: "https://ocaml.org/docs/" },
      { id: "3", title: "OPAM Package Manager", type: "Tool", url: "https://opam.ocaml.org/" }
    ]
  },

  // Haskell MOOC
  {
    title: "Haskell MOOC",
    courseCode: "Haskell MOOC",
    university: "University of Helsinki",
    instructor: "Joel Kaasinen",
    description: "Learn functional programming with Haskell from basics to advanced topics.",
    category: "Programming",
    difficulty: "Intermediate",
    duration: "7 parts",
    rating: 45,
    featured: false,
    officialUrl: "https://haskell.mooc.fi/",
    videoUrl: "https://www.youtube.com/embed/02_H3LjqMr8",
    downloadUrl: "https://haskell.mooc.fi/",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Getting Started", duration: "45 minutes", videoUrl: "https://www.youtube.com/embed/02_H3LjqMr8" },
      { id: "2", title: "Basic Syntax", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/J4FNcKaGO7o" },
      { id: "3", title: "Lists", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/f5qOMJ-aQUE" },
      { id: "4", title: "Higher-Order Functions", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/FkQG_oI371A" },
      { id: "5", title: "Recursion", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/0oxyBnrVAHU" },
      { id: "6", title: "Data Types", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/IdtwmAdhJ0Y" },
      { id: "7", title: "I/O and Monads", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/8LfIXbYsLIY" },
      { id: "8", title: "Applicatives and Monads", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/EXAHlyKai5A" },
      { id: "9", title: "Parser Combinators", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/dDtZLm7HIJs" },
      { id: "10", title: "Project", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/TjmKU4sL5Go" }
    ],
    assignments: [
      { id: "1", title: "Part 1 Exercises", description: "Basic Haskell", files: ["part1.zip"] },
      { id: "2", title: "Part 2 Exercises", description: "Functions and lists", files: ["part2.zip"] },
      { id: "3", title: "Part 3 Exercises", description: "Higher-order functions", files: ["part3.zip"] },
      { id: "4", title: "Part 4 Exercises", description: "Data types", files: ["part4.zip"] },
      { id: "5", title: "Final Project", description: "Haskell application", files: ["project.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://haskell.mooc.fi/" },
      { id: "2", title: "Learn You a Haskell", type: "Book", url: "http://learnyouahaskell.com/" },
      { id: "3", title: "Haskell Platform", type: "Tool", url: "https://www.haskell.org/platform/" }
    ]
  },

  // MIT 6.050J: Information theory and Entropy
  {
    title: "Information Theory and Entropy",
    courseCode: "MIT 6.050J",
    university: "MIT", 
    instructor: "Paul Penfield Jr.",
    description: "Quantitative analysis of information and its applications to communications and computation.",
    category: "Mathematics",
    difficulty: "Advanced",
    duration: "25 lectures",
    rating: 46,
    featured: false,
    officialUrl: "https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/",
    videoUrl: "https://www.youtube.com/embed/phxsQrZQupo",
    downloadUrl: "https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/download/",
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Bits", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/phxsQrZQupo" },
      { id: "2", title: "Codes", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/PLSYUTXUzXU" },
      { id: "3", title: "Compression", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/M5c_RFKVkko" },
      { id: "4", title: "Noise and Errors", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/UiPtVR2ZTKs" },
      { id: "5", title: "Probability", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/GtXX7akR9ps" },
      { id: "6", title: "Inference", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/8YQ5DqHUFyk" },
      { id: "7", title: "Maximum Entropy", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/Bc9cwXLs2XY" },
      { id: "8", title: "Physical Systems", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/zIJErBoa94o" },
      { id: "9", title: "Energy and Information", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/qOJD2FwOJD0" },
      { id: "10", title: "Economics", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/y9GR4EXA2sg" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 1", description: "Information basics", files: ["ps1.pdf", "ps1_sol.pdf"] },
      { id: "2", title: "Problem Set 2", description: "Compression and coding", files: ["ps2.pdf", "ps2_sol.pdf"] },
      { id: "3", title: "Problem Set 3", description: "Probability and entropy", files: ["ps3.pdf", "ps3_sol.pdf"] },
      { id: "4", title: "Final Project", description: "Information theory application", files: ["final_project.pdf"] }
    ],
    resources: [
      { id: "1", title: "Course Notes", type: "PDF", url: "https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/" },
      { id: "2", title: "Elements of Information Theory", type: "Book", url: "https://www.wiley.com/en-us/Elements+of+Information+Theory%2C+2nd+Edition-p-9780471241959" },
      { id: "3", title: "Information Theory Toolkit", type: "Software", url: "https://www.mathworks.com/help/comm/information-theory.html" }
    ]
  },

  // UCB CS70: discrete Math and probability theory
  {
    title: "Discrete Mathematics and Probability Theory",
    courseCode: "UCB CS70",
    university: "UC Berkeley",
    instructor: "Satish Rao, Babak Ayazifar",
    description: "Logic, infinity, and induction; applications include undecidability and stable marriage problem.",
    category: "Mathematics",
    difficulty: "Intermediate",
    duration: "40 lectures",
    rating: 47,
    featured: false,
    officialUrl: "https://www.eecs70.org/",
    videoUrl: "https://www.youtube.com/embed/A3Ffwsnad0k",
    downloadUrl: "https://www.eecs70.org/",
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Propositional Logic", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/A3Ffwsnad0k" },
      { id: "2", title: "Proofs", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/L3fNjF4VuDU" },
      { id: "3", title: "Induction", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/z8HKWUWS-lA" },
      { id: "4", title: "Stable Marriage", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/Qcv1IqHWAzg" },
      { id: "5", title: "Graph Theory", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/eQA-m22wjTQ" },
      { id: "6", title: "Modular Arithmetic", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/ulg_AHBOIQU" },
      { id: "7", title: "RSA", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/4zahvcJ9glg" },
      { id: "8", title: "Polynomials", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/6sE-bJ2_eGI" },
      { id: "9", title: "Error Correcting Codes", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/X8jsijhllIA" },
      { id: "10", title: "Counting", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/bGrOdAX3jiM" }
    ],
    assignments: [
      { id: "1", title: "Homework 1", description: "Logic and proofs", files: ["hw1.pdf", "hw1_sol.pdf"] },
      { id: "2", title: "Homework 2", description: "Induction", files: ["hw2.pdf", "hw2_sol.pdf"] },
      { id: "3", title: "Homework 3", description: "Modular arithmetic", files: ["hw3.pdf", "hw3_sol.pdf"] },
      { id: "4", title: "Midterm", description: "Midterm examination", files: ["midterm.pdf", "midterm_sol.pdf"] },
      { id: "5", title: "Final", description: "Final examination", files: ["final.pdf", "final_sol.pdf"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://www.eecs70.org/" },
      { id: "2", title: "Course Notes", type: "PDF", url: "https://www.eecs70.org/static/notes/n0.pdf" },
      { id: "3", title: "Discussion Worksheets", type: "PDF", url: "https://www.eecs70.org/static/discussions/" }
    ]
  },

  // UCB CS126: probability theory
  {
    title: "Probability Theory",
    courseCode: "UCB CS126",
    university: "UC Berkeley",
    instructor: "Jelani Nelson",
    description: "Measure-theoretic foundations of probability theory with applications to computer science.",
    category: "Mathematics",
    difficulty: "Advanced",
    duration: "28 lectures",
    rating: 46,
    featured: false,
    officialUrl: "https://people.eecs.berkeley.edu/~minilek/cs126/",
    videoUrl: "https://www.youtube.com/embed/GwSC2BlmOTE",
    downloadUrl: "https://people.eecs.berkeley.edu/~minilek/cs126/",
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Axiomatic Probability", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/GwSC2BlmOTE" },
      { id: "2", title: "Independence", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/H6_DdGVhVgY" },
      { id: "3", title: "Random Variables", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/3MOahpLxj6g" },
      { id: "4", title: "Expectations", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/KLs_7b7SKi4" },
      { id: "5", title: "Variance and Covariance", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/f_X4_OpZG7c" },
      { id: "6", title: "Generating Functions", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/zC-DI_Rch6g" },
      { id: "7", title: "Limit Theorems", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/ey0N_jSdJC4" },
      { id: "8", title: "Concentration Inequalities", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/pJEwjQ_CjLs" },
      { id: "9", title: "Martingales", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/48H6CJwrdGk" },
      { id: "10", title: "Random Walks", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/tSu4U1I1LwE" }
    ],
    assignments: [
      { id: "1", title: "Homework 1", description: "Basic probability", files: ["hw1.pdf"] },
      { id: "2", title: "Homework 2", description: "Random variables", files: ["hw2.pdf"] },
      { id: "3", title: "Homework 3", description: "Limit theorems", files: ["hw3.pdf"] },
      { id: "4", title: "Homework 4", description: "Advanced topics", files: ["hw4.pdf"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://people.eecs.berkeley.edu/~minilek/cs126/" },
      { id: "2", title: "Probability and Random Processes", type: "Book", url: "https://www.cambridge.org/core/books/probability-and-random-processes/8B8EE17ADBF38ACE6E4652C3E6D9C61C" },
      { id: "3", title: "Lecture Notes", type: "PDF", url: "https://people.eecs.berkeley.edu/~minilek/cs126/notes/" }
    ]
  },

  // MIT 6.042J: Mathematics for Computer Science
  {
    title: "Mathematics for Computer Science",
    courseCode: "MIT 6.042J",
    university: "MIT",
    instructor: "Tom Leighton, Marten van Dijk",
    description: "Elementary discrete mathematics for computer science and engineering, focusing on mathematical tools.",
    category: "Mathematics",
    difficulty: "Intermediate",
    duration: "25 lectures",
    rating: 48,
    featured: false,
    officialUrl: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/",
    videoUrl: "https://www.youtube.com/embed/L3LMbpZIKhQ",
    downloadUrl: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/download/",
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction and Proofs", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/L3LMbpZIKhQ" },
      { id: "2", title: "Induction", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/z8HKWUWS-lA" },
      { id: "3", title: "Strong Induction", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/NuGDkmwEObM" },
      { id: "4", title: "Number Theory I", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/ulg_AHBOIQU" },
      { id: "5", title: "Number Theory II", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/4zahvcJ9glg" },
      { id: "6", title: "Graph Theory and Coloring", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/eQA-m22wjTQ" },
      { id: "7", title: "Matching Problems", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/Qcv1IqHWAzg" },
      { id: "8", title: "Random Walks", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/56iFMY8QW2k" },
      { id: "9", title: "Probability", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/SmFwFdESMHI" },
      { id: "10", title: "Conditional Probability", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/E6FbvM-FGZ8" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 1", description: "Proofs", files: ["ps1.pdf", "ps1_sol.pdf"] },
      { id: "2", title: "Problem Set 2", description: "Induction", files: ["ps2.pdf", "ps2_sol.pdf"] },
      { id: "3", title: "Problem Set 3", description: "Number theory", files: ["ps3.pdf", "ps3_sol.pdf"] },
      { id: "4", title: "Problem Set 4", description: "Graph theory", files: ["ps4.pdf", "ps4_sol.pdf"] },
      { id: "5", title: "Problem Set 5", description: "Probability", files: ["ps5.pdf", "ps5_sol.pdf"] }
    ],
    resources: [
      { id: "1", title: "Course Textbook", type: "Book", url: "https://courses.csail.mit.edu/6.042/spring17/mcs.pdf" },
      { id: "2", title: "Course Notes", type: "PDF", url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/" },
      { id: "3", title: "Problem Sets", type: "PDF", url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/assignments/" }
    ]
  },

  // UCB CS61B: Data Structures and Algorithms
  {
    title: "Data Structures and Algorithms",
    courseCode: "UCB CS61B",
    university: "UC Berkeley",
    instructor: "Josh Hug",
    description: "Fundamental dynamic data structures including linear lists, queues, trees, and other linked structures.",
    category: "Programming",
    difficulty: "Intermediate",
    duration: "40 lectures",
    rating: 49,
    featured: true,
    officialUrl: "https://sp21.datastructur.es/",
    videoUrl: "https://www.youtube.com/embed/Xv3eGlgzjZY",
    downloadUrl: "https://sp21.datastructur.es/",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Intro, Hello World Java", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/Xv3eGlgzjZY" },
      { id: "2", title: "Defining and Using Classes", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/UshsGqWfPaI" },
      { id: "3", title: "References, Recursion, and Lists", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/aDpFTlZm57U" },
      { id: "4", title: "SLLists, Nested Classes, Caching", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/hpQQRJe6i2I" },
      { id: "5", title: "DLLists, Arrays", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/JJMH9jwvSXs" },
      { id: "6", title: "ALists, Resizing, vs. SLists", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/YMzjYUr6UJg" },
      { id: "7", title: "Testing", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/Mdbo9pF0K2U" },
      { id: "8", title: "Inheritance, Implements", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/VUlg7F1Z1yU" },
      { id: "9", title: "Extends, Casting, Higher Order Functions", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/qjTrB4zSuJE" },
      { id: "10", title: "Subtype Polymorphism vs. HoFs", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/9MK1f-21B3I" }
    ],
    assignments: [
      { id: "1", title: "Project 0", description: "NBody Simulation", files: ["proj0.zip"] },
      { id: "2", title: "Project 1A", description: "Data Structures", files: ["proj1a.zip"] },
      { id: "3", title: "Project 1B", description: "Testing and HoFs on Deques", files: ["proj1b.zip"] },
      { id: "4", title: "Project 2", description: "Gitlet", files: ["proj2.zip"] },
      { id: "5", title: "Project 3", description: "Build Your Own World", files: ["proj3.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://sp21.datastructur.es/" },
      { id: "2", title: "Java Visualizer", type: "Tool", url: "https://cscircles.cemc.uwaterloo.ca/java_visualize/" },
      { id: "3", title: "Princeton Algorithms", type: "Book", url: "https://algs4.cs.princeton.edu/home/" }
    ]
  },

  // MIT 6.006: Introduction to Algorithms
  {
    title: "Introduction to Algorithms",
    courseCode: "MIT 6.006",
    university: "MIT",
    instructor: "Erik Demaine, Jason Ku, Justin Solomon",
    description: "Introduction to mathematical modeling of computational problems, common algorithmic techniques, and analysis methods.",
    category: "Programming",
    difficulty: "Intermediate",
    duration: "24 lectures",
    rating: 48,
    featured: true,
    officialUrl: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    videoUrl: "https://www.youtube.com/embed/ZA-tUyM_y7s",
    downloadUrl: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/download/",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Algorithmic Thinking, Peak Finding", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/ZA-tUyM_y7s" },
      { id: "2", title: "Models of Computation, Python Cost Model", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/Zc54gFhdpLA" },
      { id: "3", title: "Insertion Sort, Merge Sort", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/Kg4bqzAqRBM" },
      { id: "4", title: "Heaps and Heap Sort", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/B7hVxCmfPtM" },
      { id: "5", title: "Linear Sorting", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/Nz1KZXbghj8" },
      { id: "6", title: "Binary Trees, BST Sort", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/9Jry5-82I68" },
      { id: "7", title: "AVL Trees, AVL Sort", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/FNeL18KsWPc" },
      { id: "8", title: "Hashing with Chaining", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/0M_kIqhwbFo" },
      { id: "9", title: "Table Doubling, Karp-Rabin", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/BRO7mVIFt08" },
      { id: "10", title: "Open Addressing, Cryptographic Hashing", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/rvdJDijO2Ro" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 1", description: "Asymptotic complexity", files: ["ps1.zip"] },
      { id: "2", title: "Problem Set 2", description: "Sorting and trees", files: ["ps2.zip"] },
      { id: "3", title: "Problem Set 3", description: "Hashing", files: ["ps3.zip"] },
      { id: "4", title: "Problem Set 4", description: "Graph algorithms", files: ["ps4.zip"] },
      { id: "5", title: "Problem Set 5", description: "Dynamic programming", files: ["ps5.zip"] }
    ],
    resources: [
      { id: "1", title: "Introduction to Algorithms", type: "Book", url: "https://mitpress.mit.edu/books/introduction-algorithms-third-edition" },
      { id: "2", title: "Course Notes", type: "PDF", url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/" },
      { id: "3", title: "Python Tutor", type: "Tool", url: "http://pythontutor.com/" }
    ]
  },

  // MIT 6.046J: Design and Analysis of Algorithms
  {
    title: "Design and Analysis of Algorithms",
    courseCode: "MIT 6.046J",
    university: "MIT",
    instructor: "Erik Demaine, Srini Devadas, Nancy Lynch",
    description: "Advanced algorithms including graph algorithms, network flows, linear programming, and approximation algorithms.",
    category: "Programming",
    difficulty: "Advanced",
    duration: "24 lectures",
    rating: 48,
    featured: true,
    officialUrl: "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/",
    videoUrl: "https://www.youtube.com/embed/2P-yW7LQr08",
    downloadUrl: "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/download/",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Overview, Interval Scheduling", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/2P-yW7LQr08" },
      { id: "2", title: "Divide & Conquer: Convex Hull, Median Finding", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/EQg3AG4B0AQ" },
      { id: "3", title: "Divide & Conquer: FFT", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/iTMn0Kt18tg" },
      { id: "4", title: "Divide & Conquer: van Emde Boas Trees", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/hmReJCupbNU" },
      { id: "5", title: "Amortization: Amortized Analysis", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/3MpzavV3Mew" },
      { id: "6", title: "Randomization: Matrix Multiply, Quicksort", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/cNB2lADK3_s" },
      { id: "7", title: "Randomization: Skip Lists", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/2g9OSRKJuzM" },
      { id: "8", title: "Randomization: Universal & Perfect Hashing", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/z0lJ2k0sl1g" },
      { id: "9", title: "Augmentation: Range Trees", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/xVka6z1hu-I" },
      { id: "10", title: "Dynamic Programming: Advanced DP", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/krZI60lKPek" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 1", description: "Divide and conquer", files: ["ps1.zip"] },
      { id: "2", title: "Problem Set 2", description: "Randomized algorithms", files: ["ps2.zip"] },
      { id: "3", title: "Problem Set 3", description: "Dynamic programming", files: ["ps3.zip"] },
      { id: "4", title: "Problem Set 4", description: "Network flows", files: ["ps4.zip"] },
      { id: "5", title: "Problem Set 5", description: "Linear programming", files: ["ps5.zip"] }
    ],
    resources: [
      { id: "1", title: "Introduction to Algorithms", type: "Book", url: "https://mitpress.mit.edu/books/introduction-algorithms-third-edition" },
      { id: "2", title: "Course Notes", type: "PDF", url: "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/" },
      { id: "3", title: "Algorithm Visualizations", type: "Tool", url: "https://visualgo.net/" }
    ]
  },

  // Stanford CS161: Design and Analysis of Algorithms
  {
    title: "Design and Analysis of Algorithms",
    courseCode: "Stanford CS161",
    university: "Stanford",
    instructor: "Tim Roughgarden",
    description: "Worst and average case analysis. Recurrences and asymptotics. Efficient algorithms for sorting, searching, and selection.",
    category: "Programming",
    difficulty: "Intermediate",
    duration: "28 lectures",
    rating: 47,
    featured: false,
    officialUrl: "https://web.stanford.edu/class/cs161/",
    videoUrl: "https://www.youtube.com/embed/yRM3sc57q0c",
    downloadUrl: "https://web.stanford.edu/class/cs161/",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/yRM3sc57q0c" },
      { id: "2", title: "Asymptotic Analysis", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/A03oI0znAoc" },
      { id: "3", title: "Divide and Conquer I", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/rI6EutR5btE" },
      { id: "4", title: "Divide and Conquer II", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/14M9TgR_A4k" },
      { id: "5", title: "Master Method", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/6dGUnkLE8i4" },
      { id: "6", title: "QuickSort I", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/ZxVsEv4tB9I" },
      { id: "7", title: "QuickSort II", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/kFeXwkgnQ9U" },
      { id: "8", title: "Linear-Time Selection", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/U1bqJjB5egE" },
      { id: "9", title: "Graphs and BFS", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/s-CYnVz-uh4" },
      { id: "10", title: "DFS and Topological Sort", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/AfSk24UTFS8" }
    ],
    assignments: [
      { id: "1", title: "Homework 1", description: "Asymptotic analysis", files: ["hw1.pdf"] },
      { id: "2", title: "Homework 2", description: "Divide and conquer", files: ["hw2.pdf"] },
      { id: "3", title: "Homework 3", description: "Sorting algorithms", files: ["hw3.pdf"] },
      { id: "4", title: "Homework 4", description: "Graph algorithms", files: ["hw4.pdf"] },
      { id: "5", title: "Homework 5", description: "Dynamic programming", files: ["hw5.pdf"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://web.stanford.edu/class/cs161/" },
      { id: "2", title: "Algorithms Illuminated", type: "Book", url: "http://www.algorithmsilluminated.org/" },
      { id: "3", title: "Coursera Algorithms", type: "MOOC", url: "https://www.coursera.org/specializations/algorithms" }
    ]
  },

  // Stanford CS143: Compilers
  {
    title: "Compilers",
    courseCode: "Stanford CS143",
    university: "Stanford",
    instructor: "Keith Schwarz",
    description: "Principles and practices of compilation: lexical analysis, parsing, semantic analysis, code generation.",
    category: "Programming",
    difficulty: "Advanced",
    duration: "20 lectures",
    rating: 46,
    featured: false,
    officialUrl: "https://web.stanford.edu/class/cs143/",
    videoUrl: "https://www.youtube.com/embed/sm0QcO-HUFg",
    downloadUrl: "https://web.stanford.edu/class/cs143/",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/sm0QcO-HUFg" },
      { id: "2", title: "Lexical Analysis", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/546uPOackb4" },
      { id: "3", title: "Regular Expressions", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/QVdOPY7fJJI" },
      { id: "4", title: "Context-Free Grammars", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/eI4vgokcvzE" },
      { id: "5", title: "Top-Down Parsing", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/GjtiEDKK_rw" },
      { id: "6", title: "Bottom-Up Parsing", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/T_6I0VuZOFg" },
      { id: "7", title: "Semantic Analysis", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/7-4H3ueBhgU" },
      { id: "8", title: "Type Checking", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/XVVJl5_waBw" },
      { id: "9", title: "Code Generation", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/CKCvnqpG0RY" },
      { id: "10", title: "Runtime Systems", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/l-NHCJITkB8" }
    ],
    assignments: [
      { id: "1", title: "Programming Assignment 1", description: "Lexical analyzer", files: ["pa1.zip"] },
      { id: "2", title: "Programming Assignment 2", description: "Parser", files: ["pa2.zip"] },
      { id: "3", title: "Programming Assignment 3", description: "Semantic analyzer", files: ["pa3.zip"] },
      { id: "4", title: "Programming Assignment 4", description: "Code generator", files: ["pa4.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://web.stanford.edu/class/cs143/" },
      { id: "2", title: "Dragon Book", type: "Book", url: "https://suif.stanford.edu/dragonbook/" },
      { id: "3", title: "ANTLR", type: "Tool", url: "https://www.antlr.org/" }
    ]
  },

  // MIT 6.034: Artificial Intelligence
  {
    title: "Artificial Intelligence",
    courseCode: "MIT 6.034",
    university: "MIT",
    instructor: "Patrick Winston",
    description: "Introduction to representation, problem solving, and learning methods of artificial intelligence.",
    category: "AI/ML",
    difficulty: "Intermediate",
    duration: "30 lectures",
    rating: 47,
    featured: true,
    officialUrl: "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/",
    videoUrl: "https://www.youtube.com/embed/TjZBTDzGeGg",
    downloadUrl: "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/download/",
    imageUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction and Scope", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/TjZBTDzGeGg" },
      { id: "2", title: "Reasoning: Goal Trees and Problem Solving", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/gGmT7T9Qr9A" },
      { id: "3", title: "Reasoning: Goal Trees and Rule-Based Expert Systems", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/leXa7EKUPFk" },
      { id: "4", title: "Search: Depth-First, Hill Climbing, Beam", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/LNFGNfF5tFQ" },
      { id: "5", title: "Search: Optimal, Branch and Bound, A*", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/gGQ-vAmdAOI" },
      { id: "6", title: "Search: Games, Minimax, and Alpha-Beta", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/STjW3eH0Cik" },
      { id: "7", title: "Constraints: Interpreting Line Drawings", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/9_gIqjYKjkI" },
      { id: "8", title: "Constraints: Search, Domain Reduction", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/N_Rl9xqm2pU" },
      { id: "9", title: "Constraints: Visual Object Recognition", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/7iZ4i2Ai6Mg" },
      { id: "10", title: "Introduction to Learning, Nearest Neighbors", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/09mb78oiPkA" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 1", description: "Search", files: ["ps1.zip"] },
      { id: "2", title: "Problem Set 2", description: "Games", files: ["ps2.zip"] },
      { id: "3", title: "Problem Set 3", description: "Constraint satisfaction", files: ["ps3.zip"] },
      { id: "4", title: "Problem Set 4", description: "Learning", files: ["ps4.zip"] },
      { id: "5", title: "Problem Set 5", description: "Neural nets", files: ["ps5.zip"] }
    ],
    resources: [
      { id: "1", title: "Artificial Intelligence: A Modern Approach", type: "Book", url: "http://aima.cs.berkeley.edu/" },
      { id: "2", title: "Course Notes", type: "PDF", url: "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/" },
      { id: "3", title: "AI Demos", type: "Software", url: "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/pages/assignments/" }
    ]
  },

  // Stanford CS221: Artificial Intelligence
  {
    title: "Artificial Intelligence: Principles and Techniques",
    courseCode: "Stanford CS221",
    university: "Stanford",
    instructor: "Percy Liang, Dorsa Sadigh",
    description: "Principles and techniques that are foundational to the field of artificial intelligence.",
    category: "AI/ML",
    difficulty: "Intermediate",
    duration: "28 lectures",
    rating: 48,
    featured: true,
    officialUrl: "https://stanford-cs221.github.io/",
    videoUrl: "https://www.youtube.com/embed/J8Eh7RqggsU",
    downloadUrl: "https://stanford-cs221.github.io/",
    imageUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Overview", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/J8Eh7RqggsU" },
      { id: "2", title: "Machine Learning 1 - Linear Predictors", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/BXHNlcCh_9o" },
      { id: "3", title: "Machine Learning 2 - Features and Non-linearity", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/AsSbmKK4lJs" },
      { id: "4", title: "Machine Learning 3 - Generalization", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/2j_VStCo7Lk" },
      { id: "5", title: "Search 1 - Dynamic Programming, Uniform Cost Search", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/aIsgJJYrlXk" },
      { id: "6", title: "Search 2 - A*", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/HEs1ZCvLH2s" },
      { id: "7", title: "Markov Decision Processes 1 - Value Iteration", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/9g32v7bK3Co" },
      { id: "8", title: "Markov Decision Processes 2 - Reinforcement Learning", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/HpaHTfY52RQ" },
      { id: "9", title: "Game Playing 1 - Minimax", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/3-hp7u4vMY8" },
      { id: "10", title: "Game Playing 2 - Alpha-beta Pruning", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/AJ6O8lXxDZM" }
    ],
    assignments: [
      { id: "1", title: "Assignment 1", description: "Foundations", files: ["hw1.zip"] },
      { id: "2", title: "Assignment 2", description: "Machine learning", files: ["hw2.zip"] },
      { id: "3", title: "Assignment 3", description: "Search", files: ["hw3.zip"] },
      { id: "4", title: "Assignment 4", description: "CSPs", files: ["hw4.zip"] },
      { id: "5", title: "Assignment 5", description: "MDPs", files: ["hw5.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://stanford-cs221.github.io/" },
      { id: "2", title: "Course Handouts", type: "PDF", url: "https://stanford-cs221.github.io/lectures/" },
      { id: "3", title: "Assignments", type: "Code", url: "https://stanford-cs221.github.io/assignments/" }
    ]
  },

  // Stanford CS230: Deep Learning
  {
    title: "Deep Learning",
    courseCode: "Stanford CS230",
    university: "Stanford",
    instructor: "Andrew Ng, Kian Katanforoosh",
    description: "Deep learning is one of the most highly sought after skills. You will learn foundations of deep learning.",
    category: "AI/ML",
    difficulty: "Advanced",
    duration: "12 lectures",
    rating: 49,
    featured: true,
    officialUrl: "https://cs230.stanford.edu/",
    videoUrl: "https://www.youtube.com/embed/PySo_6S4ZAg",
    downloadUrl: "https://cs230.stanford.edu/",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Deep Learning Intuition", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/PySo_6S4ZAg" },
      { id: "2", title: "Adversarial Examples", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/CIfsB_EYsVI" },
      { id: "3", title: "Full-Cycle Deep Learning Projects", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/JUJNGv_sb4Y" },
      { id: "4", title: "AI and Healthcare", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/7xR7sH4mzTI" },
      { id: "5", title: "Deep Learning Strategy", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/F1ka6a13S9I" },
      { id: "6", title: "Interpretability of Neural Networks", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/mNYYeDAEGaE" },
      { id: "7", title: "Convolutional Neural Networks", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/ArPaAX_PhIs" },
      { id: "8", title: "Recurrent Neural Networks", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/_JNOvUJB8jM" },
      { id: "9", title: "Autoencoders", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/7mRfwaGGAPg" },
      { id: "10", title: "Generative Adversarial Networks", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/5WoItGTWV54" }
    ],
    assignments: [
      { id: "1", title: "Assignment 1", description: "Neural networks basics", files: ["assignment1.zip"] },
      { id: "2", title: "Assignment 2", description: "Convolutional neural networks", files: ["assignment2.zip"] },
      { id: "3", title: "Assignment 3", description: "Sequence models", files: ["assignment3.zip"] },
      { id: "4", title: "Final Project", description: "Deep learning capstone", files: ["final_project.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://cs230.stanford.edu/" },
      { id: "2", title: "Deep Learning Book", type: "Book", url: "https://www.deeplearningbook.org/" },
      { id: "3", title: "TensorFlow", type: "Framework", url: "https://www.tensorflow.org/" }
    ]
  },

  // Web Development - CS50's Web Programming
  {
    title: "CS50's Web Programming with Python and JavaScript",
    courseCode: "CS50W",
    university: "Harvard",
    instructor: "Brian Yu",
    description: "Design and implementation of web applications with Python, JavaScript, and SQL using Django, React, and Bootstrap.",
    category: "Web Development",
    difficulty: "Intermediate",
    duration: "7 lectures",
    rating: 48,
    featured: true,
    officialUrl: "https://cs50.harvard.edu/web/",
    videoUrl: "https://www.youtube.com/embed/vzGllw18DkA",
    downloadUrl: "https://cs50.harvard.edu/web/",
    imageUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "HTML, CSS", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/vzGllw18DkA" },
      { id: "2", title: "Git", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/MJUJ4wbFm_A" },
      { id: "3", title: "Python", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/nLRL_NcnK-4" },
      { id: "4", title: "Django", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/w8q0C-C1js4" },
      { id: "5", title: "SQL, Models, and Migrations", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/YzP164YANAU" },
      { id: "6", title: "JavaScript", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/Uts4H7-ktt8" },
      { id: "7", title: "User Interfaces", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/x_c8pTW8ZUc" },
      { id: "8", title: "Testing, CI/CD", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/4dGi1qlvT9E" },
      { id: "9", title: "Scalability and Security", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/IEWjKV_1GgU" }
    ],
    assignments: [
      { id: "1", title: "Project 0", description: "Search", files: ["project0.zip"] },
      { id: "2", title: "Project 1", description: "Wiki", files: ["project1.zip"] },
      { id: "3", title: "Project 2", description: "Commerce", files: ["project2.zip"] },
      { id: "4", title: "Project 3", description: "Mail", files: ["project3.zip"] },
      { id: "5", title: "Final Project", description: "Capstone", files: ["final_project.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://cs50.harvard.edu/web/" },
      { id: "2", title: "Django Documentation", type: "Website", url: "https://docs.djangoproject.com/" },
      { id: "3", title: "React Documentation", type: "Website", url: "https://reactjs.org/docs/" }
    ]
  },

  // MIT 6.858: Computer Systems Security
  {
    title: "Computer Systems Security",
    courseCode: "MIT 6.858",
    university: "MIT",
    instructor: "Nickolai Zeldovich",
    description: "Design and implementation of secure computer systems covering attacks, defenses, and applications.",
    category: "Security",
    difficulty: "Advanced",
    duration: "25 lectures",
    rating: 47,
    featured: true,
    officialUrl: "https://css.csail.mit.edu/6.858/",
    videoUrl: "https://www.youtube.com/embed/GqmQg-cszw4",
    downloadUrl: "https://css.csail.mit.edu/6.858/",
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/GqmQg-cszw4" },
      { id: "2", title: "Control Hijacking Attacks", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/6bwzNg5qQ0o" },
      { id: "3", title: "Buffer Overflow Exploits and Defenses", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/1S0aBV-Waeo" },
      { id: "4", title: "Privilege Separation", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/6SIJmoE9L9g" },
      { id: "5", title: "Gunboat", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/rNNpRWyR6ek" },
      { id: "6", title: "Capabilities", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/dGDhWKbk9cM" },
      { id: "7", title: "Native Client", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/5-hpKCjfGRY" },
      { id: "8", title: "Web Security Model", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/chkFBigodIw" },
      { id: "9", title: "Securing Web Applications", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/WlmKwIe9z1Q" },
      { id: "10", title: "Symbolic Execution", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/yRVZPvHYHzw" }
    ],
    assignments: [
      { id: "1", title: "Lab 1", description: "Buffer overflows", files: ["lab1.zip"] },
      { id: "2", title: "Lab 2", description: "Web application security", files: ["lab2.zip"] },
      { id: "3", title: "Lab 3", description: "Symbolic execution", files: ["lab3.zip"] },
      { id: "4", title: "Lab 4", description: "Browser security", files: ["lab4.zip"] },
      { id: "5", title: "Lab 5", description: "Privilege separation", files: ["lab5.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://css.csail.mit.edu/6.858/" },
      { id: "2", title: "Security Engineering", type: "Book", url: "https://www.cl.cam.ac.uk/~rja14/book.html" },
      { id: "3", title: "Course Papers", type: "PDF", url: "https://css.csail.mit.edu/6.858/readings/" }
    ]
  },

  // UCB CS162: Operating Systems
  {
    title: "Operating Systems and System Programming",
    courseCode: "UCB CS162",
    university: "UC Berkeley",
    instructor: "John Kubiatowicz",
    description: "Basic concepts of operating systems and system programming including processes, threads, synchronization, and file systems.",
    category: "Systems",
    difficulty: "Intermediate",
    duration: "28 lectures",
    rating: 48,
    featured: true,
    officialUrl: "https://cs162.org/",
    videoUrl: "https://www.youtube.com/embed/feAOZuID1HM",
    downloadUrl: "https://cs162.org/",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "What is an Operating System?", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/feAOZuID1HM" },
      { id: "2", title: "Four Fundamental OS Concepts", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/YZJ_wLtNHfw" },
      { id: "3", title: "Abstractions 1: Threads and Processes", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/s-MEK7-2rOw" },
      { id: "4", title: "Abstractions 2: Files and I/O", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/l58Y4-iOsfw" },
      { id: "5", title: "Cooperating Processes and Threads", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/Db_bKlqsLcw" },
      { id: "6", title: "Synchronization 1: Mutual Exclusion", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/YdIjhEekWjg" },
      { id: "7", title: "Synchronization 2: Semaphores and Monitors", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/ukM_zzrIeXs" },
      { id: "8", title: "Scheduling 1", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/cJ3YMJxPqE4" },
      { id: "9", title: "Scheduling 2", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/l_SMLGu4Q0k" },
      { id: "10", title: "Address Translation", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/8WkWb_7tKDQ" }
    ],
    assignments: [
      { id: "1", title: "Project 1", description: "Threads", files: ["project1.zip"] },
      { id: "2", title: "Project 2", description: "User programs", files: ["project2.zip"] },
      { id: "3", title: "Project 3", description: "File systems", files: ["project3.zip"] },
      { id: "4", title: "Project 4", description: "Networking", files: ["project4.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://cs162.org/" },
      { id: "2", title: "Operating System Concepts", type: "Book", url: "https://os-book.com/" },
      { id: "3", title: "Pintos", type: "Software", url: "https://pintos-os.org/" }
    ]
  },

  // MIT 6.828: Operating System Engineering
  {
    title: "Operating System Engineering",
    courseCode: "MIT 6.828",
    university: "MIT",
    instructor: "Frans Kaashoek, Robert Morris",
    description: "Study of the design and implementation of operating systems through hands-on experience.",
    category: "Systems",
    difficulty: "Advanced",
    duration: "24 lectures",
    rating: 49,
    featured: true,
    officialUrl: "https://pdos.csail.mit.edu/6.828/",
    videoUrl: "https://www.youtube.com/embed/tc4ROCJYbm0",
    downloadUrl: "https://pdos.csail.mit.edu/6.828/",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Operating systems", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/tc4ROCJYbm0" },
      { id: "2", title: "PC hardware and x86", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/kBuuvIy6_4w" },
      { id: "3", title: "C and gdb", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/qhshSGWlq9U" },
      { id: "4", title: "Shell and OS organization", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/6K7ZLudGhZk" },
      { id: "5", title: "Isolation mechanisms", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/VfSyRGNHNBk" },
      { id: "6", title: "Virtual memory", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/f1Hpjty3TT8" },
      { id: "7", title: "System calls, interrupts, exceptions", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/iN0LvSN4tG0" },
      { id: "8", title: "Multiprocessors and locking", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/7VcpXJlJ8TM" },
      { id: "9", title: "Processes and switching", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/z-YMC7FXBbM" },
      { id: "10", title: "sleep&wakeup", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/xTzztXXeK2k" }
    ],
    assignments: [
      { id: "1", title: "Lab 1", description: "Booting a PC", files: ["lab1.zip"] },
      { id: "2", title: "Lab 2", description: "Memory management", files: ["lab2.zip"] },
      { id: "3", title: "Lab 3", description: "User environments", files: ["lab3.zip"] },
      { id: "4", title: "Lab 4", description: "Preemptive multitasking", files: ["lab4.zip"] },
      { id: "5", title: "Lab 5", description: "File system", files: ["lab5.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://pdos.csail.mit.edu/6.828/" },
      { id: "2", title: "xv6 OS", type: "Code", url: "https://github.com/mit-pdos/xv6-public" },
      { id: "3", title: "Book", type: "Book", url: "https://pdos.csail.mit.edu/6.828/2018/xv6/book-rev11.pdf" }
    ]
  },

  // UCB CS186: Database Systems
  {
    title: "Introduction to Database Systems",
    courseCode: "UCB CS186",
    university: "UC Berkeley",
    instructor: "Joe Hellerstein, Joshua Hug",
    description: "Access methods and file systems to facilitate data access. Hierarchical, network, relational, and object-oriented data models.",
    category: "Systems",
    difficulty: "Intermediate",
    duration: "28 lectures",
    rating: 47,
    featured: false,
    officialUrl: "https://cs186berkeley.net/",
    videoUrl: "https://www.youtube.com/embed/1WmjNa1G_6U",
    downloadUrl: "https://cs186berkeley.net/",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/1WmjNa1G_6U" },
      { id: "2", title: "SQL I", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/swR3GGQ7WMQ" },
      { id: "3", title: "SQL II", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/1mNP2f5x8aI" },
      { id: "4", title: "Disks, Buffers, Files", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/1D81vXw2T_w" },
      { id: "5", title: "B+ Trees", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/aZjYr87r1b8" },
      { id: "6", title: "Hash Tables", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/UzHl2VzyZS4" },
      { id: "7", title: "Sorting", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/ut70AWxlmJA" },
      { id: "8", title: "Relational Algebra", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/yWVGHaOSQ9E" },
      { id: "9", title: "Iterators and Joins", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/g-jQRK6DCU8" },
      { id: "10", title: "Query Optimization", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/9XlUPgEDwbM" }
    ],
    assignments: [
      { id: "1", title: "Project 1", description: "SQL", files: ["proj1.zip"] },
      { id: "2", title: "Project 2", description: "B+ Trees", files: ["proj2.zip"] },
      { id: "3", title: "Project 3", description: "Joins and Query Optimization", files: ["proj3.zip"] },
      { id: "4", title: "Project 4", description: "Concurrency", files: ["proj4.zip"] },
      { id: "5", title: "Project 5", description: "Recovery", files: ["proj5.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://cs186berkeley.net/" },
      { id: "2", title: "Database System Concepts", type: "Book", url: "https://www.db-book.com/" },
      { id: "3", title: "PostgreSQL", type: "Software", url: "https://www.postgresql.org/" }
    ]
  },

  // Stanford CS144: Introduction to Computer Networking
  {
    title: "Introduction to Computer Networking",
    courseCode: "Stanford CS144",
    university: "Stanford",
    instructor: "Nick McKeown, Philip Levis",
    description: "Principles and practice of computer networks, focusing on the Internet's architecture and protocols.",
    category: "Systems",
    difficulty: "Intermediate",
    duration: "20 lectures",
    rating: 47,
    featured: false,
    officialUrl: "https://cs144.github.io/",
    videoUrl: "https://www.youtube.com/embed/r2WZgdB-dQY",
    downloadUrl: "https://cs144.github.io/",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Internet and IP Introduction", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/r2WZgdB-dQY" },
      { id: "2", title: "Four Layer Internet Model", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/nh8jotFHHCU" },
      { id: "3", title: "Internet Protocol", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/o8eYpt7lQU0" },
      { id: "4", title: "Address Resolution Protocol", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/tXzKjtRoWHQ" },
      { id: "5", title: "Longest Prefix Match", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/JIrTOxgqFws" },
      { id: "6", title: "Address Translation", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/TexLzaJ2zfI" },
      { id: "7", title: "ICMP", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/DiuP6orsW7w" },
      { id: "8", title: "End to End Principle", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/KvdCLZKBPpo" },
      { id: "9", title: "Error Detection", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/kQxSGChcQ2Y" },
      { id: "10", title: "Finite State Machines", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/Z8VCu-p8C1o" }
    ],
    assignments: [
      { id: "1", title: "Lab 0", description: "Networking warmup", files: ["lab0.zip"] },
      { id: "2", title: "Lab 1", description: "Stitching substrings", files: ["lab1.zip"] },
      { id: "3", title: "Lab 2", description: "TCP receiver", files: ["lab2.zip"] },
      { id: "4", title: "Lab 3", description: "TCP sender", files: ["lab3.zip"] },
      { id: "5", title: "Lab 4", description: "Network interface", files: ["lab4.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://cs144.github.io/" },
      { id: "2", title: "Computer Networking: A Top-Down Approach", type: "Book", url: "https://gaia.cs.umass.edu/kurose_ross/index.html" },
      { id: "3", title: "Wireshark", type: "Tool", url: "https://www.wireshark.org/" }
    ]
  },

  // Stanford CS231n: Computer Vision
  {
    title: "Convolutional Neural Networks for Visual Recognition",
    courseCode: "Stanford CS231n",
    university: "Stanford",
    instructor: "Fei-Fei Li, Justin Johnson, Serena Yeung",
    description: "Computer vision using deep learning. Covers convolutional neural networks and their applications to visual recognition tasks.",
    category: "AI/ML",
    difficulty: "Advanced",
    duration: "16 lectures",
    rating: 50,
    featured: true,
    officialUrl: "http://cs231n.stanford.edu/",
    videoUrl: "https://www.youtube.com/embed/vT1JzLTH4G4",
    downloadUrl: "http://cs231n.stanford.edu/",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction to CNNs for Visual Recognition", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/vT1JzLTH4G4" },
      { id: "2", title: "Image Classification", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/OoUX-nOEjG0" },
      { id: "3", title: "Loss Functions and Optimization", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/h7iBpEHGVNc" },
      { id: "4", title: "Introduction to Neural Networks", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/d14TUNcbn1k" },
      { id: "5", title: "Convolutional Neural Networks", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/bNb2fEVKeEo" },
      { id: "6", title: "Training Neural Networks I", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/wEoyxE0GP2M" },
      { id: "7", title: "Training Neural Networks II", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/9lqxkgOJKPc" },
      { id: "8", title: "Deep Learning Software", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/6SlgtELqOWc" },
      { id: "9", title: "CNN Architectures", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/DAOcjicFr1Y" },
      { id: "10", title: "Recurrent Neural Networks", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/6niqTuYFZLQ" }
    ],
    assignments: [
      { id: "1", title: "Assignment 1", description: "Image classification, kNN, SVM, softmax", files: ["assignment1.zip"] },
      { id: "2", title: "Assignment 2", description: "Neural networks, backpropagation", files: ["assignment2.zip"] },
      { id: "3", title: "Assignment 3", description: "Convolutional neural networks", files: ["assignment3.zip"] },
      { id: "4", title: "Final Project", description: "Open-ended computer vision project", files: ["final_project.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "http://cs231n.stanford.edu/" },
      { id: "2", title: "Course Notes", type: "PDF", url: "http://cs231n.github.io/" },
      { id: "3", title: "PyTorch", type: "Framework", url: "https://pytorch.org/" }
    ]
  },

  // Stanford CS224n: Natural Language Processing
  {
    title: "Natural Language Processing with Deep Learning",
    courseCode: "Stanford CS224n",
    university: "Stanford",
    instructor: "Christopher Manning",
    description: "Methods for processing human language information and the underlying computational properties of natural languages.",
    category: "AI/ML",
    difficulty: "Advanced",
    duration: "20 lectures",
    rating: 49,
    featured: true,
    officialUrl: "http://web.stanford.edu/class/cs224n/",
    videoUrl: "https://www.youtube.com/embed/8rXD5-xhemo",
    downloadUrl: "http://web.stanford.edu/class/cs224n/",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction and Word Vectors", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/8rXD5-xhemo" },
      { id: "2", title: "Word Vectors and Word Senses", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/kEMJRjEdNzM" },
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
      { id: "1", title: "Assignment 1", description: "Exploring word vectors", files: ["a1.zip"] },
      { id: "2", title: "Assignment 2", description: "word2vec", files: ["a2.zip"] },
      { id: "3", title: "Assignment 3", description: "Dependency parsing", files: ["a3.zip"] },
      { id: "4", title: "Assignment 4", description: "Neural machine translation", files: ["a4.zip"] },
      { id: "5", title: "Assignment 5", description: "Character-level language model", files: ["a5.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "http://web.stanford.edu/class/cs224n/" },
      { id: "2", title: "Course Notes", type: "PDF", url: "http://web.stanford.edu/class/cs224n/readings/" },
      { id: "3", title: "PyTorch", type: "Framework", url: "https://pytorch.org/" }
    ]
  },

  // Stanford CS229: Machine Learning
  {
    title: "Machine Learning",
    courseCode: "Stanford CS229",
    university: "Stanford",
    instructor: "Andrew Ng",
    description: "Broad introduction to machine learning and statistical pattern recognition covering supervised and unsupervised learning.",
    category: "AI/ML",
    difficulty: "Intermediate",
    duration: "20 lectures",
    rating: 50,
    featured: true,
    officialUrl: "http://cs229.stanford.edu/",
    videoUrl: "https://www.youtube.com/embed/jGwO_UgTS7I",
    downloadUrl: "http://cs229.stanford.edu/",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/jGwO_UgTS7I" },
      { id: "2", title: "Linear Regression and Gradient Descent", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/4b4MUYve_U8" },
      { id: "3", title: "Locally Weighted Regression and Logistic Regression", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/het9HFqo1TQ" },
      { id: "4", title: "Perceptron and Generalized Linear Models", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/iZTeva0WSTQ" },
      { id: "5", title: "GDA and Naive Bayes", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/nt63k3bfXS0" },
      { id: "6", title: "Support Vector Machines", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/lDwow4aOrtg" },
      { id: "7", title: "Kernels", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/8NYoQiRANpg" },
      { id: "8", title: "Data Splits, Models & Cross-Validation", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/rjbkWSTjHzM" },
      { id: "9", title: "Approximate/Estimation Error & ERM", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/iVOxMcumR4A" },
      { id: "10", title: "Decision Trees and Ensemble Methods", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/wr9gUr-eWdA" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 1", description: "Linear regression", files: ["ps1.zip"] },
      { id: "2", title: "Problem Set 2", description: "Logistic regression and SVMs", files: ["ps2.zip"] },
      { id: "3", title: "Problem Set 3", description: "Neural networks", files: ["ps3.zip"] },
      { id: "4", title: "Problem Set 4", description: "Unsupervised learning", files: ["ps4.zip"] },
      { id: "5", title: "Final Project", description: "Machine learning project", files: ["final.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "http://cs229.stanford.edu/" },
      { id: "2", title: "Course Notes", type: "PDF", url: "http://cs229.stanford.edu/notes/" },
      { id: "3", title: "scikit-learn", type: "Library", url: "https://scikit-learn.org/" }
    ]
  },

  // GAMES101: Introduction to Computer Graphics
  {
    title: "Introduction to Computer Graphics",
    courseCode: "GAMES101",
    university: "University of Science and Technology of China",
    instructor: "Lingqi Yan",
    description: "Fundamentals of computer graphics including rasterization, ray tracing, animation, and simulation.",
    category: "Graphics",
    difficulty: "Intermediate",
    duration: "22 lectures",
    rating: 48,
    featured: true,
    officialUrl: "https://sites.cs.ucsb.edu/~lingqi/teaching/games101.html",
    videoUrl: "https://www.youtube.com/embed/O9Ct3qhP_2Y",
    downloadUrl: "https://sites.cs.ucsb.edu/~lingqi/teaching/games101.html",
    imageUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Overview of Computer Graphics", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/O9Ct3qhP_2Y" },
      { id: "2", title: "Review of Linear Algebra", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/X4hdXrJpEpg" },
      { id: "3", title: "Transformation Matrices", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/7QfvKNrBdNw" },
      { id: "4", title: "3D Transformations", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/YiEHlr-T4KM" },
      { id: "5", title: "Rasterization 1 (Triangles)", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/H5p4s-_s72w" },
      { id: "6", title: "Rasterization 2 (Antialiasing and Z-Buffering)", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/0nqY-mPCF-I" },
      { id: "7", title: "Shading 1 (Illumination, Shading and Graphics Pipeline)", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/UEr-_vYUJFE" },
      { id: "8", title: "Shading 2 (Shading, Pipeline and Texture Mapping)", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/_pD3MYSKPqI" },
      { id: "9", title: "Shading 3 (Texture Mapping Cont.)", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/lEEOIvk9j2M" },
      { id: "10", title: "Geometry 1 (Introduction)", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/k3rQh9fGi9w" }
    ],
    assignments: [
      { id: "1", title: "Assignment 0", description: "Setup and basic math", files: ["assignment0.zip"] },
      { id: "2", title: "Assignment 1", description: "Rotation and projection", files: ["assignment1.zip"] },
      { id: "3", title: "Assignment 2", description: "Rasterizer", files: ["assignment2.zip"] },
      { id: "4", title: "Assignment 3", description: "Ray tracing 1", files: ["assignment3.zip"] },
      { id: "5", title: "Assignment 4", description: "Bézier curve", files: ["assignment4.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://sites.cs.ucsb.edu/~lingqi/teaching/games101.html" },
      { id: "2", title: "Real-Time Rendering", type: "Book", url: "http://www.realtimerendering.com/" },
      { id: "3", title: "OpenGL Tutorial", type: "Website", url: "https://learnopengl.com/" }
    ]
  },

  // MIT 6.824: Distributed Systems
  {
    title: "Distributed Systems",
    courseCode: "MIT 6.824",
    university: "MIT",
    instructor: "Robert Morris",
    description: "Abstractions and implementation techniques for engineering distributed systems including fault tolerance, replication, and consistency.",
    category: "Systems",
    difficulty: "Advanced",
    duration: "20 lectures",
    rating: 49,
    featured: true,
    officialUrl: "https://pdos.csail.mit.edu/6.824/",
    videoUrl: "https://www.youtube.com/embed/cQP8WApzIQQ",
    downloadUrl: "https://pdos.csail.mit.edu/6.824/",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/cQP8WApzIQQ" },
      { id: "2", title: "RPC and Threads", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/gA4YXUJX7t8" },
      { id: "3", title: "GFS", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/EpIgvowZr00" },
      { id: "4", title: "Primary-Backup Replication", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/M_teob23ZzY" },
      { id: "5", title: "Go, Threads, and Raft", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/UzzcUS2OHqo" },
      { id: "6", title: "Fault Tolerance: Raft (1)", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/64Zp3tzNbpE" },
      { id: "7", title: "Fault Tolerance: Raft (2)", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/4r8Mz3MMivY" },
      { id: "8", title: "Zookeeper", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/pbmyrNjzdDk" },
      { id: "9", title: "More Replication, CRAQ", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/2cXOYl8Plwk" },
      { id: "10", title: "Cloud Replicated DB, Aurora", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/jJSh54J1s5o" }
    ],
    assignments: [
      { id: "1", title: "Lab 1", description: "MapReduce", files: ["lab1.zip"] },
      { id: "2", title: "Lab 2", description: "Raft", files: ["lab2.zip"] },
      { id: "3", title: "Lab 3", description: "KV Raft", files: ["lab3.zip"] },
      { id: "4", title: "Lab 4", description: "Sharded KV", files: ["lab4.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://pdos.csail.mit.edu/6.824/" },
      { id: "2", title: "Designing Data-Intensive Applications", type: "Book", url: "https://dataintensive.net/" },
      { id: "3", title: "Go Programming Language", type: "Tool", url: "https://golang.org/" }
    ]
  },

  // CMU 15-445: Database Systems
  {
    title: "Database Systems",
    courseCode: "CMU 15-445",
    university: "Carnegie Mellon University",
    instructor: "Andy Pavlo",
    description: "Design and implementation of database management systems including storage, indexing, query processing, and concurrency control.",
    category: "Systems",
    difficulty: "Advanced",
    duration: "25 lectures",
    rating: 49,
    featured: true,
    officialUrl: "https://15445.courses.cs.cmu.edu/",
    videoUrl: "https://www.youtube.com/embed/oeYBdghaIjc",
    downloadUrl: "https://15445.courses.cs.cmu.edu/",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Course Introduction & Database Storage", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/oeYBdghaIjc" },
      { id: "2", title: "Advanced SQL", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/b4o3G39tDTo" },
      { id: "3", title: "Database Storage I", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/df-l2PxUidI" },
      { id: "4", title: "Database Storage II", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/1D81vXw2T_w" },
      { id: "5", title: "Buffer Pools", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/rEKKLPOw5V4" },
      { id: "6", title: "Hash Tables", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/UzHl2VzyZS4" },
      { id: "7", title: "Trees Indexes I", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/aZjYr87r1b8" },
      { id: "8", title: "Trees Indexes II", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/M2P_pHPZT8w" },
      { id: "9", title: "Index Concurrency Control", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/dj9XCpfGZko" },
      { id: "10", title: "Sorting & Aggregations", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/ut70AWxlmJA" }
    ],
    assignments: [
      { id: "1", title: "Project #1", description: "Buffer pool manager", files: ["project1.zip"] },
      { id: "2", title: "Project #2", description: "B+Tree index", files: ["project2.zip"] },
      { id: "3", title: "Project #3", description: "Query execution", files: ["project3.zip"] },
      { id: "4", title: "Project #4", description: "Concurrency control", files: ["project4.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://15445.courses.cs.cmu.edu/" },
      { id: "2", title: "Database System Concepts", type: "Book", url: "https://www.db-book.com/" },
      { id: "3", title: "BusTub DBMS", type: "Code", url: "https://github.com/cmu-db/bustub" }
    ]
  },

  // MIT 6.033: Computer System Engineering
  {
    title: "Computer System Engineering",
    courseCode: "MIT 6.033",
    university: "MIT",
    instructor: "Katrina LaCurts",
    description: "Topics on the engineering of computer software and hardware systems including techniques for controlling complexity.",
    category: "Systems",
    difficulty: "Intermediate",
    duration: "24 lectures",
    rating: 47,
    featured: false,
    officialUrl: "https://web.mit.edu/6.033/",
    videoUrl: "https://www.youtube.com/embed/zm2VP0kHl1M",
    downloadUrl: "https://web.mit.edu/6.033/",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Complexity, Modularity, Abstraction", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/zm2VP0kHl1M" },
      { id: "2", title: "Naming", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/7z7VdfuKfbM" },
      { id: "3", title: "Operating Systems Part I", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/9sJUDx7iEDI" },
      { id: "4", title: "Operating Systems Part II", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/A3AdN7U24iU" },
      { id: "5", title: "Operating Systems Part III", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/dP3822_rJog" },
      { id: "6", title: "Networking Part I", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/r2aJzoxHrTM" },
      { id: "7", title: "Networking Part II", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/GorBb2xK8jI" },
      { id: "8", title: "Networking Part III", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/IcZYJL4c2P8" },
      { id: "9", title: "Distributed Systems Part I", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/7VbL89mKK3M" },
      { id: "10", title: "Distributed Systems Part II", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/S3gtxSIv0zU" }
    ],
    assignments: [
      { id: "1", title: "Hands-on 1", description: "Unix system calls", files: ["hands-on1.zip"] },
      { id: "2", title: "Hands-on 2", description: "Web proxy", files: ["hands-on2.zip"] },
      { id: "3", title: "Design Project 1", description: "System design", files: ["dp1.zip"] },
      { id: "4", title: "Design Project 2", description: "Distributed system design", files: ["dp2.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://web.mit.edu/6.033/" },
      { id: "2", title: "Principles of Computer System Design", type: "Book", url: "https://ocw.mit.edu/resources/res-6-004-principles-of-computer-system-design-an-introduction-spring-2009/" },
      { id: "3", title: "Course Papers", type: "PDF", url: "https://web.mit.edu/6.033/www/assignments/" }
    ]
  },

  // Fast.ai: Practical Deep Learning for Coders
  {
    title: "Practical Deep Learning for Coders",
    courseCode: "Fast.ai",
    university: "fast.ai",
    instructor: "Jeremy Howard, Sylvain Gugger",
    description: "A practical course designed for people with coding experience who want to learn how to apply deep learning.",
    category: "AI/ML",
    difficulty: "Intermediate",
    duration: "8 lessons",
    rating: 48,
    featured: true,
    officialUrl: "https://course.fast.ai/",
    videoUrl: "https://www.youtube.com/embed/0oyCUWLL_fU",
    downloadUrl: "https://course.fast.ai/",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Getting started", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/0oyCUWLL_fU" },
      { id: "2", title: "Deployment", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/BvHmRx14HQ8" },
      { id: "3", title: "Neural net foundations", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/hBBOjCiFcuo" },
      { id: "4", title: "Natural Language (NLP)", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/toUgBQv1BT8" },
      { id: "5", title: "From-scratch model", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/rHPfxc391ys" },
      { id: "6", title: "Random forests", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/rfQF7liBqhY" },
      { id: "7", title: "Collaborative filtering", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/p92IftGgJKE" },
      { id: "8", title: "Convolutions (CNNs)", duration: "90 minutes", videoUrl: "https://www.youtube.com/embed/AcA8HAYh7IE" }
    ],
    assignments: [
      { id: "1", title: "Lesson 1 Homework", description: "Image classification", files: ["hw1.zip"] },
      { id: "2", title: "Lesson 2 Homework", description: "Deployment exercise", files: ["hw2.zip"] },
      { id: "3", title: "Lesson 3 Homework", description: "Neural networks from scratch", files: ["hw3.zip"] },
      { id: "4", title: "Lesson 4 Homework", description: "NLP tasks", files: ["hw4.zip"] },
      { id: "5", title: "Final Project", description: "End-to-end ML project", files: ["final.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://course.fast.ai/" },
      { id: "2", title: "Fast.ai Library", type: "Library", url: "https://docs.fast.ai/" },
      { id: "3", title: "Deep Learning for Coders Book", type: "Book", url: "https://www.oreilly.com/library/view/deep-learning-for/9781492045519/" }
    ]
  },

  // Berkeley CS61A: Structure and Interpretation of Computer Programs
  {
    title: "Structure and Interpretation of Computer Programs",
    courseCode: "Berkeley CS61A",
    university: "UC Berkeley",
    instructor: "John DeNero",
    description: "Introduction to programming and computer science concepts using Python, focusing on abstraction techniques.",
    category: "Programming",
    difficulty: "Beginner",
    duration: "40 lectures",
    rating: 49,
    featured: true,
    officialUrl: "https://cs61a.org/",
    videoUrl: "https://www.youtube.com/embed/0_LryzvBwtI",
    downloadUrl: "https://cs61a.org/",
    imageUrl: "https://images.unsplash.com/photo-1526379879527-8559ecfcaec0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Computer Science", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/0_LryzvBwtI" },
      { id: "2", title: "Functions", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/mWuSiqXu_Mo" },
      { id: "3", title: "Control", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/7hG-bMOTNjg" },
      { id: "4", title: "Higher-Order Functions", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/M1IInlyEoqo" },
      { id: "5", title: "Environments", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/NUpowGdB43Y" },
      { id: "6", title: "Design", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/Ps8jOj7diA0" },
      { id: "7", title: "Function Examples", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/JsVeZiCz5TQ" },
      { id: "8", title: "Recursion", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/6ynN3mpB-TE" },
      { id: "9", title: "Tree Recursion", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/GtP-TlFP8t8" },
      { id: "10", title: "Containers", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/OSoJa4h3OUg" }
    ],
    assignments: [
      { id: "1", title: "Homework 1", description: "Functions and control", files: ["hw01.zip"] },
      { id: "2", title: "Project 1", description: "Hog game", files: ["proj01.zip"] },
      { id: "3", title: "Homework 2", description: "Higher-order functions", files: ["hw02.zip"] },
      { id: "4", title: "Project 2", description: "Cats typing test", files: ["proj02.zip"] },
      { id: "5", title: "Project 3", description: "Ants vs. SomeBees", files: ["proj03.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://cs61a.org/" },
      { id: "2", title: "Composing Programs", type: "Book", url: "http://composingprograms.com/" },
      { id: "3", title: "Python Tutor", type: "Tool", url: "https://pythontutor.com/" }
    ]
  },

  // CMU 15-213: Computer Systems: A Programmer's Perspective
  {
    title: "Computer Systems: A Programmer's Perspective",
    courseCode: "CMU 15-213",
    university: "Carnegie Mellon University",
    instructor: "Randy Bryant, Dave O'Hallaron",
    description: "Introduction to computer systems from a programmer's perspective covering data representation, assembly language, and system-level programming.",
    category: "Systems",
    difficulty: "Intermediate",
    duration: "24 lectures",
    rating: 49,
    featured: true,
    officialUrl: "http://www.cs.cmu.edu/~213/",
    videoUrl: "https://www.youtube.com/embed/ScMxnXq6fbI",
    downloadUrl: "http://www.cs.cmu.edu/~213/",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Course Overview", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/ScMxnXq6fbI" },
      { id: "2", title: "Bits, Bytes, and Integers", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/XjuE1Tz33Y4" },
      { id: "3", title: "Floating Point", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/PZRI1IfStY0" },
      { id: "4", title: "Machine Level Programming I: Basics", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/DrVD8OSXjps" },
      { id: "5", title: "Machine Level Programming II: Control", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/zBHCKyFN9Tg" },
      { id: "6", title: "Machine Level Programming III: Procedures", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/CtPdGH9dc8E" },
      { id: "7", title: "Machine Level Programming IV: Data", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/y4fqtYZqrps" },
      { id: "8", title: "Machine Level Programming V: Advanced Topics", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/3DM8GoVlH-Q" },
      { id: "9", title: "The Memory Hierarchy", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/vjYF_fAZI5E" },
      { id: "10", title: "Cache Memories", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/S-HwrWx59y8" }
    ],
    assignments: [
      { id: "1", title: "Data Lab", description: "Manipulating bits", files: ["datalab.tar"] },
      { id: "2", title: "Bomb Lab", description: "Defusing binary bombs", files: ["bomb.tar"] },
      { id: "3", title: "Attack Lab", description: "Code injection attacks", files: ["target1.tar"] },
      { id: "4", title: "Cache Lab", description: "Building a cache simulator", files: ["cachelab.tar"] },
      { id: "5", title: "Shell Lab", description: "Writing a Unix shell", files: ["shlab.tar"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "http://www.cs.cmu.edu/~213/" },
      { id: "2", title: "Computer Systems: A Programmer's Perspective", type: "Book", url: "http://csapp.cs.cmu.edu/" },
      { id: "3", title: "CS:APP Student Site", type: "Website", url: "http://csapp.cs.cmu.edu/3e/students.html" }
    ]
  },

  // Harvard CS50: Introduction to Computer Science
  {
    title: "Introduction to Computer Science",
    courseCode: "Harvard CS50",
    university: "Harvard",
    instructor: "David J. Malan",
    description: "Introduction to the intellectual enterprises of computer science and the art of programming.",
    category: "Programming",
    difficulty: "Beginner",
    duration: "12 lectures",
    rating: 50,
    featured: true,
    officialUrl: "https://cs50.harvard.edu/",
    videoUrl: "https://www.youtube.com/embed/8mAITcNt710",
    downloadUrl: "https://cs50.harvard.edu/",
    imageUrl: "https://images.unsplash.com/photo-1526379879527-8559ecfcaec0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Lecture 0 - Scratch", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/8mAITcNt710" },
      { id: "2", title: "Lecture 1 - C", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/e9Eds2Rc_x8" },
      { id: "3", title: "Lecture 2 - Arrays", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/s7VouYPWkMk" },
      { id: "4", title: "Lecture 3 - Algorithms", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/yb0PY3LX2x8" },
      { id: "5", title: "Lecture 4 - Memory", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/9a8J9IEaXr8" },
      { id: "6", title: "Lecture 5 - Data Structures", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/2T-A_GFuoTo" },
      { id: "7", title: "Lecture 6 - Python", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/mgBpcQRDtl0" },
      { id: "8", title: "Lecture 7 - SQL", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/Wb0DM9I8RDo" },
      { id: "9", title: "Lecture 8 - HTML, CSS, JavaScript", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/2VauFS071pg" },
      { id: "10", title: "Lecture 9 - Flask", duration: "120 minutes", videoUrl: "https://www.youtube.com/embed/sjzKqBLx-j8" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 1", description: "C programming basics", files: ["pset1.zip"] },
      { id: "2", title: "Problem Set 2", description: "Cryptography", files: ["pset2.zip"] },
      { id: "3", title: "Problem Set 3", description: "Music and algorithms", files: ["pset3.zip"] },
      { id: "4", title: "Problem Set 4", description: "Forensics", files: ["pset4.zip"] },
      { id: "5", title: "Final Project", description: "Your choice!", files: ["project.zip"] }
    ],
    resources: [
      { id: "1", title: "CS50 Website", type: "Website", url: "https://cs50.harvard.edu/" },
      { id: "2", title: "CS50 IDE", type: "Tool", url: "https://ide.cs50.io/" },
      { id: "3", title: "CS50 Library", type: "Code", url: "https://github.com/cs50/libcs50" }
    ]
  },

  // MIT 18.06: Linear Algebra
  {
    title: "Linear Algebra",
    courseCode: "MIT 18.06",
    university: "MIT",
    instructor: "Gilbert Strang",
    description: "Basic subject on matrix theory and linear algebra emphasizing topics useful in other disciplines.",
    category: "Mathematics",
    difficulty: "Intermediate",
    duration: "34 lectures",
    rating: 50,
    featured: true,
    officialUrl: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    videoUrl: "https://www.youtube.com/embed/ZK3O402wf1c",
    downloadUrl: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/download/",
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "The geometry of linear equations", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/ZK3O402wf1c" },
      { id: "2", title: "Elimination with matrices", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/QVKj3LADCnA" },
      { id: "3", title: "Multiplication and inverse matrices", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/FX4C-JpTFgY" },
      { id: "4", title: "Factorization into A = LU", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/MsIvs_6vC38" },
      { id: "5", title: "Transposes, permutations, spaces R^n", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/JibVXBElKL0" },
      { id: "6", title: "Column space and nullspace", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/8o5Cmfpeo6g" },
      { id: "7", title: "Solving Ax = 0: pivot variables, special solutions", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/VqP2tREMvt0" },
      { id: "8", title: "Solving Ax = b: row reduced form R", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/9Q1q7s1jTzU" },
      { id: "9", title: "Independence, basis, and dimension", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/yjBerM5jWsc" },
      { id: "10", title: "The four fundamental subspaces", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/nHlE7EgJFds" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 1", description: "Matrix operations", files: ["ps1.pdf"] },
      { id: "2", title: "Problem Set 2", description: "Vector spaces", files: ["ps2.pdf"] },
      { id: "3", title: "Problem Set 3", description: "Eigenvalues and eigenvectors", files: ["ps3.pdf"] },
      { id: "4", title: "Exam 1", description: "Midterm examination", files: ["exam1.pdf"] },
      { id: "5", title: "Final Exam", description: "Final examination", files: ["final.pdf"] }
    ],
    resources: [
      { id: "1", title: "Introduction to Linear Algebra", type: "Book", url: "http://math.mit.edu/~gs/linearalgebra/" },
      { id: "2", title: "Course Website", type: "Website", url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/" },
      { id: "3", title: "MATLAB", type: "Software", url: "https://www.mathworks.com/products/matlab.html" }
    ]
  },

  // Princeton Algorithms Part I & II
  {
    title: "Algorithms Part I",
    courseCode: "Princeton Algorithms",
    university: "Princeton",
    instructor: "Robert Sedgewick, Kevin Wayne",
    description: "Essential information that every serious programmer needs to know about algorithms and data structures.",
    category: "Programming",
    difficulty: "Intermediate",
    duration: "6 weeks",
    rating: 49,
    featured: true,
    officialUrl: "https://algs4.cs.princeton.edu/",
    videoUrl: "https://www.youtube.com/embed/8hly31xKli0",
    downloadUrl: "https://algs4.cs.princeton.edu/",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Union-Find", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/8hly31xKli0" },
      { id: "2", title: "Analysis of Algorithms", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/UFbW2hVd6wA" },
      { id: "3", title: "Stacks and Queues", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/qxWlM1aVHW8" },
      { id: "4", title: "Elementary Sorts", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/Kg4bqzAqRBM" },
      { id: "5", title: "Mergesort", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/4PgPFHsLF50" },
      { id: "6", title: "Quicksort", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/ZxVsEv4tB9I" },
      { id: "7", title: "Priority Queues", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/B7hVxCmfPtM" },
      { id: "8", title: "Elementary Symbol Tables", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/k96_2VxGNsE" },
      { id: "9", title: "Balanced Search Trees", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/FNeL18KsWPc" },
      { id: "10", title: "Geometric Applications of BSTs", duration: "60 minutes", videoUrl: "https://www.youtube.com/embed/9ivl3KGFY30" }
    ],
    assignments: [
      { id: "1", title: "Percolation", description: "Monte Carlo simulation", files: ["percolation.zip"] },
      { id: "2", title: "Deques and Randomized Queues", description: "Data structures", files: ["deques.zip"] },
      { id: "3", title: "Pattern Recognition", description: "Computer vision", files: ["pattern.zip"] },
      { id: "4", title: "8-Puzzle", description: "A* search algorithm", files: ["8puzzle.zip"] },
      { id: "5", title: "Kd-Trees", description: "2d-tree implementation", files: ["kdtree.zip"] }
    ],
    resources: [
      { id: "1", title: "Algorithms 4th Edition", type: "Book", url: "https://algs4.cs.princeton.edu/home/" },
      { id: "2", title: "Course Website", type: "Website", url: "https://algs4.cs.princeton.edu/" },
      { id: "3", title: "algs4.jar", type: "Library", url: "https://algs4.cs.princeton.edu/code/" }
    ]
  },

  // CMU 15-150: Principles of Functional Programming
  {
    title: "Principles of Functional Programming",
    courseCode: "CMU 15-150",
    university: "Carnegie Mellon University",
    instructor: "Dan Licata",
    description: "Introduction to functional programming using Standard ML covering higher-order functions, type systems, and parallelism.",
    category: "Programming",
    difficulty: "Intermediate",
    duration: "28 lectures",
    rating: 46,
    featured: false,
    officialUrl: "https://brandonspark.github.io/150/",
    videoUrl: "https://www.youtube.com/embed/6YwOHzJrwAE",
    downloadUrl: "https://brandonspark.github.io/150/",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction to Functional Programming", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/6YwOHzJrwAE" },
      { id: "2", title: "ML Fundamentals", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/6oTJcNsUDCg" },
      { id: "3", title: "Higher-Order Functions", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/bJqB3vQJDZ4" },
      { id: "4", title: "Data Types and Pattern Matching", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/tVN3-2DJWjE" },
      { id: "5", title: "Recursion and Induction", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/6ynN3mpB-TE" },
      { id: "6", title: "Lists and Options", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/f5qOMJ-aQUE" },
      { id: "7", title: "Trees", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/9Jry5-82I68" },
      { id: "8", title: "Cost Analysis", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/Zc54gFhdpLA" },
      { id: "9", title: "Type Inference", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/XVVJl5_waBw" },
      { id: "10", title: "Modules", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/kw1L9HO1pxc" }
    ],
    assignments: [
      { id: "1", title: "Homework 1", description: "ML basics", files: ["hw01.zip"] },
      { id: "2", title: "Homework 2", description: "Higher-order functions", files: ["hw02.zip"] },
      { id: "3", title: "Homework 3", description: "Data structures", files: ["hw03.zip"] },
      { id: "4", title: "Homework 4", description: "Trees and recursion", files: ["hw04.zip"] },
      { id: "5", title: "Final Project", description: "Large-scale functional program", files: ["final.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://brandonspark.github.io/150/" },
      { id: "2", title: "Standard ML", type: "Language", url: "https://www.smlnj.org/" },
      { id: "3", title: "Programming in Standard ML", type: "Book", url: "http://www.cs.cmu.edu/~rwh/isml/book.pdf" }
    ]
  },

  // MIT 6.031: Software Construction
  {
    title: "Software Construction",
    courseCode: "MIT 6.031",
    university: "MIT",
    instructor: "Rob Miller, Max Goldman",
    description: "Fundamentals of software construction including code clarity, testing, debugging, modular design, and version control.",
    category: "Programming",
    difficulty: "Intermediate",
    duration: "26 lectures",
    rating: 47,
    featured: true,
    officialUrl: "https://web.mit.edu/6.031/www/",
    videoUrl: "https://www.youtube.com/embed/yt7KBFkMU1c",
    downloadUrl: "https://web.mit.edu/6.031/www/",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Static Checking", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/yt7KBFkMU1c" },
      { id: "2", title: "Basic Java", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/eHj14hKPGWg" },
      { id: "3", title: "Testing", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/f4J8ydlr3kM" },
      { id: "4", title: "Code Review", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/XnqsEhMPVr8" },
      { id: "5", title: "Version Control", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/EJT0rnKI9B8" },
      { id: "6", title: "Specifications", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/pcdGZ8hkKEY" },
      { id: "7", title: "Designing Specifications", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/H3fhNgK8W-o" },
      { id: "8", title: "Mutability & Immutability", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/WFkUKBzLt10" },
      { id: "9", title: "Avoiding Debugging", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/wGUNr3dqTW8" },
      { id: "10", title: "Abstract Data Types", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/VvpNs4RJtKs" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 0", description: "Getting started", files: ["ps0.zip"] },
      { id: "2", title: "Problem Set 1", description: "Testing and code review", files: ["ps1.zip"] },
      { id: "3", title: "Problem Set 2", description: "Abstract data types", files: ["ps2.zip"] },
      { id: "4", title: "Problem Set 3", description: "Specifications", files: ["ps3.zip"] },
      { id: "5", title: "Project", description: "ABC music player", files: ["project.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://web.mit.edu/6.031/www/" },
      { id: "2", title: "Java Documentation", type: "Documentation", url: "https://docs.oracle.com/javase/" },
      { id: "3", title: "Git Tutorial", type: "Tutorial", url: "https://git-scm.com/docs/gittutorial" }
    ]
  },

  // MIT 6.006: Introduction to Algorithms (Complete)
  {
    title: "Introduction to Algorithms",
    courseCode: "MIT 6.006",
    university: "MIT",
    instructor: "Erik Demaine, Jason Ku, Justin Solomon",
    description: "Introduction to mathematical modeling of computational problems, covering data structures and algorithms.",
    category: "Programming",
    difficulty: "Intermediate",
    duration: "24 lectures",
    rating: 48,
    featured: true,
    officialUrl: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    videoUrl: "https://www.youtube.com/embed/ZA-tUyM_y7s",
    downloadUrl: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/download/",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Algorithmic Thinking, Peak Finding", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/ZA-tUyM_y7s" },
      { id: "2", title: "Models of Computation, Python Cost Model", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/ZA-tUyM_y7s" },
      { id: "3", title: "Insertion Sort, Merge Sort", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/Kg4bqzAqRBM" },
      { id: "4", title: "Heaps and Heap Sort", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/B7hVxCmfPtM" },
      { id: "5", title: "Linear Sorting", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/Nz1KZXbghj8" },
      { id: "6", title: "Binary Trees, BST Sort", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/9Jry5-82I68" },
      { id: "7", title: "AVL Trees, AVL Sort", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/FNeL18KsWPc" },
      { id: "8", title: "Hashing with Chaining", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/0M_kIqhwbFo" },
      { id: "9", title: "Table Doubling, Karp-Rabin", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/BRO7mVIFt08" },
      { id: "10", title: "Open Addressing, Cryptographic Hashing", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/rvdJDijO2Ro" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 1", description: "Asymptotic complexity", files: ["ps1.zip"] },
      { id: "2", title: "Problem Set 2", description: "Sorting algorithms", files: ["ps2.zip"] },
      { id: "3", title: "Problem Set 3", description: "Hashing", files: ["ps3.zip"] },
      { id: "4", title: "Problem Set 4", description: "Graph algorithms", files: ["ps4.zip"] },
      { id: "5", title: "Problem Set 5", description: "Dynamic programming", files: ["ps5.zip"] }
    ],
    resources: [
      { id: "1", title: "Introduction to Algorithms", type: "Book", url: "https://mitpress.mit.edu/books/introduction-algorithms-third-edition" },
      { id: "2", title: "Course Notes", type: "PDF", url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/" },
      { id: "3", title: "Python Tutor", type: "Tool", url: "http://pythontutor.com/" }
    ]
  },

  // Stanford CS106A: Programming Methodology
  {
    title: "Programming Methodology",
    courseCode: "Stanford CS106A",
    university: "Stanford",
    instructor: "Mehran Sahami",
    description: "Introduction to programming and computer science using Java, covering problem solving and software engineering principles.",
    category: "Programming", 
    difficulty: "Beginner",
    duration: "28 lectures",
    rating: 47,
    featured: true,
    officialUrl: "https://web.stanford.edu/class/cs106a/",
    videoUrl: "https://www.youtube.com/embed/KkMDCCdjyW8",
    downloadUrl: "https://web.stanford.edu/class/cs106a/",
    imageUrl: "https://images.unsplash.com/photo-1526379879527-8559ecfcaec0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Welcome to CS106A!", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/KkMDCCdjyW8" },
      { id: "2", title: "Programming and Karel", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/cKGlOhcwvPo" },
      { id: "3", title: "Karel and Java", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/DjZPKIpmOWo" },
      { id: "4", title: "Computing and Computers", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/E3kUJFgXF0k" },
      { id: "5", title: "The Run Method and Variables", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/SsKo2I35WRk" },
      { id: "6", title: "Classes and Objects", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/nST6Lc8cLeo" },
      { id: "7", title: "Methods", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/H4Xq8PQ5z1E" },
      { id: "8", title: "Control Flow and Parameters", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/u_y_RebDpHs" },
      { id: "9", title: "Graphics", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/xUNTSAdKCQo" },
      { id: "10", title: "Event-Driven Programming", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/fNYJwOBzF8Y" }
    ],
    assignments: [
      { id: "1", title: "Assignment 1", description: "Karel the Robot", files: ["assignment1.zip"] },
      { id: "2", title: "Assignment 2", description: "Simple Java programs", files: ["assignment2.zip"] },
      { id: "3", title: "Assignment 3", description: "Breakout game", files: ["assignment3.zip"] },
      { id: "4", title: "Assignment 4", description: "Hangman", files: ["assignment4.zip"] },
      { id: "5", title: "Assignment 5", description: "Yahtzee", files: ["assignment5.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://web.stanford.edu/class/cs106a/" },
      { id: "2", title: "Java Documentation", type: "Documentation", url: "https://docs.oracle.com/javase/" },
      { id: "3", title: "Stanford ACM Library", type: "Library", url: "https://cs.stanford.edu/people/eroberts/jtf/" }
    ]
  },

  // MIT 6.042J: Mathematics for Computer Science (Complete)
  {
    title: "Mathematics for Computer Science", 
    courseCode: "MIT 6.042J",
    university: "MIT",
    instructor: "Tom Leighton, Marten van Dijk",
    description: "Mathematical foundations of computer science including discrete structures, probability, and graph theory.",
    category: "Mathematics",
    difficulty: "Intermediate",
    duration: "25 lectures",
    rating: 48,
    featured: true,
    officialUrl: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/",
    videoUrl: "https://www.youtube.com/embed/L3LMbpZIKhQ",
    downloadUrl: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/download/",
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction and Proofs", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/L3LMbpZIKhQ" },
      { id: "2", title: "Induction", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/z8HKWUWS-lA" },
      { id: "3", title: "Strong Induction", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/NuY7szYSXSw" },
      { id: "4", title: "Number Theory I", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/NuY7szYSXSw" },
      { id: "5", title: "Number Theory II", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/fq6SXByItUI" },
      { id: "6", title: "Graph Theory and Coloring", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/h9wxtqoa1jY" },
      { id: "7", title: "Matching Problems", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/S23W6eTcqdY" },
      { id: "8", title: "Graph Theory II: Minimum Spanning Trees", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/tKwnms5iRBU" },
      { id: "9", title: "Communication Networks", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/56M_1t7T98k" },
      { id: "10", title: "Graph Theory III", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/AfYqN3fGapc" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 1", description: "Proofs and logic", files: ["ps1.pdf"] },
      { id: "2", title: "Problem Set 2", description: "Induction", files: ["ps2.pdf"] },
      { id: "3", title: "Problem Set 3", description: "Number theory", files: ["ps3.pdf"] },
      { id: "4", title: "Problem Set 4", description: "Graph theory", files: ["ps4.pdf"] },
      { id: "5", title: "Problem Set 5", description: "Probability", files: ["ps5.pdf"] }
    ],
    resources: [
      { id: "1", title: "Mathematics for Computer Science", type: "Book", url: "https://courses.csail.mit.edu/6.042/spring17/mcs.pdf" },
      { id: "2", title: "Course Website", type: "Website", url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/" },
      { id: "3", title: "Problem Sets", type: "PDF", url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/pages/assignments/" }
    ]
  },

  // Stanford CS107: Computer Organization & Systems
  {
    title: "Computer Organization & Systems",
    courseCode: "Stanford CS107",
    university: "Stanford",
    instructor: "Julie Zelenski",
    description: "Introduction to computer systems from a software perspective: machine organization, memory hierarchy, assembly language, and systems programming.",
    category: "Systems",
    difficulty: "Intermediate", 
    duration: "26 lectures",
    rating: 48,
    featured: true,
    officialUrl: "https://web.stanford.edu/class/cs107/",
    videoUrl: "https://www.youtube.com/embed/Ps8jOj7diA0",
    downloadUrl: "https://web.stanford.edu/class/cs107/",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Bits and Bytes", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/Ps8jOj7diA0" },
      { id: "2", title: "Chars and C-Strings", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/DrVD8OSXjps" },
      { id: "3", title: "Pointers and Arrays", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/zBHCKyFN9Tg" },
      { id: "4", title: "Stack and Heap", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/CtPdGH9dc8E" },
      { id: "5", title: "Generic Pointers", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/y4fqtYZqrps" },
      { id: "6", title: "Assembly", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/3DM8GoVlH-Q" },
      { id: "7", title: "x86-64 Programming", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/vjYF_fAZI5E" },
      { id: "8", title: "Memory and Caches", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/S-HwrWx59y8" },
      { id: "9", title: "Linking", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/VfSyRGNHNBk" },
      { id: "10", title: "Processes", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/f1Hpjty3TT8" }
    ],
    assignments: [
      { id: "1", title: "Assignment 1", description: "C programming warmup", files: ["assign1.zip"] },
      { id: "2", title: "Assignment 2", description: "Implementating functions", files: ["assign2.zip"] },
      { id: "3", title: "Assignment 3", description: "Vector and hashmap", files: ["assign3.zip"] },
      { id: "4", title: "Assignment 4", description: "Heap allocator", files: ["assign4.zip"] },
      { id: "5", title: "Assignment 5", description: "Shell", files: ["assign5.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://web.stanford.edu/class/cs107/" },
      { id: "2", title: "C Programming Language", type: "Book", url: "https://en.wikipedia.org/wiki/The_C_Programming_Language" },
      { id: "3", title: "x86-64 Assembly Guide", type: "Guide", url: "https://cs.brown.edu/courses/cs033/docs/guides/x64_cheatsheet.pdf" }
    ]
  },

  // MIT 6.004: Computation Structures  
  {
    title: "Computation Structures",
    courseCode: "MIT 6.004",
    university: "MIT", 
    instructor: "Chris Terman",
    description: "Introduction to computer architecture covering digital logic, instruction set architectures, assembly language, and basic processor design.",
    category: "Systems",
    difficulty: "Intermediate",
    duration: "24 lectures", 
    rating: 46,
    featured: false,
    officialUrl: "https://6004.mit.edu/",
    videoUrl: "https://www.youtube.com/embed/9DWlqtsNGV0",
    downloadUrl: "https://6004.mit.edu/",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Basics of Information", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/9DWlqtsNGV0" },
      { id: "2", title: "The Digital Abstraction", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/JmkGhBhTMnU" },
      { id: "3", title: "CMOS Technology", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/wkgaWzPpWXU" },
      { id: "4", title: "Combinational Logic", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/0W6pF4N2je0" },
      { id: "5", title: "Sequential Logic", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/7Dp-As2wNvA" },
      { id: "6", title: "Finite State Machines", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/S4O5BUsMSoI" },
      { id: "7", title: "Performance Measures", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/f0iwdj8eKPA" },
      { id: "8", title: "Design Tradeoffs", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/t4uw9vE3gfc" },
      { id: "9", title: "Instruction Set Architectures", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/HxgomrZUgJ8" },
      { id: "10", title: "Assembly Language", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/iN0LvSN4tG0" }
    ],
    assignments: [
      { id: "1", title: "Lab 1", description: "Combinational logic", files: ["lab1.zip"] },
      { id: "2", title: "Lab 2", description: "Sequential logic", files: ["lab2.zip"] },
      { id: "3", title: "Lab 3", description: "FSMs and datapaths", files: ["lab3.zip"] },
      { id: "4", title: "Lab 4", description: "Assembly programming", files: ["lab4.zip"] },
      { id: "5", title: "Lab 5", description: "Simple processor", files: ["lab5.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://6004.mit.edu/" },
      { id: "2", title: "Computation Structures Textbook", type: "Book", url: "https://6004.mit.edu/web/spring21/resources/textbook" },
      { id: "3", title: "BSim Simulator", type: "Tool", url: "https://6004.mit.edu/web/spring21/resources/bsim" }
    ]
  },

  // MIT 6.046J: Design and Analysis of Algorithms
  {
    title: "Design and Analysis of Algorithms",
    courseCode: "MIT 6.046J",
    university: "MIT",
    instructor: "Erik Demaine, Srini Devadas, Nancy Lynch",
    description: "Advanced algorithms including divide-and-conquer, greedy algorithms, dynamic programming, network flows, and linear programming.",
    category: "Programming",
    difficulty: "Advanced",
    duration: "23 lectures",
    rating: 49,
    featured: true,
    officialUrl: "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/",
    videoUrl: "https://www.youtube.com/embed/2P-yW7LQr08",
    downloadUrl: "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/download/",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Overview, Interval Scheduling", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/2P-yW7LQr08" },
      { id: "2", title: "Divide & Conquer: Convex Hull, Median Finding", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/EzeYI7p9MjU" },
      { id: "3", title: "Divide & Conquer: FFT", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/iTMn0Kt18tg" },
      { id: "4", title: "Divide & Conquer: van Emde Boas Trees", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/hmReJCupbNU" },
      { id: "5", title: "Amortized Algorithms", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/3MpzavV3Mco" },
      { id: "6", title: "Randomized Algorithms", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/cNB2lADK3_s" },
      { id: "7", title: "Hashing: Universal & Perfect", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/z0lJ2k0sl1g" },
      { id: "8", title: "Augmentation: Range Trees", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/xVka6z1hu-I" },
      { id: "9", title: "Dynamic Programming: Advanced DP", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/Tw1k46ywN6E" },
      { id: "10", title: "Greedy Algorithms: Minimum Spanning Tree", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/tKwnms5iRBU" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 1", description: "Divide and conquer", files: ["ps1.pdf"] },
      { id: "2", title: "Problem Set 2", description: "Randomized algorithms", files: ["ps2.pdf"] },
      { id: "3", title: "Problem Set 3", description: "Dynamic programming", files: ["ps3.pdf"] },
      { id: "4", title: "Problem Set 4", description: "Network flows", files: ["ps4.pdf"] },
      { id: "5", title: "Problem Set 5", description: "Linear programming", files: ["ps5.pdf"] }
    ],
    resources: [
      { id: "1", title: "Introduction to Algorithms", type: "Book", url: "https://mitpress.mit.edu/books/introduction-algorithms-third-edition" },
      { id: "2", title: "Course Website", type: "Website", url: "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/" },
      { id: "3", title: "Lecture Notes", type: "PDF", url: "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/" }
    ]
  },

  // MIT 6.034: Artificial Intelligence
  {
    title: "Artificial Intelligence",
    courseCode: "MIT 6.034",
    university: "MIT", 
    instructor: "Patrick Winston",
    description: "Introduction to artificial intelligence including search, knowledge representation, machine learning, and natural language processing.",
    category: "AI/ML",
    difficulty: "Intermediate",
    duration: "30 lectures",
    rating: 48,
    featured: true,
    officialUrl: "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/",
    videoUrl: "https://www.youtube.com/embed/TjZBTDzGeGg",
    downloadUrl: "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/download/",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction and Scope", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/TjZBTDzGeGg" },
      { id: "2", title: "Reasoning: Goal Trees and Problem Solving", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/STjW3eH0Cik" },
      { id: "3", title: "Reasoning: Goal Trees and Rule-Based Expert Systems", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/leXa7EKUPFk" },
      { id: "4", title: "Search: Depth-First, Hill Climbing, Beam", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/j1H3jAAGlEA" },
      { id: "5", title: "Search: Optimal, Branch and Bound, A*", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/gGQ-vAmdAOI" },
      { id: "6", title: "Search: Games, Minimax, and Alpha-Beta", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/STjW3eH0Cik" },
      { id: "7", title: "Constraints: Interpreting Line Drawings", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/l-tzjenXrvI" },
      { id: "8", title: "Constraints: Search, Domain Reduction", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/d1KyYyLmGpA" },
      { id: "9", title: "Constraints: Visual Object Recognition", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/gvmfbePC2pc" },
      { id: "10", title: "Introduction to Learning, Nearest Neighbors", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/09mb78oiPkA" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 1", description: "Search algorithms", files: ["ps1.zip"] },
      { id: "2", title: "Problem Set 2", description: "Games and constraint satisfaction", files: ["ps2.zip"] },
      { id: "3", title: "Problem Set 3", description: "Machine learning", files: ["ps3.zip"] },
      { id: "4", title: "Problem Set 4", description: "Neural networks", files: ["ps4.zip"] },
      { id: "5", title: "Final Project", description: "AI system implementation", files: ["final.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/" },
      { id: "2", title: "Artificial Intelligence: A Modern Approach", type: "Book", url: "http://aima.cs.berkeley.edu/" },
      { id: "3", title: "Python AI Libraries", type: "Library", url: "https://scikit-learn.org/" }
    ]
  },

  // Stanford CS161: Design and Analysis of Algorithms
  {
    title: "Design and Analysis of Algorithms",
    courseCode: "Stanford CS161",
    university: "Stanford",
    instructor: "Tim Roughgarden",
    description: "Fundamental techniques for designing and analyzing algorithms including divide-and-conquer, graph algorithms, and dynamic programming.",
    category: "Programming",
    difficulty: "Intermediate",
    duration: "20 lectures",
    rating: 48,
    featured: true,
    officialUrl: "https://web.stanford.edu/class/cs161/",
    videoUrl: "https://www.youtube.com/embed/yRM3sc57q0c",
    downloadUrl: "https://web.stanford.edu/class/cs161/",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction and Asymptotic Analysis", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/yRM3sc57q0c" },
      { id: "2", title: "Divide and Conquer Algorithms", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/EzeYI7p9MjU" },
      { id: "3", title: "The Master Method", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/6dGWxwlgfqo" },
      { id: "4", title: "QuickSort Algorithm", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/COk73cpQbFQ" },
      { id: "5", title: "Linear-Time Selection", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/BP7GCALO2v8" },
      { id: "6", title: "Graph Primitives and Representations", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/AfSk24UTFS8" },
      { id: "7", title: "Graph Search and Connectivity", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/C_3bkJb_KpY" },
      { id: "8", title: "Dijkstra's Shortest-Path Algorithm", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/gdmfOwyQlcI" },
      { id: "9", title: "Data Structures: Heaps", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/B7hVxCmfPtM" },
      { id: "10", title: "Data Structures: Balanced Search Trees", duration: "75 minutes", videoUrl: "https://www.youtube.com/embed/FNeL18KsWPc" }
    ],
    assignments: [
      { id: "1", title: "Problem Set 1", description: "Asymptotic analysis", files: ["ps1.pdf"] },
      { id: "2", title: "Problem Set 2", description: "Divide and conquer", files: ["ps2.pdf"] },
      { id: "3", title: "Problem Set 3", description: "Graph algorithms", files: ["ps3.pdf"] },
      { id: "4", title: "Problem Set 4", description: "Dynamic programming", files: ["ps4.pdf"] },
      { id: "5", title: "Problem Set 5", description: "Advanced topics", files: ["ps5.pdf"] }
    ],
    resources: [
      { id: "1", title: "Algorithms Illuminated", type: "Book", url: "http://www.algorithmsilluminated.org/" },
      { id: "2", title: "Course Website", type: "Website", url: "https://web.stanford.edu/class/cs161/" },
      { id: "3", title: "Coursera Algorithms Course", type: "MOOC", url: "https://www.coursera.org/specializations/algorithms" }
    ]
  },

  // MIT 6.036: Introduction to Machine Learning
  {
    title: "Introduction to Machine Learning",
    courseCode: "MIT 6.036",
    university: "MIT",
    instructor: "Regina Barzilay, Tommi Jaakkola",
    description: "Foundations of machine learning including supervised learning, unsupervised learning, and reinforcement learning.",
    category: "AI/ML",
    difficulty: "Intermediate",
    duration: "25 lectures",
    rating: 47,
    featured: true,
    officialUrl: "https://introml.mit.edu/",
    videoUrl: "https://www.youtube.com/embed/h0e2HAPTGF4",
    downloadUrl: "https://introml.mit.edu/",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction to ML", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/h0e2HAPTGF4" },
      { id: "2", title: "Perceptron", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/u6btkofnRW0" },
      { id: "3", title: "Features", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/gvmfbePC2pc" },
      { id: "4", title: "Margin Maximization", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/lDwow4aOrtg" },
      { id: "5", title: "Regression", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/4b4MUYve_U8" },
      { id: "6", title: "Neural Networks", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/aircAruvnKk" },
      { id: "7", title: "Convolutional Neural Networks", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/FmpDIaiMIeA" },
      { id: "8", title: "Recurrent Neural Networks", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/6niqTuYFZLQ" },
      { id: "9", title: "Decision Trees", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/wr9gUr-eWdA" },
      { id: "10", title: "Clustering", duration: "80 minutes", videoUrl: "https://www.youtube.com/embed/_aWzGGNrcic" }
    ],
    assignments: [
      { id: "1", title: "Homework 1", description: "Perceptron and features", files: ["hw1.zip"] },
      { id: "2", title: "Homework 2", description: "Linear classification", files: ["hw2.zip"] },
      { id: "3", title: "Homework 3", description: "Neural networks", files: ["hw3.zip"] },
      { id: "4", title: "Homework 4", description: "CNNs and RNNs", files: ["hw4.zip"] },
      { id: "5", title: "Project", description: "ML project", files: ["project.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://introml.mit.edu/" },
      { id: "2", title: "Elements of Statistical Learning", type: "Book", url: "https://web.stanford.edu/~hastie/ElemStatLearn/" },
      { id: "3", title: "scikit-learn", type: "Library", url: "https://scikit-learn.org/" }
    ]
  },

  // CMU 15-251: Great Ideas in Theoretical Computer Science
  {
    title: "Great Ideas in Theoretical Computer Science",
    courseCode: "CMU 15-251",
    university: "Carnegie Mellon University",
    instructor: "Anil Ada, Ryan O'Donnell",
    description: "Mathematical foundations of computer science including proofs, logic, complexity theory, and computability.",
    category: "Mathematics",
    difficulty: "Advanced", 
    duration: "28 lectures",
    rating: 46,
    featured: false,
    officialUrl: "https://www.cs.cmu.edu/~15251/",
    videoUrl: "https://www.youtube.com/embed/L3LMbpZIKhQ",
    downloadUrl: "https://www.cs.cmu.edu/~15251/",
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Proofs and Mathematical Reasoning", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/L3LMbpZIKhQ" },
      { id: "2", title: "Sets and Functions", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/z8HKWUWS-lA" },
      { id: "3", title: "Big-O and Asymptotic Analysis", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/yRM3sc57q0c" },
      { id: "4", title: "Modular Arithmetic", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/fq6SXByItUI" },
      { id: "5", title: "Graph Theory Basics", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/h9wxtqoa1jY" },
      { id: "6", title: "Trees and Spanning Trees", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/tKwnms5iRBU" },
      { id: "7", title: "Finite Automata", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/S4O5BUsMSoI" },
      { id: "8", title: "Regular Expressions", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/528Jc3q86F8" },
      { id: "9", title: "Context-Free Grammars", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/SteZp5tXV38" },
      { id: "10", title: "Turing Machines", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/dNRDvLACg5Q" }
    ],
    assignments: [
      { id: "1", title: "Homework 1", description: "Proofs and logic", files: ["hw1.pdf"] },
      { id: "2", title: "Homework 2", description: "Number theory", files: ["hw2.pdf"] },
      { id: "3", title: "Homework 3", description: "Graph theory", files: ["hw3.pdf"] },
      { id: "4", title: "Homework 4", description: "Automata theory", files: ["hw4.pdf"] },
      { id: "5", title: "Homework 5", description: "Computability", files: ["hw5.pdf"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://www.cs.cmu.edu/~15251/" },
      { id: "2", title: "Introduction to Theoretical CS", type: "Book", url: "https://introtcs.org/" },
      { id: "3", title: "Automata Theory Resources", type: "Website", url: "https://automata.cs.cmu.edu/" }
    ]
  },

  // Stanford CS108: Object-Oriented Programming
  {
    title: "Object-Oriented Programming",
    courseCode: "Stanford CS108",
    university: "Stanford",
    instructor: "Nick Parlante",
    description: "Object-oriented programming concepts and design using Java including inheritance, polymorphism, and design patterns.",
    category: "Programming",
    difficulty: "Intermediate",
    duration: "26 lectures",
    rating: 46,
    featured: false,
    officialUrl: "https://web.stanford.edu/class/cs108/",
    videoUrl: "https://www.youtube.com/embed/nST6Lc8cLeo",
    downloadUrl: "https://web.stanford.edu/class/cs108/",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
    lectures: [
      { id: "1", title: "Introduction to OOP", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/nST6Lc8cLeo" },
      { id: "2", title: "Classes and Objects", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/H4Xq8PQ5z1E" },
      { id: "3", title: "Inheritance", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/u_y_RebDpHs" },
      { id: "4", title: "Polymorphism", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/xUNTSAdKCQo" },
      { id: "5", title: "Abstract Classes and Interfaces", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/fNYJwOBzF8Y" },
      { id: "6", title: "Exception Handling", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/1XAfapkBQjk" },
      { id: "7", title: "Collections Framework", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/2T-A_GFuoTo" },
      { id: "8", title: "Generics", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/K1iu1kXkVoA" },
      { id: "9", title: "Design Patterns", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/v9ejT8FO-7I" },
      { id: "10", title: "GUI Programming", duration: "50 minutes", videoUrl: "https://www.youtube.com/embed/5o3fMLPY7qY" }
    ],
    assignments: [
      { id: "1", title: "Assignment 1", description: "Basic OOP concepts", files: ["assign1.zip"] },
      { id: "2", title: "Assignment 2", description: "Inheritance and polymorphism", files: ["assign2.zip"] },
      { id: "3", title: "Assignment 3", description: "Collections and generics", files: ["assign3.zip"] },
      { id: "4", title: "Assignment 4", description: "Design patterns", files: ["assign4.zip"] },
      { id: "5", title: "Final Project", description: "Complete OOP application", files: ["final.zip"] }
    ],
    resources: [
      { id: "1", title: "Course Website", type: "Website", url: "https://web.stanford.edu/class/cs108/" },
      { id: "2", title: "Java Documentation", type: "Documentation", url: "https://docs.oracle.com/javase/" },
      { id: "3", title: "Design Patterns Book", type: "Book", url: "https://en.wikipedia.org/wiki/Design_Patterns" }
    ]
  }
];