
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const documents = [
  {
    name: "Surat Keterangan Aktif Kuliah",
    code: "DOC-2026-001",
    category: "Surat Akademik",
    date: "11 Des 2026",
    status: "Terverifikasi",
    color: "emerald",
  },
  {
    name: "Kartu Hasil Studi Semester Ganjil",
    code: "DOC-2026-002",
    category: "Dokumen Mahasiswa",
    date: "10 Des 2026",
    status: "Menunggu",
    color: "amber",
  },
  {
    name: "Surat Keputusan Akademik",
    code: "DOC-2026-003",
    category: "Surat Keputusan",
    date: "09 Des 2026",
    status: "Terverifikasi",
    color: "emerald",
  },
  {
    name: "Formulir Perubahan Data Mahasiswa",
    code: "DOC-2026-004",
    category: "Formulir",
    date: "08 Des 2026",
    status: "Ditolak",
    color: "rose",
  },
];

const stats = [
  {
    title: "Total Dokumen",
    value: "128",
    detail: "Seluruh dokumen tersimpan",
    icon: "📁",
    color: "blue",
  },
  {
    title: "Terverifikasi",
    value: "96",
    detail: "Dokumen telah disetujui",
    icon: "✓",
    color: "emerald",
  },
  {
    title: "Menunggu Verifikasi",
    value: "24",
    detail: "Perlu ditinjau",
    icon: "◷",
    color: "amber",
  },
  {
    title: "Perlu Perbaikan",
    value: "8",
    detail: "Dokumen perlu diperiksa",
    icon: "!",
    color: "rose",
  },
];

const activities = [
  {
    icon: "📄",
    title: "Dokumen baru ditambahkan",
    detail: "Surat Keterangan Aktif Kuliah",
    time: "10 menit yang lalu",
  },
  {
    icon: "✓",
    title: "Dokumen berhasil diverifikasi",
    detail: "Surat Keputusan Akademik",
    time: "1 jam yang lalu",
  },
  {
    icon: "↻",
    title: "Dokumen diperbarui",
    detail: "Data Administrasi Mahasiswa",
    time: "3 jam yang lalu",
  },
];

const menuItems = [
  { icon: "⌂", label: "Dashboard" },
  { icon: "▤", label: "Dokumen" },
  { icon: "▣", label: "Arsip Dokumen" },
  { icon: "♙", label: "Pengguna" },
];

