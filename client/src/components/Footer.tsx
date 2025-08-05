import { Github, Twitter, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">
              <i className="fas fa-graduation-cap mr-2"></i>
              KellenCS Open Sources
            </h3>
            <p className="text-slate-300 mb-6 max-w-md">
              Democratizing access to world-class computer science education. 
              All courses, assignments, and resources available for free.
            </p>
            <div className="flex space-x-4">
              <button onClick={() => window.open('https://github.com/yourusername/kellencs-opensource', '_blank')} className="text-slate-400 hover:text-white transition-colors">
                <Github className="h-5 w-5" />
              </button>
              <button onClick={() => window.open('https://twitter.com/kellenos', '_blank')} className="text-slate-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </button>
              <button onClick={() => window.open('https://discord.gg/kellenos', '_blank')} className="text-slate-400 hover:text-white transition-colors">
                <MessageCircle className="h-5 w-5" />
              </button>
              <button onClick={() => window.open('https://reddit.com/r/kellenos', '_blank')} className="text-slate-400 hover:text-white transition-colors">
                <i className="fab fa-reddit text-xl"></i>
              </button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Courses</h4>
            <ul className="space-y-2 text-slate-300">
              <li><button onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer">Mathematics</button></li>
              <li><button onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer">Programming</button></li>
              <li><button onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer">Systems</button></li>
              <li><button onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer">AI/ML</button></li>
              <li><button onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer">Security</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-slate-300">
              <li><button onClick={() => document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer">Learning Paths</button></li>
              <li><button onClick={() => document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer">Tools & Setup</button></li>
              <li><button onClick={() => window.open('https://github.com/yourusername/kellencs-opensource/discussions', '_blank')} className="hover:text-white transition-colors cursor-pointer">Community</button></li>
              <li><button onClick={() => window.open('https://github.com/yourusername/kellencs-opensource/blob/main/CONTRIBUTING.md', '_blank')} className="hover:text-white transition-colors cursor-pointer">Contributing</button></li>
              <li><button onClick={() => window.open('https://github.com/yourusername/kellencs-opensource/wiki', '_blank')} className="hover:text-white transition-colors cursor-pointer">API Docs</button></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm">
            © 2024 KellenCS Open Sources. Open-source educational platform.
          </p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0 text-sm text-slate-400">
            <button onClick={() => window.open('https://github.com/yourusername/kellencs-opensource/blob/main/PRIVACY.md', '_blank')} className="hover:text-white transition-colors">Privacy Policy</button>
            <button onClick={() => window.open('https://github.com/yourusername/kellencs-opensource/blob/main/TERMS.md', '_blank')} className="hover:text-white transition-colors">Terms of Service</button>
            <button onClick={() => window.open('https://github.com/yourusername/kellencs-opensource/blob/main/LICENSE', '_blank')} className="hover:text-white transition-colors">MIT License</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
