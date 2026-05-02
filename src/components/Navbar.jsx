import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"

const NAV_LINKS = [
  { label: "Inicio",    path: "/" },
  { label: "Servicios", path: "/servicios" },
  { label: "Galería",   path: "/galeria" },
  { label: "Reservar",  path: "/reservar" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false) }, [location])

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "20px 56px",
      display: "flex", justifyContent: "space-between", alignItems: "center",
      backgroundColor: scrolled ? "rgba(245,239,228,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(92,61,46,0.1)" : "none",
      transition: "all 0.4s ease",
    }}>
      <Link to="/" style={{ textDecoration: "none" }}>
        <span className="display" style={{ fontSize: "22px", fontWeight: "500", color: "var(--brown)", letterSpacing: "-0.3px" }}>
          Barber Studio
        </span>
      </Link>

      {/* Desktop links */}
      <div style={{ display: "flex", gap: "40px", alignItems: "center" }}>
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

      <Link to="/reservar" className="btn-terra" style={{ padding: "10px 24px", fontSize: "11px" }}>
        Reservar cita
      </Link>
    </nav>
  )
}
