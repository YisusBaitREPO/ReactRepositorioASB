
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CarritoCompras({ cursos, carrito, setCarrito }) {

    const navegar = useNavigate();

    const [mostrarCarrito, setMostrarCarrito] = useState(false);
    const [compraExitosa, setCompraExitosa] = useState(false);
    const [fechaCompra, setFechaCompra] = useState("");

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

    // Calcula cuántas unidades de cursos hay en total.
    const cantidadTotal = carrito.reduce(
        (total, item) => total + item.cantidad, 0
    );

    // Suma los subtotales de todos los cursos para obtener el importe final.
    const precioTotal = carrito.reduce(
        (total, item) => total + Number(item.precioMensual) * item.cantidad,
        0
    );

    // Envía al usuario a Contacto junto con los cursos y el total de su pedido.
    function irARegistro() {
        const cursosSeleccionados = carrito.map(item => ({
            id: item.id,
            nombre: item.nombre,
            cantidad: item.cantidad,
            precioMensual: Number(item.precioMensual),
            subtotal: Number(item.precioMensual) * item.cantidad
        }));

        navegar("/contacto", {
            state: {
                cursos: cursosSeleccionados,
                moneda: "PEN",
                totalFormateado: new Intl.NumberFormat("es-PE", {
                    style: "currency",
                    currency: "PEN"
                }).format(precioTotal)
            }
        });
    }

    // Registra una compra simulada, guarda su fecha y vacía el carrito.
    function continuarComoInvitado() {
        const fechaActual = new Date();

        setFechaCompra(new Intl.DateTimeFormat("es-PE", {
            dateStyle: "long",
            timeStyle: "short"
        }).format(fechaActual));

        setCompraExitosa(true);
        setCarrito([]);
    }

    return (
        <section className="carrito-compras">

            {!mostrarCarrito && (
                <button className="boton-carrito" type="button" onClick={() => setMostrarCarrito(true)} aria-label={"Abrir carrito con " + cantidadTotal + " productos"}>
                    🛒
                    <span className="contador-carrito">{cantidadTotal}</span>
                </button>
            )}

            {mostrarCarrito && (
                <section className="fondo-modal-carrito" onClick={() => setMostrarCarrito(false)}>

                    <section className="modal-carrito" role="dialog" aria-modal="true" aria-labelledby="titulo-carrito" onClick={e => e.stopPropagation()}>

                        <button className="cerrar-carrito" type="button" onClick={() => setMostrarCarrito(false)} aria-label="Cerrar carrito">
                            ×
                        </button>

                        {compraExitosa ? (
                            <section className="compra-exitosa" role="status">
                                <span className="check-compra" aria-hidden="true">✓</span>
                                <h2>¡Compra exitosa!</h2>
                                <p>Tu compra se ha registrado correctamente.</p>
                                <p>Fecha de compra: {fechaCompra}</p>

                                <button type="button" onClick={() => {
                                    setCompraExitosa(false);
                                    setMostrarCarrito(false);
                                }}>
                                    Continuar
                                </button>
                            </section>
                        ) : (
                            <>
                                <h2 id="titulo-carrito">Mi carrito</h2>

                                {carrito.length === 0 ? (
                                    <p>Tu carrito está vacío.</p>
                                ) : (
                                    <>
                                        {carrito.map(item => (
                                            <article className="producto-carrito" key={item.id}>
                                                <img src={item.imagen} alt={"Imagen del curso " + item.nombre} loading="lazy" />

                                                <h3>{item.nombre}</h3>
                                                <p>Precio: S/ {item.precioMensual}</p>

                                                <div className="controles-carrito">
                                                    <button type="button" onClick={() => disminuirCantidad(item.id)} aria-label={"Disminuir cantidad de " + item.nombre}>−</button>
                                                    <span>{item.cantidad}</span>
                                                    <button type="button" onClick={() => aumentarCantidad(item.id)} aria-label={"Aumentar cantidad de " + item.nombre}>+</button>
                                                </div>

                                                <p>Subtotal: S/ {(Number(item.precioMensual) * item.cantidad).toFixed(2)}</p>

                                                <button type="button" onClick={() => eliminarDelCarrito(item.id)}>
                                                    Quitar
                                                </button>
                                            </article>
                                        ))}
                                        <h3>Total: S/ {precioTotal.toFixed(2)}</h3>

                                        <button type="button" onClick={irARegistro}>
                                            Pagar ahora
                                        </button>
                                        <button type="button" onClick={continuarComoInvitado}>
                                            Continuar como invitado
                                        </button>
                                    </>
                                )}
                            </>
                        )}
                    </section>
                </section>
            )}
        </section>
    );
}
