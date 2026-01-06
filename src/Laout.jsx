import Nav from "./components/nav.jsx";
import { Outlet } from "react-router-dom";

function Layout() {
    return (
        <>
            <Nav/>
            <Outlet/>
        </>
    )
}

export default Layout