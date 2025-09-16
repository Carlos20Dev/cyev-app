import useDetalleVenta from "../hooks/useDetalleVenta";
import { format } from "date-fns";

export default function ModalDetalleVenta({ visible, onClose, ventaId }) {
  const { detalle, loading } = useDetalleVenta(ventaId);

  if (!visible || !ventaId) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 transition-opacity duration-300">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-lg animate-fade-in">
        <h3 className="text-xl font-bold mb-4">Detalle de Venta</h3>

        {loading ? (
          <p>Cargando detalle...</p>
        ) : (
          <>
            <div className="space-y-2 mb-4 text-sm text-gray-700">
              <p>
                <strong>ID:</strong> {detalle.VentaId}
              </p>
              <p>
                <strong>Vendedor:</strong> {detalle.Vendedor}
              </p>
              <p>
                <strong>Fecha:</strong>{" "}
                {format(new Date(detalle.Fecha), "dd/MM/yyyy HH:mm")}
              </p>
            </div>

            <table className="w-full text-sm border rounded overflow-hidden">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 text-left">Producto</th>
                  <th className="p-2 text-right">Cantidad</th>
                  <th className="p-2 text-right">Precio</th>
                  <th className="p-2 text-right">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {detalle.Detalles.map((p, i) => (
                  <tr key={i} className="border-t">
                    <td className="p-2">{p.Producto}</td>
                    <td className="p-2 text-right">{p.Cantidad}</td>
                    <td className="p-2 text-right">
                      S/. {p.PrecioUnitario.toFixed(2)}
                    </td>
                    <td className="p-2 text-right">
                      S/. {p.Subtotal.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-4 text-sm text-gray-800">
              <p>
                <strong>Total venta:</strong> S/. {detalle.Total.toFixed(2)}
              </p>
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={onClose}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Cerrar
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
