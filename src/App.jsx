import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Proyectos from "./pages/Proyectos";
import Quiensoy from "./pages/Quiensoy";
import Tecnologias from "./pages/Tecnologias";
import Servicios from "./pages/Servicios";
import Footer from "./components/Footer";



function App() {
  return (
    <>
    <Navbar/>
    <Hero/>
    <Quiensoy/>
    <Tecnologias/>
    <Servicios/>
    <Proyectos/>
    <Footer/>
    
    </>
   
  );
}

export default App;