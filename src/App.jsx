import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Tarjeta from './Tarjeta.jsx'
import Anuncio from './Anuncio.jsx'
import Formulario from './Formulario.jsx'

function App() {
  
  return (
    <>
      <div style={{ display: 'flex', gap: '30px', padding: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Tarjeta nombre="Dr. Pepper" precio = {8.27} imagen = "https://i5.walmartimages.com/seo/Dr-Pepper-Soda-Pop-12-fl-oz-12-Pack-Cans_59179877-d0d1-4260-a2ac-8a3ae26eb0cb.d8d555ec0b5b3f0bab19f87e05ea2d58.jpeg?odnHeight=2000&odnWidth=2000&odnBg=FFFFFF"/>
        <Anuncio/>
        <Formulario/>
      </div>
    </>
  )
}

export default App
