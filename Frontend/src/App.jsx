import { useState, } from 'react'
import {useNavigate,Routes,Route} from "react-router-dom"
import RegisterPage from './components/registerPage'
import HomePage from './components/HomePage'
import DDPage from './components/DDPage'
import './App.css'

function App() {

  return (
  <Routes>
      <Route path='/' element={<HomePage />}  />
      <Route path='/registerPage' element={<RegisterPage/>} />
      <Route path='/DDPage' element={<DDPage />} />
    </Routes>
    
  )
}

export default App
