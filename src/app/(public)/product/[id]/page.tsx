import ProductInfo from "@/components/ProductInfo";
import ProductModal from "@/components/ProductModal";
import { getProductById } from "@/app/lib/product";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type Props = {
    params: Promise<{ id: string }>;
};


export default function ProductDetail({params}:Props){
    return(
        <Suspense fallback={<p className="mt-7 text-center">Loading product...</p>}>
            <ProductDetailPage params={params}/>
        </Suspense>
    )
}


async function ProductDetailPage({ params }: Props) {
    const { id } = await params;
    const product = await getProductById(id);
    if (!product) notFound();
    
    return (
        <div className="text-gray-500 flex flex-col justify-center items-center mt-7">
            <h1 className="text-2xl font-bold">{product.title} Detail</h1>
            <ProductModal key={product.id} productName={product.title}>
                <ProductInfo product={product} />
            </ProductModal>

            <Link href="/product">
                Back to Products
            </Link>
        </div>
    );
}
