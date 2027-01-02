import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="flex w-full shrink-0 flex-col bg-slate-900 p-6 text-white md:min-h-screen md:w-60">
      <Link href="/admin" className="text-xl font-bold">Admin Panel</Link>
      <nav aria-label="Admin navigation" className="mt-8 flex flex-wrap gap-2 md:flex-col">
        <Link href="/admin" aria-current="page" className="rounded-lg bg-green-600 px-4 py-3 text-sm font-medium">Dashboard</Link>
        <Link href="/admin/product" className="rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800">Products</Link>
        <Link href="/profile" className="rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800">Profile</Link>
        <Link href="/" className="rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800">View website</Link>
      </nav>
      <Link href="/login" className="mt-8 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 md:mt-auto">Back to login</Link>
    </aside>
  );
}
