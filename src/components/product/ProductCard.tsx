import { Link } from "react-router-dom";
import { ShoppingCart, Star, Heart } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useCartStore } from "../../store/useCartStore";
import { useLangStore } from "../../store/useLangStore";
import type { Product } from "../../types";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { t } = useTranslation();
  const { lang } = useLangStore();
  const addItem = useCartStore((s) => s.addItem);
  const [wished, setWished] = useState(false);
  const [added, setAdded] = useState(false);

  const title =
    lang === "tm"
      ? product.title_tm
      : lang === "ru"
        ? product.title_ru
        : product.title;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;

  return (
    <Link
      to={`/product/${product.id}`}
      className="group relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-100
        dark:border-slate-800 overflow-hidden hover:shadow-xl hover:shadow-indigo-100
        dark:hover:shadow-indigo-950 hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      <div className="relative overflow-hidden bg-slate-50 dark:bg-slate-800 aspect-square">
        <img
          src={product.image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {discount && (
          <span
            className="absolute top-2 left-2 bg-indigo-600 text-white text-xs font-bold
            px-2 py-1 rounded-lg"
          >
            -{discount}%
          </span>
        )}

        {product.isNew && !discount && (
          <span
            className="absolute top-2 left-2 bg-emerald-500 text-white text-xs font-bold
            px-2 py-1 rounded-lg"
          >
            NEW
          </span>
        )}

        {!product.inStock && (
          <div className="absolute inset-0 bg-white/70 dark:bg-slate-900/70 flex items-center justify-center">
            <span className="text-sm font-semibold text-slate-500">
              {t("product.out_of_stock")}
            </span>
          </div>
        )}

        <button
          onClick={(e) => {
            e.preventDefault();
            setWished(!wished);
          }}
          className="absolute top-2 right-2 p-1.5 rounded-full bg-white dark:bg-slate-800
            shadow-md opacity-0 group-hover:opacity-100 transition-all duration-200
            hover:scale-110"
        >
          <Heart
            size={15}
            className={wished ? "fill-red-500 text-red-500" : "text-slate-400"}
          />
        </button>
      </div>

      <div className="p-3 flex flex-col flex-1 gap-1.5">
        <span className="text-xs text-indigo-500 dark:text-indigo-400 font-medium uppercase tracking-wide">
          {product.brand}
        </span>

        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 line-clamp-2 leading-snug">
          {title}
        </h3>

        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={11}
                className={
                  star <= Math.round(product.rating)
                    ? "fill-amber-400 text-amber-400"
                    : "text-slate-200 dark:text-slate-700"
                }
              />
            ))}
          </div>
          <span className="text-xs text-slate-400">
            {product.rating} ({product.reviews.toLocaleString()})
          </span>
        </div>

        <div className="flex items-center justify-between mt-auto pt-2">
          <div className="flex flex-col">
            <span className="text-base font-bold text-slate-900 dark:text-white">
              ${product.price}
            </span>
            {product.oldPrice && (
              <span className="text-xs text-slate-400 line-through">
                ${product.oldPrice}
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all
              ${
                added
                  ? "bg-emerald-500 text-white scale-95"
                  : product.inStock
                    ? "bg-indigo-600 hover:bg-indigo-700 text-white hover:scale-105"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed"
              }`}
          >
            <ShoppingCart size={13} />
            {added ? "✓" : t("product.add_to_cart")}
          </button>
        </div>
      </div>
    </Link>
  );
}
