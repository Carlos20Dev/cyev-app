import Layout from "../components/Layout";
import ModalVenta from "../components/ModalVenta";
import ModalDetalleVenta from "../components/ModalDetalleVenta";
import useVentas from "../hooks/useVentas";
import { useState } from "react";

export default function Ventas() {
  const { ventas, loading, fetchVentas } = useVentas();
  const [mostrarModal, setMostrarModal] = useState(false);
  const [modoModal, setModoModal] = useState("agregar");
  const [ventaEditando, setVentaEditando] = useState(null);
  const [mostrarDetalle, setMostrarDetalle] = useState(false);
  const [ventaIdSeleccionada, setVentaIdSeleccionada] = useState(null);

  const API_URL = "http://localhost:3000/api/";

  const abrirAgregar = () => {
    setModoModal("agregar");
    setMostrarModal(true);
    setVentaEditando(null);
  };

  const abrirEditar = (venta) => {
    setModoModal("editar");
    setMostrarModal(true);
    setVentaEditando(venta);
  };

  const abrirDetalle = (id) => {
    setMostrarDetalle(true);
    setVentaIdSeleccionada(id);
  };

  const cerrarModal = () => setMostrarModal(false);
  const cerrarDetalle = () => setMostrarDetalle(false);

  const handleSubmitVenta = async (datos) => {
    try {
      const res = await fetch(
        modoModal === "editar"
          ? `${API_URL}ventas/${datos.id}`
          : `${API_URL}ventas`,
        {
          method: modoModal === "editar" ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(datos),
        }
      );

      if (!res.ok) throw new Error("Error al guardar venta");

      alert(modoModal === "editar" ? "Venta actualizada" : "Venta registrada");
      cerrarModal();
      fetchVentas();
    } catch (error) {
      console.error(error);
      alert("Hubo un problema al registrar la venta");
    }
  };

  const handleEliminar = async (id) => {
    if (!confirm("¿Estás seguro de eliminar esta venta?")) return;
    try {
      await fetch(`${API_URL}ventas/${id}`, { method: "DELETE" });
      alert("Venta eliminada");
      fetchVentas();
    } catch (error) {
      console.error(error);
      alert("Error al eliminar la venta");
    }
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Historial de Ventas</h2>
        <button
          onClick={abrirAgregar}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          ➕ Registrar venta
        </button>
      </div>

      <ModalVenta
        visible={mostrarModal}
        onClose={cerrarModal}
        onSubmit={handleSubmitVenta}
        modo={modoModal}
      />
      <ModalDetalleVenta
        visible={mostrarDetalle}
        onClose={cerrarDetalle}
        ventaId={ventaIdSeleccionada}
      />

      <div className="overflow-x-auto bg-white rounded shadow">
        {loading ? (
          <p className="p-4">Cargando ventas...</p>
        ) : (
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-2">ID</th>
                <th className="p-2">ID Vendedor</th>
                <th className="p-2">Vendedor</th>
                <th className="p-2">Fecha</th>
                <th className="p-2">Total</th>
                <th className="p-2">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {ventas.ventas.map((venta) => (
                <tr key={venta.VentaId} className="border-t">
                  <td className="p-2">{venta.VentaId}</td>
                  <td className="p-2">{venta.UsuarioId}</td>
                  <td className="p-2">{venta.Vendedor}</td>
                  <td className="p-2">{venta.Fecha}</td>
                  <td className="p-2">{venta.Total}</td>
                  <td className="p-2 space-x-3">
                    <button
                      onClick={() => abrirEditar(venta)}
                      className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleEliminar(venta.VentaId)}
                      className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                    >
                      Eliminar
                    </button>
                    <button
                      onClick={() => abrirDetalle(venta.VentaId)}
                      className="bg-gray-500 text-white px-2 py-1 rounded hover:bg-gray-600"
                    >
                      Ver detalle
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
