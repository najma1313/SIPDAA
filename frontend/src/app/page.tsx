
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    // Login demo sementara
    if (username === "admin" && password === "Admin123!") {
      localStorage.setItem("sipdaa_user", username);
      localStorage.setItem("sipdaa_role", "admin");
      router.push("/dashboard");
    } else {
      setError("Username atau password salah.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-5">

      <div className="w-full max-w-5xl min-h-[570px] bg-white rounded-2xl shadow-lg overflow-hidden grid md:grid-cols-2">

        
{/* LEFT SIDE */}
<section className="bg-[#142D4E] text-white flex flex-col justify-between p-10 md:p-14">

  {/* Logo */}
  <div className="flex items-center gap-3">
    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
      <span className="text-[#142D4E] text-2xl font-bold">S</span>
    </div>

    <h1 className="text-xl font-bold tracking-wide">
      SIPDAA
    </h1>
  </div>

  {/* Main Title */}
  <div>
    <div className="w-12 h-1 bg-blue-400 rounded-full mb-7" />

    <h2 className="text-3xl md:text-4xl font-semibold leading-tight">
      Academic Document Management
    </h2>
    <p className="mt-4 text-sm text-blue-200 leading-relaxed max-w-xs">
  Sistem terintegrasi untuk penyimpanan dan pengelolaan dokumen administrasi akademik.
</p>
  </div>

  {/* Footer */}
  <div className="border-t border-white/20 pt-5">
    <p className="text-sm font-medium">
      Universitas Cakrawala Nusantara
    </p>
  </div>

</section>

        {/* RIGHT SIDE */}
        <section className="flex flex-col justify-center px-8 py-12 md:px-14">

          <div className="mb-9">
            <p className="text-sm font-semibold text-blue-700 tracking-wide">
              SELAMAT DATANG
            </p>

            <h2 className="text-3xl font-bold text-slate-900 mt-3">
              Masuk ke Akun
            </h2>

            <p className="text-sm text-slate-500 mt-3">
              Silakan masukkan informasi akun Anda untuk melanjutkan.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Username
              </label>

              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username"
                required
                className="w-full px-4 py-3 rounded-lg border border-slate-300 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                required
                className="w-full px-4 py-3 rounded-lg border border-slate-300 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-[#1D4E89] hover:bg-[#163D70] text-white font-semibold py-3 rounded-lg transition duration-200"
            >
              Masuk
            </button>

          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-slate-500">
              Belum punya akun?{" "}
              <span className="text-blue-700 font-semibold">
                Hubungi Administrator
              </span>
            </p>
          </div>

          <div className="mt-12 text-center">
            <p className="text-xs text-slate-400">
              © 2026 Universitas Cakrawala Nusantara
            </p>
          </div>

        </section>

      </div>
    </main>
  );
}
