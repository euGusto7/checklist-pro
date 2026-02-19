import { useEffect, useState } from "react";
import Nav from "../../components/Nav";
import axios from "axios";
import { useRouter } from "next/router";
import useRequireAuth from "../hooks/useRequireAuth";

export default function ChecklistView() {
  useRequireAuth();
  const [user, setUser] = useState(null);
  const [item, setItem] = useState(null);
  const router = useRouter();
  const { id } = router.query;

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user") || "null");
    setUser(u);
    if (id) fetchData();
  }, [id]);

  async function fetchData() {
    try {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/checklists/${id}`,
      );
      setItem(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  if (!item)
    return (
      <div className="min-h-screen bg-gradient-to-b from-brand-50 to-white">
        <Nav user={user} />
        <div className="p-6 text-center text-gray-600 text-lg mt-10">
          Carregando...
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-50 to-white pb-10">
      <Nav user={user} />

      <div className="p-6 max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-3xl font-bold text-brand-700">
            🔍 Checklist — {item.equipamento || "Sem nome"}
          </h2>

          <div className="flex items-center gap-3">
            {(user?.role === "ADMIN" || item.userId === user?.id) && (
              <button
                onClick={() => router.push(`/edit-checklist/${item.id}`)}
                className="px-4 py-2 bg-brand-600 text-white rounded-xl shadow hover:bg-brand-700 transition"
              >
                ✏️ Editar
              </button>
            )}

            {user?.role === "ADMIN" && (
              <button
                onClick={async () => {
                  if (!confirm("Tem certeza que deseja apagar este checklist?"))
                    return;
                  try {
                    const token = localStorage.getItem("token");
                    await axios.patch(
                      `${process.env.NEXT_PUBLIC_API_URL}/checklists/${item.id}/delete`,
                      {},
                      { headers: { Authorization: "Bearer " + token } },
                    );
                    alert("Checklist apagado!");
                    router.push("/dashboard");
                  } catch (err) {
                    console.error(err);
                    alert("Erro ao deletar");
                  }
                }}
                className="px-4 py-2 bg-red-600 text-white rounded-xl shadow hover:bg-red-700 transition"
              >
                🗑 Apagar
              </button>
            )}
          </div>
        </div>

        {/* Status */}
        <div className="mb-6">
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${
              item.status === "FINALIZADO"
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {item.status}
          </span>
        </div>

        {/* Data */}
        <div className="text-sm text-gray-500 mb-6">
          Criado em:{" "}
          <span className="font-medium text-brand-600">
            {new Date(item.createdAt).toLocaleString()}
          </span>
        </div>

        {/* Card Principal */}
        <div className="bg-white p-6 rounded-2xl shadow border border-brand-100">
          <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
            <div className="flex gap-2 items-center">
              <span className="text-brand-600 font-semibold">🏷 Etiqueta:</span>
              <span>{item.etiqueta || "—"}</span>
            </div>

            <div className="flex gap-2 items-center">
              <span className="text-brand-600 font-semibold">
                🏛 Patrimônio:
              </span>
              <span>{item.patrimonio || "—"}</span>
            </div>

            <div className="flex gap-2 items-center">
              <span className="text-brand-600 font-semibold">📍 Setor:</span>
              <span>{item.setor || "—"}</span>
            </div>
          </div>

          {/* Lista de Passos */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-brand-700 mb-3">
              Itens Verificados
            </h3>

            <ul className="space-y-2">
              {item.steps.map((s, i) => (
                <li
                  key={i}
                  className={`flex items-center gap-3 p-3 rounded-lg border 
                    ${
                      s.done
                        ? "bg-brand-50 border-brand-200 text-gray-500 line-through"
                        : "bg-gray-50 border-gray-200 text-gray-700"
                    }`}
                >
                  <span
                    className={`text-xl ${
                      s.done ? "text-brand-600" : "text-gray-400"
                    }`}
                  >
                    {s.done ? "✔" : "•"}
                  </span>
                  <span>{s.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
