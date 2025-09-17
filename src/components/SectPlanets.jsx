import { CardPlanets } from "./CardPlanets";
import useGlobalReducer from "../hooks/useGlobalReducer";

export function SectPlanets() {
  const { store } = useGlobalReducer(); // ✅ pull store from global state

  if (!store?.planets) {
    return <div className="text-center">Loading planets...</div>; // optional fallback
  }

  return (
    <div className="text-center ps-5 pe-5 pt-3">
      <h2>Planets</h2>
      <div
        className="d-flex flex-nowrap overflow-auto py-2"
        style={{
          gap: "3rem", // space between cards
          scrollSnapType: "x mandatory", // snap cards
          scrollBehavior: "smooth", // smooth scrolling
        }}
      >
        {store.planets.map((planet) => (
          <div
            key={planet.uid}
            style={{
              scrollSnapAlign: "start",
              flex: "0 0 auto",
              minWidth: "18rem", // ✅ ensure cards are visible width
            }}
          >
            <CardPlanets name={planet.name} uid={planet.uid} />
          </div>
        ))}
      </div>
    </div>
  );
}
