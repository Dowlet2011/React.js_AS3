import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Search, X, TrendingUp } from "lucide-react";
import { useSearch } from "../hooks/useSearch";
import { useCategories } from "../hooks/useCategories";
import { useLangStore } from "../store/useLangStore";
import ProductGrid from "../components/product/ProductGrid";
import Breadcrumb from "../components/layout/Breadcrumb";
import type { BreadcrumbItem } from "../types";

const POPULAR_SEARCHES = [
  { tm: "iPhone", en: "iPhone", ru: "iPhone" },
  { tm: "Noutbuk", en: "Laptop", ru: "Ноутбук" },
  { tm: "Köwüş", en: "Shoes", ru: "Обувь" },
  { tm: "Gulaklyk", en: "Headphones", ru: "Наушники" },
  { tm: "Samsung", en: "Samsung", ru: "Samsung" },
  { tm: "Nike", en: "Nike", ru: "Nike" },
];

export default function SearchPage() {
  const { t } = useTranslation();
  const { lang } = useLangStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get("q") || "";
  const [inputValue, setInputValue] = useState(query);

  const { data: results = [], isLoading, isFetching } = useSearch(query);
  const { data: categories = [] } = useCategories();

  useEffect(() => {
    setInputValue(query);
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setSearchParams({ q: inputValue.trim() });
    }
  };

  const handlePopular = (term: string) => {
    setInputValue(term);
    setSearchParams({ q: term });
  };

  const handleClear = () => {
    setInputValue("");
    setSearchParams({});
  };

  const breadcrumbItems: BreadcrumbItem[] = [
    {
      label: query
        ? `${t("search.results_for")} "${query}"`
        : t("nav.search_placeholder").replace("...", ""),
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-4 space-y-8">
      <Breadcrumb items={breadcrumbItems} />

      <div className="max-w-2xl mx-auto">
        <form onSubmit={handleSearch}>
          <div className="relative">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={t("nav.search_placeholder")}
              autoFocus
              className="w-full pl-12 pr-12 py-4 rounded-2xl border-2 border-slate-200
                dark:border-slate-700 bg-white dark:bg-slate-900
                text-slate-900 dark:text-slate-100 text-base
                placeholder:text-slate-400 focus:outline-none
                focus:border-indigo-500 dark:focus:border-indigo-500 transition
                shadow-sm"
            />
            {inputValue && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute right-14 top-1/2 -translate-y-1/2
                  text-slate-400 hover:text-slate-600 transition"
              >
                <X size={18} />
              </button>
            )}
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2
                bg-indigo-600 hover:bg-indigo-700 text-white
                px-4 py-2 rounded-xl text-sm font-semibold transition"
            >
              {isFetching ? (
                <svg
                  className="animate-spin h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8z"
                  />
                </svg>
              ) : (
                <Search size={16} />
              )}
            </button>
          </div>
        </form>
      </div>

      {!query ? (
        <div className="space-y-8">
          <div>
            <h2
              className="flex items-center gap-2 text-lg font-bold
              text-slate-900 dark:text-white mb-4"
            >
              <TrendingUp size={18} className="text-indigo-500" />
              {lang === "tm"
                ? "Meşhur gözlegler"
                : lang === "ru"
                  ? "Популярные запросы"
                  : "Popular Searches"}
            </h2>
            <div className="flex flex-wrap gap-2">
              {POPULAR_SEARCHES.map((item, i) => {
                const term =
                  lang === "tm" ? item.tm : lang === "ru" ? item.ru : item.en;
                return (
                  <button
                    key={i}
                    onClick={() => handlePopular(term)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl
                      bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300
                      text-sm font-medium hover:bg-indigo-100 dark:hover:bg-indigo-950
                      hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                  >
                    <Search size={13} className="text-slate-400" />
                    {term}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h2
              className="flex items-center gap-2 text-lg font-bold
              text-slate-900 dark:text-white mb-4"
            >
              <span className="w-1 h-5 bg-indigo-600 rounded-full inline-block" />
              {t("nav.categories")}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {categories.map((cat: any) => (
                <Link
                  key={cat.id}
                  to={`/category/${cat.slug}`}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl
                    bg-white dark:bg-slate-900 border border-slate-100
                    dark:border-slate-800 hover:border-indigo-300
                    dark:hover:border-indigo-700 hover:shadow-md transition"
                >
                  <span className="text-2xl">{cat.icon}</span>
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    {lang === "tm"
                      ? cat.name_tm
                      : lang === "ru"
                        ? cat.name_ru
                        : cat.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {!isLoading && (
            <div className="flex items-center justify-between">
              <p className="text-slate-600 dark:text-slate-400">
                {results.length > 0 ? (
                  <>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {results.length}
                    </span>{" "}
                    {t("category.results")} —{" "}
                    <span className="text-indigo-500 font-medium">
                      "{query}"
                    </span>
                  </>
                ) : (
                  <>
                    {t("search.no_results")}{" "}
                    <span className="font-semibold">"{query}"</span>
                  </>
                )}
              </p>

              <button
                onClick={handleClear}
                className="flex items-center gap-1.5 text-sm text-slate-400
                  hover:text-slate-600 transition"
              >
                <X size={14} /> Clear
              </button>
            </div>
          )}

          {!isLoading && results.length > 0 && (
            <ProductGrid products={results} isLoading={false} />
          )}

          {!isLoading && results.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div
                className="w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-800
                flex items-center justify-center mb-4 text-4xl"
              >
                🔍
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {t("search.no_results")} "{query}"
              </h3>
              <p className="text-slate-500 mb-6 max-w-sm">
                {t("search.try_again")}
              </p>

              <div className="flex flex-wrap gap-2 justify-center">
                {POPULAR_SEARCHES.slice(0, 4).map((item, i) => {
                  const term =
                    lang === "tm" ? item.tm : lang === "ru" ? item.ru : item.en;
                  return (
                    <button
                      key={i}
                      onClick={() => handlePopular(term)}
                      className="px-4 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950
                        text-indigo-600 dark:text-indigo-400 text-sm
                        font-medium hover:bg-indigo-100 transition"
                    >
                      {term}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {isLoading && (
            <ProductGrid products={[]} isLoading={true} skeletonCount={8} />
          )}
        </div>
      )}
    </div>
  );
}
