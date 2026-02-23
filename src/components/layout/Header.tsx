import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Search,
  ShoppingCart,
  Sun,
  Moon,
  Menu,
  X,
  User,
  LogOut,
  ChevronDown,
  Globe,
} from "lucide-react";
import { useThemeStore } from "../../store/useThemeStore";
import { useAuthStore } from "../../store/useAuthStore";
import { useCartStore } from "../../store/useCartStore";
import { useLangStore } from "../../store/useLangStore";
import { useCategories } from "../../hooks/useCategories";

export default function Header() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const { isDark, toggle } = useThemeStore();
  const { user, logout } = useAuthStore();
  const totalItems = useCartStore((s) =>
    s.items.reduce((sum, i) => sum + i.quantity, 0),
  );
  const { lang, setLang } = useLangStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const { data: categories = [] } = useCategories();

  const categoryRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        categoryRef.current &&
        !categoryRef.current.contains(e.target as Node)
      )
        setCategoryOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node))
        setProfileOpen(false);
      if (langRef.current && !langRef.current.contains(e.target as Node))
        setLangOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setCategoryOpen(false);
  }, [location]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  const langs = [
    { code: "tm", label: "Türkmen", flag: "🇹🇲" },
    { code: "en", label: "English", flag: "🇬🇧" },
    { code: "ru", label: "Русский", flag: "🇷🇺" },
  ] as const;

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
        <Link
          to="/"
          className="shrink-0 flex items-center gap-2 font-bold text-xl text-indigo-600 dark:text-indigo-400"
        >
          🛒 <span>ShopZone</span>
        </Link>

        <div className="hidden md:block relative" ref={categoryRef}>
          <button
            onClick={() => setCategoryOpen(!categoryOpen)}
            className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium
              text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <Menu size={16} />
            {t("nav.categories")}
            <ChevronDown
              size={14}
              className={`transition-transform ${categoryOpen ? "rotate-180" : ""}`}
            />
          </button>

          {categoryOpen && (
            <div
              className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-slate-900
              border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl overflow-hidden"
            >
              {categories.map((cat: any) => (
                <div key={cat.id} className="group">
                  <Link
                    to={`/category/${cat.slug}`}
                    className="flex items-center gap-3 px-4 py-3 text-sm font-medium
                      text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-slate-800
                      hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                  >
                    <span className="text-lg">{cat.icon}</span>
                    {lang === "tm"
                      ? cat.name_tm
                      : lang === "ru"
                        ? cat.name_ru
                        : cat.name}
                  </Link>

                  {cat.subcategories?.map((sub: any) => (
                    <Link
                      key={sub.id}
                      to={`/category/${cat.slug}/${sub.slug}`}
                      className="flex items-center gap-3 pl-12 pr-4 py-2 text-xs
                        text-slate-500 dark:text-slate-400 hover:bg-indigo-50 dark:hover:bg-slate-800
                        hover:text-indigo-500 transition"
                    >
                      —{" "}
                      {lang === "tm"
                        ? sub.name_tm
                        : lang === "ru"
                          ? sub.name_ru
                          : sub.name}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        <form
          onSubmit={handleSearch}
          className="hidden md:flex flex-1 max-w-xl"
        >
          <div className="relative w-full">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("nav.search_placeholder")}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700
                bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100
                placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500
                focus:border-transparent transition"
            />
          </div>
        </form>

        <div className="flex items-center gap-1 ml-auto">
          <div className="relative" ref={langRef}>
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1 p-2 rounded-lg text-sm
                text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <Globe size={18} />
              <span className="hidden sm:inline uppercase text-xs font-semibold">
                {lang}
              </span>
            </button>

            {langOpen && (
              <div
                className="absolute right-0 top-full mt-2 w-40 bg-white dark:bg-slate-900
                border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl overflow-hidden"
              >
                {langs.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLang(l.code);
                      setLangOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition
                      hover:bg-indigo-50 dark:hover:bg-slate-800
                      ${lang === l.code ? "text-indigo-600 dark:text-indigo-400 font-semibold" : "text-slate-700 dark:text-slate-300"}`}
                  >
                    <span>{l.flag}</span> {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={toggle}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-400
              hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <Link
            to="/cart"
            className="relative p-2 rounded-lg text-slate-600 dark:text-slate-400
              hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <ShoppingCart size={18} />
            {totalItems > 0 && (
              <span
                className="absolute -top-1 -right-1 w-5 h-5 bg-indigo-600 text-white
                text-xs rounded-full flex items-center justify-center font-bold"
              >
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </Link>

          {user ? (
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 p-1.5 rounded-lg
                  hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-7 h-7 rounded-full object-cover ring-2 ring-indigo-500"
                />
                <span className="hidden sm:inline text-sm font-medium text-slate-700 dark:text-slate-300">
                  {user.name.split(" ")[0]}
                </span>
              </button>

              {profileOpen && (
                <div
                  className="absolute right-0 top-full mt-2 w-44 bg-white dark:bg-slate-900
                  border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl overflow-hidden"
                >
                  <Link
                    to="/profile"
                    className="flex items-center gap-3 px-4 py-3 text-sm text-slate-700
                      dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-slate-800 transition"
                  >
                    <User size={15} /> {t("nav.profile")}
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setProfileOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-500
                      hover:bg-red-50 dark:hover:bg-slate-800 transition"
                  >
                    <LogOut size={15} /> {t("nav.logout")}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium
                bg-indigo-600 hover:bg-indigo-700 text-white transition"
            >
              <User size={15} />
              <span className="hidden sm:inline">{t("nav.login")}</span>
            </Link>
          )}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-400
              hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className="md:hidden px-4 pb-3">
        <form onSubmit={handleSearch}>
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("nav.search_placeholder")}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700
                bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100
                placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>
        </form>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="px-4 py-3 space-y-1">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-2 mb-2">
              {t("nav.categories")}
            </p>
            {categories.map((cat: any) => (
              <div key={cat.id}>
                <Link
                  to={`/category/${cat.slug}`}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                    text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-slate-800 transition"
                >
                  <span>{cat.icon}</span>
                  {lang === "tm"
                    ? cat.name_tm
                    : lang === "ru"
                      ? cat.name_ru
                      : cat.name}
                </Link>
                {cat.subcategories?.map((sub: any) => (
                  <Link
                    key={sub.id}
                    to={`/category/${cat.slug}/${sub.slug}`}
                    className="flex items-center gap-3 pl-10 pr-3 py-2 text-xs
                      text-slate-500 dark:text-slate-400 hover:text-indigo-500 transition"
                  >
                    —{" "}
                    {lang === "tm"
                      ? sub.name_tm
                      : lang === "ru"
                        ? sub.name_ru
                        : sub.name}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
