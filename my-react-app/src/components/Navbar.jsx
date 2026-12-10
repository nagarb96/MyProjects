import logo from '../assets/logo/Brijesh-Portfolio-Website.png';
import '../styles/Navbar.css';
import '../styles/Button.css';
import { PrimaryButton, SecondaryButton } from './Button';
import { NavLink } from 'react-router-dom';

function Navbar() {

    return (
        <>
        <nav className="navbar">
            <div className="container">
                {/* Logo */}
                <div className="logo">
                    <a href="index.html"><img src={logo} alt="Logo" /></a>
                </div>
                {/* Nav Links */}
                <ul className="nav-links">
                    <li><NavLink to="/">Home</NavLink></li>
                    <li><NavLink to="/about">About</NavLink></li>
                    <li><NavLink to="/projects">Projects</NavLink></li>
                    <li><NavLink to="/services">Services</NavLink></li>
                    <li><NavLink to="/contact">Contact</NavLink></li>
                </ul>

                {/* CTA Buttons */}
                <div className="nav-cta">
                    <PrimaryButton text="Hire Me" href="tel:+917503981251"/>
                    <SecondaryButton text="Download CV" href="path/to/cv.pdf"/>
                </div>
            </div>
        </nav>
        </>
    )
}

export { Navbar };