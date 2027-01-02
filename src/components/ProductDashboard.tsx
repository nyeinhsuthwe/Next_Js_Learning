import { getProducts, getProductCategories } from "@/app/lib/product"

export default async function ProductDashboard() {
    const [productsResult, categoriesResult] = await Promise.allSettled([
        getProducts(),
        getProductCategories(),
    ])

    return (
        <div className="mx-auto mt-7 max-w-5xl space-y-7 px-4">
            <section aria-labelledby="dashboard-products">
                <h2 id="dashboard-products" className="text-2xl font-bold">Products</h2>
                {productsResult.status === "rejected" ? (
                    <p role="alert">Unable to load products. Please try again.</p>
                ) : productsResult.value.length === 0 ? (
                    <p>No products available.</p>
                ) : (
                    <ul className="mt-3 flex flex-wrap gap-3">
                        {productsResult.value.map(product => (
                            <li key={product.id} className="border border-green-500 p-4">
                                <h3>{product.title}</h3>
                                <p>Price - {product.price} ks</p>
                                <p>Stock - {product.stock}</p>
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            <section aria-labelledby="dashboard-categories">
                <h2 id="dashboard-categories" className="text-2xl font-bold">Categories</h2>
                {categoriesResult.status === "rejected" ? (
                    <p role="alert">Unable to load categories. Please try again.</p>
                ) : categoriesResult.value.length === 0 ? (
                    <p>No categories available.</p>
                ) : (
                    <ul className="mt-3 flex flex-wrap gap-3">
                        {categoriesResult.value.map(category => (
                            <li key={category}>{category}</li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    )
}
