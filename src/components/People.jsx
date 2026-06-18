import React, { useContext } from 'react'
import MyContext from '../context/MyContext'

const People = () => {
 // console.log("useContext Hook=",useContext(MyContext))
 //const data = useContext(MyContext)
 //console.log(data)
 const {name,money,data,counter,setCounter} = useContext(MyContext)
  return (
    <div>
    <h2>Welcome To People Component</h2>
    {/*<h2>Name={data.name}</h2>
    <h2>Money={data.money}</h2>
    <h3>Data={data.data}</h3>
    <h3>Counter={data.counter}</h3> */}
    <h2>Name:{name}</h2>
    <h2>Money:{money}</h2>
    <h4>Counter:{counter}</h4>
    <button onClick={()=>setCounter(counter+1)}>Increment</button>
    <button onClick={()=>setCounter(counter-1)}>Decrement</button>
    </div>
  )
}

export default People