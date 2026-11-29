
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { obtenerCursoPorId } from "../JS/apiCursosASB";

export default function DetalleCurso() {

    // OBTENER EL ID DE LA URL
    const { id } = useParams();

    const navegar = useNavigate();

    const [curso, setCurso] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    // CONSULTAR CURSO
    useEffect(() => {

        async function cargarDetalle() {

            try {

                const datos = await obtenerCursoPorId(id);

                setCurso(datos);

            } catch (error) {

                setError(error.message);

            } finally {

                setCargando(false);

            }
        }

        cargarDetalle();

    }, [id]);

    if (cargando) {
        return <p>Cargando información del curso...</p>;
    }

    if (error) {
        return (
            <main>
                <p>{error}</p>

                <button onClick={() => navegar("/reservar-cursos")}>
                    Volver al catálogo
                </button>
            </main>
        );
    }

    return (

        <main>

            <h1>Detalle del curso</h1>

            {curso && (

                <article>

                    <img
                        src={curso.imagen}
                        alt={"Imagen del curso " + curso.nombre}
                        width="350"
                    />

                    <h2>{curso.nombre}</h2>

                    <p>
                        <strong>ID:</strong> {curso.id}
                    </p>

                    <p>
                        <strong>Categoría:</strong> {curso.categoria}
                    </p>

                    <p>
                        <strong>Descripción:</strong> {curso.descripcion}
                    </p>

                    <p>
                        <strong>Disponibilidad:</strong> {curso.stock}
                    </p>

                    <p>
                        <strong>Precio mensual:</strong> S/ {curso.precioMensual}
                    </p>

                    <button
                        type="button"
                        onClick={() => navegar("/reservar-cursos")}
                    >
                        Volver al catálogo
                    </button>

                </article>

            )}

        </main>
    );
}
