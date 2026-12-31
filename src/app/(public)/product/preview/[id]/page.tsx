import { getProductById } from "@/app/lib/product"
import FavBtn from "@/components/FavBtn";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type Props = {
    params: Promise<{ id: string }>
}

export default function PreviewPage({ params }: Props) {
    return (
        <Suspense fallback={<p>Loading ...</p>}>
            <ProductPreview params={params} />
        </Suspense>
    )
}

async function ProductPreview({ params }: Props) {
    const { id } = await params;
    const product = await getProductById(id)
    if (!product) {
        notFound();
    }
    return (
        <div className="text-green-500 flex justify-center items-center mt-7">
            <div>
                <h1>Product Review</h1>
                <p>{product.title}</p>
                <p>{product.price}</p>
                <p>{product.stock}</p>
                <FavBtn />
            </div>
        </div>
    )
}
