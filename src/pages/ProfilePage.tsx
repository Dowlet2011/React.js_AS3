import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  User,
  Mail,
  Phone,
  MapPin,
  LogOut,
  ShoppingBag,
  Settings,
  ChevronRight,
  Edit2,
  Check,
  X,
} from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useLangStore } from "../store/useLangStore";
import Breadcrumb from "../components/layout/Breadcrumb";
import type { BreadcrumbItem } from "../types";

export default function ProfilePage() {
  const { t } = useTranslation();
  const { lang } = useLangStore();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const [activeTab, setActiveTab] = useState<"profile" | "orders" | "settings">(
    "profile",
  );
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState("+993 61 123456");
  const [address, setAddress] = useState("Aşgabat, Türkmenistan");

  const breadcrumbItems: BreadcrumbItem[] = [{ label: t("profile.title") }];

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleSave = () => {
    setEditing(false);
  };

  const tabs = [
    {
      id: "profile",
      label: lang === "tm" ? "Profil" : lang === "ru" ? "Профиль" : "Profile",
      icon: <User size={16} />,
    },
    {
      id: "orders",
      label: t("profile.orders"),
      icon: <ShoppingBag size={16} />,
    },
    {
      id: "settings",
      label: t("profile.settings"),
      icon: <Settings size={16} />,
    },
  ] as const;

  const fakeOrders = [
    {
      id: "#ORD-001",
      date: "2024-01-15",
      total: 1349.98,
      status: "delivered",
      items: 2,
    },
    {
      id: "#ORD-002",
      date: "2024-02-03",
      total: 349.99,
      status: "shipped",
      items: 1,
    },
    {
      id: "#ORD-003",
      date: "2024-02-18",
      total: 219.98,
      status: "processing",
      items: 3,
    },
  ];

  const statusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400";
      case "shipped":
        return "bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400";
      case "processing":
        return "bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400";
      default:
        return "bg-slate-100 dark:bg-slate-800 text-slate-600";
    }
  };

  const statusLabel = (status: string) => {
    const labels: Record<string, Record<string, string>> = {
      delivered: { tm: "Eltildi", en: "Delivered", ru: "Доставлено" },
      shipped: { tm: "Ugradyldy", en: "Shipped", ru: "Отправлено" },
      processing: {
        tm: "Taýýarlanýar",
        en: "Processing",
        ru: "Обрабатывается",
      },
    };
    return labels[status]?.[lang] || status;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-4">
      <Breadcrumb items={breadcrumbItems} />

      <div
        className="relative bg-linear-to-r from-indigo-600 to-violet-600
        rounded-2xl p-6 mb-6 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: 60 + i * 30,
                height: 60 + i * 30,
                top: `${i * 15}%`,
                right: `${i * 8}%`,
              }}
            />
          ))}
        </div>

        <div className="relative flex items-center gap-5">
          <div className="relative">
            <img
              src={
                user?.avatar || `https://picsum.photos/seed/${user?.id}/100/100`
              }
              alt={user?.name}
              className="w-20 h-20 rounded-2xl object-cover ring-4 ring-white/30"
            />
            <div
              className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-400
              rounded-full border-2 border-white"
            />
          </div>

          <div className="flex-1 text-white">
            <h1 className="text-2xl font-bold">{user?.name}</h1>
            <p className="text-indigo-200 text-sm">{user?.email}</p>
            <p className="text-indigo-300 text-xs mt-1">
              {lang === "tm" ? "Agza" : lang === "ru" ? "Участник" : "Member"} ✦
              ShopZone
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-xl
              bg-white/20 hover:bg-white/30 text-white text-sm
              font-medium transition backdrop-blur-sm"
          >
            <LogOut size={15} />
            <span className="hidden sm:inline">{t("nav.logout")}</span>
          </button>
        </div>
      </div>

      <div
        className="flex gap-2 mb-6 bg-slate-100 dark:bg-slate-800/50
        p-1.5 rounded-2xl"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4
              rounded-xl text-sm font-medium transition
              ${
                activeTab === tab.id
                  ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
                  : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              }`}
          >
            {tab.icon}
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {activeTab === "profile" && (
        <div
          className="bg-white dark:bg-slate-900 rounded-2xl border
          border-slate-100 dark:border-slate-800 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {lang === "tm"
                ? "Şahsy maglumatlar"
                : lang === "ru"
                  ? "Личные данные"
                  : "Personal Information"}
            </h2>
            {!editing ? (
              <button
                onClick={() => setEditing(true)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm
                  text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-950 transition"
              >
                <Edit2 size={14} /> {t("common.save").replace("Save", "Edit")}
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm
                    bg-indigo-600 text-white hover:bg-indigo-700 transition"
                >
                  <Check size={14} /> {t("common.save")}
                </button>
                <button
                  onClick={() => setEditing(false)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm
                    text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  <X size={14} /> {t("common.cancel")}
                </button>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <ProfileField
              icon={<User size={16} />}
              label={t("auth.name")}
              value={name}
              editing={editing}
              onChange={setName}
            />
            <ProfileField
              icon={<Mail size={16} />}
              label={t("auth.email")}
              value={user?.email || ""}
              editing={false}
            />
            <ProfileField
              icon={<Phone size={16} />}
              label={
                lang === "tm" ? "Telefon" : lang === "ru" ? "Телефон" : "Phone"
              }
              value={phone}
              editing={editing}
              onChange={setPhone}
            />
            <ProfileField
              icon={<MapPin size={16} />}
              label={
                lang === "tm" ? "Adres" : lang === "ru" ? "Адрес" : "Address"
              }
              value={address}
              editing={editing}
              onChange={setAddress}
            />
          </div>
        </div>
      )}

      {activeTab === "orders" && (
        <div className="space-y-3">
          {fakeOrders.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-16
              bg-white dark:bg-slate-900 rounded-2xl border
              border-slate-100 dark:border-slate-800"
            >
              <ShoppingBag size={40} className="text-slate-300 mb-4" />
              <p className="text-slate-500">{t("profile.no_orders")}</p>
            </div>
          ) : (
            fakeOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border
                  border-slate-100 dark:border-slate-800 p-5
                  hover:shadow-md transition cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-slate-900 dark:text-white">
                        {order.id}
                      </span>
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full font-medium
                        ${statusColor(order.status)}`}
                      >
                        {statusLabel(order.status)}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500">
                      {new Date(order.date).toLocaleDateString(
                        lang === "tm"
                          ? "tk"
                          : lang === "ru"
                            ? "ru-RU"
                            : "en-US",
                        { year: "numeric", month: "long", day: "numeric" },
                      )}
                      {" · "}
                      {order.items}{" "}
                      {lang === "tm"
                        ? "haryt"
                        : lang === "ru"
                          ? "товар(а)"
                          : "items"}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">
                      ${order.total.toFixed(2)}
                    </span>
                    <ChevronRight size={18} className="text-slate-400" />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === "settings" && (
        <div
          className="bg-white dark:bg-slate-900 rounded-2xl border
          border-slate-100 dark:border-slate-800 divide-y divide-slate-100
          dark:divide-slate-800"
        >
          {[
            {
              label:
                lang === "tm"
                  ? "Bildiriş sazlamalary"
                  : lang === "ru"
                    ? "Уведомления"
                    : "Notifications",
              sub:
                lang === "tm"
                  ? "Täze teklipleri al"
                  : lang === "ru"
                    ? "Получать предложения"
                    : "Receive offers",
              icon: "🔔",
            },
            {
              label:
                lang === "tm"
                  ? "Gizlinlik"
                  : lang === "ru"
                    ? "Конфиденциальность"
                    : "Privacy",
              sub:
                lang === "tm"
                  ? "Maglumat goraglylygy"
                  : lang === "ru"
                    ? "Защита данных"
                    : "Data protection",
              icon: "🔒",
            },
            {
              label:
                lang === "tm"
                  ? "Kömek merkezi"
                  : lang === "ru"
                    ? "Центр помощи"
                    : "Help Center",
              sub:
                lang === "tm"
                  ? "Sorag we jogap"
                  : lang === "ru"
                    ? "Вопросы и ответы"
                    : "FAQ & Support",
              icon: "❓",
            },
          ].map((item, i) => (
            <button
              key={i}
              className="w-full flex items-center gap-4 px-6 py-4
                hover:bg-slate-50 dark:hover:bg-slate-800 transition text-left"
            >
              <span className="text-2xl">{item.icon}</span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {item.label}
                </p>
                <p className="text-xs text-slate-400">{item.sub}</p>
              </div>
              <ChevronRight size={16} className="text-slate-400" />
            </button>
          ))}

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-6 py-4
              hover:bg-red-50 dark:hover:bg-red-950 transition text-left"
          >
            <span className="text-2xl">🚪</span>
            <div className="flex-1">
              <p className="text-sm font-semibold text-red-500">
                {t("nav.logout")}
              </p>
              <p className="text-xs text-slate-400">
                {lang === "tm"
                  ? "Hasapdan çyk"
                  : lang === "ru"
                    ? "Выйти из аккаунта"
                    : "Sign out of your account"}
              </p>
            </div>
            <LogOut size={16} className="text-red-400" />
          </button>
        </div>
      )}
    </div>
  );
}

function ProfileField({
  icon,
  label,
  value,
  editing,
  onChange,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  editing: boolean;
  onChange?: (val: string) => void;
}) {
  return (
    <div
      className="flex items-center gap-4 p-4 rounded-xl
      bg-slate-50 dark:bg-slate-800"
    >
      <div className="text-indigo-500 shrink-0">{icon}</div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-slate-400 mb-0.5">{label}</p>
        {editing && onChange ? (
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full bg-transparent text-sm font-medium text-slate-900
              dark:text-white focus:outline-none border-b-2 border-indigo-400 pb-0.5"
          />
        ) : (
          <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
            {value}
          </p>
        )}
      </div>
    </div>
  );
}
