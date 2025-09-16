import { useState } from "react";
import useProductosDisponibles from "../hooks/useProductosDisponibles";

export default function ModalVenta({ visible, onClose, onSubmit, modo = "agregar" }) {
  const productosDisponibles = useProductosDisponibles();
  const [items, setItems] = useState([]);

  // Obtener Usuario logueado
  const usuario = JSON.parse(localStorage.getItem("usuario"));
  const UsuarioId = usuario?.id

  // Fecha en formato "YYYY-MM-DDTHH:mm:ss"
  const getFechaFormatoAPI = () => {
      const ahora = new Date();
    
      const año = ahora.getFullYear();
      const mes = String(ahora.getMonth() + 1).padStart(2, "0");
      const dia = String(ahora.getDate()).padStart(2, "0");
      const horas = String(ahora.getHours()).padStart(2, "0");
      const minutos = String(ahora.getMinutes()).padStart(2, "0");
      const segundos = String(ahora.getSeconds()).padStart(2, "0");
    
      return `${año}-${mes}-${dia}T${horas}:${minutos}:${segundos}`;
  }

  const agregarProducto = () => {
    setItems([...items, { productoId: "", cantidad: 1 }]);
  };

  const actualizarItem = (index, campo, valor) => {
    const nuevos = [...items];
    nuevos[index][campo] = campo === "cantidad" ? parseInt(valor) : valor;
    setItems(nuevos);
  };

  const eliminarItem = (index) => {
    const nuevos = [...items];
    nuevos.splice(index, 1);
    setItems(nuevos);
  };

  const calcularSubtotal = (item) => {
    const producto = productosDisponibles.find(
      (p) => p.ProductoId === parseInt(item.productoId)
    );
    return producto ? producto.Precio * item.cantidad : 0;
  };

  const calcularTotal = () => {
    return items.reduce((sum, item) => sum + calcularSubtotal(item), 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validar stock
    const errores = items.filter((item) => {
        const producto = productosDisponibles.find(
            (p) => p.ProductoId === parseInt(item.productoId)
        );
        return !producto || item.cantidad > producto.StockActual;
    });

    if (errores.length > 0) {
        alert("Hay productos con cantidad mayor al stock disponible")
        return
    }

    const Productos = items.map((item) => {
      const producto = productosDisponibles.find(
        (p) => p.ProductoId === parseInt(item.productoId)
      );
      return {
        ProductoId: parseInt(item.productoId),
        Cantidad: item.cantidad,
        PrecioUnitario: producto ? producto.Precio : 0,
      }
    });

    const venta = {
        UsuarioId,
        Fecha: getFechaFormatoAPI(),
        Productos
    }
    console.log(venta);
    onSubmit(venta);
    setItems([]);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-xl animate-fade-in">
        <h3 className="text-xl font-bold mb-4">Registrar Venta</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          {items.map((item, index) => (
            <div key={index} className="flex gap-2 items-center">
              <select
                value={item.productoId}
                onChange={(e) =>
                  actualizarItem(index, "productoId", e.target.value)
                }
                className="w-1/2 border p-2 rounded"
                required
              >
                <option value="">Seleccionar producto</option>
                {productosDisponibles.map((p) => (
                  <option key={p.ProductoId} value={p.ProductoId}>
                    {p.Nombre} - S/. {p.Precio} (Stock: {p.StockActual})
                  </option>
                ))}
              </select>
              <input
                type="number"
                min="1"
                value={item.cantidad}
                onChange={(e) =>
                  actualizarItem(index, "cantidad", e.target.value)
                }
                className="w-1/4 border p-2 rounded"
                required
              />
              <span className="w-1/4 text-right text-sm">
                S/. {calcularSubtotal(item).toFixed(2)}
              </span>
              <button
                type="button"
                onClick={() => eliminarItem(index)}
                className="text-red-500 text-sm"
              >
                ✕
              </button>
            </div>
          ))}

          <button
            type="button"
            onClick={agregarProducto}
            className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
          >
            ➕ Agregar producto
          </button>

          <div className="text-right text-lg font-semibold mt-4">
            Total: S/. {calcularTotal().toFixed(2)}
          </div>

          <div className="flex justify-end space-x-2 mt-6">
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
              Registrar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
