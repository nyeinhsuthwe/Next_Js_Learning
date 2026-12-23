import Link from "next/link";

export default function Login() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 text-slate-900">
            <section className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
                <h1 className="text-2xl font-bold">Welcome back</h1>
                <p className="mt-2 text-sm text-slate-500">Sign in to your account</p>
                <form action="/admin" className="mt-6 space-y-4">
                    <div>
                        <label htmlFor="email" className="mb-1 block text-sm font-medium">Email</label>
                        <input id="email" type="email" autoComplete="email" required placeholder="you@example.com" className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100" />

                    </div>
                    <div>
                        <label htmlFor="password" className="mb-1 block text-sm font-medium">Password</label>
                        <input id="password" type="password" autoComplete="current-password" required placeholder="Enter your password" className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100" />
                    </div>
                    <button className="w-full rounded-lg bg-green-600 py-2.5 font-medium text-white hover:bg-green-700">Sign in</button>
                </form>
                <p className="mt-4 text-xs text-slate-500">Demo UI. Submit to preview the admin page.</p>
                <Link href="/" className="mt-5 inline-block text-sm text-green-700 hover:underline">Back to home</Link>
            </section>
        </main>
    );
}
