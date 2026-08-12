"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { cadastrar } from "@/service/autenticar";

export default function CadastroPage() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    try {
      await cadastrar(nome, email, senha);
      router.push("/aplicacao");
    } catch {
      setErro("Erro ao criar conta. Verifique os dados e tente novamente.");
    }
  }

  return (
    <main className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="text-4xl mb-3">📝</div>
          <h1 className="text-2xl font-bold text-white">Criar Conta</h1>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input type="text" placeholder="Nome" value={nome}
            onChange={(e) => setNome(e.target.value)} required
            className="px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors" />
          <input type="email" placeholder="E-mail" value={email}
            onChange={(e) => setEmail(e.target.value)} required
            className="px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors" />
          <input type="password" placeholder="Senha (mín. 6 caracteres)" minLength={6}
            value={senha} onChange={(e) => setSenha(e.target.value)} required
            className="px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors" />
          {erro && <p className="text-red-400 text-sm">{erro}</p>}
          <button type="submit"
            className="py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors mt-1">
            Criar conta
          </button>
        </form>
        <p className="text-center text-gray-500 text-sm mt-5">
          Já tem conta?{" "}
          <a href="/login" className="text-orange-400 hover:underline">Entrar</a>
        </p>
      </div>
    </main>
  );
}