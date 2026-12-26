import Link from "next/link";
import { foods } from "../foods";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type Props = {
    params: Promise<{ id: string }>;
};


export default function ProductDetail({params}:Props){
    return(
        <Suspense>
            <ProductDetailPage params={params}/>
        </Suspense>
    )
}


async function ProductDetailPage({ params }: Props) {
    const { id } = await params;
    const product = foods.find((food) => String(food.id) === id);

    if (!product) {
        notFound();
    }

    return (
        <div className="text-gray-500 flex flex-col justify-center items-center mt-7">
            <h1>Product Detail</h1>
            <p>Product ID: {product.id}</p>

            <Link href="/product">
                Back to Products
            </Link>
        </div>
    );
}
