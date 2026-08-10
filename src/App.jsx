import { useState } from 'react'

import './App.css'
import User from './User'//mst have default export

function App() {

  return (
    <>
     <h1>parent component </h1>
     <User age ={30} data={{name:"pawani",lastName:"singh"}}/>
     </>
  )
}

export default App
