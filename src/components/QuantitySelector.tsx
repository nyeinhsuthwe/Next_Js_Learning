"use client";

import { useState } from "react";

type Props = {
    price: number;
    stock: number;
};

export default function QuantitySelector({ price, stock }: Props) {
    const [quantity, setQuantity] = useState(stock > 0 ? 1 : 0);

    return (
        <div className="space-y-3">
            {stock === 0 && <p>Out of stock</p>}
            <div role="group" aria-label="Quantity" className="flex items-center gap-3">
                <span>Quantity</span>
                <button
                    type="button"
                    aria-label="Decrease quantity"
                    disabled={quantity <= 1}
                    onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                    className="rounded border px-3 py-1 disabled:opacity-40"
                >
                    −
                </button>
                <output aria-live="polite">{quantity}</output>
                <button
                    type="button"
                    aria-label="Increase quantity"
                    disabled={quantity >= stock}
                    onClick={() => setQuantity((current) => Math.min(stock, current + 1))}
                    className="rounded border px-3 py-1 disabled:opacity-40"
                >
                    +
                </button>
            </div>
            <p aria-live="polite">Total - {(price * quantity).toLocaleString("en-US")} ks</p>
        </div>
    );
}
