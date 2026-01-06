import "../App.css";
import Place from "../data/places.json";

function Location() {
    return (
        <div className="characters-container">
            {Place.map(place => {
                return (
                    <div className="character-card" key={place.id}>
                     <div className="character-info">
                        <h2>{place.name}</h2>
                     </div>
                     <div className="character-info">
                         <p>{place.dimension}</p>
                     </div>
                    </div>
                );
            })}
        </div>
    );
}

export default Location;
