export default function Welcome() {
    return (
        <div className="rounded-lg bg-white p-6 shadow-md w-100 ">
            <div className="flex justify-center">
                <div className="rounded-full bg-blue-200 w-10 h-7 p-8 flex items-center justify-center"><span className="text-blue-500 font-bold text-2xl">N</span></div>

            </div>
            <h2 className="text-xl mt-2 text-center font-bold text-slate-900">
                Nyein
            </h2>
            <p className="text-slate-500 mt-2 text-center mb-4">
                Aspiring Next.js Developer
            </p>
            <div className="border-b border-gray-300"></div>

            <h1 className="mt-4 text-slate-600">
                About Me
            </h1>
            <p className="text-slate-500 mt-2">
                I am a passionate web developer with a keen interest in building modern web applications using Next.js. I enjoy learning new technologies and improving my skills to create efficient and user-friendly applications.
            </p>
            <h1 className="mt-4 text-slate-600">
                My Skills
            </h1>
            <div className="flex flex-wrap gap-2 mt-2">
                <div className="mt-2 rounded-2xl bg-blue-200 w-20 h-7 p-4 flex items-center justify-center"><span className="text-blue-500 font-bold text-xs text-center">React.Js</span></div>
                <div className="mt-2 rounded-2xl bg-blue-200 w-20 h-7 p-4 flex items-center justify-center"><span className="text-blue-500 font-bold text-xs text-center">Next.Js</span></div>
                <div className="mt-2 rounded-2xl bg-blue-200 w-20 h-7 p-4 flex items-center justify-center"><span className="text-blue-500 font-bold text-xs text-center">TypeScript</span></div>
            </div>

            <div className="mt-4 rounded-2xl bg-green-200 w-auto h-auto p-4 "><span className="text-green-500 font-bold text-sm">My Goal</span>
            <p className="text-green-500 mt-2">
                Become a Next.js Developer before April 2027.
            </p>
            </div>

        </div>
    );
}