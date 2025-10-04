import NavPanel from "./NavPanel";
import { useState } from "react";
import "../styles/styles.css";

function NavBar () {
    const menus = ["Home", "Informasi", "PPDB", "PKL", "Blog", "Galeri", "Program Keahlian"];
    const [active, setActive] = useState("Home");

    return (
        <div className="navbar">
            <img src="https://smkrus.sch.id/wp-content/uploads/2024/07/Logo-RUS-Web-Black-1.png" alt="Logo" className="navbar-logo"/>
            <NavPanel menus={menus} active={active} setActive={setActive}></NavPanel>
        </div>
    )
}

export default NavBar;