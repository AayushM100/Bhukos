import { useState } from 'react'
import './App.css'
import Snackcard from './components/Snackcard'
import Header from './components/Header'

function App() {

  return (
    <>
      <Header />

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "25px",
        padding: "30px"
      }}></div>
      <Snackcard name="Hide & Seek" description="Chocolate chip cookies" rating="rating: 4.5" />
      <Snackcard name="Parle-G" description="Chocolate chip cookies" rating="rating: 4.5" />
      <Snackcard name="Aloo Bhujia" description="Chocolate chip cookies" rating="rating: 4.5" />
      <Snackcard name="Hide & Seek" description="Chocolate chip cookies" rating="rating: 4.5" />
      <Snackcard name="Hide & Seek" description="Chocolate chip cookies" rating="rating: 4.5" />
      <Snackcard name="Hide & Seek" description="Chocolate chip cookies" rating="rating: 4.5" />
      <Snackcard name="Hide & Seek" description="Chocolate chip cookies" rating="rating: 4.5" />
      <Snackcard name="Hide & Seek" description="Chocolate chip cookies" rating="rating: 4.5" />
      <Snackcard name="Hide & Seek" description="Chocolate chip cookies" rating="rating: 4.5" />
      <Snackcard name="Hide & Seek" description="Chocolate chip cookies" rating="rating: 4.5" />


    </>
  )
}

export default App   