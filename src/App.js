// import logo from './logo.svg';
// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;


import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
// import SocialMedia from "./components/SocialMedia";
import 'boxicons/css/boxicons.min.css';

import "./App.css";
function App() {
  return (
    <div className="bg-gradient-to-r from-gray-900 to-gray-700 text-white min-h-screen">
      <Navbar />
      <Home />
      <About />
      {/* <SocialMedia/> */}
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  //    <Router>
  //    <div className="App">
  //      <Navbar />
  //      <Routes>
  //        <Route path="/" element={<Home />} />
  //        <Route path="/about" element={<About />} />
  //        <Route path="/socialmedia" element={<SocialMedia />} />

  //        <Route path="/skills" element={<Skills />} />
  //        <Route path="/projects" element={<Projects />} />
  //        <Route path="/contact" element={<Contact />} />
  //        <Route path="/navbar" element={<Navbar />} />
  //        <Route path="/footer" element={<Footer />} />

  //      </Routes>
  //      <Footer />
  //    </div>
  //  </Router>
  );
}

export default App;
