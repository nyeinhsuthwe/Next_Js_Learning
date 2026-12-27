import Link from "next/link"
import { foods } from "./foods"
import { Suspense } from "react"

export default function Product() {
    return (
        <div>
            <h1 className="text-center text-4xl font-bold text-gray-500 mt-7">Our Products</h1>
            <Suspense>
                <div className="flex gap-3 justify-center mt-7">
                    {
                        foods.map((food) => (
                            <div key={food.id} className="w-70 h-50 text-gray-500 items-center justify-center flex border border-green-500">
                                <div>
                                    <p>{food.name}</p>
                                    <p>Price - {food.price} ks</p>
                                    <p>Stock - {food.stock}</p>
                                    <div className="flex gap-3">
                                        <Link href={`/product/${food.id}`} className="inline-block text-white bg-green-500 px-3 py-2 rounded mt-4">
                                        View Detail
                                    </Link>
                                    <Link href={`/product/preview/${food.id}`} className="inline-block text-white bg-green-500 px-3 py-2 rounded mt-4">Product Preview</Link>
                                    </div>
                                </div>
                            </div>

                        ))
                    }
                </div>
            </Suspense>
        </div>
    )
}
