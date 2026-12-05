import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { LanguageProvider } from './i18n/LanguageContext.jsx'
import { Header, Footer, StatusBar, ScrollToTop, WhatsAppFloat } from './components/Layout.jsx'
import {
  Home,
  Services,
  Pricing,
  RealEstateWebsites,
  GoogleBusinessProfileService,
  ServiceLanding,
  CatalogService,
  NichePage,
  CityPage,
  Portfolio,
  About,
  Contact,
  Faq,
  Legal,
  NotFound,
} from './pages/pages.jsx'
import ArticlesAside from './components/ArticlesAside.jsx'
import { NEW_DETAIL_SLUGS } from './data/catalog/catalogIndex.js'

// Páginas con contenido pesado: se cargan por partes para que los cuerpos de
// los artículos no entren en el JS principal.
const RagForm = lazy(() => import('./pages/RagForm.jsx'))
const Blog = lazy(() => import('./pages/Blog.jsx'))
const Article = lazy(() => import('./pages/Article.jsx'))

/**
 * Envoltorio de una rama de idioma completa (inglés en "/", español en "/es/*").
 * Todo lo que cuelga de aquí (Header, páginas, Footer) lee el idioma vía
 * useLanguage() en vez de importar contenido en español directamente.
 */
function LangLayout({ lang }) {
  return (
    <LanguageProvider lang={lang}>
      <ScrollToTop />
      <Header />
      {/* Shell de dos columnas: en móvil el contenido va primero (HTML order),
          en desktop el grid mueve el aside a la derecha con grid-column/grid-row. */}
      <div className="shell">
        <main className="shell-main">
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
        </main>
        <ArticlesAside />
      </div>
      <WhatsAppFloat />
      <Footer />
      <StatusBar />
    </LanguageProvider>
  )
}

/** Mismas rutas hijas para ambos idiomas — solo cambia el LangLayout padre. */
function RouteChildren() {
  return (
    <>
      <Route index element={<Home />} />
      <Route path="services" element={<Services />} />
      <Route path="pricing" element={<Pricing />} />
      <Route path="services/real-estate-website-design" element={<RealEstateWebsites />} />
      <Route path="services/plumber-website-design" element={<NichePage slug="plumber-website-design" />} />
      <Route path="services/lawyer-website-design" element={<NichePage slug="lawyer-website-design" />} />
      <Route path="services/med-spa-website-design" element={<NichePage slug="med-spa-website-design" />} />
      <Route path="services/dental-website-design" element={<NichePage slug="dental-website-design" />} />
      <Route path="services/google-business-profile-setup" element={<GoogleBusinessProfileService />} />
      <Route path="services/get-found-online" element={<ServiceLanding slug="get-found-online" />} />
      <Route path="services/instant-replies" element={<ServiceLanding slug="instant-replies" />} />
      <Route path="services/customer-retention" element={<ServiceLanding slug="customer-retention" />} />
      <Route path="services/web-development" element={<ServiceLanding slug="web-development" />} />
      <Route path="services/mobile-development" element={<ServiceLanding slug="mobile-development" />} />
      <Route path="services/saas-development" element={<ServiceLanding slug="saas-development" />} />
      <Route path="services/seo-services" element={<ServiceLanding slug="seo-services" />} />
      <Route path="services/digital-marketing" element={<ServiceLanding slug="digital-marketing" />} />
      <Route path="services/ai-integrations" element={<ServiceLanding slug="ai-integrations" />} />
      {/* Servicios del catálogo (src/data/catalog/catalogIndex.js). El prerender
          y el validador de artículos leen la misma lista. */}
      {NEW_DETAIL_SLUGS.map((slug) => (
        <Route key={slug} path={`services/${slug}`} element={<CatalogService slug={slug} />} />
      ))}
      <Route path="paginas-web-medellin" element={<CityPage slug="paginas-web-medellin" />} />
      <Route path="consultoria-ia" element={<CityPage slug="consultoria-ia" />} />
      <Route path="consultoria-ia-medellin" element={<CityPage slug="consultoria-ia-medellin" />} />
      <Route path="consultoria-ia-cucuta" element={<CityPage slug="consultoria-ia-cucuta" />} />
      <Route path="consultoria-ia-bucaramanga" element={<CityPage slug="consultoria-ia-bucaramanga" />} />
      <Route path="software-a-la-medida" element={<CityPage slug="software-a-la-medida" />} />
      <Route path="soporte-y-mantenimiento" element={<CityPage slug="soporte-y-mantenimiento" />} />
      <Route path="tiendas-online" element={<CityPage slug="tiendas-online" />} />
      <Route path="integracion-de-sistemas" element={<CityPage slug="integracion-de-sistemas" />} />
      <Route path="agentes-de-ia-para-empresas" element={<CityPage slug="agentes-de-ia-para-empresas" />} />
      <Route path="crm-whatsapp" element={<CityPage slug="crm-whatsapp" />} />
      <Route path="hosting-y-servidores" element={<CityPage slug="hosting-y-servidores" />} />
      <Route path="ciberseguridad-para-pymes" element={<CityPage slug="ciberseguridad-para-pymes" />} />
      <Route path="portfolio" element={<Portfolio />} />
      <Route path="blog" element={<Blog />} />
      <Route path="blog/:slug" element={<Article />} />
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
      <Route path="faq" element={<Faq />} />
      <Route path="rag-form" element={<RagForm />} />
      <Route path="privacy" element={<Legal kind="privacy" />} />
      <Route path="terms" element={<Legal kind="terms" />} />
      <Route path="cookies" element={<Legal kind="cookies" />} />

      {/* Redirects de URLs del sitio anterior (conservan el link juice) */}
      <Route path="plan" element={<Navigate to="../services/" replace />} />
      <Route path="sign_in" element={<Navigate to=".." replace />} />
      <Route path="log_in" element={<Navigate to=".." replace />} />

      <Route path="*" element={<NotFound />} />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Más específica primero: si no, "/*" en inglés atraparía también /es/... */}
        <Route path="/es/*" element={<LangLayout lang="es" />}>
          {RouteChildren()}
        </Route>
        <Route path="/*" element={<LangLayout lang="en" />}>
          {RouteChildren()}
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
