import React, { useState } from 'react'
import MyContext from './MyContext'

const MoneyState = (props) => {
    const money = 1000;
    const name = "melvin"
    const[counter,setCounter] = useState(100)
    const data = "SuperMan"

  return (
    <>
    <MyContext.Provider
     value={{money,name,counter,setCounter, data}}>
    {props.children}
    </MyContext.Provider>
    </>
  )
}

export default MoneyState