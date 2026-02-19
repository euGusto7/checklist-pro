import Link from "next/link";
import { useRouter } from "next/router";

export default function Nav({ user }) {
  const router = useRouter();
  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/");
  }
  return (
    <nav
      className="
      sticky top-0 z-50
      bg-white/80 backdrop-blur-lg 
      border-b border-brand-100 
      shadow-sm
    "
    >
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link
          href="/dashboard"
          className="text-2xl font-extrabold text-brand-600 tracking-tight"
        >
          CHECKLIST<span className="text-brand-700">PRO</span>
        </Link>

        {/* Links */}
        <div className="flex items-center gap-6">
          <Link
            href="/dashboard"
            className="text-gray-700 hover:text-brand-600 font-medium transition"
          >
            Início
          </Link>
          {user?.role === "ADMIN" && (
            <Link
              href="/templates"
              className="text-gray-700 hover:text-brand-600 font-medium transition"
            >
              Templates
            </Link>
          )}
          {user?.role === "USER" && (
            <Link
              href="/templates"
              className="text-gray-700 hover:text-brand-600 font-medium transition"
            >
              Templates
            </Link>
          )}
          {user?.role === "ADMIN" && (
            <Link
              href="/users"
              className="text-gray-700 hover:text-brand-600 font-medium transition"
            >
              Usuários
            </Link>
          )}
          <div className="text-gray-700 hover:text-brand-600 font-medium transition">
            Olá, {user?.username || "Visitante"}!
          </div>
          {user && (
            <div
              href="/users"
              className="
              bg-brand-100 text-brand-700
              w-9 h-9 flex items-center justify-center 
              rounded-full font-bold shadow-sm
            "
            >
              {user.username?.charAt(0).toUpperCase()}
            </div>
          )}
          {/* BOTÃO DE LOGOUT */}
          {user && (
            <button
              onClick={logout}
              className="px-3 py-1 bg-brand-600 text-white rounded hover:bg-brand-700 shadow transition"
            >
              Sair
            </button>
          )}
          {/* Se não estiver logado → mostrar botão Entrar */}
          {!user && (
            <Link
              href="/"
              className="px-3 py-1 bg-brand-600 text-white rounded hover:bg-brand-700 shadow transition"
            >
              Entrar
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
