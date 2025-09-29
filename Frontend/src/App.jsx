import { useState, } from 'react'
import {useNavigate,Routes,Route} from "react-router-dom"
import RegisterPage from './components/registerPage'
import HomePage from './components/HomePage'
import DDPage from './components/DDPage'
import './App.css'
import PeoplePage from './components/PeoplePage'

function App() {

  return (
  <Routes>
      <Route path='/' element={<HomePage />}  />
      <Route path='/registerPage' element={<RegisterPage/>} />
      <Route path='/DDPage' element={<DDPage />} />
      <Route path='/PeoplePage' element={<PeoplePage/>}/>
    </Routes>
    
  )
}

export default App
