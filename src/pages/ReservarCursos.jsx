
import { useEffect, useState } from "react";

import { obtenerCursos, obtenerCategorias } from "../JS/apiCursosASB";

import GestionarCategorias from "../componentes/modulos/GestionarCategorias";
import FormularioCurso from "../componentes/modulos/FormularioCurso";
import ListaCursos from "../componentes/modulos/ListarCursos";
import FiltroCursos from "../componentes/modulos/FiltroCursos";
import CarritoCompras from "../componentes/modulos/CarritoCompras";

export default function ReservarCursos() {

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

        function agregarAlCarrito(curso) {
            setCarrito((carritoAnterior) => {
                const existe = carritoAnterior.find(item => item.id === curso.id);
            
                if (existe) {
                    return carritoAnterior.map(item =>
                        item.id === curso.id
                            ? { ...item, cantidad: item.cantidad + 1 }
                            : item
                    );
                }
            
                return [...carritoAnterior, { ...curso, cantidad: 1 }];
            });
        }

    async function cargarDatos() {

        try {
            const datosCursos = await obtenerCursos();
            const datosCategorias = await obtenerCategorias();

            setCursos(datosCursos);
            setListaCategorias(datosCategorias);
            setError("");

        } catch (error) {
            setError(error.message || "No se pudieron cargar los datos.");
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargarDatos();
    }, []);

    const categorias = listaCategorias.map(cat => cat.nombre);

    const cursosFiltrados = cursos.filter((curso) => {

        const coincideNombre = curso.nombre.toLowerCase().includes(busqueda.toLowerCase());

        const coincideCategoria = categoriaSeleccionada === "Todas" || curso.categoria === categoriaSeleccionada;

        return coincideNombre && coincideCategoria;
    });

    function abrirModalCursos() {
        setCursoEditando(null);
        setModalCursos(true);
    }

    function iniciarEdicion(curso) {
        setCursoEditando(curso);
        setModalCursos(true);
    }

    function cerrarModalCursos() {
        setModalCursos(false);
        setCursoEditando(null);
    }

    function cerrarModalCategorias() {
        setModalCategorias(false);
    }

    if (cargando) {
        return <p role="status" aria-live="polite">Cargando cursos y categorías...</p>;
    }

    if (error) {
        return <p role="alert">{error}</p>;
    }

    return (
        <main className="administracion-cursos">

            <h1>Administración de cursos</h1>
            <p>Gestiona los cursos de educación digital de Aprende sin Barreras.</p>

            <div className="acciones-administracion">
                <button type="button" onClick={abrirModalCursos}>
                    Registrar curso
                </button>

                <button type="button" onClick={() => setModalCategorias(true)}>
                    Gestionar categorías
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
            />

            {modalCursos && (
                <div className="fondo-modal" onClick={cerrarModalCursos}>
                    <div className="contenido-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="titulo-modal-cursos">
                        <button className="cerrar-modal" type="button" onClick={cerrarModalCursos} aria-label="Cerrar ventana">×</button>

                        <h2 id="titulo-modal-cursos">
                            {cursoEditando ? "Editar curso" : "Registrar curso"}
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
                    <div className="contenido-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="titulo-modal-categorias">
                        <button className="cerrar-modal" type="button" onClick={cerrarModalCategorias} aria-label="Cerrar ventana">×</button>

                        <h2 id="titulo-modal-categorias">Gestionar categorías</h2>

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
