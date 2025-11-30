import './App.css';
import './component.css';
import { useState } from 'react'
import {Card} from "./Card"

function App() {
  const [count, setCount] = useState(0)
  const [isDark, setIsDark] = useState(false)

  function getCountTimesTwo(){
    alert("Getting Count..")
    return count*2
  }

  function handleIncrement(){ 
    alert("Incrementing Count..")
    setCount(count + 1)
  }

  return (
      <div className={isDark ? "bg-black" : "bg-purple-400"}> 
       <button onClick={handleIncrement}>
        Increment Count
       </button>
       <Card title ="Atlanta" getCount={getCountTimesTwo}/>
       <Card title = "Houston" getCount={getCountTimesTwo}/>
       <Card title = "North Carolina" getCount={getCountTimesTwo}/>
         <Card title = "South Carolina" getCount={getCountTimesTwo}/>
       <button onClick={() => setIsDark(!isDark)} >
        Change Theme
       </button>
      </div>
  );
}

export default App;
