import React from 'react'
import Child from './Child'
import Data from '../context/Data'
import { useContext } from 'react'
const Parent = () => {
  let xyz = useContext(Data)
  return (
    <>
      <h1>This is Parent...{xyz}</h1>
      <Child/>
    </>
  )
}

export default Parent