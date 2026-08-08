import "./Components.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Pricing from "./components/Pricing";
import Reviews from "./components/Reviews";

import Footer from "./components/Footer";
import Portfolio from "./components/Portfolio";



function App() {
  return(
    <div className="app">
    <>
    <Navbar/>
    <Hero/>
    <About/>
    <Services/>
    <Portfolio/>
    <Pricing/>
    <Reviews/>
  
    <Footer/>
  
    </>
    </div>
  );
}

export default App;