
import type { Guide } from '../../types/Guide'
import { useRef } from 'react'
import modificarImg from '../../../img/modificar.png'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from '../../store/store'
import { updateGuideStatus } from '../../store/guidesSlice'
import { useState } from 'react'

function GuideList() {
    // Obtenemos las guías desde Redux.
    const guides = useSelector((state: RootState) => state.guides)

    const dispatch = useDispatch<AppDispatch>()

    // Guardamos la guía seleccionada para mostrar su historial.
    const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null)

    const dialogRef = useRef<HTMLDialogElement>(null)

    const showHistory = (guide: Guide) => {
        setSelectedGuide(guide)
        dialogRef.current?.showModal()
    }

    const closeHistory = () => {
        dialogRef.current?.close()
    }

    return (
        <>
            <article
                id="lista-guias"
                className="container__guias"
                aria-labelledby="titulo-guias"
            >
                <h2 id="titulo-guias">Lista de guías</h2>

                <p className="guias-descripcion">
                    Consulta y administra los envíos registrados.
                </p>

                <div className="guias__lista">
                    <table aria-labelledby="titulo-guias">
                        <thead>
                            <tr>
                                <th scope="col">Número de guía</th>
                                <th scope="col">Estado actual</th>
                                <th scope="col">Destinatario</th>
                                <th scope="col">Origen</th>
                                <th scope="col">Destino</th>
                                <th scope="col">Última actualización</th>
                                <th scope="col">Modificar estado</th>
                                <th scope="col">Historial</th>
                            </tr>
                        </thead>

                        <tbody>
                            {guides.map((guide) => (
                                <tr key={guide.numeroGuia}>
                                    <td data-titulo="Número de guía">
                                        {guide.numeroGuia}
                                    </td>

                                    <td data-titulo="Estado actual">
                                        <span
                                            className={`estado-guia ${
                                                guide.estado === 'Pendiente'
                                                    ? 'estado-guia--pendiente'
                                                    : guide.estado === 'En tránsito'
                                                    ? 'estado-guia--transito'
                                                    : 'estado-guia--entregado'
                                            }`}
                                        >
                                            {guide.estado}
                                        </span>
                                    </td>

                                    <td data-titulo="Destinatario">
                                        {guide.destinatario}
                                    </td>

                                    <td data-titulo="Origen">
                                        {guide.origen}
                                    </td>

                                    <td data-titulo="Destino">
                                        {guide.destino}
                                    </td>

                                    <td data-titulo="Última actualización">
                                        {guide.fecha}
                                    </td>

                                    <td data-titulo="Modificar estado">
                                        <button
                                            type="button"
                                            className="btnMod"
                                            aria-label={`Modificar estado de la guía ${guide.numeroGuia}`}
                                            onClick={() =>
                                                dispatch(updateGuideStatus(guide.numeroGuia))
                                            }
                                        >
                                            <img
                                                src={modificarImg}
                                                alt=""
                                                aria-hidden="true"
                                            />
                                        </button>
                                    </td>

                                    <td data-titulo="Historial">
                                        <button
                                            type="button"
                                            className="btnHistorial"
                                            aria-label={`Mostrar historial de la guía ${guide.numeroGuia}`}
                                            onClick={() => showHistory(guide)}
                                        >
                                            Mostrar historial
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {guides.length === 0 && (
                        <p className="guias-vacias">
                            No hay guías registradas.
                        </p>
                    )}
                </div>
            </article>

            <dialog
                ref={dialogRef}
                className="historial-modal"
                aria-labelledby="titulo-historial"
                onClose={() => setSelectedGuide(null)}
            >
                {selectedGuide && (
                    <>
                        <h2 id="titulo-historial">
                            Historial de la guía: {selectedGuide.numeroGuia}
                        </h2>

                        {selectedGuide.historial.length === 0 ? (
                            <p>Esta guía no tiene actualizaciones.</p>
                        ) : (
                            selectedGuide.historial.map((movimiento, index) => (
                                <div className="historial-movimiento" key={index}>
                                    <p>Fecha: {movimiento.fechaCambio}</p>
                                    <p>De: {movimiento.estadoAnterior}</p>
                                    <p>A: {movimiento.estadoNuevo}</p>
                                </div>
                            ))
                        )}

                        <button
                            type="button"
                            className="btnCerrar"
                            onClick={closeHistory}
                        >
                            Cerrar
                        </button>
                    </>
                )}
            </dialog>
        </>
    )
}

export default GuideList
