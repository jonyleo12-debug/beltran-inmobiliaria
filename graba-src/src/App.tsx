import { useEffect, useRef, useState, type ReactNode } from 'react'

type Modelo = { nombre?: string; rol?: string; foto?: string; video?: string; titulo?: string; portada?: string; frase?: string }
type Config = { whatsapp?: string; facebook?: string; instagram?: string; tiktok?: string; equipoGrabacion?: Modelo[] }

const CFG: Config = (window as unknown as { BELTRAN?: Config }).BELTRAN || {}

const waUrl = (msg: string) =>
  CFG.whatsapp ? `https://wa.me/${String(CFG.whatsapp).replace(/\D/g, '')}?text=${encodeURIComponent(msg)}` : './#contacto'

const Flecha = ({ atras = false }: { atras?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d={atras ? 'M19 12H5m6-6-6 6 6 6' : 'M5 12h14m-6-6 6 6-6 6'} />
  </svg>
)

const Play = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l13-7.5z" /></svg>
)

const Silueta = () => (
  <svg viewBox="0 0 100 90" aria-hidden="true">
    <circle cx="50" cy="26" r="17" fill="currentColor" />
    <path d="M14 90c2-24 17-38 36-38s34 14 36 38z" fill="currentColor" />
  </svg>
)

function WaLink({ msg, className, children, ...rest }: { msg: string; className: string; children: ReactNode; 'aria-label'?: string }) {
  const ext = CFG.whatsapp ? { target: '_blank', rel: 'noopener' } : {}
  return <a className={className} href={waUrl(msg)} {...ext} {...rest}>{children}</a>
}

function Cabecera() {
  const [abierto, setAbierto] = useState(false)
  useEffect(() => { document.body.classList.toggle('menu', abierto) }, [abierto])
  const links: [string, string][] = [['Propiedades', 'propiedades'], ['Mapa', 'mapa-sec'], ['Nosotros', 'nosotros'], ['Servicios', 'servicios'], ['Contacto', 'contacto']]
  return (
    <header className="cab solida logo-ver" id="cab">
      <div className="envoltura">
        <a className="logo" href="./" aria-label="Beltrán Inmobiliaria, inicio">
          <img src="assets/logo-blanco.png?v=3" alt="Beltrán Inmobiliaria" width={172} height={46} />
        </a>
        <button className="hamb" type="button" aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={abierto} onClick={() => setAbierto(!abierto)}>
          <div><span></span><span></span><span></span></div>
        </button>
        <nav id="menu" onClick={(e) => { if ((e.target as HTMLElement).closest('a')) setAbierto(false) }}>
          {links.map(([t, id]) => <a key={id} className="enl" href={`./#${id}`}>{t}</a>)}
          <WaLink className="btn btn-acento" msg="Hola, quisiera agendar una visita.">
            Agenda una visita<span className="fl"><Flecha /></span>
          </WaLink>
        </nav>
      </div>
    </header>
  )
}

const EQUIPOS = [
  { foto: 'assets/equipos/insta360x4.png', alt: 'Cámara Insta360 X4', nombre: 'Insta360 X4', clase: 'gb-foto' },
  { foto: 'assets/equipos/osmo7.png', alt: 'Estabilizador DJI Osmo Mobile 7', nombre: 'Osmo Mobile 7', clase: 'gb-foto oscura' },
]

