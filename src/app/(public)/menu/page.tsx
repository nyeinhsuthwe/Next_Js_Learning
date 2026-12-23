import SearchMenu from "@/components/SearchMenu";


const foods = [
    { id: 1, name: "Pizza", price: 10000 , stock: 10},
    { id: 2, name: "Burger", price: 8000 , stock: 5},
    { id: 3, name: "Fried Chicken", price: 12000 , stock: 0},
]



export default function Menu() {
    return (
        <div>
            <h1 className="text-gray-500 text-center font-bold text-2xl mt-4">Explore Your Food!</h1>
            <p className="text-gray-600 text-center mt-2">Discover the best street food in your area!</p>
            <SearchMenu foods={foods} />
        </div>
    )
}
