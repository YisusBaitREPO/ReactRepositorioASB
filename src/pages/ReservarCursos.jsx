
import { useEffect, useState } from "react";
import { useIdioma } from "../context/IdiomaContext";
import { obtenerCursos, obtenerCategorias } from "../JS/apiCursosASB";
import GestionarCategorias from "../componentes/modulos/GestionarCategorias";
import FormularioCurso from "../componentes/modulos/FormularioCurso";
import ListaCursos from "../componentes/modulos/ListarCursos";
import FiltroCursos from "../componentes/modulos/FiltroCursos";
import CarritoCompras from "../componentes/modulos/CarritoCompras";

export default function ReservarCursos() {

    // Obtiene el idioma actual y las traducciones correspondientes a esta página.
    const { idioma, textos } = useIdioma();
    const t = textos.reservarCursos;

    // Define la región utilizada para mostrar correctamente los precios.
    const region = {
        es: "es-PE",
        en: "en-US",
        fr: "fr-FR"
    };

    // Define la moneda que se utilizará según el idioma seleccionado.
    const moneda = {
        es: "PEN",
        en: "USD",
        fr: "EUR"
    };

    // Convierte un precio numérico a un formato de moneda según el idioma.
    function formatearPrecio(precio) {
        return new Intl.NumberFormat(region[idioma] || "es-PE", {
            style: "currency",
            currency: moneda[idioma] || "PEN"
        }).format(Number(precio));
    }

    // Guarda los cursos y las categorías obtenidos desde la API.
    const [cursos, setCursos] = useState([]);
    const [listaCategorias, setListaCategorias] = useState([]);

    // Controla si la página está cargando información o si ocurrió un error.
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    // Guarda el texto escrito en el buscador y la categoría seleccionada.
    const [busqueda, setBusqueda] = useState("");
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("Todas");

    // Guarda el curso que se está editando y los productos agregados al carrito.
    const [cursoEditando, setCursoEditando] = useState(null);
    const [carrito, setCarrito] = useState([]);

    // Controla la apertura y el cierre de las ventanas de administración.
    const [modalCursos, setModalCursos] = useState(false);
    const [modalCategorias, setModalCategorias] = useState(false);

    // Busca la traducción de un campo del curso según el idioma seleccionado.
    // Si no encuentra una traducción, utiliza el contenido original.
    function obtenerTraduccion(curso, campo) {
        return curso.traducciones?.[idioma]?.[campo] || curso[campo];
    }

    // Crea una copia de cada curso con sus textos traducidos para mostrarlos.
    // datosOriginales conserva la información original para editar o agregar al carrito.
    const cursosTraducidos = cursos.map(curso => ({
        ...curso,
        nombre: obtenerTraduccion(curso, "nombre"),
        descripcion: obtenerTraduccion(curso, "descripcion"),
        categoria: obtenerTraduccion(curso, "categoria"),
        datosOriginales: curso
    }));

    // Agrega un curso al carrito. Si ya existe, aumenta su cantidad en una unidad.
    function agregarAlCarrito(curso) {
        // Recupera los datos originales para evitar guardar una versión traducida.
        const cursoOriginal = curso.datosOriginales || curso;

        setCarrito(carritoAnterior => {
            // Comprueba si el curso ya se encuentra dentro del carrito.
            const existe = carritoAnterior.find(item => item.id === cursoOriginal.id);

            if (existe) {
                // Si existe, conserva sus datos y aumenta la cantidad.
                return carritoAnterior.map(item =>
                    item.id === cursoOriginal.id
                        ? { ...item, cantidad: item.cantidad + 1 }
                        : item
                );
            }

            // Si es un curso nuevo, lo agrega con una cantidad inicial de uno.
            return [...carritoAnterior, { ...cursoOriginal, cantidad: 1 }];
        });
    }

    // Consulta los cursos y las categorías de la API al mismo tiempo.
    async function cargarDatos() {
        setCargando(true);

        try {
            // Promise.all permite realizar ambas consultas simultáneamente.
            const [datosCursos, datosCategorias] = await Promise.all([obtenerCursos(), obtenerCategorias()]);

            // Guarda la información recibida y limpia cualquier error anterior.
            setCursos(datosCursos);
            setListaCategorias(datosCategorias);
            setError("");

        } catch (error) {
            // Muestra el error en la consola y un mensaje en la página.
            console.error("Error al cargar los datos:", error);
            setError(t.error);
        } finally {
            // Finaliza el estado de carga incluso si ocurre un error.
            setCargando(false);
        }
    }

    // Ejecuta la carga de cursos y categorías cuando se abre esta página.
    useEffect(() => {
        cargarDatos();
    }, []);

    // Obtiene los nombres originales de las categorías para utilizarlos en los formularios.
    const categorias = listaCategorias.map(cat => cat.nombre);

    // Filtra los cursos según el texto del buscador y la categoría seleccionada.
    const cursosFiltrados = cursosTraducidos.filter(curso => {
        // Busca el curso por su nombre original o por cualquiera de sus traducciones.
    const nombresCurso = [
        curso.nombre,
        curso.datosOriginales.nombre,
        ...Object.values(curso.datosOriginales.traducciones || {}).map(traduccion => traduccion.nombre)
    ];
    
    const coincideNombre = nombresCurso.some(nombre =>
        nombre?.toLowerCase().includes(busqueda.toLowerCase())
    );

        // Comprueba si el curso pertenece a la categoría seleccionada.
        const coincideCategoria =
            categoriaSeleccionada === "Todas" ||
            curso.datosOriginales.categoria === categoriaSeleccionada;

        // El curso aparece solamente si cumple ambas condiciones.
        return coincideNombre && coincideCategoria;
    });

    // Abre el formulario de registro y limpia cualquier curso que se estuviera editando.
    function abrirModalCursos() {
        setCursoEditando(null);
        setModalCursos(true);
    }

    // Abre el formulario de edición utilizando los datos originales del curso.
    function iniciarEdicion(curso) {
        setCursoEditando(curso.datosOriginales || curso);
        setModalCursos(true);
    }

    // Cierra el formulario de cursos y elimina la selección del curso editado.
    function cerrarModalCursos() {
        setModalCursos(false);
        setCursoEditando(null);
    }

    // Cierra la ventana de administración de categorías.
    function cerrarModalCategorias() {
        setModalCategorias(false);
    }

    return (
        <main className="administracion-cursos">

            <h1>{t.administracionTitulo}</h1>
            <p>{t.administracionDescripcion}</p>

            {/* Informa al usuario mientras se consultan los datos. */}
            {cargando && <p role="status" aria-live="polite">{t.cargando}</p>}

            {/* Muestra un mensaje accesible si ocurre un error. */}
            {error && <p role="alert">{error}</p>}

            {/* Muestra las herramientas de administración cuando termina la carga correctamente. */}
            {!cargando && !error && (
                <>
                    <div className="acciones-administracion">
                        <button type="button" onClick={abrirModalCursos}>{t.registrarCurso}</button>
                        <button type="button" onClick={() => setModalCategorias(true)}>{t.gestionarCategorias}</button>
                    </div>

                    {/* Componente que administra los productos agregados al carrito. */}
                    <CarritoCompras cursos={cursos} carrito={carrito} setCarrito={setCarrito} />

                    {/* Buscador que recibe el texto escrito y la cantidad de resultados. */}
                    <FiltroCursos busqueda={busqueda} setBusqueda={setBusqueda} cantidadCursos={cursosFiltrados.length} />

                    {/* Lista los cursos filtrados y permite editarlos o agregarlos al carrito. */}
                    <ListaCursos cursos={cursosFiltrados} alEditar={iniciarEdicion} alActualizar={cargarDatos} alAgregarCarrito={agregarAlCarrito} idioma={idioma} moneda={moneda[idioma] || "PEN"} formatearPrecio={formatearPrecio} />

                    {/* Ventana modal para registrar o editar cursos. */}
                    {modalCursos && (
                        <div className="fondo-modal" onClick={cerrarModalCursos}>
                            <div className="contenido-modal" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="titulo-modal-cursos">
                                <button className="cerrar-modal" type="button" onClick={cerrarModalCursos} aria-label={t.cerrar}>×</button>
                                <h2 id="titulo-modal-cursos">{cursoEditando ? t.editarCurso : t.registrarCurso}</h2>
                                <FormularioCurso categorias={categorias} cursoEditando={cursoEditando} setCursoEditando={setCursoEditando} alActualizar={cargarDatos} alCerrar={cerrarModalCursos} />
                            </div>
                        </div>
                    )}

                    {/* Ventana modal para administrar las categorías disponibles. */}
                    {modalCategorias && (
                        <div className="fondo-modal" onClick={cerrarModalCategorias}>
                            <div className="contenido-modal" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="titulo-modal-categorias">
                                <button className="cerrar-modal" type="button" onClick={cerrarModalCategorias} aria-label={t.cerrar}>×</button>
                                <h2 id="titulo-modal-categorias">{t.gestionarCategorias}</h2>
                                <GestionarCategorias listaCategorias={listaCategorias} categoriaSeleccionada={categoriaSeleccionada} setCategoriaSeleccionada={setCategoriaSeleccionada} alActualizar={cargarDatos} alCerrar={cerrarModalCategorias} />
                            </div>
                        </div>
                    )}
                </>
            )}
        </main>
    );
}
