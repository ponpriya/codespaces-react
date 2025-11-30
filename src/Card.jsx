import { useState, useEffect } from "react";


export function Card({title, getCount}) {


    const [doubleCount, setDoubleCount] = useState(0)

    useEffect( () =>{
        setDoubleCount(getCount())
        console.log("Updating Count..")
    },[getCount])
    return (
        <>
           <button className="font-bold text-3x1">{title}</button>
        </>
    )
}