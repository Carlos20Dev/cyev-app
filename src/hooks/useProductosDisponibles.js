import { useState, useEffect, use } from "react"

export default function useProductosDisponibles() {
    const [productos, setProductos] = useState([])

    const API_URL = "http://localhost:3000/api/"

    useEffect(() => {
        fetch(`${API_URL}productos`)
            .then(res => res.json())
            .then(data => setProductos(data))
            .catch((err) => console.error("Error al obtener productos:", err))
    }, [])

    return productos
}