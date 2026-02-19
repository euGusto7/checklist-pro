import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const router = useRouter();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
        {
          username,
          password,
        },
      );

      localStorage.setItem("token", res.data.access_token);

      const payload = JSON.parse(atob(res.data.access_token.split(".")[1]));
      localStorage.setItem(
        "user",
        JSON.stringify({
          username: payload.username,
          role: payload.role,
          id: payload.sub,
        }),
      );

      router.push("/dashboard");
    } catch (e) {
      setErr("Credenciais inválidas");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-brand-50 to-white px-4">
      <form
        onSubmit={submit}
        className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl border border-brand-100"
      >
        {/* Título */}
        <h1 className="text-3xl font-bold text-brand-700 mb-2 text-center">
          Bem-vindo
        </h1>
        <p className="text-center text-gray-500 mb-8">
          Faça login para continuar!
        </p>

        {/* Inputs */}
        <input
          className="w-full p-3 border border-brand-200 rounded-lg bg-brand-50 focus:ring-2 focus:ring-brand-400 outline-none mb-4"
          placeholder="Usuário"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="w-full p-3 border border-brand-200 rounded-lg bg-brand-50 focus:ring-2 focus:ring-brand-400 outline-none mb-4"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Botão */}
        <button className="w-full py-3 bg-brand-600 text-white font-semibold rounded-lg shadow hover:bg-brand-700 transition-all">
          Entrar
        </button>

        {/* Erro */}
        {err && <p className="text-red-500 text-center mt-3">{err}</p>}

        {/* Contas de teste */}
        <div className="mt-6 text-sm text-gray-500 text-center">
          Não tem acesso?
          <br />
          <strong className="text-brand-700">
            Procure o Time de Infraestrutura.
          </strong>
        </div>
      </form>
    </div>
  );
}
