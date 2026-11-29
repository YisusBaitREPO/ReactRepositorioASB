
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { eliminarCurso } from "../../JS/apiCursosASB";
import { useIdioma } from "../../context/IdiomaContext";

export default function ListaCursos({ cursos, alEditar, alActualizar, alAgregarCarrito }) {

    const navegar = useNavigate();

    // Obtiene el idioma seleccionado y sus traducciones.
    const { idioma, textos } = useIdioma();
    const t = textos.reservarCursos;

    // Configura la región y moneda según el idioma.
    const region = {
        es: "es-PE",
        en: "en-US",
        fr: "fr-FR"
    };

    const moneda = {
        es: "PEN",
        en: "USD",
        fr: "EUR"
    };

    const [eliminando, setEliminando] = useState(null);
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");

    // Convierte el precio al formato correspondiente al idioma.
    function formatearPrecio(precio) {
        return new Intl.NumberFormat(region[idioma] || "es-PE", {
            style: "currency",
            currency: moneda[idioma] || "PEN"
        }).format(Number(precio));
    }

    // Elimina un curso después de solicitar confirmación.
    async function manejarEliminacion(idCurso, nombreCurso) {

        const confirmar = window.confirm(
            t.confirmarEliminar + " '" + nombreCurso + "'?"
        );

        if (!confirmar) return;

        setEliminando(idCurso);
        setMensaje("");
        setError("");

        try {
            await eliminarCurso(idCurso);
            setMensaje(t.eliminado);
            await alActualizar();
        } catch (error) {
            setError(error.message || t.errorEliminar);
        } finally {
            setEliminando(null);
        }
    }

    return (
        <section className="lista-cursos-admin">

            <h2>{t.listadoTitulo}</h2>

            {mensaje && <p role="status" aria-live="polite">{mensaje}</p>}
            {error && <p role="alert">{error}</p>}

            <div className="rejilla-cursos-admin">

                {cursos.length > 0 ? (
                    cursos.map(curso => (

                        <article className="tarjeta-admin" key={curso.id}>

                            <img
                                src={curso.imagen}
                                alt={curso.nombre}
                                loading="lazy"
                            />

                            <div className="contenido-tarjeta-admin">

                                <h3>{curso.nombre}</h3>

                                <p className="categoria-admin">
                                    {curso.categoria}
                                </p>

                                <p>{curso.descripcion}</p>

                                <div className="datos-curso-admin">

                                    <span>
                                        {t.stock}: {curso.stock}
                                    </span>

                                    <strong>
                                        {formatearPrecio(curso.precioMensual)}
                                    </strong>

                                </div>

                                <div className="acciones-tarjeta-admin">

                                    <button
                                        type="button"
                                        onClick={() => alEditar(curso)}
                                    >
                                        {t.editar}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => manejarEliminacion(curso.id, curso.nombre)}
                                        disabled={eliminando !== null}
                                    >
                                        {eliminando === curso.id
                                            ? t.eliminando
                                            : t.eliminar}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => navegar("/detalle-curso/" + curso.id)}
                                    >
                                        {t.verDetalles}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => alAgregarCarrito(curso)}
                                    >
                                        {t.agregar}
                                    </button>

                                </div>

                            </div>

                        </article>

                    ))
                ) : (
                    <p>{t.sinResultados}</p>
                )}

            </div>

        </section>
    );
}
