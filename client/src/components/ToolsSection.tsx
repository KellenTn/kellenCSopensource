import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { Tool } from "@shared/schema";

export function ToolsSection() {
  const { data: tools, isLoading } = useQuery<Tool[]>({
    queryKey: ["/api/tools"],
  });

  if (isLoading) {
    return (
      <section className="py-16" id="tools">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Productivity Tools</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Essential tools and configurations to enhance your learning and development workflow
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="p-6 animate-pulse">
                <div className="w-12 h-12 bg-slate-200 rounded-lg mb-4"></div>
                <div className="h-6 bg-slate-200 rounded mb-2"></div>
                <div className="h-16 bg-slate-200 rounded mb-4"></div>
                <div className="h-4 bg-slate-200 rounded"></div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16" id="tools">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Productivity Tools</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Essential tools and configurations to enhance your learning and development workflow
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools?.map((tool) => (
            <Card key={tool.id} className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center mb-4">
                  <i className={`${tool.icon} text-2xl ${getIconColor(tool.icon)}`}></i>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{tool.name}</h3>
                <p className="text-slate-600 text-sm mb-4">{tool.description}</p>
                <Button 
                  variant="ghost" 
                  className="text-primary-600 hover:text-primary-700 font-medium text-sm p-0"
                  onClick={() => window.open(tool.url || 'https://github.com/yourusername/kellencs-opensource/wiki', '_blank')}
                >
                  Learn More <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function getIconColor(icon: string) {
  if (icon.includes("git")) return "text-orange-600";
  if (icon.includes("terminal")) return "text-green-600";
  if (icon.includes("docker")) return "text-blue-600";
  if (icon.includes("file-code")) return "text-red-600";
  return "text-slate-600";
}
