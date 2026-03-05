import { use, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import { useContext } from 'react'
import { KartContext } from './context/KartContext'

export default function App() {

  const color = useContext(KartContext)

  
  return (
    
      <h1>
        cor do contexto agora é: {color}
      </h1>
      
    
  )
}

