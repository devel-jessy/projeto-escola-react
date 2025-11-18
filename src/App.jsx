import React,{Suspense, lazy} from "react";
import {Routes, Route} from 'react-router-dom';
import './App.css'
import Navbar from './assets/components/Navbar.jsx'
import './index.css';


// Utilizando lazy
const Home=lazy(() => import("./assets/pages/Home")); // Variavel Home recebe o componente carregado via lazy
const Sobre=lazy(() => import("./assets/pages/Sobre"));
const Concursos=lazy(() => import("./assets/pages/Concursos"));

function App() {
  

  return (
    <>
      <Navbar/>
      <Suspense fallback={<div>Carregando...</div>}>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/sobre' element={<Sobre/>}/>
          <Route path='/concursos' element={<Concursos/>}/>
        </Routes>

      </Suspense>

    </>
  )
}


export default App
