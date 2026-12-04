export default function ProjectSidebar() {
    return (
        <aside className="w-1/3 ps-8 py-16 bg-stone-900 text-stone-50 md:w-72 rounded-r-xl">
            <h2 className="mb-8 font-bold uppercase md:text-xl text-stone-200">Your Projects</h2>
            <div>
                <button className="cursor-pointer py-2 px-4 text-xs md:text-base rounded-md bg-stone-700 text-stone-40 hover:bg-stone-600 hover:text-stone-100">
                    + Add Project
                </button>
            </div>
        </aside>
    );
}