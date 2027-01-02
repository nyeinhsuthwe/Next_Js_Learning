import ProductDashboard from "@/components/ProductDashboard";
import { Suspense } from "react";

export default function AdminProductPage() {
    return (
        <div>
            <Suspense fallback={<p role="status">Loading products and categories...</p>}>
                <ProductDashboard />
            </Suspense>
        </div>
    )
}
