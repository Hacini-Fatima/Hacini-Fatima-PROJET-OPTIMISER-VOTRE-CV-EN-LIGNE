
import { Route, Routes } from 'react-router-dom';
import './App.css';

import 'bootstrap/dist/css/bootstrap.min.css';
import NavbarComp from './compenents/NavbarComp';
import Home from './compenents/Home'
import Services from './compenents/Services';
import Realisations from './compenents/Realisations';
import Blog from './compenents/Blog';
import Contact from './compenents/Contact';
import Footer from './compenents/Footer';
import About from './compenents/AboutMe';
import Mention from './compenents/Mention';
import ModalContent from './compenents/ModalContent';


export default function App () {
  return (
    <div className='app'>
      <header >
        <ModalContent />
        <NavbarComp />
      </header>
      
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path='/realisations' element={<Realisations />} />
          <Route path='/blog' element={<Blog />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/about' element={<About />} />
          <Route path='/mention' element={<Mention />} />
        </Routes>
      </main>
        
      <footer className="App-footer">
        <Footer />
      </footer>
        
    </div>
  );
}
