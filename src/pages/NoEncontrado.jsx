import { useNavigate } from "react-router-dom";
export default function NoEncontrado() {
    const navegar = useNavigate();

    return (
        <main className="pagina-404">
            <h1>404</h1>
            <h2>¡Ups! Página no encontrada</h2>
            <p>
                Lo sentimos, la página que estás buscando no existe
                o pudo haber sido movida.
            </p>
            <button onClick={() => navegar("/")}>
                Volver al inicio
            </button>
        </main>
    );
}