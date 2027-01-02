import { getProductCategories } from "@/app/lib/product"

export default async function Category() {

    const categories = await getProductCategories()
    if (categories.length === 0) {
        return <p>No categories available.</p>
    }

    return (

        <div className="flex flex-wrap gap-3 justify-center mt-7">
            {categories.map(category => (
                <span key={category}>
                    {category}
                </span>
            ))}
        </div>
    )
}