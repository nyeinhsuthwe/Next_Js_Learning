import { Suspense } from "react"
import Category from "@/components/Category"
import ProductList from "@/components/ProductList"

export default function Product() {
    return (
        <div>
            <h1 className="text-center text-4xl font-bold text-gray-500 mt-7">
                Our Products
            </h1>

            <Suspense fallback={
                <p className="mt-7 text-center">
                    Loading categories...
                </p>
            }>
                <Category />
            </Suspense>

            <Suspense fallback={
                <p className="mt-7 text-center">
                    Loading products...
                </p>
            }>
                <ProductList />
            </Suspense>
        </div>
    )
}

