import "../styles/styles.css";
import NavButton from "./NavButton";

function NavPanel({menus, active, setActive}) {
    return (
        <div className="nav-panel">
            {menus.map((menu) => (
                <NavButton
                    key={menu}
                    label={menu}
                    isActive={active === menu}
                    onClick={() => setActive(menu)}
                />
            ))}
        </div>
    )
}

export default NavPanel;