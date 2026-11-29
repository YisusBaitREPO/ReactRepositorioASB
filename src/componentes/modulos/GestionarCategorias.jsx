
import { useState } from "react";
import { registrarCategoria, actualizarCategoria, eliminarCategoria } from "../../JS/apiCursosASB";

export default function GestionarCategorias({ listaCategorias, categoriaSeleccionada, setCategoriaSeleccionada, alActualizar, alCerrar }) {

    const [accionCategoria, setAccionCategoria] = useState("");
    const [nombreNuevaCategoria, setNombreNuevaCategoria] = useState("");
    const [idCategoriaGestion, setIdCategoriaGestion] = useState("");
    const [nombreCategoriaEditada, setNombreCategoriaEditada] = useState("");
    const [mensajeCategoria, setMensajeCategoria] = useState("");
    const [procesando, setProcesando] = useState(false);
    const [errorCategoria, setErrorCategoria] = useState("");

    function cambiarAccion(e) {
        setAccionCategoria(e.target.value);
        setIdCategoriaGestion("");
        setNombreNuevaCategoria("");
        setNombreCategoriaEditada("");
        setMensajeCategoria("");
        setErrorCategoria("");
    }

    async function manejarRegistroCategoria(e) {
        e.preventDefault();
        setMensajeCategoria("");
        setErrorCategoria("");
        setProcesando(true);

        try {
            await registrarCategoria(nombreNuevaCategoria);
            await alActualizar();
            alCerrar();
        } catch (error) {
            setErrorCategoria(error.message || "No se pudo registrar la categoría.");
        } finally {
            setProcesando(false);
        }
    }

    function seleccionarCategoriaEdicion(e) {
        const idSeleccionado = e.target.value;
        setIdCategoriaGestion(idSeleccionado);

        const encontrada = listaCategorias.find(cat => cat.id === Number(idSeleccionado));
        setNombreCategoriaEditada(encontrada ? encontrada.nombre : "");
    }

    async function manejarActualizacionCategoria(e) {
        e.preventDefault();
        setMensajeCategoria("");
        setErrorCategoria("");
        setProcesando(true);

        try {
            await actualizarCategoria(Number(idCategoriaGestion), nombreCategoriaEditada);
            await alActualizar();
            alCerrar();
        } catch (error) {
            setErrorCategoria(error.message || "No se pudo actualizar la categoría.");
        } finally {
            setProcesando(false);
        }
    }

    async function manejarEliminacionCategoria() {
        if (!idCategoriaGestion) {
            setMensajeCategoria("Selecciona una categoría primero.");
            return;
        }

        const encontrada = listaCategorias.find(cat => cat.id === Number(idCategoriaGestion));

        if (!encontrada) {
            setMensajeCategoria("No se encontró la categoría.");
            return;
        }

        const confirmar = window.confirm("¿Estás seguro de eliminar la categoría '" + encontrada.nombre + "'?");

        if (!confirmar) return;

        setMensajeCategoria("");
        setErrorCategoria("");
        setProcesando(true);

        try {
            await eliminarCategoria(Number(idCategoriaGestion));
            await alActualizar();
            alCerrar();
        } catch (error) {
            setErrorCategoria(error.message || "No se pudo eliminar la categoría.");
        } finally {
            setProcesando(false);
        }
    }

    function cancelarAccion() {
        setAccionCategoria("");
        setIdCategoriaGestion("");
        setNombreNuevaCategoria("");
        setNombreCategoriaEditada("");
        setMensajeCategoria("");
        setErrorCategoria("");
    }

    return (
        <section className="gestion-categorias">

            <fieldset className="selectores-categorias">
                <legend>Opciones de categorías</legend>

                <label htmlFor="filtrarCategoria">
                    Filtrar por categoría:
                    <select id="filtrarCategoria" value={categoriaSeleccionada} onChange={(e) => setCategoriaSeleccionada(e.target.value)}>
                        <option value="Todas">Todas las categorías</option>
                        {listaCategorias.map(cat => (
                            <option key={cat.id} value={cat.nombre}>{cat.nombre}</option>
                        ))}
                    </select>
                </label>

                <label htmlFor="administrarCategoria">
                    Administrar categorías:
                    <select id="administrarCategoria" value={accionCategoria} onChange={cambiarAccion}>
                        <option value="">Selecciona una acción</option>
                        <option value="registrar">Agregar categoría</option>
                        <option value="actualizar">Actualizar categoría</option>
                        <option value="eliminar">Eliminar categoría</option>
                    </select>
                </label>
            </fieldset>

            {accionCategoria === "registrar" && (
                <section>
                    <h3>Agregar categoría</h3>
                    <form onSubmit={manejarRegistroCategoria}>
                        <label htmlFor="nombreNuevaCategoria">Nombre de la categoría:</label>
                        <input type="text" id="nombreNuevaCategoria" value={nombreNuevaCategoria} onChange={(e) => setNombreNuevaCategoria(e.target.value)} required />
                        <button type="submit" disabled={procesando}>{procesando ? "Registrando..." : "Registrar categoría"}</button>
                        <button type="button" onClick={cancelarAccion}>Cancelar</button>
                    </form>
                </section>
            )}

            {accionCategoria === "actualizar" && (
                <section>
                    <h3>Actualizar categoría</h3>
                    <form onSubmit={manejarActualizacionCategoria}>
                        <label htmlFor="categoriaEditar">Selecciona la categoría:</label>
                        <select id="categoriaEditar" value={idCategoriaGestion} onChange={seleccionarCategoriaEdicion} required>
                            <option value="">Selecciona una categoría</option>
                            {listaCategorias.map(cat => (
                                <option key={cat.id} value={cat.id}>{cat.nombre}</option>
                            ))}
                        </select>

                        <label htmlFor="nombreCategoriaEditada">Nuevo nombre:</label>
                        <input type="text" id="nombreCategoriaEditada" value={nombreCategoriaEditada} onChange={(e) => setNombreCategoriaEditada(e.target.value)} required />

                        <button type="submit" disabled={!idCategoriaGestion || procesando}>{procesando ? "Actualizando..." : "Guardar cambios"}</button>
                        <button type="button" onClick={cancelarAccion}>Cancelar</button>
                    </form>
                </section>
            )}

            {accionCategoria === "eliminar" && (
                <section>
                    <h3>Eliminar categoría</h3>
                    <label htmlFor="categoriaEliminar">Selecciona la categoría:</label>
                    <select id="categoriaEliminar" value={idCategoriaGestion} onChange={(e) => setIdCategoriaGestion(e.target.value)}>
                        <option value="">Selecciona una categoría</option>
                        {listaCategorias.map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.nombre}</option>
                        ))}
                    </select>

                    <button type="button" onClick={manejarEliminacionCategoria} disabled={!idCategoriaGestion || procesando}>{procesando ? "Eliminando..." : "Eliminar categoría"}</button>
                    <button type="button" onClick={cancelarAccion}>Cancelar</button>
                </section>
            )}

            {mensajeCategoria && <p role="status" aria-live="polite">{mensajeCategoria}</p>}
            {errorCategoria && <p role="alert">{errorCategoria}</p>}

        </section>
    );
}
