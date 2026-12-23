import Link from "next/link";

export default function NotFound() {
    return (
        <div>
            <h1>Product Not Found</h1>
            <Link href="/product">
                Back to Products
            </Link>
        </div>
    );
}