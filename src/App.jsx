import { useState } from 'react'
import './App.css'
import Landingpage from './Pages/Landingpage'
import { Route, Routes } from 'react-router-dom'
import CertGenerator from './Pages/CertGenerator'
import CertificateList from './Pages/CertificateList'
import CertificateView from './Components/CertificateView'

function App() {

  return (
    <>
    <Routes>
      <Route path='' element={<Landingpage/>}/>
      <Route path='/cert-generator' element={<CertGenerator/>}/>
      <Route path="/certificates" element={<CertificateList />} />
      <Route path="/certificate/:id" element={<CertificateView />} />   
    </Routes>
    </>
  )
}

export default App
