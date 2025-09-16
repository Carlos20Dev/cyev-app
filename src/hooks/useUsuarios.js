import { useState, useEffect } from "react";

export default function useUsuarios() {
    const [usuarios, setUsuarios] = useState([]);
    const [loading, setLoading] = useState(true);

    const API_URL = "http://localhost:3000/api/";

    const fetchUsuarios = async () => {
        setLoading(true);
        try {
            const response = await fetch(`${API_URL}usuarios`);
            const data = await response.json();
            setUsuarios(data);
        } catch (error) {
            console.error("Error al obtener usuarios:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsuarios();
    }, []);

    return { usuarios, loading, fetchUsuarios };
}