
import Header from './components/Header/Header'
import GuideForm from './components/GuideForm/GuideForm'
import GuideList from './components/GuideList/GuideList'
import StatusPanel from './components/StatusPanel/StatusPanel'
import Footer from './components/Footer/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        {/* Contenedor del formulario y el panel de estado */}
        <section className="container">
          <GuideForm />
          <StatusPanel />
        </section>

        {/* Lista de guías registradas */}
        <GuideList />
      </main>
      <Footer />
    </>
  )
}

export default App
