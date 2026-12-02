
import { useSelector } from 'react-redux'
import type { RootState } from '../../store/store'

// Consultamos las guías directamente desde Redux.
function StatusPanel() {
    const guides = useSelector((state: RootState) => state.guides)

    // Contamos todas las guías registradas.
    const totalGuias = guides.length

    // Contamos las guías según su estado.
    const guiasPendiente = guides.filter(
        (guide) => guide.estado === 'Pendiente'
    ).length

    const guiasTransito = guides.filter(
        (guide) => guide.estado === 'En tránsito'
    ).length

    const guiasEntregadas = guides.filter(
        (guide) => guide.estado === 'Entregado'
    ).length

    return (
        <article
            id="estado-general"
            className="container__panel"
            aria-labelledby="titulo-panel"
        >
            <h2 id="titulo-panel">Panel del estado general</h2>

            <p className="panel-descripcion">
                Resumen de las guías registradas
            </p>

            <dl className="panel-tarjetas" aria-live="polite">
                <div className="tarjeta tarjeta--total">
                    <dt>Total de guías</dt>
                    <dd id="guiaActiva">{totalGuias}</dd>
                </div>

                <div className="tarjeta tarjeta--pendiente">
                    <dt>Guías pendientes</dt>
                    <dd id="guiaPendiente">{guiasPendiente}</dd>
                </div>

                <div className="tarjeta tarjeta--transito">
                    <dt>Guías en tránsito</dt>
                    <dd id="guiaTransito">{guiasTransito}</dd>
                </div>

                <div className="tarjeta tarjeta--entregado">
                    <dt>Guías entregadas</dt>
                    <dd id="guiaEntregada">{guiasEntregadas}</dd>
                </div>
            </dl>
        </article>
    )
}

export default StatusPanel
