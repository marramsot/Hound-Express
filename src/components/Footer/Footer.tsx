import logoFooter from '../../../img/logoAzulBlancoHE.png'
import instagram from '../../../img/instagram.png'
import linkedin from '../../../img/linkedin.png'
import facebook from '../../../img/facebook.png'

function Footer() {
  return (
    <footer>
      <div className="footer-blue">

        {/* Logotipo y redes sociales */}
        <section className="footer-blue__media">
          <img
            src={logoFooter}
            alt="Logotipo de Hound Express"
            id="logo-sky"
          />

          <div className="media__social-media">
            <a
              href="https://www.instagram.com/hound.express/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hound Express en Instagram"
            >
              <img src={instagram} alt="" />
            </a>

            <a
              href="https://www.linkedin.com/company/hound-express/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hound Express en LinkedIn"
            >
              <img src={linkedin} alt="" />
            </a>

            <a
              href="https://www.facebook.com/houndexpress"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hound Express en Facebook"
            >
              <img src={facebook} alt="" />
            </a>
          </div>

          <p>
            Soluciones de logística, tecnología y comercio
            internacional.
          </p>
        </section>

        {/* Enlaces de navegación */}
        <nav
          className="footer-blue__enlaces"
          aria-label="Navegación del pie de página"
        >
          <h2>Enlaces rápidos</h2>

          <ul>
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#registro">Registro de guías</a></li>
            <li><a href="#estado-general">Estado general</a></li>
            <li><a href="#lista-guias">Lista de guías</a></li>
          </ul>
        </nav>

        {/* Información de contacto */}
        <section className="footer-blue__info">
          <h2>Servicio al cliente</h2>

          <h3>Horarios</h3>
          <p>Lunes a viernes de 9:00 a 18:00 hrs.</p>
          <p>Sábados de 9:00 a 13:00 hrs.</p>

          <h3>México</h3>
          <p>
            <a href="tel:+525540001920">
              +52 (55) 4000 1920
            </a>
          </p>
          <p>
            <a href="mailto:sclientes1@hound-express.com">
              sclientes1@hound-express.com
            </a>
          </p>

          <h3>Estados Unidos</h3>
          <p>
            <a href="tel:+19565683443">
              +1 (956) 568 3443
            </a>
          </p>
          <p>
            <a href="mailto:cslaredo1@hound-express.com">
              cslaredo1@hound-express.com
            </a>
          </p>
        </section>
      </div>

      {/* Derechos de autor */}
      <div className="copy">
        <p>
          <small>
            Copyright © 2025 Hound Express.
            Todos los derechos reservados.
          </small>
        </p>
      </div>
    </footer>
  )
}

export default Footer