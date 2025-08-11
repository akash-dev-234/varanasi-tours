import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Packages from './components/Packages';
import Itinerary from './components/Itinerary';
import Fleet from './components/Fleet';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Packages />
      <Itinerary />
      <Fleet />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
