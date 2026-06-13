import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-100">
      <h1 className="text-4xl font-bold text-slate-800">🚀 Welcome to the Dashboard!</h1>
      <p className="mt-2 text-slate-600">Tagumpay ang iyong pag-login! Gagawa tayo ng layout dito mamaya.</p>
      <Link href="/" className="mt-6 text-sm font-medium text-blue-600 hover:underline">
        ← Bumalik sa Login
      </Link>
    </div>
  );
}