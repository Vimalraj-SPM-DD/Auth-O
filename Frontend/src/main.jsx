import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { Auth0Provider } from '@auth0/auth0-react';


createRoot(document.getElementById('root')).render(

    <BrowserRouter>
    <Auth0Provider
    domain="dealdox.jp.auth0.com"
    clientId="605LyrJPxk5yK7y0Hir2bpard4QK8h14"
    authorizationParams={{
      redirect_uri: window.location.origin,
      audience:'http://localhost:5000/api'
    }}
  >
    <App />
  </Auth0Provider>
    </BrowserRouter>
  

)
