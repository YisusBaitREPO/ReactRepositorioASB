
import { useIdioma } from "../../context/IdiomaContext";

export default function FiltroCursos({ busqueda, setBusqueda, cantidadCursos }) {

    const { textos } = useIdioma();
    const t = textos.reservarCursos;

    return (
        <section className="filtro-cursos-admin">
            <div className="encabezado-catalogo">
                <h2>{t.catalogoTitulo}</h2>
                <p>{t.cursosEncontrados}: {cantidadCursos}</p>
            </div>
            <div className="buscador-cursos-admin">
                <label htmlFor="buscarCurso">{t.buscarCurso}:</label>
                <input type="text" id="buscarCurso" placeholder={t.placeholderBuscar} value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
            </div>
        </section>
    );
}
