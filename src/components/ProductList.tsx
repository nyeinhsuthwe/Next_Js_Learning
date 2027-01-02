import Link from "next/link"
import { getProducts } from "@/app/lib/product"

export default async function ProductList() {

    const products = await getProducts()

    if (products.length === 0) {
        return (
            <p className="text-center mt-7">
                No products available.
            </p>
        )
    }

    return (
        <div>

            {/* Products */}
            <div className="flex flex-wrap gap-3 justify-center mt-7">
                {products.map((food) => (
                    <div
                        key={food.id}
                        className="w-70 h-50 text-gray-500 items-center justify-center flex border border-green-500"
                    >
                        <div>
                            <p>{food.title}</p>
                            <p>Price - {food.price} ks</p>
                            <p>Stock - {food.stock}</p>

                            <div className="flex gap-3">
                                <Link
                                    href={`/product/${food.id}`}
                                    className="inline-block text-white bg-green-500 px-3 py-2 rounded mt-4"
                                >
                                    View Detail
                                </Link>

                                <Link
                                    href={`/product/preview/${food.id}`}
                                    className="inline-block text-white bg-green-500 px-3 py-2 rounded mt-4"
                                >
                                    Product Preview
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}