
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { obtenerCursoPorId } from "../JS/apiCursosASB";
import { useIdioma } from "../context/IdiomaContext";

export default function DetalleCurso() {

    const { id } = useParams();
    const navegar = useNavigate();
    const { idioma, textos } = useIdioma();
    const t = textos.reservarCursos;

    const [curso, setCurso] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const region = { es: "es-PE", en: "en-US", fr: "fr-FR" };
    const moneda = { es: "PEN", en: "USD", fr: "EUR" };

    // CONSULTAR LOS DATOS DEL CURSO EN LA API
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

    // OBTENER EL TEXTO DEL CURSO SEGÚN EL IDIOMA SELECCIONADO
    function obtenerTraduccion(campo) {
        return curso.traducciones?.[idioma]?.[campo] || curso[campo];
    }

    // MOSTRAR EL PRECIO CON LA MONEDA DEL IDIOMA ACTUAL
    function formatearPrecio(precio) {
        return new Intl.NumberFormat(region[idioma] || "es-PE", { style: "currency", currency: moneda[idioma] || "PEN" }).format(Number(precio));
    }

    if (cargando) {
        return <main className="detalle-curso-contenedor"><p className="detalle-curso-mensaje">{t.cargando}</p></main>;
    }

    if (error || !curso) {
        return <main className="detalle-curso-contenedor"><section className="detalle-curso-error"><h1>{t.error}</h1><p>{error || t.sinResultados}</p><button type="button" onClick={() => navegar("/reservar-cursos")}>{t.volverCatalogo}</button></section></main>;
    }

    return (
        <main className="detalle-curso-contenedor">
            <section className="detalle-curso-tarjeta">
                <div className="detalle-curso-imagen">
                    <img src={curso.imagen} alt={"Imagen del curso " + obtenerTraduccion("nombre")} />
                </div>
                <div className="detalle-curso-informacion">
                    <span className="detalle-curso-etiqueta">{obtenerTraduccion("categoria")}</span>
                    <h1>{obtenerTraduccion("nombre")}</h1>
                    <p className="detalle-curso-descripcion">{obtenerTraduccion("descripcion")}</p>
                    <div className="detalle-curso-datos">
                        <div><span>ID del curso</span><strong>{curso.id}</strong></div>
                        <div><span>{t.stock}</span><strong>{curso.stock}</strong></div>
                        <div><span>{t.precio}</span><strong className="detalle-curso-precio">{formatearPrecio(curso.precioMensual)}</strong></div>
                    </div>
                    <div className="detalle-curso-acciones">
                        <button type="button" onClick={() => navegar("/reservar-cursos")}>{t.volverCatalogo}</button>
                    </div>
                </div>
            </section>
        </main>
    );
}
