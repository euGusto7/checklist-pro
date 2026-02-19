import { useEffect, useState } from "react";
import Nav from "../components/Nav";
import axios from "axios";
import Link from "next/link";
import useRequireAuth from "./hooks/useRequireAuth";

export default function Dashboard() {
  useRequireAuth();
  const [user, setUser] = useState(null);
  const [checklists, setChecklists] = useState([]);
  const [q, setQ] = useState("");

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user") || "null");
    setUser(u);
    fetchList();
  }, []);

  async function fetchList() {
    const res = await axios.get(
      `${process.env.NEXT_PUBLIC_API_URL}/checklists`,
    );
    setChecklists(res.data || []);
  }

  const filtered = checklists
    .filter((c) => {
      if (!q) return true;

      return (
        (c.etiqueta || "").toLowerCase().includes(q.toLowerCase()) ||
        (c.patrimonio || "").toLowerCase().includes(q.toLowerCase()) ||
        (c.setor || "").toLowerCase().includes(q.toLowerCase())
      );
    })
    .sort((a, b) => {
      const getNumber = (et) => {
        if (!et) return 0;
        const match = et.match(/\d+/);
        return match ? parseInt(match[0], 10) : 0;
      };

      return getNumber(b.etiqueta) - getNumber(a.etiqueta);
    });

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-50 to-white">
      <Nav user={user} />

      <div className="p-6 max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold text-brand-700">
            📄 Registros de Checklists
          </h2>

          <Link
            href="/templates"
            className="px-4 py-2 bg-brand-600 text-white rounded-xl shadow hover:bg-brand-700 transition"
          >
            Iniciar Checklist
          </Link>
        </div>

        {/* Search */}
        <div className="mb-6">
          <input
            placeholder="🔎 Pesquisar por equipamento, setor..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="w-full p-3 border border-brand-200 rounded-lg bg-brand-50 focus:ring-2 focus:ring-brand-400 outline-none"
          />
        </div>

        {/* List */}
        <div className="grid grid-cols-1 gap-6 pb-10">
          {filtered.map((c) => (
            <div
              key={c.id}
              className="bg-white p-6 rounded-2xl shadow border border-brand-100 hover:shadow-md transition-all flex justify-between items-center"
            >
              <div>
                <div className="text-xl font-semibold text-brand-700">
                  {c.etiqueta || "—"}
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  <span className="font-medium text-brand-600">Setor:</span>{" "}
                  {c.setor || "—"}
                  <span className="mx-2">•</span>
                  <span className="font-medium text-brand-600">
                    Patrimônio:
                  </span>{" "}
                  {c.patrimonio || "—"}
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                  <div>
                    Iniciado por:{" "}
                    <span className="font-semibold text-brand-700">
                      {c.user?.username}
                    </span>
                    .
                  </div>

                  <span className="text-gray-400">•</span>

                  <div>
                    Última atualização por:{" "}
                    <span className="font-semibold text-brand-700">
                      {c.atualizadoPor?.username || c.user?.username}
                    </span>
                    .
                  </div>
                </div>
                {c.conferidoPor && (
                  <div className="text-sm text-green-700 mt-1">
                    Conferido por:{" "}
                    <span className="font-semibold">
                      {c.conferidoPor.username}
                    </span>{" "}
                    em {new Date(c.conferidoEm).toLocaleString()}.
                  </div>
                )}
              </div>

              <div
                className={`px-2 py-1 rounded text-sm font-semibold ${
                  c.status === "FINALIZADO"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {c.status}
              </div>

              <Link
                href={`/checklist/${c.id}`}
                className="text-brand-600 font-semibold hover:text-brand-700 transition"
              >
                Ver →
              </Link>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="text-center text-gray-500 py-10">
              Ops... Nenhum checklist encontrado!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
