import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { SlidersHorizontal, X, ChevronDown, ChevronUp } from "lucide-react";
import { useProducts } from "../hooks/useProducts";
import { useCategories } from "../hooks/useCategories";
import { useLangStore } from "../store/useLangStore";
import ProductGrid from "../components/product/ProductGrid";
import Breadcrumb from "../components/layout/Breadcrumb";
import type { Category, Product, BreadcrumbItem } from "../types";

interface Filters {
  minPrice: number;
  maxPrice: number;
  brands: string[];
  inStockOnly: boolean;
  minRating: number;
}

const DEFAULT_FILTERS: Filters = {
  minPrice: 0,
  maxPrice: 99999,
  brands: [],
  inStockOnly: false,
  minRating: 0,
};

type SortOption = "default" | "price_asc" | "price_desc" | "rating" | "newest";

export default function CategoryPage() {
  const { slug, subslug } = useParams();
  const { t } = useTranslation();
  const { lang } = useLangStore();

  const { data: categories = [] } = useCategories();
  const { data: allProducts = [], isLoading } = useProducts();

  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [sort, setSort] = useState<SortOption>("default");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const currentCategory: Category | undefined = categories.find(
    (c: Category) => c.slug === slug,
  );

  const currentSub = currentCategory?.subcategories?.find(
    (s) => s.slug === subslug,
  );

  const categoryProducts = useMemo(() => {
    if (!currentCategory) return [];
    return allProducts.filter((p: Product) => {
      if (subslug && currentSub) {
        return p.subcategoryId === currentSub.id;
      }
      return p.categoryId === currentCategory.id;
    });
  }, [allProducts, currentCategory, currentSub, subslug]);

  const availableBrands = useMemo(() => {
    const brands = new Set(categoryProducts.map((p: Product) => p.brand));
    return Array.from(brands);
  }, [categoryProducts]);

  const filteredProducts = useMemo(() => {
    let result = [...categoryProducts];

    result = result.filter((p: Product) => {
      if (p.price < filters.minPrice || p.price > filters.maxPrice)
        return false;
      if (filters.brands.length > 0 && !filters.brands.includes(p.brand))
        return false;
      if (filters.inStockOnly && !p.inStock) return false;
      if (p.rating < filters.minRating) return false;
      return true;
    });

    switch (sort) {
      case "price_asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
    }

    return result;
  }, [categoryProducts, filters, sort]);

  const breadcrumbItems = useMemo((): BreadcrumbItem[] => {
    if (!currentCategory) return [];

    const items: BreadcrumbItem[] = [
      {
        label:
          lang === "tm"
            ? currentCategory.name_tm
            : lang === "ru"
              ? currentCategory.name_ru
              : currentCategory.name,
        href: `/category/${currentCategory.slug}`,
      },
    ];

    if (currentSub) {
      items.push({
        label:
          lang === "tm"
            ? currentSub.name_tm
            : lang === "ru"
              ? currentSub.name_ru
              : currentSub.name,
      });
    }

    return items;
  }, [currentCategory, currentSub, lang]);

  const resetFilters = () => setFilters(DEFAULT_FILTERS);
  const hasActiveFilters =
    filters.brands.length > 0 ||
    filters.inStockOnly ||
    filters.minRating > 0 ||
    filters.minPrice > 0 ||
    filters.maxPrice < 99999;

  const getCategoryName = (cat: Category) =>
    lang === "tm" ? cat.name_tm : lang === "ru" ? cat.name_ru : cat.name;

  return (
    <div className="max-w-7xl mx-auto px-4 py-4">
      <Breadcrumb items={breadcrumbItems} />

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            {currentSub
              ? lang === "tm"
                ? currentSub.name_tm
                : lang === "ru"
                  ? currentSub.name_ru
                  : currentSub.name
              : currentCategory
                ? getCategoryName(currentCategory)
                : slug}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {filteredProducts.length} {t("category.results")}
          </p>
        </div>

        <button
          onClick={() => setMobileFilterOpen(true)}
          className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-xl border
            border-slate-200 dark:border-slate-700 text-sm font-medium
            text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
        >
          <SlidersHorizontal size={15} />
          {t("category.filter")}
          {hasActiveFilters && (
            <span className="w-2 h-2 rounded-full bg-indigo-500" />
          )}
        </button>
      </div>

      {currentCategory?.subcategories &&
        currentCategory.subcategories.length > 0 && (
          <div className="flex gap-2 flex-wrap mb-6">
            <Link
              to={`/category/${slug}`}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition
              ${
                !subslug
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-slate-700"
              }`}
            >
              {t("home.all_products")}
            </Link>
            {currentCategory.subcategories.map((sub) => (
              <Link
                key={sub.id}
                to={`/category/${slug}/${sub.slug}`}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition
                ${
                  subslug === sub.slug
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-slate-700"
                }`}
              >
                {lang === "tm"
                  ? sub.name_tm
                  : lang === "ru"
                    ? sub.name_ru
                    : sub.name}
              </Link>
            ))}
          </div>
        )}

      <div className="flex gap-6">
        <aside className="hidden lg:block w-60 shrink-0 space-y-6">
          <FilterPanel
            filters={filters}
            setFilters={setFilters}
            availableBrands={availableBrands}
            hasActiveFilters={hasActiveFilters}
            resetFilters={resetFilters}
            t={t}
          />
        </aside>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-slate-500 hidden sm:block">
              {filteredProducts.length} {t("category.results")}
            </p>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="ml-auto px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700
                bg-white dark:bg-slate-900 text-sm text-slate-700 dark:text-slate-300
                focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              <option value="default">{t("category.sort")}</option>
              <option value="price_asc">{t("category.sort_price_asc")}</option>
              <option value="price_desc">
                {t("category.sort_price_desc")}
              </option>
              <option value="rating">{t("category.sort_rating")}</option>
              <option value="newest">{t("category.sort_newest")}</option>
            </select>
          </div>

          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 mb-4">
              {filters.brands.map((b) => (
                <FilterBadge
                  key={b}
                  label={b}
                  onRemove={() =>
                    setFilters((f) => ({
                      ...f,
                      brands: f.brands.filter((x) => x !== b),
                    }))
                  }
                />
              ))}
              {filters.inStockOnly && (
                <FilterBadge
                  label={t("category.in_stock_only")}
                  onRemove={() =>
                    setFilters((f) => ({ ...f, inStockOnly: false }))
                  }
                />
              )}
              {filters.minRating > 0 && (
                <FilterBadge
                  label={`★ ${filters.minRating}+`}
                  onRemove={() => setFilters((f) => ({ ...f, minRating: 0 }))}
                />
              )}
              {(filters.minPrice > 0 || filters.maxPrice < 99999) && (
                <FilterBadge
                  label={`$${filters.minPrice} – $${filters.maxPrice}`}
                  onRemove={() =>
                    setFilters((f) => ({ ...f, minPrice: 0, maxPrice: 99999 }))
                  }
                />
              )}
              <button
                onClick={resetFilters}
                className="text-xs text-red-400 hover:text-red-600 transition px-2"
              >
                {t("common.cancel")}
              </button>
            </div>
          )}

          {/* Products */}
          {!isLoading && filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400">
              <span className="text-5xl mb-4">🔍</span>
              <p className="text-lg font-medium">{t("category.no_results")}</p>
              <button
                onClick={resetFilters}
                className="mt-4 text-sm text-indigo-500 hover:text-indigo-700 transition"
              >
                {t("common.retry")}
              </button>
            </div>
          ) : (
            <ProductGrid
              products={filteredProducts}
              isLoading={isLoading}
              skeletonCount={8}
            />
          )}
        </div>
      </div>

      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div
            className="absolute right-0 top-0 h-full w-80 max-w-full bg-white
            dark:bg-slate-900 shadow-2xl overflow-y-auto p-5"
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                {t("category.filter")}
              </h3>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                <X size={18} />
              </button>
            </div>
            <FilterPanel
              filters={filters}
              setFilters={setFilters}
              availableBrands={availableBrands}
              hasActiveFilters={hasActiveFilters}
              resetFilters={resetFilters}
              t={t}
            />
            <button
              onClick={() => setMobileFilterOpen(false)}
              className="w-full mt-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold
                hover:bg-indigo-700 transition"
            >
              {filteredProducts.length} {t("category.results")} →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterPanel({
  filters,
  setFilters,
  availableBrands,
  hasActiveFilters,
  resetFilters,
  t,
}: any) {
  const [priceOpen, setPriceOpen] = useState(true);
  const [brandOpen, setBrandOpen] = useState(true);
  const [ratingOpen, setRatingOpen] = useState(true);

  return (
    <div className="space-y-5">
      {hasActiveFilters && (
        <button
          onClick={resetFilters}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-xl
            border border-red-200 dark:border-red-900 text-red-500 text-sm
            hover:bg-red-50 dark:hover:bg-red-950 transition"
        >
          <X size={14} /> Reset filters
        </button>
      )}

      <FilterSection
        title={t("category.price_range")}
        open={priceOpen}
        toggle={() => setPriceOpen(!priceOpen)}
      >
        <div className="space-y-3">
          <input
            type="range"
            min={0}
            max={2000}
            step={10}
            value={filters.maxPrice === 99999 ? 2000 : filters.maxPrice}
            onChange={(e) =>
              setFilters((f: Filters) => ({
                ...f,
                maxPrice: Number(e.target.value),
              }))
            }
            className="w-full accent-indigo-600"
          />
          <div className="flex items-center gap-2">
            <input
              type="number"
              placeholder="Min"
              value={filters.minPrice || ""}
              onChange={(e) =>
                setFilters((f: Filters) => ({
                  ...f,
                  minPrice: Number(e.target.value) || 0,
                }))
              }
              className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700
                bg-white dark:bg-slate-800 text-sm text-slate-700 dark:text-slate-300
                focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
            <span className="text-slate-400 text-sm">—</span>
            <input
              type="number"
              placeholder="Max"
              value={filters.maxPrice === 99999 ? "" : filters.maxPrice}
              onChange={(e) =>
                setFilters((f: Filters) => ({
                  ...f,
                  maxPrice: Number(e.target.value) || 99999,
                }))
              }
              className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700
                bg-white dark:bg-slate-800 text-sm text-slate-700 dark:text-slate-300
                focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>
      </FilterSection>

      <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {t("category.in_stock_only")}
        </span>
        <button
          onClick={() =>
            setFilters((f: Filters) => ({ ...f, inStockOnly: !f.inStockOnly }))
          }
          className={`w-10 h-6 rounded-full transition-colors relative
            ${filters.inStockOnly ? "bg-indigo-600" : "bg-slate-200 dark:bg-slate-700"}`}
        >
          <span
            className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all
            ${filters.inStockOnly ? "left-5" : "left-1"}`}
          />
        </button>
      </div>

      <FilterSection
        title="Rating"
        open={ratingOpen}
        toggle={() => setRatingOpen(!ratingOpen)}
      >
        <div className="space-y-1">
          {[4, 3, 2, 0].map((r) => (
            <button
              key={r}
              onClick={() =>
                setFilters((f: Filters) => ({ ...f, minRating: r }))
              }
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition
                ${
                  filters.minRating === r
                    ? "bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
            >
              <span className="text-amber-400">{"★".repeat(r || 1)}</span>
              <span>{r > 0 ? `${r}+` : "All"}</span>
            </button>
          ))}
        </div>
      </FilterSection>

      {availableBrands.length > 0 && (
        <FilterSection
          title={t("category.brands")}
          open={brandOpen}
          toggle={() => setBrandOpen(!brandOpen)}
        >
          <div className="space-y-1">
            {availableBrands.map((brand: string) => (
              <label
                key={brand}
                className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg cursor-pointer
                  hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              >
                <input
                  type="checkbox"
                  checked={filters.brands.includes(brand)}
                  onChange={() =>
                    setFilters((f: Filters) => ({
                      ...f,
                      brands: f.brands.includes(brand)
                        ? f.brands.filter((b) => b !== brand)
                        : [...f.brands, brand],
                    }))
                  }
                  className="accent-indigo-600 w-4 h-4"
                />
                <span className="text-sm text-slate-700 dark:text-slate-300">
                  {brand}
                </span>
              </label>
            ))}
          </div>
        </FilterSection>
      )}
    </div>
  );
}

function FilterSection({ title, open, toggle, children }: any) {
  return (
    <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between py-1 text-sm font-semibold
          text-slate-800 dark:text-slate-200 hover:text-indigo-600 transition"
      >
        {title}
        {open ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  );
}

function FilterBadge({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  return (
    <span
      className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium
      bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300"
    >
      {label}
      <button onClick={onRemove} className="hover:text-red-500 transition">
        <X size={11} />
      </button>
    </span>
  );
}
