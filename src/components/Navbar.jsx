export default function Navbar({ onLogout }) {
    const user = JSON.parse(localStorage.getItem("User"))

    return (
        <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-semibold text-gray-800">CYEV Panel</h1>
            <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">{user?.name}</span>
                <button
                    onClick={onLogout}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                    Cerrar sesión
                </button>
            </div>
        </header>
    );
}