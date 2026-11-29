
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { eliminarCurso } from "../../JS/apiCursosASB";

export default function ListaCursos({ cursos, alEditar, alActualizar, alAgregarCarrito }) {

    const navegar = useNavigate();

    const [eliminando, setEliminando] = useState(null);
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");

    async function manejarEliminacion(idCurso, nombreCurso) {

        const confirmar = window.confirm(
            "¿Estás seguro de que deseas eliminar el curso '" + nombreCurso + "'?"
        );

        if (!confirmar) return;

        setEliminando(idCurso);
        setMensaje("");
        setError("");

        try {
            await eliminarCurso(idCurso);
            setMensaje("¡Curso eliminado correctamente!");
            await alActualizar();
        } catch (error) {
            setError(error.message || "No se pudo eliminar el curso.");
        } finally {
            setEliminando(null);
        }
    }

    return (
        <section className="lista-cursos-admin">
            <h2>Listado de cursos</h2>
            {mensaje && <p role="status" aria-live="polite">{mensaje}</p>}
            {error && <p role="alert">{error}</p>}

            <div className="rejilla-cursos-admin">
                {cursos.length > 0 ? (
                    cursos.map((curso) => (
                        <article className="tarjeta-admin" key={curso.id}>
                            <img src={curso.imagen} alt={"Imagen del curso " + curso.nombre} loading="lazy" />

                            <div className="contenido-tarjeta-admin">
                                <h3>{curso.nombre}</h3>
                                <p className="categoria-admin">{curso.categoria}</p>
                                <p>{curso.descripcion}</p>

                                <div className="datos-curso-admin">
                                    <span>Disponibilidad: {curso.stock}</span>
                                    <strong>S/ {curso.precioMensual}</strong>
                                </div>

                                <div className="acciones-tarjeta-admin">
                                    <button type="button" onClick={() => alEditar(curso)}>Editar</button>

                                    <button type="button" onClick={() => manejarEliminacion(curso.id, curso.nombre)} disabled={eliminando !== null}>
                                        {eliminando === curso.id ? "Eliminando..." : "Eliminar"}
                                    </button>

                                    <button type="button" onClick={() => navegar("/detalle-curso/" + curso.id)}>Ver detalles</button>

                                    <button type="button" onClick={() => alAgregarCarrito(curso)}>
                                        Agregar al carrito
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))
                ) : (
                    <p>No se encontraron cursos.</p>
                )}
            </div>
        </section>
    );
}
