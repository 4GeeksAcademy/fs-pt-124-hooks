import React, { useState } from "react";


const ComponenteConEstadoPropio = () =>{


    const [score, setScore] = useState(0)

const handleMouseMove = () =>{
    console.log('me ejecuto upper')
    setScore(score-1)
}

console.log('+++++++++++++++++++++++++se renderizo el componente++++++++++++++++++++++')


    return(
        <>
        <h2>tienes que mover el mouse de arriba a abajo lo mas rapido que puedas sin salirte de las lineas</h2>
            <p className="mb-5">score: {score}</p>

            <hr onMouseOver={handleMouseMove} />
            <br />
            <br />
            <hr onMouseOver={handleMouseMove}/>


        </>
    )

}

export default ComponenteConEstadoPropio