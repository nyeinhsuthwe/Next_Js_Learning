import Link from "next/link";

export default function Navbar() {
    return (
        <div>
            <header className="flex justify-between px-6 py-5 items-center bg-green-500">
                <h1 className="text-2xl font-bold text-center">Welcome</h1>
                <ul>
                    <li>
                        <Link href="/product">
                            Product
                        </Link>
                    </li>
                </ul>
                <button className="bg-white p-3 text-gray-500 rounded">Order Now</button>
            </header>
        </div>
    )
}