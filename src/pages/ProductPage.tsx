import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ShoppingCart,
  Heart,
  Star,
  ChevronLeft,
  Check,
  Truck,
  Shield,
  RotateCcw,
  Minus,
  Plus,
} from "lucide-react";
import { useProduct, useProducts } from "../hooks/useProducts";
import { useCategories } from "../hooks/useCategories";
import { useCartStore } from "../store/useCartStore";
import { useLangStore } from "../store/useLangStore";
import Breadcrumb from "../components/layout/Breadcrumb";
import ProductGrid from "../components/product/ProductGrid";
import type { BreadcrumbItem, Category } from "../types";

export default function ProductPage() {
  const { id } = useParams();
  const { t } = useTranslation();
  const { lang } = useLangStore();
  const navigate = useNavigate();
  const addItem = useCartStore((s) => s.addItem);

  const { data: product, isLoading, isError } = useProduct(Number(id));
  const { data: allProducts = [] } = useProducts();
  const { data: categories = [] } = useCategories();

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [wished, setWished] = useState(false);
  const [added, setAdded] = useState(false);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 animate-pulse">
          <div className="aspect-square rounded-2xl bg-slate-200 dark:bg-slate-800" />
          <div className="space-y-4">
            <div className="h-6 w-1/3 bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="h-8 w-full bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="h-8 w-2/3 bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="h-12 w-1/3 bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="h-12 w-full bg-slate-200 dark:bg-slate-800 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-5xl mb-4">😕</p>
        <p className="text-xl font-semibold text-slate-700 dark:text-slate-300 mb-4">
          {t("common.error")}
        </p>
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 mx-auto text-indigo-500 hover:text-indigo-700 transition"
        >
          <ChevronLeft size={16} /> {t("common.back")}
        </button>
      </div>
    );
  }

  const title =
    lang === "tm"
      ? product.title_tm
      : lang === "ru"
        ? product.title_ru
        : product.title;

  const description =
    lang === "tm"
      ? product.description_tm
      : lang === "ru"
        ? product.description_ru
        : product.description;

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;

  const similarProducts = allProducts
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 4);

  const category: Category | undefined = categories.find(
    (c: Category) => c.id === product.categoryId,
  );
  const subcategory = category?.subcategories?.find(
    (s) => s.id === product.subcategoryId,
  );

  const breadcrumbItems: BreadcrumbItem[] = [];
  if (category) {
    breadcrumbItems.push({
      label:
        lang === "tm"
          ? category.name_tm
          : lang === "ru"
            ? category.name_ru
            : category.name,
      href: `/category/${category.slug}`,
    });
  }
  if (subcategory && category) {
    breadcrumbItems.push({
      label:
        lang === "tm"
          ? subcategory.name_tm
          : lang === "ru"
            ? subcategory.name_ru
            : subcategory.name,
      href: `/category/${category.slug}/${subcategory.slug}`,
    });
  }
  breadcrumbItems.push({ label: title });

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
      });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const images = product.images?.length ? product.images : [product.image];

  return (
    <div className="max-w-7xl mx-auto px-4 py-4 space-y-12">
      <Breadcrumb items={breadcrumbItems} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14">
        <div className="space-y-3">
          <div
            className="relative aspect-square rounded-2xl overflow-hidden
            bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700"
          >
            <img
              src={images[selectedImage]}
              alt={title}
              className="w-full h-full object-cover"
            />
            {discount && (
              <span
                className="absolute top-3 left-3 bg-indigo-600 text-white
                text-sm font-bold px-3 py-1 rounded-xl"
              >
                -{discount}%
              </span>
            )}
            {product.isNew && !discount && (
              <span
                className="absolute top-3 left-3 bg-emerald-500 text-white
                text-sm font-bold px-3 py-1 rounded-xl"
              >
                NEW
              </span>
            )}
            <button
              onClick={() => setWished(!wished)}
              className="absolute top-3 right-3 p-2.5 rounded-full
                bg-white dark:bg-slate-700 shadow-md hover:scale-110 transition"
            >
              <Heart
                size={18}
                className={
                  wished ? "fill-red-500 text-red-500" : "text-slate-400"
                }
              />
            </button>
          </div>

          {images.length > 1 && (
            <div className="flex gap-2">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition
                    ${
                      selectedImage === i
                        ? "border-indigo-500"
                        : "border-slate-200 dark:border-slate-700 hover:border-indigo-300"
                    }`}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-5">
          <Link
            to={`/category/${category?.slug}`}
            className="text-sm font-semibold text-indigo-500 uppercase tracking-wider
              hover:text-indigo-700 transition w-fit"
          >
            {product.brand}
          </Link>

          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white leading-snug">
            {title}
          </h1>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={16}
                  className={
                    star <= Math.round(product.rating)
                      ? "fill-amber-400 text-amber-400"
                      : "text-slate-200 dark:text-slate-700"
                  }
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              {product.rating}
            </span>
            <span className="text-sm text-slate-400">
              ({product.reviews.toLocaleString()} {t("product.reviews")})
            </span>
          </div>

          <div className="flex items-end gap-3">
            <span className="text-4xl font-bold text-slate-900 dark:text-white">
              ${product.price}
            </span>
            {product.oldPrice && (
              <>
                <span className="text-xl text-slate-400 line-through mb-0.5">
                  ${product.oldPrice}
                </span>
                <span className="text-sm font-bold text-emerald-500 mb-1">
                  -{discount}%{" "}
                  {lang === "tm"
                    ? "arzanladyş"
                    : lang === "ru"
                      ? "скидка"
                      : "off"}
                </span>
              </>
            )}
          </div>

          <div
            className={`flex items-center gap-2 text-sm font-medium
            ${product.inStock ? "text-emerald-600" : "text-red-500"}`}
          >
            {product.inStock ? (
              <>
                <Check size={16} /> {t("product.in_stock")}
              </>
            ) : (
              <>{t("product.out_of_stock")}</>
            )}
          </div>

          {product.inStock && (
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                {t("cart.quantity")}:
              </span>
              <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 rounded-xl p-1">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded-lg flex items-center justify-center
                    hover:bg-white dark:hover:bg-slate-700 transition"
                >
                  <Minus size={14} />
                </button>
                <span className="w-8 text-center text-sm font-bold text-slate-900 dark:text-white">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="w-8 h-8 rounded-lg flex items-center justify-center
                    hover:bg-white dark:hover:bg-slate-700 transition"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl
                font-semibold text-sm transition-all duration-200
                ${
                  added
                    ? "bg-emerald-500 text-white scale-95"
                    : product.inStock
                      ? "bg-indigo-600 hover:bg-indigo-700 text-white hover:scale-[1.02] shadow-lg shadow-indigo-200 dark:shadow-indigo-900"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed"
                }`}
            >
              {added ? (
                <>
                  <Check size={18} /> {t("product.added")}
                </>
              ) : (
                <>
                  <ShoppingCart size={18} /> {t("product.add_to_cart")}
                </>
              )}
            </button>

            <button
              onClick={() => setWished(!wished)}
              className={`p-3.5 rounded-2xl border-2 transition
                ${
                  wished
                    ? "border-red-300 bg-red-50 dark:bg-red-950"
                    : "border-slate-200 dark:border-slate-700 hover:border-red-200"
                }`}
            >
              <Heart
                size={20}
                className={
                  wished ? "fill-red-500 text-red-500" : "text-slate-400"
                }
              />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-2">
            {[
              {
                icon: <Truck size={16} />,
                text:
                  lang === "tm"
                    ? "Mugt eltip bermek"
                    : lang === "ru"
                      ? "Бесплатная доставка"
                      : "Free delivery",
              },
              {
                icon: <Shield size={16} />,
                text:
                  lang === "tm"
                    ? "2 ýyl kepillik"
                    : lang === "ru"
                      ? "2 года гарантии"
                      : "2yr warranty",
              },
              {
                icon: <RotateCcw size={16} />,
                text:
                  lang === "tm"
                    ? "30 gün yzyna"
                    : lang === "ru"
                      ? "30 дней возврат"
                      : "30d returns",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-1.5 p-3 rounded-xl
                bg-slate-50 dark:bg-slate-800 text-center"
              >
                <span className="text-indigo-500">{item.icon}</span>
                <span className="text-xs text-slate-600 dark:text-slate-400 leading-tight">
                  {item.text}
                </span>
              </div>
            ))}
          </div>

          {description && (
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
              <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                {t("product.description")}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {description}
              </p>
            </div>
          )}
        </div>
      </div>

      {similarProducts.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-5 flex items-center gap-2">
            <span className="w-1 h-6 bg-indigo-600 rounded-full inline-block" />
            {t("product.similar")}
          </h2>
          <ProductGrid products={similarProducts} skeletonCount={4} />
        </section>
      )}
    </div>
  );
}
