
import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

import Layout from "./componentes/Layout";
import "./CSS/estilosPrincipales.css";

//Lazy permite cargar la pagina cuando se necesita
const Inicio = lazy(() => import("./pages/Inicio"));
const Cursos = lazy(() => import("./pages/Cursos"));
const Nosotros = lazy(() => import("./pages/Nosotros"));
const Transparencia = lazy(() => import("./pages/Transparencia"));
const Contacto = lazy(() => import("./pages/Contacto"));
const ReservarCursos = lazy(() => import("./pages/ReservarCursos"));
const DetalleCurso = lazy(() => import("./pages/DetalleCursos"));
const NoEncontrado = lazy(() => import("./pages/NoEncontrado"));

function App() {

    return (
        //Suspense muestra un mensaje meintras carga la pagina, y el fallback contiene el mensaje mostrado
        <Suspense fallback={<p role="status">Cargando página...</p>}>

            <Routes>

                <Route path="/" element={<Layout><Inicio /></Layout>} />

                <Route path="/cursos" element={<Layout><Cursos /></Layout>} />

                <Route path="/nosotros" element={<Layout><Nosotros /></Layout>} />

                <Route path="/transparencia" element={<Layout><Transparencia /></Layout>} />

                <Route path="/reservar-cursos" element={<Layout><ReservarCursos /></Layout>} />

                <Route path="/detalle-curso/:id" element={<DetalleCurso />} />

                <Route path="/contacto" element={<Layout><Contacto /></Layout>} />

                <Route path="*" element={<NoEncontrado />} />

            </Routes>

        </Suspense>

    );
}

export default App;
