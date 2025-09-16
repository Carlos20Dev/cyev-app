import { useState } from "react";
import Layout from "../components/Layout";
import useUsuarios from "../hooks/useUsuarios";
import ModalUsuario from "../components/ModalUsuario";

export default function Usuarios() {
    const { usuarios, loading, fetchUsuarios } = useUsuarios();
    const [modalVisible, setModalVisible] = useState(false)
    const [modoModal, setModoModal] = useState("agregar")
    const [usuarioEditando, setUsuarioEditando] = useState(null)

    const API_URL = "http://localhost:3000/api/";

    const abrirAgregar = () => {
        setModoModal("agregar")
        setUsuarioEditando(null)
        setModalVisible(true)
    }

    const abrirEditar = (usuario) => {
        setModoModal("editar")
        setUsuarioEditando(usuario)
        setModalVisible(true)
    }

    const cerrarModal = () => setModalVisible(false)

    const handleSubmitUsuario = async (datos) => {
        try {
            const res = await fetch(
                modoModal === "editar"
                ? `${API_URL}usuarios/${datos.UsuarioID}`
                : `${API_URL}usuarios`,
                {
                    method: modoModal === "editar" ? "PUT" : "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(datos)
                }
            )

            if (!res.ok) throw new Error("Error al guardar producto")

            alert(
                modoModal === "editar"
                ? "Usuario actualizado"
                : "Usuario agregado"
            )
            cerrarModal()
            fetchUsuarios()
        } catch (error) {
            console.error(error)
            alert("Error al guardar usuario")
        }
    }

    const handleEliminar = async (id) => {
        if (!confirm("Estas seguro de eliminar este producto?")) return;

        try {
            await fetch(`${API_URL}usuarios/${id}`, {
                method: "DELETE"
            })
            alert("Usuario eliminado correctamente")
            fetchUsuarios()
        } catch (error) {
            console.error("Error al eliminar producto: ", error)
        }
    }

    return (
        <Layout>
            <h2 className="text-2xl font-bold mb-4">Gestión de Usuarios</h2>

            <button 
                onClick={abrirAgregar}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 cursor-pointer"
            >
                Nuevo Usuario
            </button>

            <ModalUsuario
                visible={modalVisible}
                onClose={cerrarModal}
                modo={modoModal}
                usuarioInicial={usuarioEditando}
                onSubmit={handleSubmitUsuario}
            />

            {/* Tabla de Usuarios */}
            <div className="overflow-x-auto bg-white rounded shadow">
                { loading ? (
                    <p className="p-4">Cargando Usuarios...</p>
                ) : (
                    <table className="min-w-full text-sm">
                        <thead>
                            <tr className="bg-gray-100 text-left">
                                <th className="p-2">ID</th>
                                <th className="p-2">Nombre Completo</th>
                                <th className="p-2">Correo</th>
                                <th className="p-2">Rol</th>
                                <th className="p-2">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {usuarios.map((usuario) => (
                                <tr key={usuario.UsuarioID} className="border-t">
                                    <td className="p-2">{usuario.UsuarioID}</td>
                                    <td className="p-2">{usuario.NombreCompleto}</td>
                                    <td className="p-2">{usuario.Correo}</td>
                                    <td className="p-2">{usuario.RoleId}</td>
                                    <td className="p-2 space-x-2">
                                        <button
                                            onClick={() => abrirEditar(usuario)}
                                            className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600 cursor-pointer"
                                        >Editar</button>
                                        <button
                                            onClick={() => handleEliminar(usuario.UsuarioID)}
                                            className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 cursor-pointer"
                                        >Eliminar</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </Layout>
    )
}