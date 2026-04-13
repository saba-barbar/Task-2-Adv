import { useState } from "react";
import { HiBars3BottomRight } from "react-icons/hi2";
import "./NavBar.css";

interface NavBarProps {
    logo: string;
    logoText: string;
    items: Array<string>;
}

function NavBar({ logo, items, logoText }: NavBarProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <nav className={isOpen ? "hidden" : ""}>
                <div className="logo">
                    <img src={logo} alt={logoText} />
                    <p>{logoText}</p>
                </div>
                <ul className="navBtns">
                    {items.map((item, index) => (
                        <li className="btn" key={index}>{item}</li>
                    ))}
                </ul>
                <button className="bars" onClick={() => setIsOpen(true)}>
                    <HiBars3BottomRight />
                </button>
            </nav>

            <div className={`navMenue ${isOpen ? "open" : ""}`}>
                <div className="navMenue__header">
                    <div className="logo">
                        <img src={logo} alt={logoText} />
                        <p>{logoText}</p>
                    </div>
                    <button className="bars" onClick={() => setIsOpen(false)}>
                        <HiBars3BottomRight />
                    </button>
                </div>

                <ul className="navBtns-small">
                    {items.map((item, index) => (
                        <li
                            className={`btn-small ${index === 0 ? "active" : ""}`}
                            key={index}>  {item}
                        </li>
                    ))}
                </ul>
            </div>
        </ >
    )
}
export default NavBar;

