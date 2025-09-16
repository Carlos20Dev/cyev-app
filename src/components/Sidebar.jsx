import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="bg-gray-800 text-white w-64 min-h-screen p-6">
      <nav className="flex flex-col gap-4">
        <Link to="/dashboard" className="hover:text-blue-300">Inicio</Link>
        <Link to="/productos" className="hover:text-blue-300">Productos</Link>
        <Link to="/ventas" className="hover:text-blue-300">Ventas</Link>
        <Link to="/usuarios" className="hover:text-blue-300">Usuarios</Link>
      </nav>
    </aside>
  );
}