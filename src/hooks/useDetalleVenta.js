import { useState, useEffect } from "react";

export default function useDetalleVenta(ventaId) {
  const [detalle, setDetalle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!ventaId) return;

    const fetchDetalle = async () => {
      setLoading(true);
      try {
        const res = await fetch(`http://localhost:3000/api/ventas/${ventaId}`);
        const data = await res.json();
        setDetalle(data);
      } catch (error) {
        console.error("Error al obtener detalle de venta:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetalle();
  }, [ventaId]);

  return { detalle, loading };
}
