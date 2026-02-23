import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ShoppingBag,
  Mail,
  Phone,
  MapPin,
  Instagram,
  Youtube,
  Send,
} from "lucide-react";
import { useCategories } from "../../hooks/useCategories";
import { useLangStore } from "../../store/useLangStore";

export default function Footer() {
  const { t } = useTranslation();
  const { lang } = useLangStore();
  const { data: categories = [] } = useCategories();

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-400 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link
              to="/"
              className="flex items-center gap-2 text-xl font-bold text-white"
            >
              <ShoppingBag size={24} className="text-indigo-400" />
              ShopZone
            </Link>
            <p className="text-sm leading-relaxed">
              {lang === "tm"
                ? "Iň gowy harytlary iň amatly bahada dünýäniň islendik ýerinden tapyň."
                : lang === "ru"
                  ? "Найдите лучшие товары по лучшим ценам из любой точки мира."
                  : "Find the best products at the best prices from anywhere in the world."}
            </p>

            <div className="flex gap-3 pt-1">
              {[
                {
                  icon: <Instagram size={18} />,
                  href: "#",
                  label: "Instagram",
                },
                { icon: <Youtube size={18} />, href: "#", label: "YouTube" },
                { icon: <Send size={18} />, href: "#", label: "Telegram" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-indigo-600
                  flex items-center justify-center text-slate-400
                 hover:text-white transition"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider">
              {t("nav.categories")}
            </h3>
            <ul className="space-y-2.5">
              {categories.slice(0, 5).map((cat: any) => (
                <li key={cat.id}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="flex items-center gap-2 text-sm hover:text-indigo-400 transition"
                  >
                    <span>{cat.icon}</span>
                    {lang === "tm"
                      ? cat.name_tm
                      : lang === "ru"
                        ? cat.name_ru
                        : cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider">
              {lang === "tm" ? "Kömek" : lang === "ru" ? "Помощь" : "Help"}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                {
                  tm: "Baş sahypa",
                  en: "Home",
                  ru: "Главная",
                  href: "/",
                },
                {
                  tm: "Gözleg",
                  en: "Search",
                  ru: "Поиск",
                  href: "/search",
                },
                {
                  tm: "Sebet",
                  en: "Cart",
                  ru: "Корзина",
                  href: "/cart",
                },
                {
                  tm: "Profil",
                  en: "Profile",
                  ru: "Профиль",
                  href: "/profile",
                },
                {
                  tm: "Giriş",
                  en: "Login",
                  ru: "Войти",
                  href: "/login",
                },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="hover:text-indigo-400 transition"
                  >
                    {lang === "tm"
                      ? item.tm
                      : lang === "ru"
                        ? item.ru
                        : item.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider">
              {lang === "tm"
                ? "Habarlaşmak"
                : lang === "ru"
                  ? "Контакты"
                  : "Contact"}
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-indigo-400 mt-0.5 shrink-0" />
                <span>Aşgabat, Türkmenistan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-indigo-400 shrink-0" />
                <a
                  href="tel:+99312123456"
                  className="hover:text-indigo-400 transition"
                >
                  +993 12 12-34-56
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-indigo-400 shrink-0" />
                <a
                  href="mailto:info@shopzone.tm"
                  className="hover:text-indigo-400 transition"
                >
                  info@shopzone.tm
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <p className="text-xs text-slate-500 mb-2">
                {lang === "tm"
                  ? "Täzeliklere agza bol:"
                  : lang === "ru"
                    ? "Подписаться на новости:"
                    : "Subscribe to newsletter:"}
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder={
                    lang === "tm"
                      ? "E-poçtaňyz"
                      : lang === "ru"
                        ? "Ваш email"
                        : "Your email"
                  }
                  className="flex-1 px-3 py-2 rounded-xl bg-slate-800 border
                    border-slate-700 text-sm text-white placeholder:text-slate-500
                    focus:outline-none focus:border-indigo-500 transition min-w-0"
                />
                <button
                  className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700
                    text-white transition shrink-0"
                >
                  <Send size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div
          className="max-w-7xl mx-auto px-4 py-5
          flex flex-col sm:flex-row items-center justify-between gap-3"
        >
          <p className="text-xs text-slate-500">
            © {currentYear} ShopZone.{" "}
            {lang === "tm"
              ? "Ähli hukuklar goragly."
              : lang === "ru"
                ? "Все права защищены."
                : "All rights reserved."}
          </p>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            {[
              {
                tm: "Gizlinlik syýasaty",
                en: "Privacy Policy",
                ru: "Политика конфиденциальности",
              },
              {
                tm: "Şertler",
                en: "Terms of Service",
                ru: "Условия использования",
              },
              { tm: "Cookies", en: "Cookies", ru: "Cookies" },
            ].map((item, i) => (
              <a key={i} href="#" className="hover:text-indigo-400 transition">
                {lang === "tm" ? item.tm : lang === "ru" ? item.ru : item.en}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
