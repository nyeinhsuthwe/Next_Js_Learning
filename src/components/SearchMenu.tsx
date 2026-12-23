"use client";

import { useEffect, useRef, useState } from "react";
import MenuCard from "@/components/MenuCard";

type Food = {
    id: number;
    name: string;
    price: number;
    stock: number;
};

type SearchMenuProps = {
    foods: Food[];
};

export default function SearchMenu({ foods }: SearchMenuProps) {
    const [search, setSearch] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const input = inputRef.current;
        if (!input) return;

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape" && !event.isComposing) {
                setSearch("");
            }
        }

        input.addEventListener("keydown", handleKeyDown);
        return () => input.removeEventListener("keydown", handleKeyDown);
    }, []);

    function clearSearch() {
        setSearch("");
        inputRef.current?.focus();
    }

    const filteredFoods = foods.filter((food) =>
        food.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <div className="flex flex-wrap items-center gap-2 justify-center mt-4">
                <input
                    ref={inputRef}
                    aria-label="Search menu"
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="bg-orange-200 text-gray-600 p-2"
                    placeholder="Search..."
                />

                <button
                    type="button"
                    onClick={clearSearch}
                    disabled={!search}
                    className="rounded bg-orange-600 px-3 py-2 text-white hover:bg-orange-700 disabled:opacity-50"
                >
                    Clear
                </button>

                <p role="status" className="text-sm text-gray-500">
                    {filteredFoods.length} {filteredFoods.length === 1 ? "product" : "products"} found
                </p>

                <p className="text-gray-600">{search}</p>
            </div>

            <div className="flex gap-3 justify-center mt-6">
                {filteredFoods.length === 0 ? (
                    <p>No products found</p>
                ) : (
                    filteredFoods.map((food) => (
                        <MenuCard
                            key={food.id}
                            name={food.name}
                            price={food.price}
                            stock={food.stock}
                        />
                    ))
                )}
            </div>
        </div>
    );
}
