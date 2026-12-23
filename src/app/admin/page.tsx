import { foods } from "../(public)/product/foods";

export default function Admin() {
  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="mt-2 text-slate-500">Welcome to your admin panel.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          ["Products", foods.length],
          ["Available stock", foods.reduce((total, food) => total + food.stock, 0)],
          ["Out of stock", foods.filter((food) => food.stock === 0).length],
        ].map(([label, value]) => (
          <section key={label} className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-sm text-slate-500">{label}</h2>
            <p className="mt-3 text-3xl font-bold">{value}</p>
          </section>
        ))}
      </div>
      <section className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <h2 className="border-b border-slate-200 p-6 text-lg font-semibold">Products overview</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500"><tr><th className="px-6 py-4">Name</th><th className="px-6 py-4">Price</th><th className="px-6 py-4">Stock</th></tr></thead>
            <tbody>{foods.map((food) => <tr key={food.id} className="border-t border-slate-100"><td className="px-6 py-4 font-medium">{food.name}</td><td className="whitespace-nowrap px-6 py-4">{food.price.toLocaleString("en-US")} ks</td><td className="px-6 py-4"><span className={food.stock ? "text-green-700" : "text-red-600"}>{food.stock ? food.stock : "Out of stock"}</span></td></tr>)}</tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
