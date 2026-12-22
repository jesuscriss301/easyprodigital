import { PRODUCT, pagePath } from '../content.js'
import { PAGE_COPY } from '../pagecopy.js'
import { POSTS, postKey, postByKey } from '../posts.js'
import { Icon, WaGlyph, formatCOP, track } from '../parts.jsx'

/** Reemplaza {{setup}} y {{monthly}} por el precio real de Uchuva. */
export const fillPrices = (s) => s
  .replaceAll('{{setup}}', formatCOP(PRODUCT.price.setup, 'es'))
  .replaceAll('{{monthly}}', formatCOP(PRODUCT.price.monthly, 'es'))

/** Texto con enlaces [texto](url). */
function Rich({ children }) {
  return fillPrices(children).split(/(\[[^\]]+\]\([^)]+\))/g).filter(Boolean).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    return m ? <a key={i} href={m[2]}>{m[1]}</a> : part
  })
}

function Block({ b }) {
  if (b.h) return <h2>{b.h}</h2>
  if (b.p) return <p><Rich>{b.p}</Rich></p>
  if (b.list) return <ul>{b.list.map((t) => <li key={t}><Rich>{t}</Rich></li>)}</ul>
  if (b.steps) return <ol>{b.steps.map((t) => <li key={t}><Rich>{t}</Rich></li>)}</ol>
  return (
    <div className="wa-tablewrap" tabIndex={0} role="region" aria-label="Tabla comparativa">
      <table>
        <thead><tr>{b.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {b.table.rows.map((r) => (
            <tr key={r[0]}>
              {r.map((cell, i) => (i === 0
                ? <th key={i} scope="row">{cell}</th>
                : <td key={i}><Rich>{cell}</Rich></td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const fecha = (d) => new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
  .format(new Date(`${d}T12:00:00Z`))

function Card({ post, as: H = 'h2' }) {
  return (
    <a className="wa-card wa-explore-card" href={pagePath(postKey(post.slug), 'es')}>
      <p className="wa-postmeta">{post.tag} · {post.minutes} min de lectura</p>
      <H className="wa-postcard-t">{post.title}</H>
      <p>{post.description}</p>
      <span className="wa-explore-more">Leer <Icon name="arrow" size={18} /></span>
    </a>
  )
}

export function BlogIndex() {
  const p = PAGE_COPY.es
  return (
    <div className="wa-page">
      <section className="wa-hero wa-hero--page">
        <div className="container wa-page-intro-wrap">
          <div className="wa-page-intro">
            <p className="eyebrow">{p.blog.eyebrow}</p>
            <h1 className="wa-h1 wa-h1--page">{p.blog.h1}</h1>
            <p className="wa-lead">{p.blog.lead}</p>
          </div>
        </div>
      </section>
      <section className="wa-section">
        <div className="container wa-postgrid">
          {POSTS.map((post) => <Card key={post.slug} post={post} />)}
        </div>
      </section>
    </div>
  )
}

export function BlogPost({ page, wa }) {
  const p = PAGE_COPY.es
  const post = postByKey(page)
  const related = post.related.map((s) => POSTS.find((x) => x.slug === s)).filter(Boolean)
  return (
    <div className="wa-page">
      <article className="wa-post container">
        <nav className="u-crumbs" aria-label="Ruta de navegación">
          <a href={pagePath('home', 'es')}>{p.nav.home}</a>
          <span aria-hidden="true">/</span>
          <a href={pagePath('blog', 'es')}>{p.nav.blog}</a>
        </nav>
        <h1 className="wa-h1 wa-h1--page">{post.title}</h1>
        <p className="wa-postmeta">
          <time dateTime={post.date}>{fecha(post.date)}</time> · {post.minutes} min de lectura
        </p>
        <div className="wa-answer">
          <p className="wa-answer-label">{p.ui.answerLabel}</p>
          <p className="wa-answer-a">{fillPrices(post.answer)}</p>
        </div>
        <div className="wa-prose">
          {post.body.map((b, i) => <Block key={i} b={b} />)}
          <h2>Preguntas frecuentes</h2>
          {post.faq.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{fillPrices(f.a)}</p>
            </div>
          ))}
        </div>
        <aside className="wa-postcta">
          <h2>¿Quieres verlo con tu catálogo?</h2>
          <p>Cuéntanos qué vendes y te mostramos cómo respondería Uchuva a tus clientes. Si no te sirve, te lo decimos.</p>
          <div className="wa-ctas">
            <a className="wa-btn wa-btn--primary" href={wa} target="_blank" rel="noopener noreferrer" onClick={track(`blog-${post.slug}`)}>
              <WaGlyph /> {p.ui.whatsapp}
            </a>
            <a className="wa-btn wa-btn--ghost" href={pagePath('pricing', 'es')}>Ver el precio</a>
          </div>
        </aside>
        <section className="wa-postrelated">
          <h2>Sigue leyendo</h2>
          <div className="wa-postgrid">{related.map((r) => <Card key={r.slug} post={r} as="h3" />)}</div>
        </section>
        <section className="wa-sources">
          <h2>Fuentes</h2>
          <p>Precios y condiciones consultados el {fecha(post.date)}. Pueden cambiar.</p>
          <ul>{post.sources.map((s) => <li key={s.u}><a href={s.u} target="_blank" rel="noopener noreferrer">{s.t}</a></li>)}</ul>
        </section>
      </article>
    </div>
  )
}
