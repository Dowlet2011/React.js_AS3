import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Mail, Lock, Eye, EyeOff, User, ShoppingBag } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import client from "../api/client";

export default function SignupPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPass) {
      setError(
        t("lang") === "tm"
          ? "Açar sözler gabat gelenok"
          : "Passwords do not match",
      );
      return;
    }
    if (password.length < 6) {
      setError(
        t("lang") === "tm"
          ? "Açar söz azyndan 6 harp bolmaly"
          : "Password must be at least 6 characters",
      );
      return;
    }

    setLoading(true);

    try {
      const { data: existing } = await client.get(`/users?email=${email}`);
      if (existing.length > 0) {
        setError(t("auth.error_exists"));
        setLoading(false);
        return;
      }

      const { data: newUser } = await client.post("/users", {
        name,
        email,
        password,
        avatar: ``,
      });

      login({
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        avatar: newUser.avatar,
      });

      navigate("/");
    } catch {
      setError(t("common.error"));
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-violet-50
      dark:from-slate-950 dark:via-slate-900 dark:to-slate-950
      flex items-center justify-center px-4 py-12"
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-2xl font-bold
            text-indigo-600 dark:text-indigo-400"
          >
            <ShoppingBag size={28} />
            ShopZone
          </Link>
          <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
            {t("auth.signup_title")}
          </h1>
          <p className="mt-1 text-sm text-slate-500">{t("auth.signup_sub")}</p>
        </div>

        <div
          className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl
          shadow-slate-200 dark:shadow-none border border-slate-100
          dark:border-slate-800 p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div
                className="bg-red-50 dark:bg-red-950 border border-red-200
                dark:border-red-800 text-red-600 dark:text-red-400 text-sm
                px-4 py-3 rounded-xl"
              >
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {t("auth.name")}
              </label>
              <div className="relative">
                <User
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2
                  text-slate-400"
                />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="John Doe"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200
                    dark:border-slate-700 bg-slate-50 dark:bg-slate-800
                    text-slate-900 dark:text-slate-100 text-sm
                    placeholder:text-slate-400 focus:outline-none
                    focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {t("auth.email")}
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2
                  text-slate-400"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200
                    dark:border-slate-700 bg-slate-50 dark:bg-slate-800
                    text-slate-900 dark:text-slate-100 text-sm
                    placeholder:text-slate-400 focus:outline-none
                    focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {t("auth.password")}
              </label>
              <div className="relative">
                <Lock
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2
                  text-slate-400"
                />
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-11 py-3 rounded-xl border border-slate-200
                    dark:border-slate-700 bg-slate-50 dark:bg-slate-800
                    text-slate-900 dark:text-slate-100 text-sm
                    placeholder:text-slate-400 focus:outline-none
                    focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2
                    text-slate-400 hover:text-slate-600 transition"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {t("lang") === "tm"
                  ? "Açar sözi tassykla"
                  : t("lang") === "ru"
                    ? "Подтвердите пароль"
                    : "Confirm Password"}
              </label>
              <div className="relative">
                <Lock
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2
                  text-slate-400"
                />
                <input
                  type={showPass ? "text" : "password"}
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                  required
                  placeholder="••••••••"
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border
                    bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100
                    text-sm placeholder:text-slate-400 focus:outline-none
                    focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition
                    ${
                      confirmPass && confirmPass !== password
                        ? "border-red-300 dark:border-red-700"
                        : "border-slate-200 dark:border-slate-700"
                    }`}
                />
              </div>
              {confirmPass && (
                <p
                  className={`text-xs ${confirmPass === password ? "text-emerald-500" : "text-red-400"}`}
                >
                  {confirmPass === password
                    ? "✓ Gabat gelýär"
                    : "✗ Gabat gelenok"}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading || (!!confirmPass && confirmPass !== password)}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700
                text-white font-semibold text-sm transition-all mt-2
                disabled:opacity-60 disabled:cursor-not-allowed
                hover:shadow-lg hover:shadow-indigo-200 dark:hover:shadow-indigo-900
                active:scale-95"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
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
                  {t("common.loading")}
                </span>
              ) : (
                t("auth.signup_btn")
              )}
            </button>
          </form>

          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
            <span className="text-xs text-slate-400">
              {t("auth.have_account")}
            </span>
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
          </div>

          <Link
            to="/login"
            className="block w-full py-3 rounded-xl border-2 border-indigo-200
              dark:border-indigo-800 text-indigo-600 dark:text-indigo-400
              font-semibold text-sm text-center hover:bg-indigo-50
              dark:hover:bg-indigo-950 transition"
          >
            {t("auth.login_btn")}
          </Link>
        </div>
      </div>
    </div>
  );
}
