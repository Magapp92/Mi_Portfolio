import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { RUTAS } from '@const/rutas.js'
import { CONTACTO } from '@const/contacto.js'
import './header.css'

/* Enlaces del menú de navegación */
const ENLACES = [
    { id: 'sobre-mi', ruta: RUTAS.SOBRE_MI, texto: 'Sobre mí', titulo: 'ir a sobre mí' },
    { id: 'proyectos', ruta: RUTAS.PROYECTOS, texto: 'Proyectos', titulo: 'ir a proyectos' },
    { id: 'formacion', ruta: RUTAS.FORMACION, texto: 'Formación', titulo: 'ir a formación' },
    { id: 'juego', ruta: RUTAS.JUEGO, texto: 'Juego', titulo: 'ir al quiz de Harry Potter' },
    // Contacto abre el correo con mi dirección ya puesta
    { id: 'contacto', correo: CONTACTO.EMAIL, texto: 'Contacto', titulo: 'escribirme un correo' }
]

/* Al pulsar un enlace con el ratón le quitamos el foco: si no, se queda enfocado
y el navegador le pinta el recuadro de foco en cuanto la ventana vuelve a activarse.
Con el teclado (detail 0) no lo quitamos, para no perder la posición del tabulador */
const soltarFoco = (e) => {
    if (e.detail > 0) e.currentTarget.blur()
}

/* Cabecera fija con el logo animado, el nombre y el menú */
export const Header = () => {

    const [conScroll, setConScroll] = useState(false)

    /* Al hacer scroll la cabecera se vuelve translúcida para que se vea
    el contenido de debajo */
    useEffect(() => {
        const comprobarScroll = () => setConScroll(window.scrollY > 0)

        comprobarScroll()
        window.addEventListener('scroll', comprobarScroll, { passive: true })

        return () => window.removeEventListener('scroll', comprobarScroll)
    }, [])

    const [abierto, setAbierto] = useState(false)
    const { pathname } = useLocation()

    /* Cerramos el menú del móvil cada vez que cambia la página */
    useEffect(() => {
        setAbierto(false)
    }, [pathname])

    /* Con la tecla Escape también se cierra el menú */
    useEffect(() => {
        if (!abierto) return

        const cerrarConEscape = (e) => {
            if (e.key === 'Escape') setAbierto(false)
        }

        document.addEventListener('keydown', cerrarConEscape)

        return () => document.removeEventListener('keydown', cerrarConEscape)
    }, [abierto])

    const cerrar = () => setAbierto(false)

    return (
        <header className={`Header${conScroll ? ' isTranslucida' : ''}`}>
            <div className="Header-logo">
                <Link to={RUTAS.INICIO} className="Header-a" onClick={soltarFoco}>
                    {/* El texto en arco va en otra imagen para que gire solo
                    y pase por detrás del ordenador */}
                    <div className="Header-logoCompleto">
                        <img src="/assets/logo-texto.svg" alt="" className="Header-imgTexto" />
                        <img src="/assets/logo-interior.svg" alt="logo de Magaly Puente, diseñadora gráfica y UX/UI y desarrolladora web" className="Header-imgInterior" />
                    </div>
                </Link>
                <h1 className="Header-h1">
                    <Link to={RUTAS.INICIO} title="ir a inicio" className="Header-a" onClick={soltarFoco}>Magaly Puente</Link>
                </h1>
            </div>
            {/* El botón del menú solo se ve en pantallas pequeñas */}
            <button
                type="button"
                className={`Header-menuBoton${abierto ? ' isAbierto' : ''}`}
                aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
                aria-expanded={abierto}
                aria-controls="menu-principal"
                onClick={() => setAbierto(!abierto)}
            >
                <span className="Header-menuBarra"></span>
                <span className="Header-menuBarra"></span>
                <span className="Header-menuBarra"></span>
            </button>
            <nav id="menu-principal" className={`Header-nav${abierto ? ' isAbierto' : ''}`}>
                <ul className="Header-ul">
                    {ENLACES.map(enlace =>
                        <EnlaceNav key={enlace.id} {...enlace} cerrar={cerrar} />
                    )}
                </ul>
            </nav>
        </header>
    )
}

/* Cada enlace del menú */
const EnlaceNav = (props) => {

    const { ruta, correo, texto, titulo, cerrar } = props

    const alPulsar = (e) => {
        soltarFoco(e)
        cerrar()
    }

    return (
        <li className="Header-li">
            {correo
                ? <a href={`mailto:${correo}`} title={titulo} className="Header-a" onClick={alPulsar}>{texto}</a>
                : <Link to={ruta} title={titulo} className="Header-a" onClick={alPulsar}>{texto}</Link>
            }
        </li>
    )
}
