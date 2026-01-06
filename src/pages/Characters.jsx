import Characters from "../data/Charactor.json";
import "../App.css"

function CharactersPage() {
    return (
        <div className="characters-container">
            {Characters.map((character) => (
                <div className="character-card" key={character.id}>
                    <img
                        src={character.image}
                        alt={character.name}
                        className="character-image"
                    />

                    <div className="character-info">
                        <h2>{character.name}</h2>
                        <p className={`status ${character.status.toLowerCase()}`}>
                            {character.status}
                        </p>
                        <p className="description">
                            {character.description}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default CharactersPage;
