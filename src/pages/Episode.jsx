import Episode from '../data/episode.json';
import "../App.css"

function Episodes() {
    return (
        <div>
            <div className="characters-container">

            </div>
            {Episode.map((episode) => (
                <div className="character-card" key={episode.id}>
                    <div className="character-info">
                        <h2>{episode.name}</h2>
                    </div>
                    <div className="description">
                        <p>{episode.air_date}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default Episodes;
