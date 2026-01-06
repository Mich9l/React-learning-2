
import {Route, Routes} from "react-router-dom";
import Laout from "./Laout.jsx";
import NotFound from "./pages/notFound.jsx";
import Location from "./pages/Location.jsx";
import Main from "./pages/main.jsx";
import Characters from "./pages/Characters.jsx";
import Episodes from "./pages/Episode.jsx";





function App() {


    return (
        <Routes>
            <Route path="/" element={<Laout/>}>
                <Route path="/"element={<Main/>} />
                <Route path="/characters" element={<Characters />} />
                <Route path="locations" element={<Location />} />
                <Route path="episodes" element={<Episodes />} />
                <Route path="*" element={<NotFound />} />
            </Route>

        </Routes>
    );
}

export default App;
