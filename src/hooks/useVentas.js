import { useState, useEffect } from "react"

export default function useVentas() {
    const [ventas, setVentas] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchVentas = async () => {
        setLoading(true)
        try {
            const res = await fetch("http://localhost:3000/api/ventas")
            const data = await res.json()
            setVentas(data)
        } catch (error) {
            console.error("Error al obtener ventas:", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchVentas()
    }, [])

    return { ventas, loading, fetchVentas }
}