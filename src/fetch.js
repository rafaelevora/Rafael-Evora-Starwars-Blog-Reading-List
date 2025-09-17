export async function getDataCharacters(dispatch) {
    const urlCharacters = "https://www.swapi.tech/api/people"
    const response = await fetch(urlCharacters);
    const resultGetDataCharacters = await response.json();
    dispatch({
        type: 'getCharacters',
        payload: resultGetDataCharacters.results,
    })
    
    //console.log(resultGetDataCharacters)
   
    
}


export async function getDataVehicles(dispatch) {
    const urlVehicles = "https://www.swapi.tech/api/vehicles"
    const response = await fetch(urlVehicles);
    const resultGetDataVehicles = await response.json();
    dispatch({
        type: 'getVehicles',
        payload: resultGetDataVehicles.results,
    })
    //console.log(resultGetDataVehicles);
}

export async function getDataPlanets(dispatch) {
    const urlPlanets = "https://www.swapi.tech/api/planets"
    const response = await fetch(urlPlanets);
    const resultGetDataPlanets = await response.json();
    dispatch({
        type: 'getPlanets',
        payload: resultGetDataPlanets.results,
    })
    //console.log(resultGetDataPlanets);
}