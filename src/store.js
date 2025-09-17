
export const initialStore = () => {
  return {

    characters: [],
    vehicles: [],
    planets: [],

    favorites: [],

  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {

    case 'getCharacters':
      const characterslist = action.payload;
      return {
        ...store,
        characters: characterslist
      }

    case 'getVehicles':
      const vehiclesList = action.payload;
      return {
        ...store,
        vehicles: vehiclesList
      }

    case 'getPlanets':
      const planetsList = action.payload;
      return {
        ...store,
        planets: planetsList
      }


    case 'toggleFavorite':
        const exists = store.favorites.some(
          item => item.uid === action.payload.uid && item.type === action.payload.type
        );

        return {
          ...store,
          favorites: exists
            ? store.favorites.filter(
                item => !(item.uid === action.payload.uid && item.type === action.payload.type)
              )
            : [...store.favorites, action.payload]
        };





    default:
      throw Error('Unknown action.');

  }
}