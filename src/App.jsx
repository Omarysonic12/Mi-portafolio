import { BrowserRouter, Routes, Route } from "react-router-dom";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Proyectos from "./pages/Proyectos";
import ProyectosKh from "./pages/ProyectosKh";
import Quiensoy from "./pages/Quiensoy";
import Tecnologias from "./pages/Tecnologias";
import Servicios from "./pages/Servicios";
import TecnologiasKh from "./pages/TecnologiasKh";

function App() {
  return (
    <BrowserRouter>
      <Navbar/>

      <Routes>
        {/* página de inicio */}
        <Route path="/" element={
          <>
            <Hero/>
            <Quiensoy/>
            <Tecnologias/>
            <Servicios/>
            <Proyectos/>
          </>
        }/>

        {/* otras páginas */}
        <Route path="/Tecnologias" element={<TecnologiasKh/>}/>
        <Route path="/Proyectos" element={<ProyectosKh/>}/>
      </Routes>

      <Footer/>
    </BrowserRouter>
  );
}

export default App;

