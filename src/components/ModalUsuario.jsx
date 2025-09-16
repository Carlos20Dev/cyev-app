import { useState, useEffect } from "react";

export default function ModalUsuario({ visible, onClose, onSubmit, modo = "agregar", usuarioInicial = {} }) {
    const [form, setForm] = useState({
        NombreCompleto: "",
        Correo: "",
        RoleId: "",
    })

    useEffect(() => {
        if (modo === "editar" && usuarioInicial) {
            setForm(usuarioInicial)
        }
    }, [modo, usuarioInicial])

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        onSubmit(form)
        setForm({ NombreCompleto: "", Correo: "", RoleId: "" })
    }

    if (!visible) return null

    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 transition-opacity duration-300">
            <div className="bg-white p-6 rounded shadow-md w-full max-w-md animate-fade-in">
                <h3 className="text-xl font-bold mb-4">
                    {modo === "editar" ? "Editar Producto" : "Agregar Producto"}
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        name="NombreCompleto"
                        value={form.NombreCompleto}
                        onChange={handleChange}
                        placeholder="Nombre Completo"
                        className="w-full border p-2 rounded"
                        required
                    />
                    <input
                        name="Correo"
                        value={form.Correo}
                        onChange={handleChange}
                        placeholder="Correo"
                        type="email"
                        className="w-full border p-2 rounded"
                    />
                    {/* <input
                        name="PasswordHash"
                        value={form.PasswordHash}
                        onChange={handleChange}
                        placeholder="Contraseña"
                        type="password"
                        className="w-full border p-2 rounded"
                        required
                    /> */}
                    <input
                        name="RoleId"
                        value={form.RoleId}
                        onChange={handleChange}
                        placeholder="Id Rol"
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