function Hero() {
  return (
    <section className="envoltura gb-hero">
      <div className="gb-izq">
        <span className="gb-ceja">Graba tu propiedad</span>
        <h1>Grabamos tu propiedad para una nueva forma de verla.</h1>
        <p className="gb-sub">Tomas aéreas, video 360° y recorridos fluidos.<span>Grabamos en Puyo y en toda Pastaza.</span></p>
        <WaLink className="gb-cta" msg="Hola, quisiera grabar mi propiedad con ustedes.">Agenda tu grabación</WaLink>
      </div>
      <div className="gb-cols">
        <p>Con un dron FPV recorremos la casa por dentro y por fuera en una sola toma, como si el comprador volara por ella.</p>
        <p>Así tu propiedad destaca en redes y en nuestra web, y llega a más compradores en menos tiempo.</p>
      </div>
      <figure className="gb-dron">
        <img src="assets/equipos/avata2-estela.png" alt="Dron DJI Avata 2" width={1552} height={593} />
        <figcaption>DJI Avata 2</figcaption>
      </figure>
      <div className="gb-fila">
        {EQUIPOS.map((e) => (
          <a key={e.nombre} className={e.clase} href="#equipos"><img src={e.foto} alt={e.alt} /><span>{e.nombre}</span></a>
        ))}
        <div className="gb-promo">
          <img src="assets/logo.png" alt="Beltrán Inmobiliaria" />
          <h2>Recorrido virtual 360°</h2>
          <p>Tus compradores visitan la propiedad desde el celular, sin moverse de casa.</p>
          <WaLink className="gb-cta" msg="Hola, quisiera un recorrido 360° de mi propiedad.">Quiero saber más</WaLink>
          <a className="gb-flecha" href="#equipos" aria-label="Ver nuestros equipos"><Flecha /></a>
        </div>
      </div>
    </section>
  )
}

const esPendiente = (g?: Modelo) => !g?.nombre || /^Tu nombre/.test(g.nombre)
const ytId = (u: string) => (u.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/) || [])[1] || ''

function Reproductor({ g, auto }: { g?: Modelo; auto: boolean }) {
  const u = String(g?.video || '')
  if (!u) {
    const txt = !g ? 'Próximamente' : esPendiente(g) ? 'Pronto subiremos aquí los videos de nuestros modelos.' : `Pronto subiremos el video de ${g.nombre}.`
    return <div className="gb-pronto"><i><Play /></i><span>{txt}</span></div>
  }
  if (/\.(mp4|webm|mov)(\?|$)/i.test(u)) return <video key={u} src={u} controls playsInline preload="metadata" poster={g?.portada} autoPlay={auto} />
  const id = ytId(u)
  if (id) return <iframe key={id} src={`https://www.youtube-nocookie.com/embed/${id}?rel=0${auto ? '&autoplay=1' : ''}`} title={g?.titulo || g?.nombre} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
  return <a className="gb-pronto" href={u} target="_blank" rel="noopener"><i><Play /></i><span>Ver la grabación de {g?.nombre}</span></a>
}

