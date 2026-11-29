import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom'
import Home from './pages/Home.jsx'
import DemoPage from './pages/DemoPage.jsx'
import NotFound from './pages/NotFound.jsx'
import ChopePage from './pages/ChopePage.jsx'
import CopieBgrPage from './pages/CopieBgrPage.jsx'
import PingPongPage from './pages/PingPongPage.jsx'
import PulkroPage from './pages/PulkroPage.jsx'
import SamyPage from './pages/SamyPage.jsx'
import GemaPage from './pages/GemaPage.jsx'
import { getDemoBySlug } from './demos/index.js'
import { LanguageProvider, useLanguage } from './i18n.jsx'
import { getLocalizedDemo } from './demos/i18n/es/index.js'

function DemoRoute() {
  const { slug } = useParams()
  const { lang } = useLanguage()
  const demo = getDemoBySlug(slug)
  const localizedDemo = getLocalizedDemo(demo, lang)
  // `key={lang}` forces a full remount of DemoPage (and everything inside
  // it) on language toggle. Several section headings animate in with GSAP's
  // SplitText, which hijacks the DOM node it's given (splitting it into
  // per-char/word spans) — once that's happened, a plain React re-render
  // with new text can't update it back (React's diff writes to a text node
  // that GSAP already replaced with its own span tree, so the change is
  // silently lost). Remounting tears down and rebuilds SplitText cleanly
  // against the new-language text instead of fighting its DOM mutations.
  return localizedDemo ? <DemoPage demo={localizedDemo} key={lang} /> : <NotFound />
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          {/* Maquette para un prospecto concreto (La Chope Gobeline): tiene
              su propia página en vez de pasar por DemoPage, porque su
              composición no es la de las demos de nicho (cartas en PDF,
              galería acordeón, decoración de taberna). Rutas propias y fuera
              del registro de demos/index.js, así no se lista en la home del
              showcase ni se indexa. */}
          <Route path="chope-gobeline" element={<ChopePage styleSlug="nuit" />} />
          <Route path="chope-gobeline-parchemin" element={<ChopePage styleSlug="parchemin" />} />
          <Route path="chope-gobeline-forge" element={<ChopePage styleSlug="forge" />} />
          <Route path="chope-gobeline-gobelin" element={<ChopePage styleSlug="gobelin" />} />
          {/* Maquette de prospecto (imprenta Copie BGR): página propia, bilingüe
              FR/EN, fuera del registro de demos y sin indexar. */}
          <Route path="copie-bgr" element={<CopieBgrPage />} />
          {/* Maquette de prospecto (bar Ping Pong Club, Montréal): página propia,
              bilingüe FR/EN, fuera del registro de demos y sin indexar. */}
          <Route path="ping-pong-club" element={<PingPongPage />} />
          {/* Maqueta de prospecto (Pulkro Express, lavado de tenis en Belén,
              Medellín), armada desde su Instagram: página propia en español,
              fuera del registro de demos y sin indexar. */}
          <Route path="pulkro-express" element={<PulkroPage />} />
          {/* Maqueta de prospecto (Samy Hilos, hilos e hilazas en Bogotá),
              armada desde su Instagram: página propia en español, fuera del
              registro de demos y sin indexar. */}
          <Route path="samy-hilos" element={<SamyPage />} />
          {/* Maqueta de prospecto (La Gema Más Preciosa, esmeraldas de Muzo),
              armada desde su Instagram: página propia en español, fuera del
              registro de demos y sin indexar. */}
          <Route path="la-gema-muzo" element={<GemaPage />} />
          <Route path=":slug" element={<DemoRoute />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  )
}
