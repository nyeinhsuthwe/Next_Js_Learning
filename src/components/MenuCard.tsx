"use client";


import { useState } from "react";

type MenuCardProps = {
    name: string;
    price: number;
    stock: number;
};


export default function MenuCard({ name, price, stock }: MenuCardProps) {
    const [quantity, setQuantity] = useState(1);
    const handleIncrement = () => {
        setQuantity((prevQuantity) => (prevQuantity < stock ? prevQuantity + 1 : prevQuantity));
    }
    const handleDecrement = () => {
        setQuantity((prevQuantity) => (prevQuantity > 1 ? prevQuantity - 1 : 1));
    }
    const isOutOfStock = stock === 0;
    let available = "Avaliable";

    if (isOutOfStock) {
        available = "Out of Stock";
    }

    const totalPrice = price * quantity;

    return (
        <div className="bg-white  w-100 p-4 rounded-lg shadow-md ">
            
            <h2 className="text-xl mb-4 text-orange-400 font-bold">{name}</h2>
            <p className="text-lg mb-4 text-green-500">{price}MMK</p>
            <p className={`text-md bg-orange-200 rounded-lg w-30 p-2 text-center mb-4 ${isOutOfStock ? 'text-red-500' : 'text-green-500'}`}>
                {available}
            </p>

            <button className={`${isOutOfStock ? 'bg-gray-300 text-gray-500 py-2 px-4 rounded cursor-not-allowed' : 'bg-orange-400 text-white py-2 px-4 rounded hover:bg-orange-500'}`} disabled={isOutOfStock}>
                Order Now
            </button>
            <button className="bg-gray-300 text-gray-700 py-2 px-4 rounded hover:bg-gray-400 ml-2" onClick={handleIncrement}     disabled={isOutOfStock || quantity >= stock}>
                +
            </button>
            <span className="text-gray-700 ml-2"> {isOutOfStock ? 0 : quantity}</span>
            <button onClick={handleDecrement} className="bg-gray-300 text-gray-700 py-2 px-4 rounded hover:bg-gray-400 ml-2" disabled={isOutOfStock || quantity <= 1}>
                -
            </button>

            <p className="text-lg mt-6 text-green-500 font-bold">Total - {totalPrice}MMK</p>

        </div>

    )
}