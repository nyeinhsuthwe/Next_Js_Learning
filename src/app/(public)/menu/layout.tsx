export default function MenuLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className=" min-h-screen bg-orange-50">
            <header className="bg-orange-400 text-white p-4">
                <div className="flex justify-between">
                    <h1 className="text-xl font-bold">Street Food</h1>
                    <button className="text-orange-400 bg-white hover:bg-orange-200 text-orange-400 font-bold py-2 px-4 rounded">
                        Order Now
                    </button>
                </div>
            </header>
            <main className=" p-4 mt-6">{children}</main>
           
        </div>
    );
}