function Modelos() {
  const gente: Modelo[] = Array.isArray(CFG.equipoGrabacion) && CFG.equipoGrabacion.length
    ? CFG.equipoGrabacion
    : Array.from({ length: 5 }, () => ({ rol: 'Modelo', nombre: 'Tu nombre aquí' }))
  const primero = Math.max(0, gente.findIndex((g) => g.video))
  const [activa, setActiva] = useState(primero)
  const [auto, setAuto] = useState(false)
  const [cursor, setCursor] = useState({ x: 0, y: 0, on: false, apretado: false })
  const car = useRef<HTMLDivElement>(null)
  const caja = useRef<HTMLDivElement>(null)
  const player = useRef<HTMLDivElement>(null)
  const drag = useRef({ abajo: false, x0: 0, s0: 0, inicio: 0 })

  const elegir = (k: number) => {
    setActiva(k); setAuto(true)
    if (matchMedia('(max-width: 900px)').matches) player.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const g = gente[activa]
  const titulo = g ? [g.titulo, esPendiente(g) ? '' : g.nombre].filter(Boolean).join(' · ') : ''

  return (
    <section className="gb-crew" id="equipos">
      <div className="gb-crew-izq" ref={caja}>
        <span className="gb-ceja">Nuestros modelos</span>
        <h2>Los rostros de nuestras grabaciones.</h2>
        <p className="gb-crew-sub">Ellos recorren y presentan cada propiedad en video. Toca a uno para ver su grabación.</p>
        <div className="gb-banda" aria-hidden="true"></div>
        <div
          ref={car}
          className={`gb-carrusel${cursor.apretado ? ' arrastrando' : ''}`}
          aria-label="Modelos (desliza)"
          onPointerEnter={(e) => { if (e.pointerType === 'mouse') setCursor((c) => ({ ...c, on: true })) }}
          onPointerLeave={() => setCursor((c) => ({ ...c, on: false }))}
          onPointerMove={(e) => {
            const r = caja.current!.getBoundingClientRect()
            setCursor((c) => ({ ...c, x: e.clientX - r.left, y: e.clientY - r.top }))
            if (drag.current.abajo && car.current) car.current.scrollLeft = drag.current.s0 - (e.clientX - drag.current.x0)
          }}
          onPointerDown={(e) => {
            drag.current.inicio = e.clientX
            if (e.pointerType !== 'mouse' || !car.current) return
            drag.current = { abajo: true, x0: e.clientX, s0: car.current.scrollLeft, inicio: e.clientX }
            setCursor((c) => ({ ...c, apretado: true }))
          }}
          onPointerUp={() => { drag.current.abajo = false; setCursor((c) => ({ ...c, apretado: false })) }}
          onPointerCancel={() => { drag.current.abajo = false; setCursor((c) => ({ ...c, apretado: false })) }}
        >
          {gente.map((p, i) => (
            <article
              key={i}
              className={`gb-persona${i === activa ? ' activa' : ''}`}
              tabIndex={0}
              role="button"
              onClick={(e) => { if (Math.abs(e.clientX - drag.current.inicio) <= 6) elegir(i) }}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(i) } }}
            >
              <div className="ph">
                <i className="panel"></i>
                {p.foto ? <img src={p.foto} alt={p.nombre} loading="lazy" draggable={false} /> : <span className="silueta"><Silueta /></span>}
              </div>
              <div className="txt">
                <p className="frase">{p.frase || 'Recorro cada propiedad para que la conozcas como si estuvieras ahí.'}</p>
                <span className="nom">{p.nombre}</span>
                <span className="rol">{p.rol}</span>
                <span className="fl" aria-hidden="true">→</span>
              </div>
            </article>
          ))}
        </div>
        <span className={`gb-cursor${cursor.on ? ' on' : ''}${cursor.apretado ? ' apretado' : ''}`} style={{ left: cursor.x, top: cursor.y }} aria-hidden="true">Arrastra</span>
      </div>
      <div className="gb-crew-der">
        <span className="gb-ceja">Grabaciones</span>
        <h2>Lo que hemos grabado.</h2>
        <p className="gb-crew-sub">{titulo || 'Toca a un modelo para ver su video.'}</p>
        <div className="gb-player" ref={player}><Reproductor g={g} auto={auto} /></div>
      </div>
    </section>
  )
}

function Pie() {
  const redes: [keyof Config, string, ReactNode][] = [
    ['facebook', 'Facebook', <svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-1.6 19.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 12 2z" /></svg>],
    ['instagram', 'Instagram', <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" /></svg>],
    ['tiktok', 'TikTok', <svg viewBox="0 0 24 24"><path fill="currentColor" d="M16.6 2h-3.3v13.2a2.9 2.9 0 1 1-2.1-2.8V9a6.3 6.3 0 1 0 5.4 6.2V8.6a7.7 7.7 0 0 0 4.4 1.4V6.7a4.4 4.4 0 0 1-4.4-4.7z" /></svg>],
  ]
  return (
    <footer>
      <div className="envoltura pie">
        <span>Copyright © {new Date().getFullYear()} | <b>Beltrán Inmobiliaria</b></span>
        <div className="redes">
          {redes.filter(([k]) => CFG[k]).map(([k, label, icono]) => (
            <a key={k} href={String(CFG[k])} target="_blank" rel="noopener" aria-label={label}>{icono}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Cabecera />
      <main className="gb">
        <Hero />
        <Modelos />
        <div className="gb-pie"><a className="nos-volver" href="./"><Flecha atras />Volver al inicio</a></div>
      </main>
      <Pie />
      <WaLink className="wa-flota" msg="Hola, quisiera información sobre sus propiedades." aria-label="Escríbenos por WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.2a9.7 9.7 0 0 0-8.3 14.8L2.4 21.6l4.7-1.2A9.7 9.7 0 1 0 12 2.2zm-3.3 5.7c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 2.4 1 2.9.8 3.4.7.5 0 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4l-.4-.3-2-1c-.3-.1-.5-.1-.7.2l-.9 1.1c-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6l.5-.5.3-.5v-.5l-.9-2.2c-.2-.5-.4-.5-.6-.5h-.5z" /></svg>
      </WaLink>
    </>
  )
}
