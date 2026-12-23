import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col  gap-6 bg-slate-100">
      <h1 className="text-4xl text-center mt-7 font-bold text-slate-900">
        Welcome to our Page
      </h1>
      <div className="items-center flex justify-center">
        <Link
          href="/product"
          className="bg-green-500 text-white rounded text-md p-4 w-50 text-center"
        >
          Explore Our Product
        </Link>
      </div>
    </main>
  );
}