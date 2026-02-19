import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import Nav from "../../components/Nav";
import useRequireAuth from "../hooks/useRequireAuth";

export default function EditTemplate() {
  useRequireAuth();

  const router = useRouter();
  const { id } = router.query;

  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [steps, setSteps] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user") || "null");
    setUser(u);

    if (id) loadTemplate();
  }, [id]);

  async function loadTemplate() {
    try {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/templates/${id}`,
      );
      setName(res.data.name);
      setSteps(res.data.steps.map((s) => s.text).join("\n"));
    } catch (err) {
      alert("Erro ao carregar template");
    } finally {
      setLoading(false);
    }
  }

  async function save() {
    const token = localStorage.getItem("token");

    try {
      await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/templates/${id}`,
        {
          name,
          steps: steps
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
        },
        {
          headers: { Authorization: "Bearer " + token },
        },
      );

      alert("Template atualizado com sucesso!");
      router.push("/templates");
    } catch (err) {
      console.error(err);
      alert("Erro ao atualizar o template.");
    }
  }

  if (loading) return <div>Carregando...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-50 to-white">
      <Nav user={user} />

      <div className="p-6 max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-brand-700 mb-6">
          ✏️ Editar Template
        </h2>

        <div className="bg-white p-6 rounded-2xl shadow border border-brand-100 space-y-4">
          <input
            className="w-full p-3 border border-brand-200 rounded-lg bg-brand-50"
            placeholder="Nome do template"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <textarea
            rows={10}
            className="w-full p-3 border border-brand-200 rounded-lg bg-brand-50"
            placeholder="Um passo por linha"
            value={steps}
            onChange={(e) => setSteps(e.target.value)}
          />

          <button
            onClick={save}
            className="px-6 py-3 bg-brand-600 text-white rounded-xl shadow hover:bg-brand-700"
          >
            Salvar alterações
          </button>
        </div>
      </div>
    </div>
  );
}
