import { CardVehicles } from "./CardVehicles";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const SectVehicles = () => {
  const { store } = useGlobalReducer();

  return (
    <div className="text-center ps-5 pe-5 pt-3">
      <h2>Vehicles</h2>
      <div
        className="d-flex flex-nowrap overflow-auto py-2"
        style={{
          gap: "3rem",               // space between cards
          scrollSnapType: "x mandatory",  // snap cards
          scrollBehavior: "smooth",  // smooth scrolling
        }}
      >
        {store.vehicles?.map((vehicle) => (
          <div
            key={vehicle.uid}
            style={{ scrollSnapAlign: "start", flex: "0 0 auto" }} // ensure card width is fixed and snaps
          >
            <CardVehicles name={vehicle.name} uid={vehicle.uid} />
          </div>
        ))}
      </div>
    </div>
  );
};
