import { Routes, Route } from "react-router-dom";

import { Navbar }  from "./components/Navbar";
import Footer from "./components/Footer";

import home from "./pages/Home";
import about from "./pages/About";
import projects from "./pages/Projects";
import services from "./pages/Services";
import contact from "./pages/Contact";


function App(){
  return(
    <>
    <Navbar />
    <main>
      <Routes>
        <Route path="/" element={<home />} />
        <Route path="/about" element={<about />} />
        <Route path="/projects" element={<projects />} />
        <Route path="/services" element={<services />} />
        <Route path="/contact" element={<contact />} />
      </Routes>
    </main>
    
    <Footer />
    </>
  )
}


export default App;
