import "server-only";
import type { Product } from "@/app/types/product";
import QuantitySelector from "./QuantitySelector";

export default function ProductInfo({ product }: { product: Product }) {
    return (
        <section className="space-y-3 rounded border border-green-500 p-5">
            <h2 className="text-xl font-bold">{product.title}</h2>
            <p>Price - {product.price.toLocaleString("en-US")} ks</p>
            <p>Stock - {product.stock}</p>
            <QuantitySelector key={product.id} price={product.price} stock={product.stock} />
        </section>
    );
}
