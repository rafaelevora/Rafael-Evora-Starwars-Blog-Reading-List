import useGlobalReducer from "../hooks/useGlobalReducer";
import storeReducer from "../store";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";



// export const Individual = ({ name, uid, url}) => {

export const IndividualVehicle = () => {
  const { uid } = useParams();
  const [vehicle, setVehicle] = useState(null);

  useEffect(() => {
    const fetchVehicle = async () => {
      try {
        const response = await fetch(`https://www.swapi.tech/api/vehicles/${uid}`);
        const data = await response.json();
        setVehicle(data.result.properties);
      } catch (err) {
        console.error(err);
      }
    };
    fetchVehicle();
  }, [uid]);

  if (!vehicle) {
    return <p className="text-center mt-5">Loading vehicle...</p>;
  }

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ height: "100vh", padding: "2rem", backgroundColor: "#f8f9fa" }}
    >
      <div
        className="card shadow-lg d-flex flex-row"
        style={{ maxWidth: "800px", width: "100%" }}
      >
        {/* Vehicle Image */}
        <img
          src={`https://github.com/breatheco-de/swapi-images/blob/master/public/images/vehicles/${uid}.jpg?raw=true`}
          alt={vehicle.name}
          className="img-fluid"
          style={{
            maxWidth: "500px",
            objectFit: "cover",
            borderTopLeftRadius: "0.25rem",
            borderBottomLeftRadius: "0.25rem",
          }}
        />

        {/* Planet Details */}
        <div className="card-body d-flex flex-column justify-content-center">
          <h2 className="card-title text-center mb-3">{vehicle.name}</h2>

          <p><strong>Consumables:</strong> {vehicle.consumables}</p>
          <p><strong>Name:</strong> {vehicle.name}</p>
          <p><strong>Cargo Capacity:</strong> {vehicle.cargo_capacity}</p>
          <p><strong>Passengers:</strong> {vehicle.passengers}</p>
          <p><strong>Max Atmosphering Speed:</strong> {vehicle.max_atmosphering_speed}</p>
          <p><strong>Crew:</strong> {vehicle.crew}</p>
          <p><strong>Length:</strong> {vehicle.length}</p>
          <p><strong>Model:</strong> {vehicle.model}</p>
          <p><strong>Vehicle Class:</strong> {vehicle.vehicle_class}</p>
        </div>
      </div>
    </div>
  );
};
