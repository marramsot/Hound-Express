
import logo from '../../../img/logo-Hound_Express-bg-white.png'
import repartidora from '../../../img/repartidora.png'

function Header() {
    return (
        <header id="inicio">
            <section className="principal">
                <img
                    src={logo}
                    alt="Hound Express"
                    id="logo"
                />

                <div className="principal__texto">
                    <h1>Seguimiento de Paquetes</h1>
                    <p>
                        Más que envíos, te entregamos soluciones,
                        no solo paquetes.
                    </p>
                </div>

                <img
                    src={repartidora}
                    alt=""
                    id="repartidora"
                />
            </section>

            <nav
                className="menu"
                id="menu"
                aria-label="Navegación principal"
            >
                <ul>
                    <li><a href="#inicio">Inicio</a></li>
                    <li><a href="#registro">Registro de Guías</a></li>
                    <li><a href="#estado-general">Estado General</a></li>
                    <li><a href="#lista-guias">Lista de Guías</a></li>
                </ul>
            </nav>
        </header>
    )
}

export default Header
