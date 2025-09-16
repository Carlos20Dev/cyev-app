import { useState, useEffect } from "react";

export default function ModalProducto({ visible, onClose, onSubmit, modo = "agregar", productoInicial = {} }) {
    const [form, setform] = useState({
        Nombre: "",
        Descripcion: "",
        Precio: "",
        StockActual: "",
    });

    useEffect(() => {
        if (modo === "editar" && productoInicial) {
            setform(productoInicial)
        } 
    }, [modo, productoInicial])

    const handleChange = (e) => {
        setform({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(form);
        setform({ Nombre: "", Descripcion: "", Precio: "", StockActual: "" });
    };

    if (!visible) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 transition-opacity duration-300">
            <div className="bg-white p-6 rounded shadow-md w-full max-w-md animate-fade-in">
                <h3 className="text-xl font-bold mb-4">
                    {modo === "editar" ? "Editar Producto" : "Agregar Producto"}
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        name="Nombre"
                        value={form.Nombre}
                        onChange={handleChange}
                        placeholder="Nombre del producto"
                        className="w-full border p-2 rounded"
                        required
                    />
                    <input
                        name="Descripcion"
                        value={form.Descripcion}
                        onChange={handleChange}
                        placeholder="Descripción del producto"
                        className="w-full border p-2 rounded"
                    />
                    <input
                        name="Precio"
                        value={form.Precio}
                        onChange={handleChange}
                        placeholder="Precio"
                        type="number"
                        className="w-full border p-2 rounded"
                        required
                    />
                    <input
                        name="StockActual"
                        value={form.StockActual}
                        onChange={handleChange}
                        placeholder="Stock"
                        type="number"
                        className="w-full border p-2 rounded"
                        required
                    />
                    <div className="flex justify-end space-x-2">
                        <button 
                            type="button" 
                            onClick={onClose} 
                            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                        >
                            Guardar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}