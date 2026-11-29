
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";
import { useIdioma } from "../../context/IdiomaContext";

export default function CarritoCompras({ cursos, carrito, setCarrito }) {

    const navegar = useNavigate();

    // Obtiene el idioma seleccionado y las traducciones del contexto.
    const { idioma, textos } = useIdioma();
    const t = textos.carrito;

    // Configura la región según el idioma para mostrar fechas y precios.
    const region = {
        es: "es-PE",
        en: "en-US",
        fr: "fr-FR"
    };

    // Define la moneda que se utilizará según el idioma seleccionado.
    const moneda = {
        es: "PEN",
        en: "USD",
        fr: "EUR"
    };

    const [mostrarCarrito, setMostrarCarrito] = useState(false);
    const [compraExitosa, setCompraExitosa] = useState(false);
    const [fechaCompra, setFechaCompra] = useState("");
    const [carritoCargado, setCarritoCargado] = useState(false);

    // Recupera los productos guardados en el navegador cuando se abre el componente.
    useEffect(() => {
        try {
            const carritoGuardado = localStorage.getItem("carrito");

            if (carritoGuardado) {
                setCarrito(JSON.parse(carritoGuardado));
            }
        } catch (error) {
            console.error("Error al recuperar el carrito:", error);
        }

        setCarritoCargado(true);
    }, [setCarrito]);

    // Guarda automáticamente los productos del carrito en localStorage cuando cambian.
    useEffect(() => {
        if (carritoCargado) {
            localStorage.setItem("carrito", JSON.stringify(carrito));
        }
    }, [carrito, carritoCargado]);

    // Obtiene el nombre del curso traducido según el idioma seleccionado.
    function obtenerNombreCurso(item) {
        return item.traducciones?.[idioma]?.nombre || item.nombre;
    }

    // Convierte los precios al formato de moneda correspondiente al idioma.
    function formatearPrecio(precio) {
        return new Intl.NumberFormat(region[idioma] || "es-PE", {
            style: "currency",
            currency: moneda[idioma] || "PEN"
        }).format(Number(precio));
    }

    // Aumenta en una unidad la cantidad de un curso seleccionado.
    function aumentarCantidad(id) {
        setCarrito(carrito.map(item =>
            item.id === id
                ? { ...item, cantidad: item.cantidad + 1 }
                : item
        ));
    }

    // Disminuye la cantidad de un curso y lo elimina si llega a cero.
    function disminuirCantidad(id) {
        setCarrito(carrito.map(item =>
            item.id === id
                ? { ...item, cantidad: item.cantidad - 1 }
                : item
        ).filter(item => item.cantidad > 0));
    }

    // Elimina completamente un curso del carrito.
    function eliminarDelCarrito(id) {
        setCarrito(carrito.filter(item => item.id !== id));
    }

    // Suma las cantidades de todos los cursos para obtener el total de unidades.
    const cantidadTotal = carrito.reduce(
        (total, item) => total + item.cantidad, 0
    );

    // Calcula el importe final multiplicando el precio por la cantidad de cada curso.
    const precioTotal = carrito.reduce(
        (total, item) => total + Number(item.precioMensual) * item.cantidad,
        0
    );

    // Envía al usuario a la página de contacto con los cursos y el total de su pedido.
    function irARegistro() {
        const cursosSeleccionados = carrito.map(item => ({
            id: item.id,
            nombre: obtenerNombreCurso(item),
            cantidad: item.cantidad,
            precioMensual: Number(item.precioMensual),
            subtotal: Number(item.precioMensual) * item.cantidad
        }));

        navegar("/contacto", {
            state: {
                cursos: cursosSeleccionados,
                moneda: moneda[idioma] || "PEN",
                totalFormateado: formatearPrecio(precioTotal)
            }
        });
    }

    // Registra una compra simulada y muestra la fecha y hora según el idioma seleccionado.
    function continuarComoInvitado() {
        const fechaActual = new Date();

        setFechaCompra(new Intl.DateTimeFormat(region[idioma] || "es-PE", {
            day: "2-digit",
            month: "2-digit",
            year: "2-digit",
            hour: "2-digit",
            minute: "2-digit"
        }).format(fechaActual));

        setCompraExitosa(true);
        setCarrito([]);
    }

    // Renderiza el carrito directamente en body para evitar problemas de posicionamiento causados por los filtros aplicados a #root.
    return createPortal(
        <section className="carrito-compras">

            {!mostrarCarrito && (
                <button
                    className="boton-carrito"
                    type="button"
                    onClick={() => setMostrarCarrito(true)}
                    aria-label={t.abrir + " " + cantidadTotal + " " + t.productos}
                >
                    🛒
                    <span className="contador-carrito">{cantidadTotal}</span>
                </button>
            )}

            {mostrarCarrito && (
                <section
                    className="fondo-modal-carrito"
                    onClick={() => setMostrarCarrito(false)}
                >

                    <section
                        className="modal-carrito"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="titulo-carrito"
                        onClick={e => e.stopPropagation()}
                    >

                        <button
                            className="cerrar-carrito"
                            type="button"
                            onClick={() => setMostrarCarrito(false)}
                            aria-label={t.cerrar}
                        >
                            ×
                        </button>

                        {compraExitosa ? (
                            <section className="compra-exitosa" role="status">

                                <span className="check-compra" aria-hidden="true">✓</span>

                                <h2>{t.compraExitosa}</h2>

                                <p>{t.compraDescripcion}</p>

                                <p>{t.fechaCompra}: {fechaCompra}</p>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setCompraExitosa(false);
                                        setMostrarCarrito(false);
                                    }}
                                >
                                    {t.continuar}
                                </button>

                            </section>
                        ) : (
                            <>
                                <h2 id="titulo-carrito">{t.titulo}</h2>

                                {carrito.length === 0 ? (
                                    <p>{t.vacio}</p>
                                ) : (
                                    <>
                                        {carrito.map(item => (
                                            <article className="producto-carrito" key={item.id}>

                                                <img
                                                    src={item.imagen}
                                                    alt={obtenerNombreCurso(item)}
                                                    loading="lazy"
                                                />

                                                <h3>{obtenerNombreCurso(item)}</h3>

                                                <p>
                                                    {t.precio}: {formatearPrecio(item.precioMensual)}
                                                </p>

                                                <div className="controles-carrito">

                                                    <button
                                                        type="button"
                                                        onClick={() => disminuirCantidad(item.id)}
                                                        aria-label={t.disminuir + " " + obtenerNombreCurso(item)}
                                                    >
                                                        −
                                                    </button>

                                                    <span>{item.cantidad}</span>

                                                    <button
                                                        type="button"
                                                        onClick={() => aumentarCantidad(item.id)}
                                                        aria-label={t.aumentar + " " + obtenerNombreCurso(item)}
                                                    >
                                                        +
                                                    </button>

                                                </div>

                                                <p>
                                                    {t.subtotal}: {formatearPrecio(
                                                        Number(item.precioMensual) * item.cantidad
                                                    )}
                                                </p>

                                                <button
                                                    type="button"
                                                    onClick={() => eliminarDelCarrito(item.id)}
                                                >
                                                    {t.quitar}
                                                </button>

                                            </article>
                                        ))}

                                        <h3>
                                            {t.total}: {formatearPrecio(precioTotal)}
                                        </h3>

                                        <button type="button" onClick={irARegistro}>
                                            {t.pagar}
                                        </button>

                                        <button type="button" onClick={continuarComoInvitado}>
                                            {t.invitado}
                                        </button>
                                    </>
                                )}
                            </>
                        )}

                    </section>
                </section>
            )}

        </section>,
        document.body
    );
}
