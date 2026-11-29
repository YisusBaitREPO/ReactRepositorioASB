
import { Route, Routes } from 'react-router-dom'
import Layout from './componentes/Layout'
import Inicio from './pages/Inicio'
import Cursos from './pages/Cursos'
import Nosotros from './pages/Nosotros'
import Transparencia from './pages/Transparencia'
import Contacto from './pages/Contacto'
import ReservarCursos from './pages/ReservarCursos'
import DetalleCurso from './pages/DetalleCursos'
import GestionCategorias from './componentes/GestionarCategorias'
import "./CSS/estilosPrincipales.css"

function App() {

  return (
    <>
      <Routes>
            <Route path="/" element={<Layout><Inicio /></Layout>}/>

            <Route path="/cursos" element={<Layout><Cursos/></Layout>} />

            <Route path="/nosotros" element={<Layout><Nosotros/></Layout>} />

            <Route path="/transparencia" element={<Layout><Transparencia/></Layout>} />
            
            <Route path='/reservar-cursos' element={<Layout><ReservarCursos/></Layout>}/>

            <Route path="/reservar-cursos" element={<Layout><ReservarCursos /></Layout>} />
              
            <Route path="/reservar-cursos/:id" element={<Layout><ReservarCursos /></Layout>} />
            
            <Route path="/detalle-curso/:id" element={<DetalleCurso />} />
            
            <Route path="/contacto" element={<Layout><Contacto/></Layout>} />
        </Routes>
    </>
  )
}

export default App
