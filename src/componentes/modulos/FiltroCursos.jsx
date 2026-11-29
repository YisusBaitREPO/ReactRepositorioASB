
export default function FiltroCursos({ busqueda, setBusqueda, cantidadCursos }) {

    return (
        <section className="filtro-cursos-admin">

            <div className="encabezado-catalogo">
                <h2>Catálogo de cursos</h2>
                <p>Cursos encontrados: {cantidadCursos}</p>
            </div>

            <div className="buscador-cursos-admin">
                <label htmlFor="buscarCurso">Buscar curso:</label>

                <input
                    type="text"
                    id="buscarCurso"
                    placeholder="Escribe el nombre de un curso..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                />
            </div>

        </section>
    );
}
