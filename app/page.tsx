"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/firebase/config";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    return onAuthStateChanged(auth, (user) => {
      if (user) router.push("/aplicacao");
    });
  }, [router]);

  return (
    <main className="min-h-screen bg-gray-950 flex flex-col items-center justify-center gap-8 px-4">
      <div className="text-center">
        <div className="text-5xl mb-4">🔥</div>
        <h1 className="text-4xl font-bold text-white mb-2">Bem-vindo</h1>
        <p className="text-gray-400">Faça login ou crie uma conta para continuar.</p>
      </div>
      <div className="flex gap-3">
        <a href="/login"
          className="px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors">
          Entrar
        </a>
        <a href="/cadastro"
          className="px-6 py-2.5 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-lg border border-gray-700 transition-colors">
          Criar conta
        </a>
      </div>
    </main>
  );
}