import useGlobalReducer from "../hooks/useGlobalReducer";
import { Link } from "react-router-dom";
import { useState } from "react";
import 'bootstrap-icons/font/bootstrap-icons.css';

export const CardVehicles = ({ name, uid }) => {
  const { store, dispatch } = useGlobalReducer();
  const [animate, setAnimate] = useState(false);

  const isFavorite = store.favorites.some(
    item => item.uid === uid && item.type === "vehicle"
  );

  const handleClick = () => {
    setAnimate(true);
    setTimeout(() => setAnimate(false), 500);

    dispatch({
      type: "toggleFavorite",
      payload: {
        uid,
        name,
        type: "vehicle",
        image: `https://github.com/breatheco-de/swapi-images/blob/master/public/images/vehicles/${uid}.jpg?raw=true`
      }
    });
  };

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

          <button
            type="button"
            className={`btn ${isFavorite ? "btn-danger" : "btn-outline-danger"} ${animate ? 'explode' : ''}`}
            onClick={handleClick}
          >
            <i className="bi bi-heart-fill"></i>
          </button>
        </div>
      </div>
    </div>
  );
};
