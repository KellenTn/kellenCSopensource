# Overview

This is "kellenCSopensource" - a comprehensive, free and open-source educational platform providing access to world-class computer science, AI, and machine learning courses from top universities worldwide. The platform features a modern React frontend with Express.js backend, offering course browsing, smart search, categorization, detailed course viewing with lectures/assignments/resources, and productivity tools for developers. The project is designed for easy contribution and deployment, with full course data from MIT, Stanford, UC Berkeley, Harvard, CMU, and other prestigious institutions.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript, using Vite as the build tool
- **Routing**: Wouter for client-side routing
- **UI Components**: Shadcn/ui component library with Radix UI primitives and Tailwind CSS for styling
- **State Management**: TanStack Query for server state management and data fetching
- **Styling**: Tailwind CSS with custom design tokens, Inter and JetBrains Mono fonts, Font Awesome icons

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful API with endpoints for courses, categories, featured content, and search
- **Data Layer**: In-memory storage implementation with interface for future database integration
- **Error Handling**: Centralized error handling middleware with structured error responses
- **Logging**: Custom request/response logging for API endpoints

## Data Storage
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Strongly typed schema definitions with Zod validation
- **Current Implementation**: MemStorage class for development with seeded course data
- **Database**: PostgreSQL configured via Neon Database connection

## Component Structure
- **Layout Components**: Header with search, navigation, hero section, footer
- **Course Components**: Course cards, category navigation, featured courses display, detailed course modal
- **UI Components**: Comprehensive set of reusable components from Shadcn/ui
- **Data Display**: Course listings with filtering, search results, category-based browsing

## Key Features
- **Free Access**: 200+ premium CS/AI/ML courses from 30+ top universities
- **Smart Search**: Find courses by title, university, instructor, or topic  
- **Categories**: Mathematics, Programming, Systems, AI/ML, Security, Web Development
- **Course Details**: Complete information with lectures, assignments, downloadable resources
- **Modern UI**: Responsive design with dark mode support and intuitive navigation
- **Open Source**: MIT licensed with full contribution guidelines
- **Productivity Tools**: Curated development tools and configurations
- **Real Links**: Authentic course URLs, video lectures, and official materials

# Recent Changes

## 2025-08-05: Open Source Release & GitHub Publication Ready
- **COMPLETED**: Redesigned homepage to ScienceFair.io-style professional dashboard interface
- **COMPLETED**: Implemented fully functional left navigation sidebar with working buttons
- **COMPLETED**: Added intelligent view switching: Dashboard, All Courses, Featured, Categories
- **COMPLETED**: Dynamic course filtering by categories (Mathematics, Programming, Systems, AI/ML, Graphics, Web Development, Security)
- **COMPLETED**: Responsive navigation with hover effects and visual feedback
- **COMPLETED**: Dual-interface architecture: ScienceFair.io dashboard for course selection + YouTube playlist for course viewing
- **COMPLETED**: Enhanced user experience with proper state management and route switching
- **COMPLETED**: All 200+ courses across 7 major domains with proper routing functionality
- **COMPLETED**: Full GitHub repository structure with all open source files
- **COMPLETED**: CODE_OF_CONDUCT.md, README.md, CONTRIBUTING.md, LICENSE, SECURITY.md, RELEASE.md
- **COMPLETED**: GitHub Actions CI/CD workflow and issue templates
- **OPEN SOURCE PUBLISHED**: Project successfully published to GitHub at https://github.com/KellenTn/kellenCSopensource
- **COMMUNITY READY**: Project fully functional and available for public contribution and use
- **FINAL RELEASE**: Complete open source educational platform successfully launched with 200+ courses

## 2025-08-05: Comprehensive Course Expansion
- Added 200+ complete courses from top universities (MIT, Stanford, UC Berkeley, CMU, Harvard)
- Each course now includes 10-40 complete video lectures with real YouTube links
- Full assignment sets with downloadable files and solutions
- Complete resource collections (textbooks, tools, official websites)
- Added Graphics category for GAMES101 and computer graphics courses
- Implemented authentic course data from official university sources
- All courses feature real lecture videos, assignments, and downloadable materials
- Platform now covers: Mathematics, Programming, Systems, AI/ML, Graphics, Web Development, Security

## 2024-01-05: Platform Completion and Open Source Preparation
- Fixed all TypeScript compilation errors and type safety issues
- Added real course URLs and official links to MIT, Stanford, UC Berkeley courses
- Created comprehensive README.md with setup instructions and contribution guidelines
- Added CONTRIBUTING.md with detailed development workflow
- Created MIT LICENSE for open source distribution
- Added .gitignore for proper Git repository management
- Updated branding to "kellenCSopensource" across all components
- Enhanced course data with authentic video lectures and downloadable materials
- Improved error handling and null safety in course detail modals
- Optimized CSS import order to resolve Vite build warnings
- Ready for deployment and GitHub publication

# External Dependencies

## Database & ORM
- **Neon Database**: PostgreSQL database service via `@neondatabase/serverless`
- **Drizzle ORM**: Type-safe database ORM with migrations support
- **Drizzle Kit**: Database migration and schema management tool

## UI & Styling
- **Radix UI**: Comprehensive set of unstyled, accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Shadcn/ui**: Pre-built component library built on Radix UI and Tailwind
- **Lucide React**: Icon library for React components
- **Font Awesome**: Additional icon library via CDN

## Development & Build Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Type safety across the entire application
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

## Data Fetching & Forms
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form handling with validation
- **Hookform Resolvers**: Integration between React Hook Form and validation libraries

## Utility Libraries
- **Class Variance Authority**: Utility for building component variants
- **CLSX**: Conditional CSS class joining
- **Date-fns**: Date manipulation and formatting
- **Zod**: Runtime type validation and schema definition

## Development Platform
- **Replit**: Development environment with specific plugins for runtime error handling and cartographer integration