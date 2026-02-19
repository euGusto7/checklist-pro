import { useEffect, useState } from "react";
import Nav from "../components/Nav";
import axios from "axios";
import useRequireAuth from "./hooks/useRequireAuth";

export default function Users() {
  useRequireAuth();
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user") || "null");
    setUser(u);
    fetchUsers();
  }, []);

  async function fetchUsers() {
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/users`);
    setUsers(res.data || []);
  }

  async function create() {
    if (!username.trim() || !password.trim()) {
      alert("Usuário e senha são obrigatórios.");
      return;
    }

    const token = localStorage.getItem("token");
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/users`,
        { username, password, role },
        { headers: { Authorization: "Bearer " + token } },
      );

      setUsername("");
      setPassword("");
      setRole("USER");
      fetchUsers();
    } catch (e) {
      alert("Erro ao criar (somente admin)");
    }
  }

  async function changeRole(id, newRole) {
    const token = localStorage.getItem("token");
    try {
      await axios.patch(
        `${process.env.BACKEND_URL}:${process.env.BACKEND_PORT}/users/${id}/role`,
        { id, role: newRole },
        { headers: { Authorization: "Bearer " + token } },
      );
      fetchUsers();
    } catch (e) {
      alert("Não autorizado");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-50 to-white">
      <Nav user={user} />

      <div className="p-6 max-w-5xl mx-auto">
        {/* Título */}
        <h2 className="text-3xl font-bold text-brand-700 mb-8 flex items-center gap-2">
          👥 Gestão de Usuários
        </h2>

        {/* Lista de usuários */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {users.map((u) => (
            <div
              key={u.id}
              className="bg-white p-5 rounded-2xl shadow hover:shadow-md transition-all border border-brand-100"
            >
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-lg font-semibold text-brand-700">
                    {u.username}
                  </div>
                  <div className="text-sm text-gray-500">
                    Permissão: {u.role}
                  </div>
                </div>

                <select
                  value={u.role}
                  onChange={(e) => changeRole(u.id, e.target.value)}
                  className="p-2 bg-brand-50 border border-brand-200 rounded-lg text-brand-700 focus:ring-brand-400 focus:outline-none"
                >
                  <option value="USER">Usuário</option>
                  <option value="ADMIN">Administrador</option>
                </select>
              </div>
            </div>
          ))}
        </div>

        {/* Criar novo usuário */}
        <div className="bg-white p-6 rounded-2xl shadow border border-brand-100">
          <h3 className="text-xl font-bold text-brand-700 mb-4">
            Criar novo usuário
          </h3>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <input
              placeholder="Usuário"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="p-3 border border-brand-200 rounded-lg bg-brand-50 focus:ring-2 focus:ring-brand-400 outline-none"
            />

            <input
              required
              placeholder="Senha"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="p-3 border border-brand-200 rounded-lg bg-brand-50 focus:ring-2 focus:ring-brand-400 outline-none"
            />

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="p-3 border border-brand-200 rounded-lg bg-brand-50 text-brand-700 focus:ring-2 focus:ring-brand-400 outline-none"
            >
              <option value="USER">Usuário</option>
              <option value="ADMIN">Administrador</option>
            </select>
          </div>

          <button
            onClick={create}
            className="px-6 py-3 bg-brand-600 text-white font-semibold rounded-xl shadow hover:bg-brand-700 transition-all"
          >
            Criar
          </button>
        </div>
      </div>
    </div>
  );
}
