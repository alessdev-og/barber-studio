import { Link } from "react-router-dom"

const NAV_LINKS = [
  { label: "Inicio",    path: "/" },
  { label: "Servicios", path: "/servicios" },
  { label: "Galería",   path: "/galeria" },
  { label: "Reservar",  path: "/reservar" },
]

const CONTACT_INFO = [
  "Jr. Lima 123, Miraflores",
  "+51 999 123 456",
  "Lun–Sáb · 9am–8pm",
]

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: "var(--charcoal)",
      padding: "64px 56px",
      borderTop: "1px solid rgba(255,255,255,0.05)",
    }}>
      <div style={{
        maxWidth: "1100px", margin: "0 auto",
        display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
        gap: "48px", alignItems: "start",
      }}>

        {/* Brand */}
        <div>
          <p className="display" style={{ fontSize: "26px", fontWeight: "400", fontStyle: "italic", color: "var(--cream)", marginBottom: "10px" }}>
            Barber Studio
          </p>
          <p style={{ fontSize: "13px", color: "var(--warm-gray)", lineHeight: 1.7 }}>
            Precisión, estilo y tradición<br />en cada visita desde 1998.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <p style={{ fontSize: "10px", letterSpacing: "3px", color: "var(--warm-gray)", textTransform: "uppercase", marginBottom: "20px" }}>
            Navegación
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {NAV_LINKS.map(link => (
              <Link key={link.path} to={link.path} style={{ fontSize: "14px", color: "var(--brown-light)", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "var(--terracota-light)"}
                onMouseLeave={e => e.target.style.color = "var(--brown-light)"}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <p style={{ fontSize: "10px", letterSpacing: "3px", color: "var(--warm-gray)", textTransform: "uppercase", marginBottom: "20px" }}>
            Contacto
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {CONTACT_INFO.map((item, i) => (
              <p key={i} style={{ fontSize: "14px", color: "var(--brown-light)" }}>{item}</p>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        maxWidth: "1100px", margin: "48px auto 0",
        paddingTop: "24px", borderTop: "1px solid rgba(255,255,255,0.05)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.15)" }}>
          © {new Date().getFullYear()} Barber Studio — Lima, Perú
        </p>
        <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.15)" }}>
          Desarrollado por <span style={{ color: "var(--terracota-light)" }}>alessdev-og</span>
        </p>
      </div>
    </footer>
  )
}
