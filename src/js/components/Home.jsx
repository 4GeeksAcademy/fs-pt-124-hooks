import React, { useState } from "react";
import ComponenteConEstadoPropio from "./componenteConEstadoPropio";
import EstadoConObjetosYProps from "./estadosDeObjetosYProps";

//include images into your bundle

//create your first component
const Home = () => {

	// todos los hooks, llevan 'use' delante
	//useState syntax
	// const [variable, setVariable] = useState(valorInicial)
	// tantos estados como necesite
	const [count, setCount] = useState(0);

	let counter = 0

	const handleClickAdd = () => {
		console.log('click en add count')
		//actualizando valor del estado
		setCount(count + 1)
	}

	const handleClickMinus = (num) => {
		console.log('click en minus count')
		//actualizando valor del estado
		setCount(count - num)
	}

// no se actualiza el componente porque se esta modificando una variable (var, let, const)

const handleClickAddCounter = () => {
	counter++
	console.log(counter)
}
const handleClickMinusCounter = () =>{
	counter--
	console.log(counter)
}


//retos:
/*
// NO puede haber mas de una luz encendida
1. Al hacer click se enciende la luz 
2. al hacer click en una luz encendida, se apaga
3. boton que cree una nueva luz morada
4. la luz morada tiene las mismas funciones que el resto
5. boton para poner en automatico el cambio de luces
6. boton para para el automatico
7. juego, encuentra la luz, el cpu selecciona una luz random, si el usuario selecciona la misma, gana un punto
8. el jeugo tiene en consideracion si esta la luz morada o no



*/
	//si lo hacemos generamos un bucle infinito
	//setCount(5)
	console.log('+++++++++++++++++++++++++++++++++++++se renderizo el padre++++++++++++++++++++++++++++++++++++')
	return (
		<div className="text-center">
			<h1 className="text-center mt-5">React Hooks</h1>
			<div>

				{/* leemos el valor del estado como leemos cualquier variable */}
				<p>{count}</p>

				{/*  todos los eventos en react llevan el 'on' delante */}
				{/*  si la funcion no recibe ningun parametro, se hace llamado a la funcion, NO EJECUCION, sin () */}
				<button onClick={handleClickAdd}>+ count</button>
				{/* reset to 0 */}
				<button onClick={()=>setCount(0)}>reset</button>
				{/* si vamos a pasarle un parametro, tenemos que usar una funcion anonima para que ejecuta mi funcion ()=> */}
				<button onClick={() => handleClickMinus(3)}>- count</button>
			</div>

			<div>

				<p>{counter}</p>
				<button onClick={handleClickAddCounter}>+ counter</button>
				<button onClick={handleClickMinusCounter}>- counter</button>

			</div>

			<h2>componente debajo</h2>

			<ComponenteConEstadoPropio/>

			<EstadoConObjetosYProps positive={52} negative={25} /> 

					<EstadoConObjetosYProps/> 
					<EstadoConObjetosYProps/> 
					<EstadoConObjetosYProps/> 
					<EstadoConObjetosYProps/> 
					<EstadoConObjetosYProps/> 
					<EstadoConObjetosYProps/> 
					<EstadoConObjetosYProps/> 
					<EstadoConObjetosYProps/> 


		</div>
	);
};

export default Home;