# KellenCS Open Sources

🎓 A free, open-source platform providing access to world-class computer science, AI, and ML courses from top universities.

## ✨ Features

- **🆓 Free Access**: Watch 200+ premium CS/AI/ML courses from MIT, Stanford, UC Berkeley, CMU, Harvard
- **🎛️ ScienceFair.io Dashboard**: Professional dashboard interface for course browsing and selection
- **🎥 YouTube Playlist View**: Seamless video learning experience with continuous playback
- **🔍 Smart Search**: Find courses by title, university, instructor, or topic with real-time filtering
- **📋 Categories**: Browse by Mathematics (11), Programming (32), Systems (17), AI/ML (19), Graphics (3), Web Development (1), Security (1)
- **📺 Complete Course Data**: Real video lectures, assignments, downloadable resources from official sources
- **🌐 Multilingual Support**: 35+ languages with professional terminology translation
- **📱 Responsive Design**: Optimized for desktop, tablet, and mobile devices

## 🚀 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** + **Shadcn/ui** for modern styling
- **TanStack Query** for data fetching and caching
- **Wouter** for lightweight routing

### Backend  
- **Express.js** with TypeScript
- **Drizzle ORM** for database operations
- **PostgreSQL** (via Neon Database)
- **RESTful API** design

### Infrastructure
- **Replit** for development and deployment
- **Modular architecture** for easy contribution
- **In-memory storage** with database-ready interface

## 📚 Course Collection

Our platform includes courses from:

- **MIT**: Linear Algebra, Calculus, Algorithms, Operating Systems
- **Stanford**: Machine Learning, CNN for Vision, C++ Programming, Convex Optimization  
- **UC Berkeley**: Data Structures, Discrete Math, Operating Systems, Deep RL
- **Harvard**: CS50 Introduction to Computer Science
- **CMU**: Large Language Models, Database Systems
- **KAIST**: Programming Principles in Rust

### Categories
- 🧮 **Mathematics**: Calculus, Linear Algebra, Discrete Math, Optimization
- 💻 **Programming**: Python, C/C++, Java, Rust, Functional Programming
- ⚙️ **Systems**: Algorithms, Data Structures, Operating Systems, Computer Architecture
- 🤖 **AI/ML**: Machine Learning, Deep Learning, Computer Vision, NLP, Reinforcement Learning
- 🔒 **Security**: Computer Security, Cryptography, Systems Security
- 🌐 **Web Development**: Full-stack development, modern frameworks

## 🛠️ Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/kellencs-opensource.git
   cd kellencs-opensource
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:5000
   - API: http://localhost:5000/api

## 📁 Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── pages/          # Page components
│   │   ├── lib/            # Utilities and configs
│   │   └── hooks/          # Custom React hooks
├── server/                 # Express backend
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API routes
│   ├── storage.ts         # Data layer
│   └── vite.ts            # Vite integration
├── shared/                 # Shared types and schemas
│   └── schema.ts          # Database schema and types
└── README.md
```

## 🤝 Contributing

We welcome contributions! Here's how you can help:

### Adding New Courses
1. Fork the repository
2. Add course data to `server/storage.ts`
3. Include: title, university, instructor, description, category, difficulty
4. Add lecture details, assignments, and resources if available
5. Submit a pull request

### Adding Features
1. Check existing issues or create a new one
2. Fork and create a feature branch
3. Make your changes following the code style
4. Add tests if applicable
5. Submit a pull request with clear description

### Code Style
- Use TypeScript for type safety
- Follow React best practices
- Use Tailwind CSS for styling
- Write clear, documented code
- Test your changes before submitting

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🌟 Acknowledgments

- Course content belongs to respective universities and instructors
- Built with modern web technologies and best practices
- Inspired by the democratization of education movement
- Thanks to all contributors making education accessible

## 📞 Support

- Create an [issue](https://github.com/yourusername/kellencs-opensource/issues) for bug reports
- Join our community discussions
- Star the repository if you find it useful!

---

**Making world-class computer science education accessible to everyone** 🚀