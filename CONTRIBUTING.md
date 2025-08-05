# Contributing to KellenCS Open Sources

Thank you for your interest in contributing to KellenCS Open Sources! This guide will help you get started.

## 🎯 How to Contribute

### 1. Adding New Courses

We're always looking to expand our course collection. Here's how to add new courses:

**Course Requirements:**
- Must be from a recognized university or institution
- Should be freely available or have open access
- Include complete course information (title, instructor, description)
- Have available lectures, assignments, or materials

**Steps to Add a Course:**
1. Fork the repository
2. Navigate to `server/storage.ts`
3. Add your course data to the `coursesData` array:

```typescript
{
  title: "Course Title",
  courseCode: "UNIV123",
  university: "University Name",
  instructor: "Professor Name",
  description: "Detailed course description...",
  category: "Programming", // Mathematics, Programming, Systems, AI/ML, etc.
  difficulty: "Intermediate", // Beginner, Intermediate, Advanced
  duration: "24 lectures",
  rating: 48, // Out of 50
  featured: false, // true for featured courses
  imageUrl: "https://...", // Course thumbnail
  videoUrl: "https://...", // Link to video lectures
  officialUrl: "https://...", // Official course page
  lectures: [
    {
      id: "1",
      title: "Lecture 1: Introduction", 
      duration: "50 minutes",
      videoUrl: "https://...",
      slides: "https://..."
    }
  ],
  assignments: [
    {
      id: "1",
      title: "Assignment 1",
      description: "Problem set description...",
      dueDate: "Week 2",
      files: ["assignment1.pdf"]
    }
  ],
  resources: [
    {
      id: "1",
      title: "Course Textbook",
      type: "PDF",
      url: "https://..."
    }
  ]
}
```

4. Submit a pull request with clear description

### 2. Adding Features

**Feature Ideas:**
- User authentication and bookmarks
- Course progress tracking
- Video player improvements
- Mobile app development
- API enhancements
- Search improvements

**Development Process:**
1. Check [existing issues](https://github.com/yourusername/kellencs-opensource/issues) or create a new one
2. Fork the repository
3. Create a feature branch: `git checkout -b feature/your-feature-name`
4. Make your changes following our code standards
5. Test thoroughly
6. Submit a pull request

### 3. Bug Fixes

Found a bug? Help us fix it:
1. Create an issue describing the bug with steps to reproduce
2. Fork and create a bug fix branch: `git checkout -b fix/bug-description`
3. Fix the issue
4. Add tests to prevent regression
5. Submit a pull request

### 4. Documentation

Help improve our documentation:
- Fix typos or unclear instructions
- Add examples and tutorials
- Improve API documentation
- Translate content to other languages

## 🔧 Development Setup

1. **Prerequisites**
   - Node.js 18+
   - npm or yarn
   - Git

2. **Local Development**
   ```bash
   # Clone your fork
   git clone https://github.com/yourusername/kellencs-opensource.git
   cd kellencs-opensource
   
   # Install dependencies
   npm install
   
   # Start development server
   npm run dev
   ```

3. **Project Structure**
   ```
   ├── client/         # React frontend
   ├── server/         # Express backend  
   ├── shared/         # Shared TypeScript types
   ├── components.json # UI component config
   └── package.json    # Dependencies
   ```

## 📝 Code Standards

### TypeScript
- Use strict TypeScript configuration
- Define proper types for all data
- Avoid `any` types
- Use shared schemas from `shared/schema.ts`

### React Components
- Use functional components with hooks
- Follow naming conventions: `PascalCase` for components
- Use TypeScript interfaces for props
- Keep components focused and reusable

### Styling
- Use Tailwind CSS utility classes
- Follow the existing design system
- Use Shadcn/ui components when possible
- Ensure responsive design

### API Design
- Follow RESTful conventions
- Use proper HTTP status codes
- Include error handling
- Validate input data with Zod schemas

### Git Workflow
- Use descriptive commit messages
- Keep commits focused and atomic
- Rebase feature branches before merging
- Use conventional commit format:
  ```
  feat: add course search functionality
  fix: resolve mobile navigation issue
  docs: update installation instructions
  ```

## 🧪 Testing

- Test your changes thoroughly
- Ensure responsive design works
- Verify API endpoints function correctly
- Check TypeScript compilation
- Test in different browsers

## 📋 Pull Request Guidelines

### Before Submitting
- [ ] Code follows project standards
- [ ] All tests pass
- [ ] Documentation updated if needed
- [ ] No TypeScript errors
- [ ] Responsive design verified

### PR Description Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Manual testing completed
- [ ] New tests added (if applicable)

## Screenshots (if applicable)
Include screenshots for UI changes
```

## 🤔 Questions?

- Create an [issue](https://github.com/yourusername/kellencs-opensource/issues)
- Check existing documentation
- Look at similar implementations in the codebase

## 🙏 Recognition

Contributors will be:
- Listed in our contributors section
- Mentioned in release notes for significant contributions
- Given credit for courses and features they add

Thank you for helping make education more accessible! 🚀