
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPortal } from "react-dom";
import { useIdioma } from "../context/IdiomaContext";

export default function Cursos() {

    // Obtiene las traducciones y el idioma seleccionado.
    const { textos, idioma } = useIdioma();

    // Guarda el curso seleccionado para mostrar su video en el modal.
    const [cursoSeleccionado, setCursoSeleccionado] = useState(null);

    // Bloquea el scroll de la página principal mientras el modal está abierto.
    useEffect(() => {
        if (!cursoSeleccionado) return;

        const overflowAnterior = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = overflowAnterior;
        };
    }, [cursoSeleccionado]);

    // Contiene la información de cada curso, su video y sus subtítulos.
    const cursos = [
        {
            id: 1,
            titulo: textos.cursos.curso1Titulo,
            descripcion: textos.cursos.curso1Descripcion,
            imagen: "/MEDIA/IMG/computacionBasica.webp",
            video: "/MEDIA/VIDEOS/ComputacionBasica.mp4",
            subtitulos: {
                es: "/subtitles/subtitulos-es.vtt",
                en: "/subtitles/subtitulos-en.vtt",
                fr: "/subtitles/subtitulos-fr.vtt"
            }
        },
        {
            id: 2,
            titulo: textos.cursos.curso2Titulo,
            descripcion: textos.cursos.curso2Descripcion,
            imagen: "/MEDIA/IMG/usoDeInternet.webp",
            video: "/MEDIA/VIDEOS/UsoDeInternet.mp4",
            subtitulos: {
                es: "/subtitles/internet-es.vtt",
                en: "/subtitles/internet-en.vtt",
                fr: "/subtitles/internet-fr.vtt"
            }
        },
        {
            id: 3,
            titulo: textos.cursos.curso3Titulo,
            descripcion: textos.cursos.curso3Descripcion,
            imagen: "/MEDIA/IMG/herramientasDigitales.webp",
            video: "/MEDIA/VIDEOS/HerramientasDigitales.mp4",
            subtitulos: {
                es: "/subtitles/herramientas-es.vtt",
                en: "/subtitles/herramientas-en.vtt",
                fr: "/subtitles/herramientas-fr.vtt"
            }
        },
        {
            id: 4,
            titulo: textos.cursos.curso4Titulo,
            descripcion: textos.cursos.curso4Descripcion,
            imagen: "/MEDIA/IMG/seguridadDigital.webp",
            video: "/MEDIA/VIDEOS/SeguridadDigital.mp4",
            subtitulos: {
                es: "/subtitles/seguridad-es.vtt",
                en: "/subtitles/seguridad-en.vtt",
                fr: "/subtitles/seguridad-fr.vtt"
            }
        }
    ];

    // Cierra el modal y deja de mostrar el video seleccionado.
    function cerrarVideo() {
        setCursoSeleccionado(null);
    }

    return (
        <>
            <section className="seccion">
                <div className="contenedor">
                    <div className="titulo-seccion">
                        <p className="subtitulo">{textos.cursos.subtitulo}</p>
                        <h1>{textos.cursos.titulo}</h1>
                        <p>{textos.cursos.descripcion}</p>
                    </div>

                    <div className="cursos-contenedor">
                        {cursos.map(curso => (
                            <article className="tarjeta-curso" key={curso.id}>
                                <div className="curso-imagen" aria-hidden="true">
                                    <img src={curso.imagen} alt='Imagen referente al curso' loading="eager" />
                                </div>

                                <h2>{curso.titulo}</h2>
                                <p>{curso.descripcion}</p>

                                {/* Este botón abre el video del curso seleccionado. */}
                                <button type="button" onClick={() => setCursoSeleccionado(curso)}>
                                    {textos.cursos.echarVistazo}
                                </button>
                            </article>
                        ))}

                        <div className="boton-explorar-contenedor">
                            <Link to="/reservar-cursos" className="boton-explorar">
                                {textos.cursos.explorar}
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* El portal muestra el modal fuera de #root para evitar problemas con position: fixed. */}
            {cursoSeleccionado && createPortal(
                <div className="modal-video" onClick={cerrarVideo}>
                    <section className="contenido-modal-video" role="dialog" aria-modal="true" aria-labelledby="titulo-video" onClick={e => e.stopPropagation()}>
                        <div className="cabecera-modal-video">
                            <h2 id="titulo-video">{cursoSeleccionado.titulo}</h2>
                            <button type="button" onClick={cerrarVideo} aria-label="Cerrar video">X</button>
                        </div>

                        {/* Reproduce el video seleccionado y ofrece subtítulos en tres idiomas. */}
                        <video key={cursoSeleccionado.id} controls preload="metadata" width="100%">
                            <source src={cursoSeleccionado.video} type="video/mp4" />
                            <track kind="subtitles" src={cursoSeleccionado.subtitulos.es} srcLang="es" label="Español" default={idioma === "es"} />
                            <track kind="subtitles" src={cursoSeleccionado.subtitulos.en} srcLang="en" label="English" default={idioma === "en"} />
                            <track kind="subtitles" src={cursoSeleccionado.subtitulos.fr} srcLang="fr" label="Français" default={idioma === "fr"} />
                            Tu navegador no puede reproducir este video.
                        </video>

                        <p>Selecciona los subtítulos desde el botón CC del reproductor.</p>
                        <Link to="/contacto">Inscribirme en este curso</Link>
                    </section>
                </div>,
                document.body
            )}
        </>
    );
}
