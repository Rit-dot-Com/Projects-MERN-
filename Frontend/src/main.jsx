import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import { NoteProvider } from './Context/NoteContext.jsx'
import { createRoot } from 'react-dom/client'
import './index.css' 
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
     <BrowserRouter>
     <NoteProvider>
       <App />
     </NoteProvider>
     </BrowserRouter>
)