export default function DashboardPage() {
  const router = useRouter();
  const [username, setUsername] = useState("Administrator");
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const savedUser = localStorage.getItem("sipdaa_user");
    if (savedUser) setUsername(savedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("sipdaa_user");
    localStorage.removeItem("sipdaa_role");
    router.push("/");
  };

  const filteredDocuments = documents.filter((doc) =>
    `${doc.name} ${doc.code} ${doc.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const showNotice = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2500);
  };

  return (
    <main className="min-h-screen bg-[#f4f7fc] text-slate-800">
      <div className="flex min-h-screen">

        {/* SIDEBAR */}
        <aside className="hidden w-[250px] shrink-0 flex-col bg-[#142d4e] text-white lg:flex">
          <div className="flex h-[88px] items-center gap-3 border-b border-white/10 px-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl font-bold text-[#142d4e]">
              S
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-wide">SIPDAA</h1>
              <p className="text-[10px] tracking-[2px] text-blue-200">
                DOCUMENT MANAGEMENT
              </p>
            </div>
          </div>

          <div className="px-5 pt-9">
            <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[2px] text-blue-200/60">
              Menu Utama
            </p>

            <nav className="space-y-2">
              {menuItems.map((item, index) => (
                <button
                  key={item.label}
                  onClick={() =>
                    index === 0
                      ? router.push("/dashboard")
                      : showNotice(`Menu ${item.label} akan kita buat berikutnya.`)
                  }
                  className={`flex w-full items-center gap-4 rounded-xl px-4 py-3.5 text-left text-sm transition ${
                    index === 0
                      ? "bg-blue-500 font-semibold text-white shadow-lg shadow-blue-950/20"
                      : "text-blue-100/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  {item.label}
                  {index === 0 && (
                    <span className="ml-auto h-2 w-2 rounded-full bg-white" />
                  )}
                </button>
              ))}
            </nav>

            <p className="mb-4 mt-10 px-3 text-[10px] font-semibold uppercase tracking-[2px] text-blue-200/60">
              Lainnya
            </p>

            <button
              onClick={() => showNotice("Pengaturan akan kita buat berikutnya.")}
              className="flex w-full items-center gap-4 rounded-xl px-4 py-3.5 text-sm text-blue-100/75 hover:bg-white/10"
            >
              <span className="text-xl">⚙</span>
              Pengaturan
            </button>
          </div>

          <div className="mt-auto p-5">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-400/20 text-lg">
                ✦
              </div>
              <p className="text-sm font-semibold">SIPDAA System</p>
              <p className="mt-1 text-xs leading-relaxed text-blue-100/60">
                Sistem pengelolaan dokumen administrasi akademik.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Sistem aktif
              </div>
            </div>

            <p className="mt-5 text-center text-[10px] text-blue-100/40">
              © 2026 Universitas Cakrawala Nusantara
            </p>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <section className="min-w-0 flex-1">

          {/* TOPBAR */}
          <header className="flex min-h-[88px] flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 bg-white px-5 py-4 sm:px-8">
            <div>
              <p className="text-xs text-slate-400">Universitas Cakrawala Nusantara</p>
              <h2 className="mt-1 text-sm font-semibold text-slate-700">
                Sistem Informasi Administrasi Akademik
              </h2>
            </div>

            <div className="flex items-center gap-3 sm:gap-5">
              <div className="hidden items-center rounded-xl bg-slate-100 px-3 py-2 text-xs text-slate-500 sm:flex">
                <span className="mr-2 text-base">⌕</span>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari dokumen..."
                  className="w-36 bg-transparent outline-none placeholder:text-slate-400"
                />
              </div>

              <button
                onClick={() => showNotice("Belum ada notifikasi baru.")}
                className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-lg text-slate-600 hover:bg-slate-50"
                aria-label="Notifikasi"
              >
                ♧
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
              </button>

              <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                  {username.charAt(0).toUpperCase()}
                </div>
                <div className="hidden sm:block">
                  <p className="max-w-32 truncate text-sm font-semibold text-slate-700">
                    {username}
                  </p>
                  <p className="text-xs text-slate-400">Administrator</p>
                </div>
              </div>
            </div>
          </header>

          {/* PAGE */}
          <div className="mx-auto max-w-[1500px] space-y-8 p-5 sm:p-8">

            {/* WELCOME BANNER */}
            <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#173b68] via-[#245b9b] to-[#397cce] p-7 text-white shadow-lg shadow-blue-900/10 sm:p-9">
              <div className="relative z-10 max-w-xl">
                <p className="text-sm font-medium text-blue-100">
                  ADMINISTRASI AKADEMIK · 2026
                </p>
                <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                  Selamat datang, {username}!
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-blue-100">
                  Pantau dan kelola seluruh dokumen administrasi akademik
                  dengan lebih mudah, terstruktur, dan terintegrasi.
                </p>
                <button
                  onClick={() => showNotice("Fitur pengelolaan dokumen akan kita bangun selanjutnya.")}
                  className="mt-6 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-blue-800 shadow-sm transition hover:bg-blue-50"
                >
                  Kelola Dokumen <span className="ml-2"></span>
                </button>
              </div>

              <div className="pointer-events-none absolute -right-10 -top-24 h-80 w-80 rounded-full border-[35px] border-white/10" />
              <div className="pointer-events-none absolute -bottom-36 right-36 h-72 w-72 rounded-full border-[30px] border-white/10" />
              <div className="pointer-events-none absolute right-16 top-10 hidden text-8xl opacity-20 lg:block">
                ▤
              </div>
            </section>

            {/* STATISTICS */}
            <section>
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">
                    Ringkasan Dokumen
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Ikhtisar pengelolaan dokumen akademik
                  </p>
                </div>
                <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">
                  Data contoh
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-slate-500">
                        {item.title}
                      </p>
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl font-bold ${
                          item.color === "blue"
                            ? "bg-blue-50 text-blue-600"
                            : item.color === "emerald"
                            ? "bg-emerald-50 text-emerald-600"
                            : item.color === "amber"
                            ? "bg-amber-50 text-amber-600"
                            : "bg-rose-50 text-rose-600"
                        }`}
                      >
                        {item.icon}
                      </div>
                    </div>
                    <p className="mt-4 text-3xl font-bold tracking-tight text-slate-800">
                      {item.value}
                    </p>
                    <p className="mt-2 text-xs text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* CHART + ACTIVITY */}
            <section className="grid gap-5 xl:grid-cols-3">

              {/* CHART */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm xl:col-span-2">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-slate-800">
                      Aktivitas Dokumen
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Ringkasan dokumen masuk selama satu minggu
                    </p>
                  </div>
                  <span className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500">
                    Minggu ini
                  </span>
                </div>

                <div className="mt-8 flex h-48 items-end justify-around gap-3 border-b border-slate-100 px-2">
                  {[
                    { day: "Sen", value: 45 },
                    { day: "Sel", value: 70 },
                    { day: "Rab", value: 55 },
                    { day: "Kam", value: 90 },
                    { day: "Jum", value: 65 },
                    { day: "Sab", value: 35 },
                    { day: "Min", value: 50 },
                  ].map((bar) => (
                    <div
                      key={bar.day}
                      className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                    >
                      <div className="flex w-full flex-1 items-end justify-center">
                        <div
                          className="w-full max-w-10 rounded-t-lg bg-gradient-to-t from-blue-700 to-blue-400 transition hover:from-indigo-600 hover:to-indigo-400"
                          style={{ height: `${bar.value}%` }}
                        />
                      </div>
                      <span className="pb-2 text-xs text-slate-400">
                        {bar.day}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
                  <span className="h-2.5 w-2.5 rounded-sm bg-blue-500" />
                  Dokumen masuk
                </div>
              </div>

              {/* ACTIVITY */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                <h3 className="font-bold text-slate-800">
                  Aktivitas Terbaru
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Informasi aktivitas sistem
                </p>

                <div className="mt-6 space-y-6">
                  {activities.map((activity, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-lg">
                        {activity.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-700">
                          {activity.title}
                        </p>
                        <p className="mt-1 truncate text-xs text-slate-400">
                          {activity.detail}
                        </p>
                        <p className="mt-2 text-[11px] text-slate-400">
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => showNotice("Riwayat aktivitas lengkap akan dibuat berikutnya.")}
                  className="mt-6 w-full rounded-xl border border-slate-200 py-3 text-xs font-semibold text-blue-700 transition hover:bg-blue-50"
                >
                  Lihat Aktivitas
                </button>
              </div>
            </section>

            {/* DOCUMENT TABLE */}
            <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-6">
                <div>
                  <h3 className="font-bold text-slate-800">
                    Dokumen Terbaru
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Daftar dokumen administrasi akademik
                  </p>
                </div>
                <button
                  onClick={() => showNotice("Halaman seluruh dokumen akan dibuat berikutnya.")}
                  className="rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700"
                >
                  Lihat Semua 
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left">
                  <thead className="bg-slate-50 text-xs text-slate-500">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Nama Dokumen</th>
                      <th className="px-6 py-4 font-semibold">Kategori</th>
                      <th className="px-6 py-4 font-semibold">Tanggal</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredDocuments.map((doc) => (
                      <tr key={doc.code} className="transition hover:bg-slate-50">
                        <td className="px-6 py-4">
                          <p className="text-sm font-semibold text-slate-700">
                            {doc.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {doc.code}
                          </p>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-500">
                          {doc.category}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-500">
                          {doc.date}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${
                              doc.color === "emerald"
                                ? "bg-emerald-50 text-emerald-700"
                                : doc.color === "amber"
                                ? "bg-amber-50 text-amber-700"
                                : "bg-rose-50 text-rose-700"
                            }`}
                          >
                            {doc.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {filteredDocuments.length === 0 && (
                      <tr>
                        <td colSpan={4} className="px-6 py-10 text-center text-sm text-slate-400">
                          Dokumen tidak ditemukan.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            {/* FOOTER */}
            <footer className="pb-3 text-center text-xs text-slate-400">
              SIPDAA · Sistem Informasi Pengelolaan Dokumen Administrasi Akademik
            </footer>
          </div>
        </section>
      </div>

      {/* NOTIFICATION MESSAGE */}
      {notice && (
        <div className="fixed bottom-6 right-6 z-50 rounded-xl bg-slate-900 px-5 py-4 text-sm text-white shadow-xl">
          {notice}
        </div>
      )}
    </main>
  );
}
