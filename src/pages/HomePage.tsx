import { Link } from "react-router-dom";
import { ArrowRight, Zap, TrendingUp, Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { useTranslation } from "react-i18next";
import {
  useFeaturedProducts,
  useNewProducts,
  useProducts,
} from "../hooks/useProducts";
import { useBanners } from "../hooks/useBanners";
import { useCategories } from "../hooks/useCategories";
import { useLangStore } from "../store/useLangStore";
import ProductGrid from "../components/product/ProductGrid";

export default function HomePage() {
  const { t } = useTranslation();
  const { lang } = useLangStore();

  const { data: banners = [], isLoading: bannersLoading } = useBanners();
  const { data: featured = [], isLoading: featuredLoading } =
    useFeaturedProducts();
  const { data: newProducts = [], isLoading: newLoading } = useNewProducts();
  const { data: allProducts = [], isLoading: allLoading } = useProducts();
  const { data: categories = [] } = useCategories();

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-12">
      <section>
        {bannersLoading ? (
          <div className="w-full h-64 md:h-80 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
        ) : (
          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop
            className="rounded-2xl overflow-hidden"
          >
            {banners.map((banner: any) => (
              <SwiperSlide key={banner.id}>
                <Link to={banner.link}>
                  <div
                    className="relative w-full h-64 md:h-80 flex items-center overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, #6366f1, #8b5cf6)`,
                    }}
                  >
                    <div className="absolute inset-0 opacity-10">
                      {[...Array(20)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute rounded-full bg-white"
                          style={{
                            width: Math.random() * 100 + 20,
                            height: Math.random() * 100 + 20,
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            opacity: Math.random() * 0.5,
                          }}
                        />
                      ))}
                    </div>

                    <div className="relative z-10 px-8 md:px-16 text-white">
                      <p className="text-indigo-200 text-sm font-medium mb-2 uppercase tracking-widest">
                        ShopZone
                      </p>
                      <h2 className="text-3xl md:text-5xl font-bold mb-3 leading-tight">
                        {lang === "tm"
                          ? banner.title_tm
                          : lang === "ru"
                            ? banner.title_ru
                            : banner.title}
                      </h2>
                      <p className="text-indigo-100 text-lg mb-6">
                        {lang === "tm"
                          ? banner.subtitle_tm
                          : lang === "ru"
                            ? banner.subtitle_ru
                            : banner.subtitle}
                      </p>
                      <span
                        className="inline-flex items-center gap-2 bg-white text-indigo-600
                        px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-indigo-50 transition"
                      >
                        {t("home.view_all")} <ArrowRight size={16} />
                      </span>
                    </div>

                    <div
                      className="absolute right-8 md:right-16 top-1/2 -translate-y-1/2
                      w-32 h-32 md:w-48 md:h-48 rounded-full bg-white/10 backdrop-blur-sm
                      flex items-center justify-center text-6xl md:text-8xl"
                    >
                      🛍️
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </section>

      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-1 h-6 bg-indigo-600 rounded-full inline-block" />
            {t("nav.categories")}
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {categories.map((cat: any) => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className="group flex flex-col items-center gap-3 p-5 rounded-2xl
                bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800
                hover:border-indigo-300 dark:hover:border-indigo-700
                hover:shadow-lg hover:shadow-indigo-100 dark:hover:shadow-indigo-950
                hover:-translate-y-1 transition-all duration-300"
            >
              <span className="text-4xl group-hover:scale-110 transition-transform duration-300">
                {cat.icon}
              </span>
              <span
                className="text-sm font-semibold text-slate-700 dark:text-slate-300
                group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition text-center"
              >
                {lang === "tm"
                  ? cat.name_tm
                  : lang === "ru"
                    ? cat.name_ru
                    : cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <SectionHeader
          icon={<Star size={18} className="text-amber-400 fill-amber-400" />}
          title={t("home.featured")}
          link="/category/electronics"
          linkLabel={t("home.view_all")}
        />
        <ProductGrid
          products={featured}
          isLoading={featuredLoading}
          skeletonCount={4}
        />
      </section>

      <section>
        <div
          className="rounded-2xl overflow-hidden bg-linear-to-r from-violet-600 to-indigo-600 p-8 md:p-12
          flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="text-white text-center md:text-left">
            <p className="text-violet-200 text-sm font-medium mb-1 uppercase tracking-widest">
              Limited Time
            </p>
            <h3 className="text-2xl md:text-4xl font-bold mb-2">
              {lang === "tm"
                ? "Ýörite Teklip!"
                : lang === "ru"
                  ? "Специальное предложение!"
                  : "Special Offer!"}
            </h3>
            <p className="text-violet-100 text-lg">
              {lang === "tm"
                ? "Ähli elektronikada 20% arzanladyş"
                : lang === "ru"
                  ? "20% скидка на всю электронику"
                  : "20% off on all electronics"}
            </p>
          </div>
          <Link
            to="/category/electronics"
            className="shrink-0 bg-white text-indigo-600 font-bold px-8 py-3
              rounded-xl hover:bg-indigo-50 transition text-sm flex items-center gap-2"
          >
            {t("home.view_all")} <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section>
        <SectionHeader
          icon={<Zap size={18} className="text-indigo-500" />}
          title={t("home.new_arrivals")}
          link="/category/electronics"
          linkLabel={t("home.view_all")}
        />
        <ProductGrid
          products={newProducts}
          isLoading={newLoading}
          skeletonCount={4}
        />
      </section>

      <section>
        <SectionHeader
          icon={<TrendingUp size={18} className="text-emerald-500" />}
          title={t("home.all_products")}
          link="/category/electronics"
          linkLabel={t("home.view_all")}
        />
        <ProductGrid
          products={allProducts}
          isLoading={allLoading}
          skeletonCount={8}
        />
      </section>
    </div>
  );
}

function SectionHeader({
  icon,
  title,
  link,
  linkLabel,
}: {
  icon: React.ReactNode;
  title: string;
  link: string;
  linkLabel: string;
}) {
  return (
    <div className="flex items-center justify-between mb-5">
      <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
        <span className="w-1 h-6 bg-indigo-600 rounded-full inline-block" />
        {icon}
        {title}
      </h2>
      <Link
        to={link}
        className="flex items-center gap-1 text-sm text-indigo-500 hover:text-indigo-700
          dark:hover:text-indigo-300 font-medium transition"
      >
        {linkLabel} <ArrowRight size={14} />
      </Link>
    </div>
  );
}
