# Overview

This is a full-stack web application called "KellenCS Open Sources" - an educational platform that provides free access to computer science courses, assignments, and productivity tools from top universities. The application is built as a monorepo with Express.js backend and React frontend, featuring course browsing, searching, categorization, and detailed course viewing capabilities.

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
- Course browsing and search functionality
- Category-based course organization (Mathematics, Programming, AI/ML, etc.)
- Featured course highlighting
- Detailed course modals with lectures, assignments, and resources
- Responsive design with mobile-first approach
- Tools and productivity resources section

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