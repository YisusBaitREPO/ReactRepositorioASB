
import { useEffect, useState } from "react";
import { useIdioma } from "../context/IdiomaContext";

import { obtenerCursos, obtenerCategorias } from "../JS/apiCursosASB";

import GestionarCategorias from "../componentes/modulos/GestionarCategorias";
import FormularioCurso from "../componentes/modulos/FormularioCurso";
import ListaCursos from "../componentes/modulos/ListarCursos";
import FiltroCursos from "../componentes/modulos/FiltroCursos";
import CarritoCompras from "../componentes/modulos/CarritoCompras";

export default function ReservarCursos() {

    // Obtiene el idioma seleccionado y las traducciones del proyecto.
    const { idioma, textos } = useIdioma();
    const t = textos.reservarCursos;

    // Configura la región y moneda según el idioma seleccionado.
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

    // Formatea los precios según el idioma y la moneda seleccionados.
    function formatearPrecio(precio) {
        return new Intl.NumberFormat(region[idioma] || "es-PE", {
            style: "currency",
            currency: moneda[idioma] || "PEN"
        }).format(Number(precio));
    }

    const [cursos, setCursos] = useState([]);
    const [listaCategorias, setListaCategorias] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const [busqueda, setBusqueda] = useState("");
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("Todas");

    const [cursoEditando, setCursoEditando] = useState(null);
    const [carrito, setCarrito] = useState([]);

    const [modalCursos, setModalCursos] = useState(false);
    const [modalCategorias, setModalCategorias] = useState(false);

    // Obtiene la traducción de un campo del curso según el idioma.
    function obtenerTraduccion(curso, campo) {
        return curso.traducciones?.[idioma]?.[campo] || curso[campo];
    }

    // Crea una versión traducida de los cursos para mostrarlos en pantalla.
    const cursosTraducidos = cursos.map(curso => ({
        ...curso,
        nombre: obtenerTraduccion(curso, "nombre"),
        descripcion: obtenerTraduccion(curso, "descripcion"),
        categoria: obtenerTraduccion(curso, "categoria"),
        datosOriginales: curso
    }));

    // Agrega un curso al carrito o aumenta su cantidad si ya existe.
    function agregarAlCarrito(curso) {
        const cursoOriginal = curso.datosOriginales || curso;

        setCarrito(carritoAnterior => {
            const existe = carritoAnterior.find(item => item.id === cursoOriginal.id);

            if (existe) {
                return carritoAnterior.map(item =>
                    item.id === cursoOriginal.id
                        ? { ...item, cantidad: item.cantidad + 1 }
                        : item
                );
            }

            return [...carritoAnterior, { ...cursoOriginal, cantidad: 1 }];
        });
    }

    // Consulta los cursos y las categorías de la API.
    async function cargarDatos() {
        try {
            const datosCursos = await obtenerCursos();
            const datosCategorias = await obtenerCategorias();

            setCursos(datosCursos);
            setListaCategorias(datosCategorias);
            setError("");

        } catch (error) {
            console.error("Error al cargar los datos:", error);
            setError(t.error);
        } finally {
            setCargando(false);
        }
    }

    // Carga los datos cuando se abre la página.
    useEffect(() => {
        cargarDatos();
    }, []);

    // Obtiene los nombres originales de las categorías para los formularios.
    const categorias = listaCategorias.map(cat => cat.nombre);

    // Filtra los cursos utilizando sus nombres y categorías traducidos.
    const cursosFiltrados = cursosTraducidos.filter(curso => {

        const coincideNombre = curso.nombre
            ?.toLowerCase()
            .includes(busqueda.toLowerCase());

        const coincideCategoria =
            categoriaSeleccionada === "Todas" ||
            curso.datosOriginales.categoria === categoriaSeleccionada;

        return coincideNombre && coincideCategoria;
    });

    // Abre el formulario para registrar un curso nuevo.
    function abrirModalCursos() {
        setCursoEditando(null);
        setModalCursos(true);
    }

    // Abre el formulario con los datos originales del curso seleccionado.
    function iniciarEdicion(curso) {
        setCursoEditando(curso.datosOriginales || curso);
        setModalCursos(true);
    }

    // Cierra el formulario de cursos y limpia la selección.
    function cerrarModalCursos() {
        setModalCursos(false);
        setCursoEditando(null);
    }

    // Cierra la ventana de administración de categorías.
    function cerrarModalCategorias() {
        setModalCategorias(false);
    }

    // Muestra un mensaje mientras se cargan los datos.
    if (cargando) {
        return <p role="status" aria-live="polite">{t.cargando}</p>;
    }

    // Muestra un mensaje si ocurre un error al consultar la API.
    if (error) {
        return <p role="alert">{error}</p>;
    }

    return (
        <main className="administracion-cursos">

            <h1>{t.administracionTitulo}</h1>

            <p>{t.administracionDescripcion}</p>

            <div className="acciones-administracion">

                <button type="button" onClick={abrirModalCursos}>
                    {t.registrarCurso}
                </button>

                <button type="button" onClick={() => setModalCategorias(true)}>
                    {t.gestionarCategorias}
                </button>

            </div>

            <CarritoCompras
                cursos={cursos}
                carrito={carrito}
                setCarrito={setCarrito}
            />

            <FiltroCursos
                busqueda={busqueda}
                setBusqueda={setBusqueda}
                cantidadCursos={cursosFiltrados.length}
            />

            <ListaCursos
                cursos={cursosFiltrados}
                alEditar={iniciarEdicion}
                alActualizar={cargarDatos}
                alAgregarCarrito={agregarAlCarrito}
                idioma={idioma}
                moneda={moneda[idioma] || "PEN"}
                formatearPrecio={formatearPrecio}
            />

            {modalCursos && (
                <div className="fondo-modal" onClick={cerrarModalCursos}>

                    <div
                        className="contenido-modal"
                        onClick={e => e.stopPropagation()}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="titulo-modal-cursos"
                    >

                        <button
                            className="cerrar-modal"
                            type="button"
                            onClick={cerrarModalCursos}
                            aria-label={t.cerrar}
                        >
                            ×
                        </button>

                        <h2 id="titulo-modal-cursos">
                            {cursoEditando ? t.editarCurso : t.registrarCurso}
                        </h2>

                        <FormularioCurso
                            categorias={categorias}
                            cursoEditando={cursoEditando}
                            setCursoEditando={setCursoEditando}
                            alActualizar={cargarDatos}
                            alCerrar={cerrarModalCursos}
                        />

                    </div>
                </div>
            )}

            {modalCategorias && (
                <div className="fondo-modal" onClick={cerrarModalCategorias}>

                    <div
                        className="contenido-modal"
                        onClick={e => e.stopPropagation()}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="titulo-modal-categorias"
                    >

                        <button
                            className="cerrar-modal"
                            type="button"
                            onClick={cerrarModalCategorias}
                            aria-label={t.cerrar}
                        >
                            ×
                        </button>

                        <h2 id="titulo-modal-categorias">
                            {t.gestionarCategorias}
                        </h2>

                        <GestionarCategorias
                            listaCategorias={listaCategorias}
                            categoriaSeleccionada={categoriaSeleccionada}
                            setCategoriaSeleccionada={setCategoriaSeleccionada}
                            alActualizar={cargarDatos}
                            alCerrar={cerrarModalCategorias}
                        />

                    </div>
                </div>
            )}

        </main>
    );
}
