import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { Link } from "react-router-dom";
import { SectCharacters } from "../components/SectCharacters.jsx";
import { SectPlanets } from "../components/SectPlanets.jsx";
import { SectVehicles } from "../components/SectVehicles.jsx";
import { useEffect } from "react";
import { Favorites } from "./Favorites.jsx";
import storeReducer from "../store.js";
import { getDataCharacters } from "../fetch.js";
import { getDataVehicles } from "../fetch.js";
import { getDataPlanets } from "../fetch.js"


export const Home = () => {
	const {store, dispatch} = useGlobalReducer()

useEffect(() => {
	  getDataCharacters(dispatch)
	  getDataVehicles(dispatch)
	  getDataPlanets(dispatch)
				
},[])


//   const {store, dispatch} = useGlobalReducer()

	return (
		<>
		
			<div className="">
				{/* <Favorites /> */}
				<SectCharacters/>
				<SectPlanets />
				<SectVehicles />
			</div>
			
		</>
	);
}; 