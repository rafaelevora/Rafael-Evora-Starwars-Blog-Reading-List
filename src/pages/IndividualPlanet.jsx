import useGlobalReducer from "../hooks/useGlobalReducer";
import storeReducer from "../store";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";


// export const Individual = ({ name, uid, url}) => {

export const IndividualPlanet = () => {
  const { uid } = useParams();
  const [planet, setPlanet] = useState(null);

  useEffect(() => {
    const fetchPlanet = async () => {
      try {
        const response = await fetch(`https://www.swapi.tech/api/planets/${uid}`);
        const data = await response.json();
        setPlanet(data.result.properties);
      } catch (err) {
        console.error(err);
      }
    };
    fetchPlanet();
  }, [uid]);

  if (!planet) {
    return <p className="text-center mt-5">Loading planet...</p>;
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
        {/* Planet Image */}
        <img
          src={`https://github.com/breatheco-de/swapi-images/blob/master/public/images/planets/${uid}.jpg?raw=true`}
          alt={planet.name}
          className="img-fluid"
          style={{
            maxWidth: "600px",
            objectFit: "cover",
            borderTopLeftRadius: "0.25rem",
            borderBottomLeftRadius: "0.25rem",
          }}
        />

        {/* Planet Details */}
        <div className="card-body d-flex flex-column justify-content-center">
          <h2 className="card-title text-center mb-3">{planet.name}</h2>

          <p><strong>Climate:</strong> {planet.climate}</p>
          <p><strong>Surface Water:</strong> {planet.surface_water} kg</p>
          <p><strong>Name:</strong> {planet.name}</p>
          <p><strong>Diameter:</strong> {planet.diameter}</p>
          <p><strong>Rotation Period:</strong> {planet.rotation_period}</p>
          <p><strong>Terrain:</strong> {planet.terrain}</p>
          <p><strong>Gravity:</strong> {planet.gravity}</p>
          <p><strong>Orbital Period:</strong> {planet.orbital_period}</p>
          <p><strong>Population:</strong> {planet.population}</p>
        </div>
      </div>
    </div>
  );
};
