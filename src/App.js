import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Footer from './components/Home/Footer';
import Home from './components/Home/Home';
import Navbar from './components/Navbar/Navbar';


const App = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <BrowserRouter>
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </div>
  )
}

export default App