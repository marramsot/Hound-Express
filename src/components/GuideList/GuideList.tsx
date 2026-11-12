import type { Guide } from '../../types/Guide'
import { useState } from 'react'
import modificarImg from '../../../img/modificar.png'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from '../../store/store'
import { updateGuideStatus } from '../../store/guidesSlice'



function GuideList() {
  // Obtenemos las guías desde el store de Redux.
  const guides = useSelector((state: RootState) => state.guides)

  // Preparamos dispatch para actualizar el estado de las guías.
  const dispatch = useDispatch<AppDispatch>()

  // Guardamos la guía seleccionada para mostrar su historial.

    const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null)//para usar una ventada para el historial de guias
  
    const showHistory = (guide: Guide) => {
        setSelectedGuide(guide)
    }
    return (
        <>
        <article id="lista-guias" className="container__guias">
            <form>
            <fieldset className="guias__lista">
                <legend>LISTA DE GUÍAS</legend>

                <table>
                <thead>
                    <tr>
                    <th>Número de guía</th>
                    <th>Estado actual</th>
                    <th>Destinatario</th>
                    <th>Origen</th>
                    <th>Destino</th>
                    <th>Última actualización</th>
                    <th colSpan={2}>Modificar Estado</th>
                    </tr>
                </thead>

                <tbody>
                    {/* Aquí se muestran las guías con React */}
                    {guides.map((guide) => (
                        <tr key={guide.numeroGuia}>
                        <td data-titulo="Número de guía">{guide.numeroGuia}</td>
                        <td data-titulo="Estado actual">{guide.estado}</td>
                        <td data-titulo="Destinatario">{guide.destinatario}</td>
                        <td data-titulo="Origen">{guide.origen}</td>
                        <td data-titulo="Destino">{guide.destino}</td>
                        <td data-titulo="Última actualización">{guide.fecha}</td>
                        {/* Icono para cambiar el estado de la guía */}
                        
                        <td data-titulo="Modificar estado">
                          <img
                            src={modificarImg}
                            alt="Modificar estado"
                            className="btnMod"
                            onClick={() => dispatch(updateGuideStatus(guide.numeroGuia))}
                          />
                        </td>

                        {/* Botón del historial: lo conectaremos después */}
                        <td data-titulo="Historial"><button type="button" className="btnHistorial" onClick={() => showHistory(guide)}>Mostrar historial</button></td>
                        </tr>
                    ))}
                </tbody>
                </table>

                <button type="button">Actualizar</button>
            </fieldset>
            </form>
        </article>  
    {selectedGuide && (
      <div className="historial-overlay">
        <div className="historial-modal">
          <h2>Historial de la guía: {selectedGuide.numeroGuia}</h2>

          {selectedGuide.historial.length === 0 ? (
            <p>Esta guía no tiene actualizaciones.</p>
          ) : (
            selectedGuide.historial.map((movimiento, index) => (
              <div key={index}>
                <p>Fecha: {movimiento.fechaCambio}</p>
                <p>De: {movimiento.estadoAnterior}</p>
                <p>A: {movimiento.estadoNuevo}</p>
              </div>
            ))
          )}

          <button type="button" onClick={() => setSelectedGuide(null)}>
            Cerrar
          </button>
        </div>
      </div>
    )}
  </>
)
}

export default GuideList