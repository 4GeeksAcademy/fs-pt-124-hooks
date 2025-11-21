import React, { useState } from "react";


const EstadoConObjetosYProps = (props) => {
    console.log(props)
    const [counter, setCounter] = useState(props.positive? props : {
        positive: 0,
        negative: 0
    })

    // el props se almacena en un estado si lo voy a modificar y quiero ver la modificacion en vivo
    // si solo vamos a mostrar la informacion del prop, NO usamos estados
const handlePositive = () =>{
//           ponemos {} porque es un objeto 
    //       ...counter, --> generamos copia del objeto
    //      ['llave del objeto a modificar']:
    //        valor que tomara la llave
  setCounter({...counter, ['positive']: counter.positive+1})
}
const handleNegative = () =>{
  setCounter({...counter, ['negative']: counter.negative+1})
}



    return (

        <>
            <p>positivos: {counter.positive}</p>
            <p>negativos: {counter.negative}</p>

            <button onClick={handlePositive}>
                positivo
            </button>

            <button onClick={handleNegative}>
                negativo
            </button>

        </>
    )


}

export default EstadoConObjetosYProps