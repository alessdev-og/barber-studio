import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Servicios from "./pages/Servicios"
import Galeria from "./pages/Galeria"
import Reservar from "./pages/Reservar"
import "./styles/global.css"

export default function App() {
  return (
    <>
      <div className="grain" />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/galeria" element={<Galeria />} />
        <Route path="/reservar" element={<Reservar />} />
      </Routes>

      <Footer />
    </>
  )
}