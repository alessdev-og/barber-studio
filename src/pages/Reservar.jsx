import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import Reveal from "../components/Reveal"

const servicios = [
  { nombre: "Corte Clásico", precio: "S/. 25", duracion: "30 min" },
  { nombre: "Corte + Barba", precio: "S/. 40", duracion: "50 min" },
  { nombre: "Afeitado Tradicional", precio: "S/. 20", duracion: "25 min" },
  { nombre: "Corte Infantil", precio: "S/. 18", duracion: "25 min" },
  { nombre: "Tratamiento Capilar", precio: "S/. 35", duracion: "45 min" },
  { nombre: "Paquete Premium", precio: "S/. 65", duracion: "90 min" },
]

const horarios = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM"]

const pasos = ["Servicio", "Fecha & Hora", "Tus datos"]

const inputStyle = {
  display: "block", fontSize: "10px", letterSpacing: "3px",
  color: "var(--warm-gray)", textTransform: "uppercase", marginBottom: "10px",
}

export default function Reservar() {
  const [pageVisible, setPageVisible] = useState(false)
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ servicio: "", fecha: "", hora: "", nombre: "", telefono: "", nota: "" })
  const [enviado, setEnviado] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    setTimeout(() => setPageVisible(true), 80)
  }, [])

  const update = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const reset = () => {
    setEnviado(false)
    setStep(1)
    setForm({ servicio: "", fecha: "", hora: "", nombre: "", telefono: "", nota: "" })
  }

  return (
    <main style={{ paddingTop: "100px" }}>

      {/* HEADER */}
      <section style={{
        padding: "80px 56px 100px",
        background: `radial-gradient(ellipse at 50% 0%, rgba(196,98,45,0.08) 0%, transparent 60%), var(--cream)`,
      }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <p style={{
            fontSize: "11px", letterSpacing: "4px", color: "var(--warm-gray)",
            textTransform: "uppercase", marginBottom: "16px",
            opacity: pageVisible ? 1 : 0, transition: "all 0.8s ease 0.1s",
          }}>
            Agenda tu visita
          </p>
          {[
            { text: "Reservar", italic: false, delay: "0.1s" },
            { text: "tu cita.", italic: true, delay: "0.22s" },
          ].map(line => (
            <div key={line.text} className="hero-line">
              <span className={`hero-line-inner display ${pageVisible ? "visible" : ""}`} style={{
                fontSize: "clamp(56px,8vw,110px)",
                fontWeight: line.italic ? "400" : "500",
                fontStyle: line.italic ? "italic" : "normal",
                color: line.italic ? "var(--terracota-light)" : "var(--brown)",
                letterSpacing: "-3px", lineHeight: 1,
                transitionDelay: line.delay,
              }}>
                {line.text}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* FORM */}
      <section style={{ padding: "80px 56px 120px" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>

          {enviado ? (
            <Reveal>
              <div style={{ textAlign: "center", padding: "80px 0" }}>
                <p className="display" style={{
                  fontSize: "120px", fontStyle: "italic",
                  color: "var(--terracota)", opacity: 0.15, lineHeight: 1, marginBottom: "-20px",
                }}>✓</p>
                <h2 className="display" style={{
                  fontSize: "52px", fontWeight: "400", color: "var(--brown)",
                  letterSpacing: "-1.5px", marginBottom: "16px", lineHeight: 1.1,
                }}>
                  ¡Reserva<br /><em style={{ color: "var(--terracota)" }}>confirmada!</em>
                </h2>
                <p style={{ fontSize: "16px", color: "var(--warm-gray)", marginBottom: "8px" }}>
                  Hola {form.nombre}, tu cita está lista.
                </p>
                <p style={{ fontSize: "14px", color: "var(--warm-gray)", marginBottom: "48px" }}>
                  {form.servicio} · {form.fecha} · {form.hora}
                </p>
                <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
                  <Link to="/" className="btn-terra">Volver al inicio</Link>
                  <button onClick={reset} className="btn-outline"
                    style={{ fontFamily: "Jost, sans-serif", cursor: "pointer" }}>
                    Nueva reserva
                  </button>
                </div>
              </div>
            </Reveal>
          ) : (
            <>
              {/* INDICADOR DE PASOS */}
              <Reveal>
                <div style={{ display: "flex", alignItems: "center", marginBottom: "64px" }}>
                  {pasos.map((paso, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", flex: i < pasos.length - 1 ? 1 : "none" }}>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                        <div style={{
                          width: "36px", height: "36px", borderRadius: "50%",
                          backgroundColor: step > i + 1 ? "var(--terracota)" : step === i + 1 ? "var(--brown)" : "transparent",
                          border: step <= i + 1 ? "1.5px solid" : "none",
                          borderColor: step === i + 1 ? "var(--brown)" : "var(--cream-dark)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          transition: "all 0.3s ease",
                        }}>
                          {step > i + 1
                            ? <span style={{ color: "var(--white)", fontSize: "14px" }}>✓</span>
                            : <span style={{ fontSize: "13px", fontWeight: "500", color: step === i + 1 ? "var(--white)" : "var(--warm-gray)" }}>{i + 1}</span>
                          }
                        </div>
                        <span style={{
                          fontSize: "11px", letterSpacing: "1px", textTransform: "uppercase",
                          color: step === i + 1 ? "var(--brown)" : "var(--warm-gray)",
                        }}>{paso}</span>
                      </div>
                      {i < pasos.length - 1 && (
                        <div style={{
                          flex: 1, height: "1px", margin: "0 12px", marginBottom: "28px",
                          backgroundColor: step > i + 1 ? "var(--terracota)" : "var(--cream-dark)",
                          transition: "background-color 0.3s ease",
                        }} />
                      )}
                    </div>
                  ))}
                </div>
              </Reveal>

              {/* PASO 1 — ELEGIR SERVICIO */}
              {step === 1 && (
                <Reveal>
                  <h3 className="display" style={{ fontSize: "28px", fontWeight: "400", color: "var(--brown)", marginBottom: "32px" }}>
                    ¿Qué servicio necesitas?
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "48px" }}>
                    {servicios.map(s => (
                      <div key={s.nombre} onClick={() => update("servicio", s.nombre)} style={{
                        padding: "20px 24px", borderRadius: "14px", cursor: "pointer",
                        border: "1.5px solid",
                        borderColor: form.servicio === s.nombre ? "var(--terracota)" : "var(--cream-dark)",
                        backgroundColor: form.servicio === s.nombre ? "rgba(196,98,45,0.05)" : "var(--white)",
                        display: "flex", justifyContent: "space-between", alignItems: "center",
                        transition: "all 0.2s ease",
                      }}>
                        <div>
                          <p style={{ fontSize: "16px", fontWeight: "500", color: "var(--brown)", marginBottom: "2px" }}>{s.nombre}</p>
                          <p style={{ fontSize: "13px", color: "var(--warm-gray)" }}>{s.duracion}</p>
                        </div>
                        <p className="display" style={{ fontSize: "22px", fontWeight: "500", color: form.servicio === s.nombre ? "var(--terracota)" : "var(--brown)" }}>
                          {s.precio}
                        </p>
                      </div>
                    ))}
                  </div>
                  <button
                    disabled={!form.servicio}
                    onClick={() => setStep(2)}
                    className="btn-terra"
                    style={{ width: "100%", padding: "16px", fontSize: "13px", borderRadius: "14px", fontFamily: "Jost, sans-serif", opacity: form.servicio ? 1 : 0.4, cursor: form.servicio ? "pointer" : "default" }}
                  >
                    Continuar →
                  </button>
                </Reveal>
              )}

              {/* PASO 2 — FECHA Y HORA */}
              {step === 2 && (
                <Reveal>
                  <h3 className="display" style={{ fontSize: "28px", fontWeight: "400", color: "var(--brown)", marginBottom: "32px" }}>
                    ¿Cuándo te viene bien?
                  </h3>

                  <div style={{ marginBottom: "36px" }}>
                    <label style={inputStyle}>Fecha</label>
                    <input type="date" required value={form.fecha}
                      onChange={e => update("fecha", e.target.value)}
                      className="field" />
                  </div>

                  <div style={{ marginBottom: "48px" }}>
                    <label style={inputStyle}>Hora disponible</label>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                      {horarios.map(h => (
                        <button key={h} type="button" onClick={() => update("hora", h)} style={{
                          padding: "10px 18px", borderRadius: "100px",
                          fontSize: "13px", fontFamily: "Jost, sans-serif",
                          border: "1.5px solid",
                          borderColor: form.hora === h ? "var(--terracota)" : "var(--cream-dark)",
                          backgroundColor: form.hora === h ? "var(--terracota)" : "transparent",
                          color: form.hora === h ? "var(--white)" : "var(--warm-gray)",
                          cursor: "pointer", transition: "all 0.2s ease",
                        }}>{h}</button>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "12px" }}>
                    <button onClick={() => setStep(1)} className="btn-outline"
                      style={{ flex: 1, padding: "16px", fontSize: "13px", borderRadius: "14px", cursor: "pointer", fontFamily: "Jost, sans-serif", textAlign: "center" }}>
                      ← Atrás
                    </button>
                    <button
                      disabled={!form.fecha || !form.hora}
                      onClick={() => setStep(3)}
                      className="btn-terra"
                      style={{ flex: 2, padding: "16px", fontSize: "13px", borderRadius: "14px", fontFamily: "Jost, sans-serif", opacity: form.fecha && form.hora ? 1 : 0.4, cursor: form.fecha && form.hora ? "pointer" : "default" }}>
                      Continuar →
                    </button>
                  </div>
                </Reveal>
              )}

              {/* PASO 3 — DATOS PERSONALES */}
              {step === 3 && (
                <Reveal>
                  <h3 className="display" style={{ fontSize: "28px", fontWeight: "400", color: "var(--brown)", marginBottom: "32px" }}>
                    Tus datos
                  </h3>

                  {/* Resumen de la reserva */}
                  <div style={{
                    backgroundColor: "var(--white)", border: "1px solid var(--cream-dark)",
                    borderRadius: "14px", padding: "20px 24px", marginBottom: "36px",
                    display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "12px",
                  }}>
                    {[
                      { label: "Servicio", value: form.servicio },
                      { label: "Fecha", value: form.fecha },
                      { label: "Hora", value: form.hora },
                    ].map(item => (
                      <div key={item.label}>
                        <p style={{ fontSize: "11px", color: "var(--warm-gray)", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "4px" }}>{item.label}</p>
                        <p style={{ fontSize: "15px", fontWeight: "500", color: "var(--brown)" }}>{item.value}</p>
                      </div>
                    ))}
                  </div>

                  {[
                    { label: "Nombre completo", key: "nombre", type: "text", placeholder: "Juan Pérez" },
                    { label: "Teléfono / WhatsApp", key: "telefono", type: "tel", placeholder: "+51 999 999 999" },
                  ].map(({ label, key, type, placeholder }) => (
                    <div key={key} style={{ marginBottom: "28px" }}>
                      <label style={inputStyle}>{label}</label>
                      <input type={type} placeholder={placeholder} required
                        value={form[key]}
                        onChange={e => update(key, e.target.value)}
                        className="field" />
                    </div>
                  ))}

                  <div style={{ marginBottom: "40px" }}>
                    <label style={inputStyle}>Nota opcional</label>
                    <textarea
                      placeholder="¿Alguna preferencia especial?"
                      value={form.nota}
                      onChange={e => update("nota", e.target.value)}
                      className="field" rows={3}
                      style={{ resize: "none", lineHeight: 1.6 }} />
                  </div>

                  <div style={{ display: "flex", gap: "12px" }}>
                    <button onClick={() => setStep(2)} className="btn-outline"
                      style={{ flex: 1, padding: "16px", fontSize: "13px", borderRadius: "14px", cursor: "pointer", fontFamily: "Jost, sans-serif", textAlign: "center" }}>
                      ← Atrás
                    </button>
                    <button
                      onClick={() => { if (form.nombre && form.telefono) setEnviado(true) }}
                      className="btn-terra"
                      style={{ flex: 2, padding: "16px", fontSize: "13px", borderRadius: "14px", cursor: "pointer", fontFamily: "Jost, sans-serif", opacity: form.nombre && form.telefono ? 1 : 0.4 }}>
                      Confirmar reserva ✓
                    </button>
                  </div>
                </Reveal>
              )}
            </>
          )}
        </div>
      </section>

    </main>
  )
}