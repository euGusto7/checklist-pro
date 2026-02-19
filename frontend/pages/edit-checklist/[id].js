import { useEffect, useState } from "react";
import Nav from "../../components/Nav";
import axios from "axios";
import { useRouter } from "next/router";
import useRequireAuth from "../hooks/useRequireAuth";

export default function EditChecklist() {
  useRequireAuth();
  const router = useRouter();
  const { id } = router.query;

  const [user, setUser] = useState(null);
  const [data, setData] = useState(null);

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user") || "null");
    setUser(u);

    if (id) loadChecklist();
  }, [id]);

  async function loadChecklist() {
    const res = await axios.get(
      `${process.env.NEXT_PUBLIC_API_URL}/checklists/${id}`,
    );
    setData(res.data);
  }

  function toggle(i) {
    setData({
      ...data,
      steps: data.steps.map((s, idx) =>
        idx === i ? { ...s, done: !s.done } : s,
      ),
    });
  }

  async function salvar() {
    const token = localStorage.getItem("token");

    try {
      await axios.patch(
        `${process.env.NEXT_PUBLIC_API_URL}/checklists/${id}`,
        data,
        {
          headers: { Authorization: "Bearer " + token },
        },
      );

      alert("Salvo com sucesso!");
      router.push("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Erro ao salvar");
    }
  }

  if (!data)
    return (
      <div className="min-h-screen">
        <Nav user={user} />
        <div className="p-6">Carregando...</div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-50 to-white">
      <Nav user={user} />

      <div className="p-6 max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-brand-700 mb-6">
          ✏️ Editar Checklist
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <input
            placeholder="Equipamento"
            value={data.equipamento}
            onChange={(e) => setData({ ...data, equipamento: e.target.value })}
            className="p-3 border rounded-lg bg-brand-50"
          />

          <input
            placeholder="Etiqueta"
            value={data.etiqueta}
            onChange={(e) => setData({ ...data, etiqueta: e.target.value })}
            className="p-3 border rounded-lg bg-brand-50"
          />

          <input
            placeholder="Patrimônio"
            value={data.patrimonio}
            onChange={(e) => setData({ ...data, patrimonio: e.target.value })}
            className="p-3 border rounded-lg bg-brand-50"
          />

          <input
            placeholder="Setor"
            value={data.setor}
            onChange={(e) => setData({ ...data, setor: e.target.value })}
            className="p-3 border rounded-lg bg-brand-50"
          />
        </div>

        <div className="bg-white p-6 rounded-2xl shadow border">
          <ul className="space-y-3">
            {data.steps.map((s, i) => (
              <li key={i} className="flex justify-between border-b py-2">
                <span className={s.done ? "line-through text-gray-400" : ""}>
                  {s.text}
                </span>

                <input
                  type="checkbox"
                  checked={s.done}
                  onChange={() => toggle(i)}
                />
              </li>
            ))}
          </ul>

          <div className="mt-6 flex justify-end gap-3">
            {/* Botão SALVAR — qualquer usuário que possa editar vê */}
            <button
              onClick={salvar}
              className="px-6 py-3 bg-brand-600 text-white rounded-xl shadow hover:bg-brand-700 transition"
            >
              Salvar alterações
            </button>

            {/* Botão CONFERIR — apenas ADMIN e somente se ainda não foi conferido */}
            {user?.role === "ADMIN" && (
              <button
                onClick={async () => {
                  const token = localStorage.getItem("token");
                  try {
                    await axios.post(
                      `${process.env.NEXT_PUBLIC_API_URL}/checklists/${id}/conferir`,
                      {},
                      { headers: { Authorization: "Bearer " + token } },
                    );
                    alert("Checklist conferido!");
                    router.push("/dashboard");
                  } catch (e) {
                    console.error(e);
                    alert("Erro ao conferir");
                  }
                }}
                className="px-6 py-3 bg-green-600 text-white rounded-xl shadow hover:bg-green-700 transition"
              >
                ✔ Conferir
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
