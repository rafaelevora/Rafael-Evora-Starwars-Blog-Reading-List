import { CardCharacters } from "./CardCharacters";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const SectCharacters = () => {
  const { store } = useGlobalReducer();

  return (
    <div className="text-center ps-5 pe-5 pt-3">
      <h2>Characters</h2>
      <div
        className="d-flex flex-nowrap overflow-auto py-2"
        style={{
          gap: "3rem",               // space between cards
          scrollSnapType: "x mandatory",  // snap cards
          scrollBehavior: "smooth",  // smooth scrolling
        }}
      >
        {store.characters?.map((character) => (
          <div
            key={character.uid}
            style={{ scrollSnapAlign: "start", flex: "0 0 auto" }} // ensure card width is fixed and snaps
          >
            <CardCharacters name={character.name} uid={character.uid} />
          </div>
        ))}
      </div>
    </div>
  );
};
