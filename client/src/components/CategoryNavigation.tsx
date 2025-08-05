import { Button } from "@/components/ui/button";
import { categories } from "@/data/courses";

interface CategoryNavigationProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export function CategoryNavigation({ activeCategory, onCategoryChange }: CategoryNavigationProps) {
  return (
    <section className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((category) => (
            <Button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              variant={activeCategory === category.id ? "default" : "outline"}
              className={
                activeCategory === category.id
                  ? "bg-primary-600 text-white hover:bg-primary-700"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200"
              }
            >
              {category.icon && <i className={`${category.icon} mr-2`}></i>}
              {category.name}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
