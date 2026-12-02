
import type { Guide, EstadoGuia } from '../../types/Guide'
import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from '../../store/store'
import { addGuide } from '../../store/guidesSlice'

function GuideForm() {
    // Obtenemos las guías almacenadas en Redux.
    const guides = useSelector((state: RootState) => state.guides)

    // Preparamos dispatch para ejecutar acciones.
    const dispatch = useDispatch<AppDispatch>()

    const [errors, setErrors] = useState({
        numeroGuia: '',
        origen: '',
        destino: '',
        destinatario: '',
        fecha: '',
        estado: '',
    })

    const today = new Date().toLocaleDateString('en-CA')

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        const form = event.currentTarget
        const formData = new FormData(form)

        const numeroGuia = Number(formData.get('n-guia'))
        const origen = String(formData.get('origen'))
        const destino = String(formData.get('destino'))
        const destinatario = String(formData.get('destinatario'))
        const fecha = String(formData.get('fecha'))
        const estadoSeleccionado = formData.get('status')?.toString()

        // Contiene los 3 estados válidos.
        const estadosPermitidos: EstadoGuia[] = [
            'Pendiente',
            'En tránsito',
            'Entregado'
        ]

        // Busca una coincidencia.
        const estado = estadosPermitidos.find(
            estado => estado === estadoSeleccionado
        )

        // Revisa si el número de guía ya existe.
        const guiaExiste = guides.some(
            guide => guide.numeroGuia === numeroGuia
        )

        // Si falta algún dato no registramos ninguna guía.
        const newErrors = {
            numeroGuia: !numeroGuia
                ? 'Ingresa un número de guía'
                : guiaExiste
                ? 'Este número de guía ya está registrado'
                : '',
            origen: !origen ? 'Selecciona un origen' : '',
            destino: !destino ? 'Selecciona un destino' : '',
            destinatario: !destinatario ? 'Ingresa el nombre del destinatario' : '',
            fecha: !fecha ? 'Selecciona una fecha' : '',
            estado: !estado ? 'Selecciona un estado válido del paquete' : '',
        }

        setErrors(newErrors)

        if (Object.values(newErrors).some(error => error) || !estado) {
            return
        }

        const newGuide: Guide = {
            numeroGuia,
            origen,
            destino,
            destinatario,
            fecha,
            estado,
            historial: []
        }

        // Registramos la nueva guía mediante Redux.
        dispatch(addGuide(newGuide))

        form.reset()

        setErrors({
            numeroGuia: '',
            origen: '',
            destino: '',
            destinatario: '',
            fecha: '',
            estado: '',
        })
    }

    return (
        <article
            id="registro"
            className="container__registro"
            aria-labelledby="titulo-registro"
        >
            <h2 id="titulo-registro">Registro de Guías</h2>

            <form
                id="registerform"
                autoComplete="off"
                onSubmit={handleSubmit}
            >
                <div className="campo">
                    <label htmlFor="n-guia">Número de guía</label>

                    <input
                        placeholder="Número de guía"
                        type="text"
                        name="n-guia"
                        id="n-guia"
                        aria-invalid={!!errors.numeroGuia}
                        aria-describedby={errors.numeroGuia ? 'error-guia' : undefined}
                    />

                    {errors.numeroGuia && (
                        <span
                            id="error-guia"
                            className="error-message"
                            role="alert"
                        >
                            {errors.numeroGuia}
                        </span>
                    )}
                </div>

                <div className="campo">
                    <label htmlFor="origen">Origen</label>

                    <select
                        name="origen"
                        id="origen"
                        aria-invalid={!!errors.origen}
                        aria-describedby={errors.origen ? 'error-origen' : undefined}
                    >
                        <option value="">Selecciona el origen</option>
                        <option value="Aguascalientes">Aguascalientes</option>
                        <option value="Baja California">Baja California</option>
                        <option value="Baja California sur">Baja California Sur</option>
                        <option value="Campeche">Campeche</option>
                        <option value="Coahuila">Coahuila</option>
                        <option value="Colima">Colima</option>
                        <option value="Chiapas">Chiapas</option>
                        <option value="Chihuahua">Chihuahua</option>
                        <option value="Ciudad de México">Ciudad de México</option>
                        <option value="Durango">Durango</option>
                        <option value="Estado de México">Estado de México</option>
                        <option value="Guanajuato">Guanajuato</option>
                        <option value="Guerrero">Guerrero</option>
                        <option value="Hidalgo">Hidalgo</option>
                        <option value="Jalisco">Jalisco</option>
                        <option value="Michoacán">Michoacán</option>
                        <option value="Morelos">Morelos</option>
                        <option value="Nayarit">Nayarit</option>
                        <option value="Nuevo León">Nuevo León</option>
                        <option value="Oaxaca">Oaxaca</option>
                        <option value="Puebla">Puebla</option>
                        <option value="Queretaro">Querétaro</option>
                        <option value="Quintana Roo">Quintana Roo</option>
                        <option value="San Luis Potosí">San Luis Potosí</option>
                        <option value="Sinaloa">Sinaloa</option>
                        <option value="Sonora">Sonora</option>
                        <option value="Tabasco">Tabasco</option>
                        <option value="Tamaulipas">Tamaulipas</option>
                        <option value="Tlaxcala">Tlaxcala</option>
                        <option value="Veracruz">Veracruz</option>
                        <option value="Yucatán">Yucatán</option>
                        <option value="Zacatecas">Zacatecas</option>
                    </select>

                    {errors.origen && (
                        <span
                            id="error-origen"
                            className="error-message"
                            role="alert"
                        >
                            {errors.origen}
                        </span>
                    )}
                </div>

                <div className="campo">
                    <label htmlFor="destino">Destino</label>

                    <select
                        name="destino"
                        id="destino"
                        aria-invalid={!!errors.destino}
                        aria-describedby={errors.destino ? 'error-destino' : undefined}
                    >
                        <option value="">Selecciona el destino</option>
                        <option value="Aguascalientes">Aguascalientes</option>
                        <option value="Baja California">Baja California</option>
                        <option value="Baja California Sur">Baja California Sur</option>
                        <option value="Campeche">Campeche</option>
                        <option value="Coahuila">Coahuila</option>
                        <option value="Colima">Colima</option>
                        <option value="Chiapas">Chiapas</option>
                        <option value="Chihuahua">Chihuahua</option>
                        <option value="Ciudad de México">Ciudad de México</option>
                        <option value="Durango">Durango</option>
                        <option value="Estado de México">Estado de México</option>
                        <option value="Guanajuato">Guanajuato</option>
                        <option value="Guerrero">Guerrero</option>
                        <option value="Hidalgo">Hidalgo</option>
                        <option value="Jalisco">Jalisco</option>
                        <option value="Michoacán">Michoacán</option>
                        <option value="Morelos">Morelos</option>
                        <option value="Nayarit">Nayarit</option>
                        <option value="Nuevo León">Nuevo León</option>
                        <option value="Oaxaca">Oaxaca</option>
                        <option value="Puebla">Puebla</option>
                        <option value="Queretaro">Querétaro</option>
                        <option value="Quintana Roo">Quintana Roo</option>
                        <option value="San Luis Potosí">San Luis Potosí</option>
                        <option value="Sinaloa">Sinaloa</option>
                        <option value="Sonora">Sonora</option>
                        <option value="Tabasco">Tabasco</option>
                        <option value="Tamaulipas">Tamaulipas</option>
                        <option value="Tlaxcala">Tlaxcala</option>
                        <option value="Veracruz">Veracruz</option>
                        <option value="Yucatán">Yucatán</option>
                        <option value="Zacatecas">Zacatecas</option>
                    </select>

                    {errors.destino && (
                        <span
                            id="error-destino"
                            className="error-message"
                            role="alert"
                        >
                            {errors.destino}
                        </span>
                    )}
                </div>

                <div className="campo">
                    <label htmlFor="destname">Destinatario</label>

                    <input
                        type="text"
                        placeholder="Nombre del destinatario"
                        name="destinatario"
                        id="destname"
                        aria-invalid={!!errors.destinatario}
                        aria-describedby={errors.destinatario ? 'error-destinatario' : undefined}
                    />

                    {errors.destinatario && (
                        <span
                            id="error-destinatario"
                            className="error-message"
                            role="alert"
                        >
                            {errors.destinatario}
                        </span>
                    )}
                </div>

                <div className="campo">
                    <label htmlFor="fecha">Fecha de creación</label>

                    <input
                        type="date"
                        name="fecha"
                        id="fecha"
                        max={today}
                        aria-invalid={!!errors.fecha}
                        aria-describedby={errors.fecha ? 'error-fecha' : undefined}
                    />

                    {errors.fecha && (
                        <span
                            id="error-fecha"
                            className="error-message"
                            role="alert"
                        >
                            {errors.fecha}
                        </span>
                    )}
                </div>

                <fieldset
                    className="campo--radio"
                    aria-describedby={errors.estado ? 'error-estado' : undefined}
                >
                    <legend>Estado del paquete</legend>

                    <div className="opciones-radio">
                        <div className="opcion-radio">
                            <input
                                type="radio"
                                name="status"
                                id="pendiente"
                                value="Pendiente"
                                aria-invalid={!!errors.estado}
                            />

                            <label htmlFor="pendiente" id="label-p">
                                Pendiente
                            </label>
                        </div>

                        <div className="opcion-radio">
                            <input
                                type="radio"
                                name="status"
                                id="transito"
                                value="En tránsito"
                                aria-invalid={!!errors.estado}
                            />

                            <label htmlFor="transito" id="label-t">
                                En tránsito
                            </label>
                        </div>

                        <div className="opcion-radio">
                            <input
                                type="radio"
                                name="status"
                                id="entregado"
                                value="Entregado"
                                aria-invalid={!!errors.estado}
                            />

                            <label htmlFor="entregado" id="label-e">
                                Entregado
                            </label>
                        </div>
                    </div>

                    {errors.estado && (
                        <span
                            id="error-estado"
                            className="error-message"
                            role="alert"
                        >
                            {errors.estado}
                        </span>
                    )}
                </fieldset>

                <button type="submit" className="btnRegister">
                    Registrar guía
                </button>
            </form>
        </article>
    )
}

export default GuideForm
