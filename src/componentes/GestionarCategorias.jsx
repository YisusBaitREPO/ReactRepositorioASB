
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import {
    obtenerCategorias,
    registrarCategoria,
    actualizarCategoria,
    eliminarCategoria
} from "../JS/apiCursosASB";

export default function GestionCategorias() {

    // OBTENER ID DE LA URL
    const { id } = useParams();

    // ESTADOS
    const [categorias, setCategorias] = useState([]);
    const [nombre, setNombre] = useState("");
    const [idEditar, setIdEditar] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [mensaje, setMensaje] = useState("");
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null);

    // CARGAR CATEGORÍAS
    async function cargarCategorias() {

        try {

            const datos = await obtenerCategorias();

            setCategorias(datos);

            if (id) {

                const categoria = datos.find(
                    item => item.id === Number(id)
                );

                setCategoriaSeleccionada(categoria || null);

            }

        } catch (error) {

            setMensaje(error.message);

        } finally {

            setCargando(false);

        }

    }

    useEffect(() => {
        cargarCategorias();
    }, [id]);

    // REGISTRAR O ACTUALIZAR CATEGORÍA
    async function guardarCategoria(e) {

        e.preventDefault();

        try {

            if (idEditar === null) {

                await registrarCategoria(nombre);

                setMensaje("Categoría registrada correctamente.");

            } else {

                await actualizarCategoria(idEditar, nombre);

                setMensaje("Categoría actualizada correctamente.");

            }

            setNombre("");
            setIdEditar(null);

            await cargarCategorias();

        } catch (error) {

            setMensaje(error.message);

        }

    }

    // PREPARAR EDICIÓN
    function editarCategoria(categoria) {

        setIdEditar(categoria.id);
        setNombre(categoria.nombre);
        setMensaje("");

    }

    // ELIMINAR CATEGORÍA
    async function borrarCategoria(idCategoria) {

        const confirmar = window.confirm(
            "¿Estás seguro de eliminar esta categoría?"
        );

        if (!confirmar) return;

        try {

            await eliminarCategoria(idCategoria);

            setMensaje("Categoría eliminada correctamente.");

            await cargarCategorias();

        } catch (error) {

            setMensaje(error.message);

        }

    }

    // CANCELAR EDICIÓN
    function cancelarEdicion() {

        setIdEditar(null);
        setNombre("");
        setMensaje("");

    }

    return (

        <main>

            {id ? (

                // DETALLE DE UNA CATEGORÍA
                <section>

                    <h1>Detalle de categoría</h1>

                    {cargando ? (

                        <p>Cargando categoría...</p>

                    ) : categoriaSeleccionada ? (

                        <>

                            <p>
                                <strong>ID:</strong> {categoriaSeleccionada.id}
                            </p>

                            <p>
                                <strong>Nombre:</strong> {categoriaSeleccionada.nombre}
                            </p>

                            <button
                                type="button"
                                onClick={() => editarCategoria(categoriaSeleccionada)}
                            >
                                Editar categoría
                            </button>

                            <Link to="/gestion-categorias">
                                Volver a categorías
                            </Link>

                        </>

                    ) : (

                        <p>No se encontró la categoría.</p>

                    )}

                    {idEditar !== null && (

                        <form onSubmit={guardarCategoria}>

                            <label htmlFor="nombreCategoria">
                                Nuevo nombre:
                            </label>

                            <input
                                id="nombreCategoria"
                                type="text"
                                value={nombre}
                                onChange={(e) => setNombre(e.target.value)}
                                required
                            />

                            <button type="submit">
                                Guardar cambios
                            </button>

                            <button
                                type="button"
                                onClick={cancelarEdicion}
                            >
                                Cancelar
                            </button>

                        </form>

                    )}

                    {mensaje && <p role="status">{mensaje}</p>}

                </section>

            ) : (

                // GESTIÓN GENERAL DE CATEGORÍAS
                <section>

                    <h1>Gestión de categorías</h1>

                    <form onSubmit={guardarCategoria}>

                        <label htmlFor="nombreCategoria">
                            Nombre de la categoría
                        </label>

                        <input
                            id="nombreCategoria"
                            type="text"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            placeholder="Escribe una categoría"
                            required
                        />

                        <button type="submit">

                            {idEditar === null
                                ? "Registrar categoría"
                                : "Guardar cambios"}

                        </button>

                        {idEditar !== null && (

                            <button
                                type="button"
                                onClick={cancelarEdicion}
                            >
                                Cancelar
                            </button>

                        )}

                    </form>

                    {mensaje && <p role="status">{mensaje}</p>}

                    <h2>Categorías disponibles</h2>

                    {cargando ? (

                        <p>Cargando categorías...</p>

                    ) : categorias.length === 0 ? (

                        <p>No hay categorías registradas.</p>

                    ) : (

                        <ul>

                            {categorias.map((categoria) => (

                                <li key={categoria.id}>

                                    <Link to={"/gestion-categorias/" + categoria.id}>
                                        {categoria.nombre}
                                    </Link>

                                    <button
                                        type="button"
                                        onClick={() => editarCategoria(categoria)}
                                    >
                                        Editar
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => borrarCategoria(categoria.id)}
                                    >
                                        Eliminar
                                    </button>

                                </li>

                            ))}

                        </ul>

                    )}

                </section>

            )}

        </main>

    );

}
