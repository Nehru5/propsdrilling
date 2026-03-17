import React from 'react'
import Data from '../context/Data'
import { useContext } from 'react'
const Child = () => {
  let name = useContext(Data)
  return (
    <>
      <h1>This is Child....{name}</h1>
    </>
  )
}

export default Child