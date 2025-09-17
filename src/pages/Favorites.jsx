import useGlobalReducer from "../hooks/useGlobalReducer";
import { CardCharacters } from "../components/CardCharacters"; // You can create CardPlanets and CardVehicles similarly
import { CardPlanets } from "../components/CardPlanets";
import { CardVehicles } from "../components/CardVehicles";

export const Favorites = () => {
  const { store } = useGlobalReducer();

  if (store.favorites.length === 0) return <p>No favorites yet</p>;

  return (
    <div className="m-5 d-flex text-center flex-column">
      <h2>Favorites</h2>
      <div className="d-flex flex-wrap mt-4" style={{ gap: "1rem" }}>
        {store.favorites.map(item => {
          // Depending on type, render the correct card
          if(item.type === 'character') return <CardCharacters key={item.uid} name={item.name} uid={item.uid} />;
          if(item.type === 'planet') return <CardPlanets key={item.uid} name={item.name} uid={item.uid} />;
          if(item.type === 'vehicle') return <CardVehicles key={item.uid} name={item.name} uid={item.uid} />;
          return null;
        })}
      </div>
    </div>
  );
};
