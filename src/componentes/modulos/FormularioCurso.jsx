
import { useState, useEffect } from "react";

import {registrarCurso ,actualizarCurso} from "../../JS/apiCursosASB"

export default function FormularioCurso({categorias, cursoEditando, setCursoEditando, alActualizar, alCerrar}){

    //Mensajes de error
    const [errorCurso, setErrorCurso] = useState("");

    // ESTADOS DEL FORMULARIO
    const [nombre, setNombre] = useState("");
    const [categoria, setCategoria] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [stock, setStock] = useState("");
    const [precioMensual, setPrecioMensual] = useState("");
    const [imagen, setImagen] = useState("");

    const [mensajeCurso, setMensajeCurso] = useState("");
    const [guardando, setGuardando] = useState(false);

    // CARGAR DATOS CUANDO SE SELECCIONA UN CURSO PARA EDITAR
    useEffect(() => {

        if (cursoEditando) {

            setNombre(cursoEditando.nombre);
            setCategoria(cursoEditando.categoria);
            setDescripcion(cursoEditando.descripcion);
            setStock(String(cursoEditando.stock));
            setPrecioMensual(String(cursoEditando.precioMensual));
            setImagen(cursoEditando.imagen);

        } else {

            limpiarCampos();

        }

    }, [cursoEditando]);

    // LIMPIAR FORMULARIO
    function limpiarCampos() {

        setNombre("");
        setCategoria("");
        setDescripcion("");
        setStock("");
        setPrecioMensual("");
        setImagen("");

    }

    // CANCELAR EDICIÓN
    function cancelarEdicion() {
        limpiarCampos();
        setCursoEditando(null);
        setMensajeCurso("");
        setErrorCurso("");
        alCerrar();
    }

    // REGISTRAR O ACTUALIZAR CURSO
    async function manejarRegistro(e) {

        e.preventDefault();

        setMensajeCurso("");
        setErrorCurso("");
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

                setMensajeCurso("¡Curso actualizado correctamente!");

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

                setMensajeCurso("¡Curso registrado correctamente!");

            }

        limpiarCampos();
        setCursoEditando(null);
        await alActualizar();
        alCerrar();

        } catch (error) {

            setErrorCurso(error.message || "No se pudo guardar el curso.");

        } finally {

            setGuardando(false);

        }

    }

    return (

        <section>

            <h2>
                {cursoEditando
                    ? "Editar curso"
                    : "Registrar nuevo curso"}
            </h2>

            <form onSubmit={manejarRegistro}>

                <div>
                    <label htmlFor="nombre">Nombre del curso:</label>

                    <input
                        type="text"
                        id="nombre"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="categoria">Categoría:</label>

                    <select
                        id="categoria"
                        value={categoria}
                        onChange={(e) => setCategoria(e.target.value)}
                        required
                    >
                        <option value="">Selecciona una categoría</option>

                        {categorias.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}

                    </select>
                </div>

                <div>
                    <label htmlFor="descripcion">Descripción:</label>

                    <textarea
                        id="descripcion"
                        value={descripcion}
                        onChange={(e) => setDescripcion(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="stock">Disponibilidad (stock):</label>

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
                    <label htmlFor="precioMensual">Precio mensual (S/):</label>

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
                    <label htmlFor="imagen">URL de la imagen:</label>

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
                        onClick={cancelarEdicion}
                    >
                        Cancelar edición
                    </button>
                )}

            </form>

            {mensajeCurso && <p role="status" aria-live="polite">{mensajeCurso}</p>}
            {errorCurso && <p role="alert">{errorCurso}</p>}

        </section>

    );
}
