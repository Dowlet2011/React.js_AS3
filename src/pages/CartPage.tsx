import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  ShoppingBag,
  Tag,
} from "lucide-react";
import { useCartStore } from "../store/useCartStore";
import { useAuthStore } from "../store/useAuthStore";
import Breadcrumb from "../components/layout/Breadcrumb";
import type { BreadcrumbItem } from "../types";

export default function CartPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const {
    items,
    removeItem,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  } = useCartStore();

  const breadcrumbItems: BreadcrumbItem[] = [{ label: t("cart.title") }];

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Breadcrumb items={breadcrumbItems} />
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div
            className="w-24 h-24 rounded-full bg-indigo-50 dark:bg-indigo-950
            flex items-center justify-center mb-6"
          >
            <ShoppingCart size={36} className="text-indigo-400" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            {t("cart.empty")}
          </h2>
          <p className="text-slate-500 mb-8 max-w-sm">{t("cart.empty_sub")}</p>
          <Link
            to="/"
            className="flex items-center gap-2 px-6 py-3 rounded-2xl
              bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition
              shadow-lg shadow-indigo-200 dark:shadow-indigo-900"
          >
            <ShoppingBag size={18} />
            {t("cart.shop_now")}
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = totalPrice();
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.05;
  const total = subtotal + shipping + tax;

  const handleCheckout = () => {
    if (!user) {
      navigate("/login", { state: { from: { pathname: "/cart" } } });
      return;
    }
    alert(
      `✅ ${user.name}, sargydyňyz kabul edildi!\nJemi: $${total.toFixed(2)}`,
    );
    clearCart();
    navigate("/");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4">
      <Breadcrumb items={breadcrumbItems} />

      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <ShoppingCart size={24} className="text-indigo-500" />
          {t("cart.title")}
          <span className="text-base font-normal text-slate-400">
            ({totalItems()} {t("category.results")})
          </span>
        </h1>
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-sm text-slate-500
            hover:text-indigo-500 transition"
        >
          <ArrowLeft size={15} />
          {t("common.back")}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          <div className="flex justify-end">
            <button
              onClick={clearCart}
              className="flex items-center gap-1.5 text-xs text-red-400
                hover:text-red-600 transition"
            >
              <Trash2 size={13} />
              {t("lang") === "tm"
                ? "Hemmesini aýyr"
                : t("lang") === "ru"
                  ? "Очистить корзину"
                  : "Clear all"}
            </button>
          </div>

          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 p-4 bg-white dark:bg-slate-900 rounded-2xl
                border border-slate-100 dark:border-slate-800
                hover:shadow-md transition"
            >
              <Link to={`/product/${item.id}`} className="shrink-0">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover
                    bg-slate-100 dark:bg-slate-800"
                />
              </Link>

              <div className="flex-1 min-w-0 flex flex-col gap-2">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    to={`/product/${item.id}`}
                    className="text-sm font-semibold text-slate-800 dark:text-slate-200
                      hover:text-indigo-500 transition line-clamp-2"
                  >
                    {item.title}
                  </Link>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="shrink-0 p-1.5 rounded-lg text-slate-400
                      hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950 transition"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>

                <div className="flex items-center justify-between mt-auto">
                  <div>
                    <p className="text-lg font-bold text-slate-900 dark:text-white">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    {item.quantity > 1 && (
                      <p className="text-xs text-slate-400">
                        ${item.price} × {item.quantity}
                      </p>
                    )}
                  </div>

                  <div
                    className="flex items-center gap-1 bg-slate-100
                    dark:bg-slate-800 rounded-xl p-1"
                  >
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 rounded-lg flex items-center justify-center
                        hover:bg-white dark:hover:bg-slate-700 transition
                        text-slate-600 dark:text-slate-400"
                    >
                      <Minus size={13} />
                    </button>
                    <span
                      className="w-7 text-center text-sm font-bold
                      text-slate-900 dark:text-white"
                    >
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 rounded-lg flex items-center justify-center
                        hover:bg-white dark:hover:bg-slate-700 transition
                        text-slate-600 dark:text-slate-400"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <Link
            to="/"
            className="flex items-center gap-2 text-sm text-indigo-500
              hover:text-indigo-700 transition pt-2"
          >
            <ArrowLeft size={15} />
            {t("cart.shop_now")}
          </Link>
        </div>

        <div className="lg:col-span-1">
          <div
            className="sticky top-24 bg-white dark:bg-slate-900 rounded-2xl
            border border-slate-100 dark:border-slate-800 p-6 space-y-4"
          >
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {t("lang") === "tm"
                ? "Sargyt jemi"
                : t("lang") === "ru"
                  ? "Итог заказа"
                  : "Order Summary"}
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>
                  {t("lang") === "tm"
                    ? "Harytlar"
                    : t("lang") === "ru"
                      ? "Товары"
                      : "Subtotal"}
                </span>
                <span className="font-medium text-slate-900 dark:text-white">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>
                  {t("lang") === "tm"
                    ? "Eltip bermek"
                    : t("lang") === "ru"
                      ? "Доставка"
                      : "Shipping"}
                </span>
                <span
                  className={`font-medium ${shipping === 0 ? "text-emerald-500" : "text-slate-900 dark:text-white"}`}
                >
                  {shipping === 0
                    ? t("lang") === "tm"
                      ? "Mugt"
                      : t("lang") === "ru"
                        ? "Бесплатно"
                        : "Free"
                    : `$${shipping.toFixed(2)}`}
                </span>
              </div>

              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>
                  {t("lang") === "tm"
                    ? "Salgyt (5%)"
                    : t("lang") === "ru"
                      ? "Налог (5%)"
                      : "Tax (5%)"}
                </span>
                <span className="font-medium text-slate-900 dark:text-white">
                  ${tax.toFixed(2)}
                </span>
              </div>

              {shipping > 0 && (
                <div
                  className="flex items-center gap-2 p-3 rounded-xl
                  bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-400 text-xs"
                >
                  <Tag size={13} />
                  {t("lang") === "tm"
                    ? `$${(100 - subtotal).toFixed(2)} goşsaňyz eltip bermek mugt!`
                    : t("lang") === "ru"
                      ? `Добавьте $${(100 - subtotal).toFixed(2)} для бесплатной доставки!`
                      : `Add $${(100 - subtotal).toFixed(2)} more for free shipping!`}
                </div>
              )}

              <div className="h-px bg-slate-100 dark:bg-slate-800" />

              <div
                className="flex justify-between text-base font-bold
                text-slate-900 dark:text-white"
              >
                <span>{t("cart.total")}</span>
                <span className="text-indigo-600 dark:text-indigo-400">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700
                text-white font-bold text-sm transition-all
                hover:shadow-lg hover:shadow-indigo-200 dark:hover:shadow-indigo-900
                active:scale-95"
            >
              {!user
                ? t("lang") === "tm"
                  ? "Giriş et we sargyt et"
                  : t("lang") === "ru"
                    ? "Войти и оформить"
                    : "Login to Checkout"
                : t("cart.checkout")}
            </button>

            <p
              className="text-center text-xs text-slate-400 flex items-center
              justify-center gap-1"
            >
              🔒
              {t("lang") === "tm"
                ? "Howpsuz töleg"
                : t("lang") === "ru"
                  ? "Безопасная оплата"
                  : "Secure checkout"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
