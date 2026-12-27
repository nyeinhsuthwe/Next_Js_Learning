"use client";

import { useId, useState } from "react";

export default function ProductModal({
    children,
    productName,
}: {
    children: React.ReactNode;
    productName: string;
}) {
    const [show, setShow] = useState(false);
    const contentId = useId();

    return (
        <div>
            <button
                type="button"
                aria-expanded={show}
                aria-controls={contentId}
                className="my-4 rounded bg-green-600 px-4 py-2 text-white"
                onClick={() => setShow((previous) => !previous)}
            >
                {show ? "Hide" : "Show"} {productName} details
            </button>

            <div id={contentId} hidden={!show}>{children}</div>
        </div>
    );
}
