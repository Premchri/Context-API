import React, { useContext } from 'react'
import Block from './Block'
import MyContext from '../context/MyContext'

const District = () => {
  const data1 = useContext(MyContext)
  return (
    <div>
    <h2>District Gov Component</h2>
    <h3>Name:{data1.name}</h3>
    <Block />
    </div>
  )
}

export default District