import { useState } from "react";
import Layout from "../components/Layout";
import useProductos from "../hooks/useProductos";
import ModalProducto from "../components/ModalProducto";

export default function Productos() {
    const { productos, loading, fetchProductos } = useProductos();
    const [modalVisible, setModalVisible] = useState(false);
    const [modoModal, setModoModal] = useState("agregar");
    const [productoEditando, setProductoEditando] = useState(null);

    const API_URL = "http://localhost:3000/api/";

    const abrirAgregar = () => {
        setModoModal("agregar");
        setProductoEditando(null);
        setModalVisible(true);
    }

    const abrirEditar = (producto) => {
        setModoModal("editar");
        setProductoEditando(producto);
        setModalVisible(true);
    }

    const cerrarModal = () => setModalVisible(false);

    const handleSubmitProducto = async (datos) => {
        try {
            const res = await fetch(
                modoModal === "editar"
                ? `${API_URL}productos/${datos.ProductoId}`
                : `${API_URL}productos`, 
                {
                    method: modoModal === "editar" ? "PUT" : "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(datos)
                }
            )

            if (!res.ok) throw new Error("Error al guardar producto")

            alert(
                modoModal === "editar"
                ? "Producto actualizado"
                : "Producto agregado"
            );
            cerrarModal();
            fetchProductos();
        } catch (error) {
            console.error(error);
            alert("Error al guardar producto");
        }
    }

    const handleEliminar = async (id) => {
        if (!confirm("Estás seguro de eliminar este producto?")) return;

        try {
            await fetch(`${API_URL}productos/${id}`, {
                method: "DELETE"
            });
            alert("Producto eliminado correctamente");
            fetchProductos();
        } catch (error) {
            console.error("Error al eliminar producto:", error);
        }
    }


    return (
        <Layout>
            <h2 className="text-2xl font-bold mb-4">Gestión de Productos</h2>
            <p className="text-gray-700">Aquí puedes añadir, editar o eliminar productos.</p>

            {/* Botón Agregar */}
            <button 
                onClick={abrirAgregar}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 cursor-pointer"
            >
                ➕ Agregar producto
            </button>

            <ModalProducto
                visible={modalVisible}
                onClose={cerrarModal}
                modo={modoModal}
                productoInicial={productoEditando}
                onSubmit={handleSubmitProducto}
            />

            {/* Tabla de Productos */}
            <div className="overflow-x-auto bg-white rounded shadow">
                { loading ? (
                    <p className="p-4">Cargando productos...</p>
                ) : (
                    <table className="min-w-full text-sm">
                        <thead>
                            <tr className="bg-gray-100 text-left">
                                <th className="p-2">ID</th>
                                <th className="p-2">Nombre</th>
                                <th className="p-2">Descripción</th>
                                <th className="p-2">Precio</th>
                                <th className="p-2">Stock</th>
                                <th className="p-2">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {productos.map((producto) => (
                                <tr key={producto.ProductoId} className="border-t">
                                    <td className="p-2">{producto.ProductoId}</td>
                                    <td className="p-2">{producto.Nombre}</td>
                                    <td className="p-2">{producto.Descripcion}</td>
                                    <td className="p-2">S/ {producto.Precio}</td>
                                    <td className="p-2">{producto.StockActual} und.</td>
                                    <td className="p-2 space-x-2">
                                        <button 
                                            onClick={() => abrirEditar(producto)}
                                            className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600 cursor-pointer"
                                        >
                                            📝Editar
                                        </button>
                                        <button 
                                            onClick={() => handleEliminar(producto.ProductoId)}
                                            className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 cursor-pointer"
                                        >
                                            🗑️Eliminar
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </Layout>
    );
}