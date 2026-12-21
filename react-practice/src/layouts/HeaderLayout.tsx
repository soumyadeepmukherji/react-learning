import { NavLink } from "react-router";


export default function Navbar(){
    return(
    <header className="flex items-center gap-8 header">
        <div className="Logo">
            <h4>DEV KNIGHT</h4>
        </div>
        <nav className="flex items-center justify-center gap-5">
            <NavLink
            to='/'
            end
            className={ ({isActive}) => `${isActive ? "text-cyan-400 text-bold border-b-2" : "text-gray-300"} link`}
            >Home</NavLink>

            <NavLink
            to='register'
            end
            className={ ({isActive}) => `${isActive ? "text-cyan-400 text-bold border-b-2" : "text-gray-300"} link`}
            >Register</NavLink>
        </nav>
    </header>
    )
}
