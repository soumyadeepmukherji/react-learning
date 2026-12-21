import { Outlet } from "react-router";
import Navbar from "./HeaderLayout";

export default function PageLayout(){
    return(
        <>
        <Navbar/>
        <main className="container">
            <Outlet />
        </main>
        </>
    )
}