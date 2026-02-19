import { useEffect, useState } from "react";
import Nav from "../components/Nav";
import axios from "axios";
import { useRouter } from "next/router";
import useRequireAuth from "./hooks/useRequireAuth";

export default function Templates() {
  useRequireAuth();
  const [user, setUser] = useState(null);
  const [templates, setTemplates] = useState([]);
  const [name, setName] = useState("");
  const [steps, setSteps] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user") || "null");
    setUser(u);
    fetchTemplates();
  }, []);

  async function fetchTemplates() {
    try {
      setLoading(true);
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/templates`,
      );
      setTemplates(res.data || []);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Erro ao carregar templates.");
    } finally {
      setLoading(false);
    }
  }

  async function createTemplate(e) {
    e.preventDefault();

    // front validation: only admin may create
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");
    if (!storedUser || storedUser.role !== "ADMIN") {
      return alert("Você não tem permissão para criar templates.");
    }

    const token = localStorage.getItem("token");
    if (!token) return alert("Token ausente. Faça login novamente.");

    const payload = {
      name,
      steps: steps
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    if (!payload.name || payload.steps.length === 0) {
      return alert("Preencha o nome e ao menos 1 passo.");
    }

    try {
      setSubmitting(true);
      await axios.post(
        `${process.env.BACKEND_URL}:${process.env.BACKEND_PORT}/templates`,
        payload,
        { headers: { Authorization: "Bearer " + token } },
      );
      setName("");
      setSteps("");
      fetchTemplates();
      alert("Template criado com sucesso.");
    } catch (err) {
      console.error(err);
      // backend should reply 403 if not admin
      if (err?.response?.status === 403) {
        alert("Somente admin pode criar templates (backend).");
      } else {
        alert("Erro ao criar template.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  function startChecklist(t) {
    const payload = {
      templateId: t.id,
      name: t.name,
      equipamento: "",
      etiqueta: "",
      patrimonio: "",
      setor: "",
      steps: t.steps.map((s) => ({ text: s.text, done: false })),
    };

    localStorage.setItem("new_checklist", JSON.stringify(payload));
    router.push("/create-checklist");
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-50 to-white">
      <Nav user={user} />

      <div className="p-6 max-w-6xl mx-auto">
        {/* Título */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-brand-700 flex items-center gap-3">
            <span>📋</span> Templates
          </h2>

          {/* Quick action only visible to admin */}
          {user?.role === "ADMIN" ? (
            <button
              onClick={() =>
                window.scrollTo({
                  top: document.body.scrollHeight,
                  behavior: "smooth",
                })
              }
              className="px-4 py-2 bg-brand-600 text-white rounded-xl shadow hover:bg-brand-700 transition"
            >
              Novo Template
            </button>
          ) : (
            <div className="text-sm text-gray-500">
              Você está logado como{" "}
              <strong>{user?.username || "visitante"}.</strong>
            </div>
          )}
        </div>

        {/* Lista de templates */}
        <div className="grid md:grid-cols-2 gap-6">
          {loading ? (
            <div className="col-span-full text-center text-gray-500">
              Carregando templates...
            </div>
          ) : templates.length === 0 ? (
            <div className="col-span-full text-center text-gray-500">
              Nenhum template encontrado.
            </div>
          ) : (
            templates.map((t) => (
              <div
                key={t.id}
                className="bg-white p-6 rounded-2xl shadow border border-brand-100 hover:shadow-md transition-all"
              >
                <div className="text-xl font-semibold text-brand-700">
                  {t.name}
                </div>

                {/* <ul className="mt-4 text-sm text-gray-700 space-y-1">
                  {t.steps.map((s, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="text-brand-500">•</span>
                      <span>{s.text}</span>
                    </li>
                  ))}
                </ul> */}

                <div className="mt-5 flex gap-2">
                  <button
                    onClick={() => startChecklist(t)}
                    className="px-4 py-2 bg-brand-600 text-white rounded-xl shadow hover:bg-brand-700 transition-all"
                  >
                    Usar Template
                  </button>
                  {user?.role === "ADMIN" && (
                    <button
                      onClick={() => router.push(`/edit-template/${t.id}`)}
                      className="px-3 py-2 bg-white border border-brand-200 text-brand-700 rounded-xl hover:bg-brand-50 transition"
                    >
                      Editar
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Criar Template (apenas admin) */}
        <div className="mt-12">
          {user?.role !== "ADMIN" ? (
            <div></div>
          ) : (
            <div className="bg-white p-6 rounded-2xl shadow border border-brand-100">
              <h3 className="text-xl font-bold text-brand-700 mb-4">
                Criar novo Padrão
              </h3>

              <form onSubmit={createTemplate} className="space-y-4">
                <input
                  placeholder="Nome do template"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-3 border border-brand-200 rounded-lg bg-brand-50 focus:ring-2 focus:ring-brand-400 outline-none"
                />

                <textarea
                  placeholder="Um passo por linha"
                  value={steps}
                  onChange={(e) => setSteps(e.target.value)}
                  className="w-full p-3 border border-brand-200 rounded-lg bg-brand-50 focus:ring-2 focus:ring-brand-400 outline-none"
                  rows={6}
                />

                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className={`px-6 py-3 bg-brand-600 text-white font-semibold rounded-xl shadow hover:bg-brand-700 transition-all ${
                      submitting ? "opacity-60 cursor-not-allowed" : ""
                    }`}
                  >
                    {submitting ? "Criando..." : "Criar Template"}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setName("");
                      setSteps("");
                    }}
                    className="px-4 py-2 bg-white border border-brand-200 rounded-xl text-brand-700 hover:bg-brand-50 transition"
                  >
                    Limpar
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {error && <div className="mt-4 text-red-500">{error}</div>}
      </div>
    </div>
  );
}
