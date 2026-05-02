import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"

const NAV_LINKS = [
  { label: "Inicio",    path: "/" },
  { label: "Servicios", path: "/servicios" },
  { label: "Galería",   path: "/galeria" },
  { label: "Reservar",  path: "/reservar" },
]

/**
 * Navbar fija con transición on-scroll y menú hamburger para móvil.
 * El backdrop-filter solo se activa tras 60px de scroll para no tapar
 * el hero en su estado inicial.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location                = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Cierra el menú móvil al navegar a otra ruta
  useEffect(() => { setMenuOpen(false) }, [location])

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "20px var(--px)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        backgroundColor: scrolled || menuOpen ? "rgba(245,239,228,0.95)" : "transparent",
        backdropFilter: scrolled || menuOpen ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(92,61,46,0.1)" : "none",
        transition: "all 0.4s ease",
      }}>
        <Link to="/" style={{ textDecoration: "none" }}>
          <span className="display" style={{ fontSize: "22px", fontWeight: "500", color: "var(--brown)", letterSpacing: "-0.3px" }}>
            Barber Studio
          </span>
        </Link>

        {/* Links visibles solo en desktop — se ocultan via CSS en móvil */}
        <div className="nav-links-desktop">
          {NAV_LINKS.map(link => {
            const active = location.pathname === link.path
            return (
              <Link key={link.path} to={link.path} style={{
                fontSize: "13px",
                color: active ? "var(--terracota)" : "var(--brown-light)",
                textDecoration: "none",
                letterSpacing: "0.05em",
                fontWeight: active ? "500" : "400",
                textTransform: "uppercase",
                transition: "color 0.2s",
                borderBottom: active ? "1.5px solid var(--terracota)" : "none",
                paddingBottom: "2px",
              }}>
                {link.label}
              </Link>
            )
          })}
        </div>

        <Link to="/reservar" className="btn-terra nav-cta-desktop" style={{ padding: "10px 24px", fontSize: "11px" }}>
          Reservar cita
        </Link>

        {/* Hamburger — visible solo en móvil via CSS */}
        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            {menuOpen ? (
              <>
                <line x1="4" y1="4" x2="20" y2="20" stroke="var(--brown)" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="20" y1="4" x2="4" y2="20" stroke="var(--brown)" strokeWidth="1.5" strokeLinecap="round"/>
              </>
            ) : (
              <>
                <line x1="4" y1="7"  x2="20" y2="7"  stroke="var(--brown)" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="4" y1="12" x2="20" y2="12" stroke="var(--brown)" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="4" y1="17" x2="20" y2="17" stroke="var(--brown)" strokeWidth="1.5" strokeLinecap="round"/>
              </>
            )}
          </svg>
        </button>
      </nav>

      {/* Menú desplegable móvil — controlado por clase CSS */}
      <div className={`nav-mobile-menu ${menuOpen ? "open" : ""}`}>
        {NAV_LINKS.map(link => {
          const active = location.pathname === link.path
          return (
            <Link key={link.path} to={link.path} style={{
              fontSize: "20px",
              color: active ? "var(--terracota)" : "var(--brown)",
              textDecoration: "none",
              fontWeight: active ? "500" : "400",
              fontFamily: "'Playfair Display', serif",
              fontStyle: "italic",
            }}>
              {link.label}
            </Link>
          )
        })}
        <Link to="/reservar" className="btn-terra" style={{ padding: "14px 28px", fontSize: "12px", marginTop: "8px", textAlign: "center" }}>
          Reservar cita
        </Link>
      </div>
    </>
  )
}