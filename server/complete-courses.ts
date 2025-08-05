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
  }
];