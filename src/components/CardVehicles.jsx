import useGlobalReducer from "../hooks/useGlobalReducer";
import { Link } from "react-router-dom";
import 'bootstrap-icons/font/bootstrap-icons.css';

export const CardVehicles = ({ name, uid }) => {
  const { store, dispatch } = useGlobalReducer();

  // Check if this vehicle is already in favorites
  const isFavorite = store.favorites.some(
  item => item.uid === uid && item.type === "vehicle"
);

  return (
    <div className="card" style={{ width: "18rem" }}>
      <Link to={`/individualvehicle/${uid}`}>
        <img
          className="card-img-top"
          src={`https://github.com/breatheco-de/swapi-images/blob/master/public/images/vehicles/${uid}.jpg?raw=true`}
          alt={name}
        />
      </Link>
      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <div className="d-flex justify-content-between">
          <Link to={`/individualvehicle/${uid}`} className="btn btn-secondary">
            Go to <strong>{name}</strong>
          </Link>

          {/* Toggle favorite button */}
          <button
            type="button"
            className={`btn ${isFavorite ? "btn-danger" : "btn-outline-danger"}`}
            onClick={() =>
                dispatch({
                    type: "toggleFavorite",
                    payload: {
                        uid,
                        name,
                        type: "vehicle", // change for vehicle or planet
                        image: "...image URL..."
                    }
                    })


            }
          >
            <i className="bi bi-heart-fill"></i>
          </button>
        </div>
      </div>
    </div>
  );
};
