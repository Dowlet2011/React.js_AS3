import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface Props {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: Props) {
  return (
    <nav className="flex items-center flex-wrap gap-1 text-sm py-3">
      <Link
        to="/"
        className="flex items-center gap-1 text-slate-400 hover:text-indigo-500 transition"
      >
        <Home size={13} />
        <span className="hidden sm:inline">Home</span>
      </Link>

      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <span key={i} className="flex items-center gap-1">
            <ChevronRight
              size={13}
              className="text-slate-300 dark:text-slate-600"
            />
            {isLast || !item.href ? (
              <span
                className={`${isLast ? "text-slate-900 dark:text-white font-medium" : "text-slate-400"}`}
              >
                {item.label}
              </span>
            ) : (
              <Link
                to={item.href}
                className="text-slate-400 hover:text-indigo-500 transition"
              >
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
