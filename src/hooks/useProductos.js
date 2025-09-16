import { useState, useEffect } from "react";

export default function useProductos() {
    const [productos, setProductos] = useState([]);
    const [loading, setLoading] = useState(true);

    // API
    const API_URL = "http://localhost:3000/";

    const fetchProductos = async () => {
        setLoading(true);
        try {
            const response = await fetch(
                `${API_URL}api/productos`
            );
            const data = await response.json();
            setProductos(data);
        } catch (error) {
            console.error("Error al obtener productos:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProductos();
    }, []);

    return { productos, loading, fetchProductos };
}