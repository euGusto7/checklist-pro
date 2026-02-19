import { useEffect, useState } from "react";
import Nav from "../components/Nav";
import axios from "axios";
import { useRouter } from "next/router";
import useRequireAuth from "./hooks/useRequireAuth";

export default function CreateChecklist() {
  useRequireAuth();
  const [user, setUser] = useState(null);
  const [data, setData] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user") || "null");
    setUser(u);
    const tmp = JSON.parse(localStorage.getItem("new_checklist") || "null");
    setData(tmp);
  }, []);

  if (!data)
    return (
      <div className="min-h-screen bg-gradient-to-b from-brand-50 to-white">
        <Nav user={user} />
        <div className="p-6 text-center text-gray-600 text-lg mt-10">
          Nenhum template selecionado.
        </div>
      </div>
    );

  function toggle(i) {
    const cp = {
      ...data,
      steps: data.steps.map((s, idx) =>
        idx === i ? { ...s, done: !s.done } : s,
      ),
    };
    setData(cp);
    localStorage.setItem("new_checklist", JSON.stringify(cp));
  }

  const allDone = true;

  async function concluir() {
    // if (!allDone) return alert("Marque todos os itens antes de concluir");
    const token = localStorage.getItem("token");
    const payload = { ...data };

    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/checklists`,
        payload,
        { headers: { Authorization: "Bearer " + token } },
      );
      localStorage.removeItem("new_checklist");
      router.push("/dashboard");
    } catch (e) {
      alert("Erro ao salvar checklist");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-50 to-white">
      <Nav user={user} />

      <div className="p-6 max-w-3xl mx-auto">
        {/* Título */}
        <h2 className="text-3xl font-bold text-brand-700 mb-6">
          📝 Criar Checklist:{" "}
          <span className="text-brand-600">{data.name}</span>
        </h2>
        Este é apenas o rascunho inicial do CHECKLIST, para salvar (mesmo não
        finalizado), clique no botão abaixo "Salvar", caso contrário não será
        salvo.
        {/* Informações do equipamento */}{" "}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <input
            placeholder="Equipamento"
            value={data.equipamento}
            onChange={(e) => setData({ ...data, equipamento: e.target.value })}
            className="p-3 border border-brand-200 rounded-lg bg-brand-50 focus:ring-2 focus:ring-brand-400 outline-none"
          />

          <input
            placeholder="Etiqueta"
            value={data.etiqueta}
            onChange={(e) => setData({ ...data, etiqueta: e.target.value })}
            className="p-3 border border-brand-200 rounded-lg bg-brand-50 focus:ring-2 focus:ring-brand-400 outline-none"
          />

          <input
            placeholder="Patrimônio"
            value={data.patrimonio}
            onChange={(e) => setData({ ...data, patrimonio: e.target.value })}
            className="p-3 border border-brand-200 rounded-lg bg-brand-50 focus:ring-2 focus:ring-brand-400 outline-none"
          />

          <input
            placeholder="Setor"
            value={data.setor}
            onChange={(e) => setData({ ...data, setor: e.target.value })}
            className="p-3 border border-brand-200 rounded-lg bg-brand-50 focus:ring-2 focus:ring-brand-400 outline-none"
          />
        </div>
        {/* Lista de Steps */}
        <div className="bg-white p-6 rounded-2xl shadow border border-brand-100">
          <ul className="space-y-3">
            {data.steps.map((s, i) => (
              <li
                key={i}
                className="flex items-center justify-between py-2 border-b last:border-none"
              >
                <span
                  className={`text-base ${
                    s.done ? "line-through text-gray-400" : "text-gray-700"
                  }`}
                >
                  {s.text}
                </span>

                <input
                  type="checkbox"
                  checked={s.done}
                  onChange={() => toggle(i)}
                  className="w-5 h-5 text-brand-600 rounded border-gray-300 focus:ring-brand-500"
                />
              </li>
            ))}
          </ul>

          {/* Botão Concluir */}
          <div className="mt-6 flex justify-end">
            <button
              disabled={!allDone}
              onClick={concluir}
              className={`px-6 py-3 font-semibold rounded-xl shadow transition-all ${
                allDone
                  ? "bg-brand-600 text-white hover:bg-brand-700"
                  : "bg-gray-200 text-gray-500 cursor-not-allowed"
              }`}
            >
              Salvar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
