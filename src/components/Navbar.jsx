import useGlobalReducer from "../hooks/useGlobalReducer";
import { Link } from "react-router-dom";

export const Navbar = () => {
  const { store, dispatch } = useGlobalReducer();

  // Helper to build the route for a favorite item
  const getRoute = (item) => {
    switch (item.type) {
      case "character":
        return `/individualcharacter/${item.uid}`;
      case "vehicle":
        return `/individualvehicle/${item.uid}`;
      case "planet":
        return `/individualplanet/${item.uid}`;
      default:
        return "/";
    }
  };

  return (
    <nav className="navbar navbar-light bg-light">
      <div className="container">
        <Link to="/">
          <img
            className="star-wars-logo navbar-brand mb-0 h1 img-fluid logo-small"
            src="https://static.wikia.nocookie.net/logopedia/images/2/25/Star_Wars.svg"
            alt="Star Wars Logo"
          />
        </Link>

        <div className="ms-auto dropdown">
          {/* Main favorites button — goes to Favorites.jsx */}
          <Link to="./Favorites">
            <button
              className="btn btn-outline-secondary"
              type="button"
            >
              Favorites ({store.favorites.length})
            </button>
          </Link>

          {/* Dropdown for quick access */}
          <ul 
			className="dropdown-menu dropdown-menu-end show"
			style={{ maxHeight: "300px", overflowY: "auto", minWidth: "200px" }}
			>

			{store.favorites.length === 0 ? (
				<li className="dropdown-item text-muted">No favorites yet</li>
			) : (
				store.favorites.map((item) => (
				<li
					key={item.uid + item.type}
					className="d-flex justify-content-between align-items-center px-2"
				>
					<Link
					to={getRoute(item)}
					className="flex-grow-1 text-decoration-none text-truncate"
					style={{ maxWidth: "calc(100% - 30px)" }} // Leave space for remove button
					title={item.name}
					>
					{item.name}
					</Link>
					<button
					className="btn btn-sm btn-outline-danger ms-2"
					onClick={() =>
						dispatch({ type: "toggleFavorite", payload: item })
					}
					>
					&times;
					</button>
				</li>
				))
			)}
			</ul>

        </div>
      </div>
    </nav>
  );
};
