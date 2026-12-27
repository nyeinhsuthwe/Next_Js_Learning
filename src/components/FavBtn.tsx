"use client"
import { useState } from "react"

export default function FavBtn() {
    const [fav, setFav] = useState(false);

    return (
        <div>
            <button type="button" onClick={() => setFav((previous) => !previous)} className="inline-block text-white bg-green-500 px-3 py-2 rounded mt-4"> {fav ? "Remove From" : "Add To"} Favorite</button>
            <p>{fav ? "Added to Fav" : "Not add to Fav yet" }</p>
        </div>
    )
}


