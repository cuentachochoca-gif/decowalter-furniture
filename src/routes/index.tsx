import { createFileRoute } from '@tanstack/react-router'
import { ArrowDown, ArrowRight, ArrowUpRight, MessageCircle, Minus, Plus, Search, ShoppingBag, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { categories, imageSource, products, whatsapp, whatsappOrder, type Category, type Product } from '@/data/catalogo'

export const Route = createFileRoute('/')({ component: Storefront })

const soles = (price: number) => `S/ ${price.toFixed(2)}`
const normalize = (value: string) => value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')

function Storefront() {
  const [category, setCategory] = useState<Category | null>(null)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const [notice, setNotice] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const search = useRef<HTMLInputElement>(null)
  const selected = products.filter((product) => quantities[product.id] > 0)
  const count = selected.reduce((sum, product) => sum + quantities[product.id], 0)
  const subtotal = selected.reduce((sum, product) => sum + product.price * quantities[product.id], 0)
  const filtered = products.filter((product) => {
    const group = categories.find((item) => item.id === product.category)
    return (!category || category === product.category) && normalize(`${product.name} ${group?.label}`).includes(normalize(query.trim()))
  })

  useEffect(() => {
    if (searchOpen) search.current?.focus()
  }, [searchOpen])

  useEffect(() => {
    if (!notice) return
    const timeout = window.setTimeout(() => setNotice(''), 2400)
    return () => window.clearTimeout(timeout)
  }, [notice, quantities])

  function changeQuantity(product: Product, amount: number) {
    setQuantities((current) => ({ ...current, [product.id]: Math.max(0, (current[product.id] ?? 0) + amount) }))
  }

  function addProduct(product: Product) {
    changeQuantity(product, 1)
    setNotice(`${product.name} se añadió a tu carrito.`)
  }

  function chooseCategory(next: Category | null) {
    setCategory(next)
    setQuery('')
  }

  return (
    <>
      <a className="skip-link" href="#catalogo">Saltar al catálogo</a>
      <div className="announcement">MUEBLES PARA TU DÍA A DÍA <span aria-hidden="true">✦</span> HECHO PARA TU HOGAR</div>
      <header className="site-header" id="inicio">
        <div className="frame header-inner">
          <a href="#inicio" className="brand" aria-label="Decowalter, inicio">
            <img src={imageSource('logo', 96)} alt="" width="46" height="46" />
            <span>decowalter<span className="brand-subtitle">MUEBLERÍA</span></span>
          </a>
          <nav aria-label="Menú principal">
            <a href="#inicio" className="nav-home">Inicio</a>
            <a href="#categorias">Categorías</a>
            <a href="#catalogo" onClick={() => chooseCategory(null)}>Catálogo</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <div className="header-actions">
            <button className="icon-button" type="button" aria-label={searchOpen ? 'Cerrar búsqueda' : 'Buscar muebles'} aria-expanded={searchOpen} aria-controls="busqueda" onClick={() => { setSearchOpen(!searchOpen); setQuery('') }}>
              {searchOpen ? <X size={20} /> : <Search size={20} />}
            </button>
            <button type="button" className="bag-button" aria-label={`Mi carrito: ${count} ${count === 1 ? 'mueble' : 'muebles'}`} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
              <ShoppingBag size={19} strokeWidth={1.75} /> <span>{count}</span>
            </button>
          </div>
        </div>
        <form id="busqueda" className="frame search-form" hidden={!searchOpen} role="search" onSubmit={(event) => { event.preventDefault(); document.getElementById('catalogo')?.scrollIntoView() }}>
          <label htmlFor="search-input">Encuentra un mueble</label>
          <div><input id="search-input" ref={search} type="search" value={query} placeholder="Busca roperos, tocadores…" onChange={(event) => { setCategory(null); setQuery(event.target.value) }} /><button className="primary-button" type="submit">Buscar <ArrowRight size={17} /></button></div>
        </form>
      </header>

      <main>
        <section className="hero frame" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> MUEBLERÍA DECOWALTER</p>
            <h1 id="hero-title">Tu espacio,<br /> <em>tu manera.</em></h1>
            <p className="hero-description">Muebles que hacen más fácil tu día y más tuyo tu hogar. Encuentra la pieza que le falta a tu espacio.</p>
            <a href="#catalogo" className="primary-button" onClick={() => chooseCategory(null)}>Explorar catálogo <ArrowRight size={19} /></a>
          </div>
          <figure className="hero-photo">
            <img src={imageSource('portada', 1120)} srcSet={`${imageSource('portada', 720)} 720w, ${imageSource('portada', 1120)} 1120w, ${imageSource('portada', 1264)} 1264w`} sizes="(max-width: 760px) 100vw, 60vw" alt="Habitación luminosa con ropero y cómoda blancos" fetchPriority="high" />
            <figcaption><span /> INSPIRACIÓN PARA TU HOGAR</figcaption>
          </figure>
        </section>

        <section className="frame categories" id="categorias" aria-labelledby="category-title">
          <div className="section-intro">
            <p className="eyebrow"><span /> ENCUENTRA TU ESTILO</p>
            <h2 id="category-title">Compra por categoría</h2>
          </div>
          <div className="category-list">
            {categories.map((item) => (
              <a href="#catalogo" key={item.id} className={`category-item${category === item.id ? ' is-active' : ''}`} onClick={() => chooseCategory(item.id)}>
                <img src={imageSource(item.id, 290)} alt="" width="145" height="145" loading="lazy" />
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="catalog-section" id="catalogo" aria-labelledby="catalog-title">
          <div className="frame">
            <div className="catalog-heading">
              <div>
                <p className="eyebrow"><span /> EL CATÁLOGO DECOWALTER</p>
                <h2 id="catalog-title">{query.trim() ? 'Resultados de búsqueda' : categories.find((item) => item.id === category)?.label ?? 'Muebles destacados'}</h2>
              </div>
              {category || query ? <button type="button" className="text-link" onClick={() => chooseCategory(null)}>Ver todo el catálogo <ArrowRight size={17} /></button> : <a className="text-link" href="#piezas">Ver colección <ArrowDown size={17} /></a>}
            </div>
            {filtered.length > 0 ? (
              <div className="product-grid" id="piezas">
                {filtered.map((product) => (
                  <article className="product" key={product.id}>
                    <div className="product-photo">
                      <img src={imageSource(product.image ?? product.category, 600)} alt={product.name} width="600" height="600" loading="lazy" />
                      <button className="product-add" type="button" aria-label={`Añadir ${product.name} al carrito`} onClick={() => addProduct(product)}><Plus size={21} strokeWidth={1.75} /></button>
                    </div>
                    <p className="product-category">{categories.find((item) => item.id === product.category)?.label}</p>
                    <h3>{product.name}</h3>
                    <p className="product-price">{soles(product.price)}</p>
                  </article>
                ))}
              </div>
            ) : <div className="empty-state" role="status"><Search size={28} /><h3>No encontramos muebles para esa búsqueda.</h3><p>Prueba con «ropero», «cómoda» o «escritorio».</p><button className="text-link" type="button" onClick={() => chooseCategory(null)}>Ver todos los muebles <ArrowRight size={17} /></button></div>}
            {filtered.length > 0 && <p className="catalog-note">Precios referenciales en soles. No incluyen envío.</p>}
          </div>
        </section>
        <section className="frame contact" id="contacto" aria-labelledby="contact-title">
          <div><p className="eyebrow"><span /> HABLEMOS</p><h2 id="contact-title">¿Buscas algo en particular?</h2><p>Escríbenos para consultar disponibilidad, descuentos y opciones de entrega.</p></div>
          <a className="primary-button" href={whatsapp()} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} /> Comprar por WhatsApp <ArrowUpRight size={16} /></a>
        </section>
      </main>

      <footer className="footer"><div className="frame footer-inner"><a href="#inicio" className="footer-brand">decowalter</a><span>Mueblería · Perú</span><a href="https://decowalter.tiendada.com/" target="_blank" rel="noopener noreferrer">Tienda en Tiendada <ArrowUpRight size={15} /></a></div></footer>

      <a className="floating-chat" aria-label="Chatear con Decowalter en WhatsApp" href={whatsapp()} target="_blank" rel="noopener noreferrer"><MessageCircle size={25} strokeWidth={1.8} /></a>
      <div className={`notice${notice ? ' visible' : ''}`} role="status">{notice}</div>

      <dialog className="selection" ref={dialog} aria-labelledby="selection-title" onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close() }}>
        <div className="selection-inner">
          <header><h2 id="selection-title">Mi carrito</h2><button type="button" className="icon-button" aria-label="Cerrar carrito" onClick={() => dialog.current?.close()}><X size={24} /></button></header>
          {selected.length === 0 ? <div className="empty-state"><ShoppingBag size={30} /><h3>Tu carrito está vacío.</h3><p>Añade los muebles que te gusten con el botón «+» del catálogo.</p><button className="primary-button" type="button" onClick={() => dialog.current?.close()}>Seguir explorando <ArrowRight size={18} /></button></div> : (
            <>
              <ul className="selection-items">
                {selected.map((product) => (
                  <li key={product.id}>
                    <img src={imageSource(product.image ?? product.category, 96)} width="62" height="62" alt="" />
                    <div>{product.name}<span className="selection-unit-price">{soles(product.price)} por unidad</span></div>
                    <div className="quantity">
                      <button type="button" aria-label={`Quitar una unidad de ${product.name}`} onClick={() => changeQuantity(product, -1)}><Minus size={15} /></button>
                      <span>{quantities[product.id]}</span>
                      <button type="button" aria-label={`Añadir una unidad de ${product.name}`} onClick={() => changeQuantity(product, 1)}><Plus size={15} /></button>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="selection-subtotal" role="status"><span>Subtotal referencial</span><strong>{soles(subtotal)}</strong></p>
              <p>Sin envío ni descuentos. Puedes revisar tu pedido antes de enviarlo por WhatsApp.</p>
              <a className="primary-button" href={whatsappOrder(selected.map(({ id, name }) => ({ name, quantity: quantities[id] })))} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} /> Pedir por WhatsApp</a>
            </>
          )}
        </div>
      </dialog>
    </>
  )
}
