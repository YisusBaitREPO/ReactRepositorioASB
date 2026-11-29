
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    obtenerCursos,
    obtenerCategorias,
    registrarCurso,
    actualizarCurso,
    eliminarCurso
} from "../JS/apiCursosASB";

export default function ReservarCursos() {

    const navegar = useNavigate();
    const { id } = useParams();

    // ESTADOS
    const [cursos, setCursos] = useState([]);
    const [listaCategorias, setListaCategorias] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    // BUSCADOR Y FILTRO
    const [busqueda, setBusqueda] = useState("");
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("Todas");

    // FORMULARIO
    const [nombre, setNombre] = useState("");
    const [categoria, setCategoria] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [stock, setStock] = useState("");
    const [precioMensual, setPrecioMensual] = useState("");
    const [imagen, setImagen] = useState("");

    // CONTROL DE EDICIÓN
    const [cursoEditando, setCursoEditando] = useState(null);

    const [mensaje, setMensaje] = useState("");
    const [guardando, setGuardando] = useState(false);

    // CARGAR CURSOS Y CATEGORÍAS
    async function cargarDatos() {

        setCargando(true);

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

    // BUSCAR CATEGORÍA SEGÚN EL ID DE LA URL
    const categoriaActual = listaCategorias.find(
        cat => cat.id === Number(id)
    );

    // OBTENER NOMBRES DE CATEGORÍAS
    const categorias = listaCategorias.map(
        cat => cat.nombre
    );

    // BUSCAR Y FILTRAR CURSOS
    const cursosFiltrados = cursos.filter((curso) => {

        const coincideNombre = curso.nombre
            .toLowerCase()
            .includes(busqueda.toLowerCase());

        let coincideCategoria;

        if (id) {

            coincideCategoria = categoriaActual &&
                curso.categoria === categoriaActual.nombre;

        } else {

            coincideCategoria =
                categoriaSeleccionada === "Todas" ||
                curso.categoria === categoriaSeleccionada;

        }

        return coincideNombre && coincideCategoria;

    });

    // LIMPIAR FORMULARIO
    function limpiarFormulario() {

        setNombre("");
        setCategoria("");
        setDescripcion("");
        setStock("");
        setPrecioMensual("");
        setImagen("");
        setCursoEditando(null);

    }

    // CARGAR DATOS DEL CURSO PARA EDITAR
    function iniciarEdicion(curso) {

        setCursoEditando(curso);

        setNombre(curso.nombre);
        setCategoria(curso.categoria);
        setDescripcion(curso.descripcion);
        setStock(String(curso.stock));
        setPrecioMensual(String(curso.precioMensual));
        setImagen(curso.imagen);

        setMensaje("");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

    // ELIMINAR CURSO
    async function manejarEliminacion(idCurso, nombreCurso) {

        const confirmar = window.confirm(
            "¿Estás seguro de que deseas eliminar el curso '" +
            nombreCurso + "'?"
        );

        if (!confirmar) return;

        try {

            await eliminarCurso(idCurso);

            setMensaje("¡Curso eliminado correctamente!");

            if (cursoEditando && cursoEditando.id === idCurso) {
                limpiarFormulario();
            }

            await cargarDatos();

        } catch (error) {

            setMensaje(error.message || "No se pudo eliminar el curso.");

        }

    }

    // REGISTRAR O ACTUALIZAR CURSO
    async function manejarRegistro(e) {

        e.preventDefault();

        setMensaje("");
        setGuardando(true);

        const datosCurso = {
            nombre: nombre,
            categoria: categoria,
            descripcion: descripcion,
            stock: Number(stock),
            precioMensual: Number(precioMensual),
            imagen: imagen
        };

        try {

            if (cursoEditando) {

                await actualizarCurso(
                    cursoEditando.id,
                    {
                        ...datosCurso,
                        traducciones: cursoEditando.traducciones || {}
                    }
                );

                setMensaje("¡Curso actualizado correctamente!");

            } else {

                const nuevoCurso = {
                    ...datosCurso,
                    traducciones: {
                        en: {
                            nombre: nombre,
                            categoria: categoria,
                            descripcion: descripcion
                        },
                        fr: {
                            nombre: nombre,
                            categoria: categoria,
                            descripcion: descripcion
                        }
                    }
                };

                await registrarCurso(nuevoCurso);

                setMensaje("¡Curso registrado correctamente!");

            }

            limpiarFormulario();

            await cargarDatos();

        } catch (error) {

            setMensaje(error.message || "Ocurrió un error.");

        } finally {

            setGuardando(false);

        }

    }

    // ESTADO DE CARGA
    if (cargando) {
        return <p>Cargando cursos y categorías...</p>;
    }

    if (error) {
        return <p role="alert">{error}</p>;
    }

    // CATEGORÍA NO ENCONTRADA
    if (id && !categoriaActual) {

        return (
            <main>
                <h1>Categoría no encontrada</h1>

                <p>No existe una categoría con ese ID.</p>

                <button
                    type="button"
                    onClick={() => navegar("/reservar-cursos")}
                >
                    Volver a categorías
                </button>
            </main>
        );

    }

    return (

        <main>

            <h1>Administración de cursos</h1>

            <p>
                Gestiona los cursos de educación digital de Aprende sin Barreras.
            </p>

            {/* LISTADO DE CATEGORÍAS */}

            {!id && (

                <section>

                    <h2>Explorar por categorías</h2>

                    <p>
                        Selecciona una categoría para consultar sus cursos.
                    </p>

                    {listaCategorias.length > 0 ? (

                        <div>

                            {listaCategorias.map((cat) => (

                                <article key={cat.id}>

                                    <h3>{cat.nombre}</h3>

                                    <button
                                        type="button"
                                        onClick={() => navegar("/reservar-cursos/" + cat.id)}
                                    >
                                        Ver cursos
                                    </button>

                                </article>

                            ))}

                        </div>

                    ) : (

                        <p>No hay categorías disponibles.</p>

                    )}

                </section>

            )}

            {/* TÍTULO DE CATEGORÍA SELECCIONADA */}

            {id && (

                <section>

                    <h2>{categoriaActual.nombre}</h2>

                    <button
                        type="button"
                        onClick={() => navegar("/reservar-cursos")}
                    >
                        Volver a categorías
                    </button>

                </section>

            )}

            <hr />

            {/* FORMULARIO */}

            <section>

                <h2>
                    {cursoEditando
                        ? "Editar curso"
                        : "Registrar nuevo curso"}
                </h2>

                <form onSubmit={manejarRegistro}>

                    <div>
                        <label htmlFor="nombre">
                            Nombre del curso:
                        </label>

                        <input
                            type="text"
                            id="nombre"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="categoria">
                            Categoría:
                        </label>

                        <select
                            id="categoria"
                            value={categoria}
                            onChange={(e) => setCategoria(e.target.value)}
                            required
                        >
                            <option value="">
                                Selecciona una categoría
                            </option>

                            {categorias.map((cat) => (
                                <option key={cat} value={cat}>
                                    {cat}
                                </option>
                            ))}

                        </select>
                    </div>

                    <div>
                        <label htmlFor="descripcion">
                            Descripción:
                        </label>

                        <textarea
                            id="descripcion"
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="stock">
                            Disponibilidad (stock):
                        </label>

                        <input
                            type="number"
                            id="stock"
                            min="0"
                            value={stock}
                            onChange={(e) => setStock(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="precioMensual">
                            Precio mensual (S/):
                        </label>

                        <input
                            type="number"
                            id="precioMensual"
                            min="0"
                            step="0.01"
                            value={precioMensual}
                            onChange={(e) => setPrecioMensual(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="imagen">
                            URL de la imagen:
                        </label>

                        <input
                            type="url"
                            id="imagen"
                            value={imagen}
                            onChange={(e) => setImagen(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" disabled={guardando}>

                        {guardando
                            ? "Guardando..."
                            : cursoEditando
                                ? "Guardar cambios"
                                : "Registrar curso"}

                    </button>

                    {cursoEditando && (

                        <button
                            type="button"
                            onClick={limpiarFormulario}
                        >
                            Cancelar edición
                        </button>

                    )}

                    {mensaje && (
                        <p role="status" aria-live="polite">
                            {mensaje}
                        </p>
                    )}

                </form>

            </section>

            <hr />

            {/* CATÁLOGO */}

            <h2>
                {id
                    ? "Cursos de " + categoriaActual.nombre
                    : "Catálogo de cursos"}
            </h2>

            {/* BUSCADOR */}

            <div>

                <label htmlFor="buscarCurso">
                    Buscar curso:
                </label>

                <input
                    type="text"
                    id="buscarCurso"
                    placeholder="Escribe el nombre de un curso..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                />

            </div>

            {/* FILTRO GENERAL */}

            {!id && (

                <div>

                    <label htmlFor="filtrarCategoria">
                        Filtrar por categoría:
                    </label>

                    <select
                        id="filtrarCategoria"
                        value={categoriaSeleccionada}
                        onChange={(e) => setCategoriaSeleccionada(e.target.value)}
                    >

                        <option value="Todas">
                            Todas las categorías
                        </option>

                        {categorias.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}

                    </select>

                </div>

            )}

            <p>
                Cursos encontrados: {cursosFiltrados.length}
            </p>

            {/* LISTADO DE CURSOS */}

            <section>

                {cursosFiltrados.length > 0 ? (

                    cursosFiltrados.map((curso) => (

                        <article key={curso.id}>

                            <h3>{curso.nombre}</h3>

                            <p>ID: {curso.id}</p>
                            <p>Categoría: {curso.categoria}</p>
                            <p>{curso.descripcion}</p>
                            <p>Disponibilidad: {curso.stock}</p>
                            <p>Precio mensual: S/ {curso.precioMensual}</p>

                            <img
                                src={curso.imagen}
                                alt={"Imagen del curso " + curso.nombre}
                                width="250"
                            />

                            <div>

                                <button
                                    type="button"
                                    onClick={() => iniciarEdicion(curso)}
                                >
                                    Editar
                                </button>

                                <button
                                    type="button"
                                    onClick={() => manejarEliminacion(curso.id, curso.nombre)}
                                >
                                    Eliminar
                                </button>

                                <button
                                    type="button"
                                    onClick={() => navegar("/detalle-curso/" + curso.id)}
                                >
                                    Ver detalles
                                </button>

                            </div>

                            <hr />

                        </article>

                    ))

                ) : (

                    <p>No se encontraron cursos.</p>

                )}

            </section>

        </main>

    );

}
