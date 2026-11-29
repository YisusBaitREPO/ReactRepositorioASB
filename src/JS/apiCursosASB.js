const URL_API = "http://localhost:3000/api/products";

export async function obtenerCursos() {
    try {
        const respuesta = await fetch(URL_API);
        if (!respuesta.ok) {
            throw new Error("No se pudieron cargar los cursos");
        }
        const resultado = await respuesta.json();
        return resultado.data;
    } catch (error) {
        console.error("Error al obtener los cursos:", error);
        return [];
    }
}

// REGISTRAR UN NUEVO CURSO
export async function registrarCurso(curso) {
    try {
        const respuesta = await fetch(URL_API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(curso)
        });
        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(
                resultado.message || "No se pudo registrar el curso"
            );
        }
        return resultado;

    } catch (error) {
        console.error("Error al registrar el curso:", error);
        throw error;
    }
}


// EDITAR UN CURSO
export async function actualizarCurso(id, curso) {
    try {
        const respuesta = await fetch(URL_API + "/" + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(curso)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error("No se pudo actualizar el curso");
        }

        return resultado;

    } catch (error) {
        console.error("Error al actualizar el curso:", error);
        throw error;
    }
}


 // ELIMINAR UN CURSO
export async function eliminarCurso(id) {
    try {
        const respuesta = await fetch(URL_API + "/" + id, {
            method: "DELETE"
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(
                resultado.message || "No se pudo eliminar el curso"
            );
        }

        return resultado;

    } catch (error) {
        console.error("Error al eliminar el curso:", error);
        throw error;
    }
}

// OBTENER DETALLE DE UN CURSO POR SU ID
export async function obtenerCursoPorId(id) {

    try {

        const respuesta = await fetch(URL_API + "/" + id);

        if (!respuesta.ok) {
            throw new Error("No se pudo obtener el detalle del curso.");
        }

        const curso = await respuesta.json();

        return curso;

    } catch (error) {

        console.error("Error al obtener el detalle:", error);
        throw error;

    }
}

// ==========================================
// GESTIÓN DE CATEGORÍAS
// ==========================================

// OBTENER TODAS LAS CATEGORÍAS
export async function obtenerCategorias() {
    const respuesta = await fetch(URL_API + "/categories/list");

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.message || "No se pudieron obtener las categorías.");
    }

    return resultado.data;
}

// REGISTRAR UNA CATEGORÍA
export async function registrarCategoria(nombre) {
    const respuesta = await fetch(URL_API + "/categories", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ nombre })
    });

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.message || "No se pudo registrar la categoría.");
    }

    return resultado;
}

// ACTUALIZAR UNA CATEGORÍA
export async function actualizarCategoria(id, nombre) {
    const respuesta = await fetch(URL_API + "/categories/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ nombre })
    });

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.message || "No se pudo actualizar la categoría.");
    }

    return resultado;
}

// ELIMINAR UNA CATEGORÍA
export async function eliminarCategoria(id) {
    const respuesta = await fetch(URL_API + "/categories/" + id, {
        method: "DELETE"
    });

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.message || "No se pudo eliminar la categoría.");
    }

    return resultado;
}