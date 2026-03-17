import React from 'react'
import Data from './context/Data'
import GrandParent from "./pages/GrandParent"
const App = () => {
  let name="Uday"
  return (
    <>
      <Data.Provider value={name}>
        <GrandParent/>
      </Data.Provider>
    </>
  )
}

export default App