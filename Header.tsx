import React, { useState, useContext } from 'react';
import Link from './Link';
import { RouterContext } from '../App';


const Header: React.FC = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const routerContext = useContext(RouterContext);
    const activeRoute = routerContext?.route ?? '#home';

    const navLinks = [
        { href: '#home', text: 'Home' },
        { href: '#services', text: 'Services' },
        { href: '#about', text: 'About & FAQ' },
        { href: '#contact', text: 'Contact' },
    ];

    const handleLinkClick = () => {
        setIsMobileMenuOpen(false);
    };

    return (
        <header className="bg-brand-dark/80 backdrop-blur-sm sticky top-0 z-50 shadow-lg shadow-black/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center">
                        <Link to="#home" onClick={handleLinkClick} className="flex-shrink-0">
                            <h1 className="text-2xl font-bold text-white tracking-wider">
                                Gilbert's Mobile Detailing
                            </h1>
                        </Link>
                    </div>
                    <div className="hidden md:flex md:items-center md:space-x-4">
                        {navLinks.map(link => (
                            <Link 
                                key={link.href}
                                to={link.href} 
                                className={`${
                                    activeRoute === link.href 
                                    ? 'text-white border-b-2 border-brand-blue' 
                                    : 'text-gray-300 hover:text-white transition-colors duration-300'
                                } px-3 py-2 text-base font-medium`}
                                aria-current={activeRoute === link.href ? 'page' : undefined}
                            >
                                {link.text}
                            </Link>
                        ))}
                    </div>
                    <div className="hidden md:block">
                        <Link to="#contact" className="bg-brand-blue text-white font-semibold py-2 px-6 rounded-lg hover:bg-blue-600 transition-colors duration-300 shadow-md">
                            Get a Quote
                        </Link>
                    </div>
                    <div className="md:hidden flex items-center">
                        <button id="mobile-menu-button" type="button" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-brand-gray focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white" aria-controls="mobile-menu" aria-expanded={isMobileMenuOpen}>
                            <span className="sr-only">Open main menu</span>
                            <svg id="menu-icon-open" className={`${isMobileMenuOpen ? 'hidden' : 'block'} h-6 w-6`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                            <svg id="menu-icon-close" className={`${isMobileMenuOpen ? 'block' : 'hidden'} h-6 w-6`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            <div className={`md:hidden ${isMobileMenuOpen ? '' : 'hidden'}`} id="mobile-menu">
                <div className="flex flex-col space-y-2 px-2 pt-2 pb-3">
                     {navLinks.map(link => (
                        <Link 
                            key={link.href}
                            to={link.href} 
                            onClick={handleLinkClick}
                            className={`${
                                activeRoute === link.href
                                ? 'bg-brand-gray text-white'
                                : 'text-gray-300 hover:text-white transition-colors duration-300'
                            } px-3 py-2 rounded-md text-base font-medium`}
                            aria-current={activeRoute === link.href ? 'page' : undefined}
                        >
                            {link.text}
                        </Link>
                     ))}
                </div>
                <div className="px-2 pt-2 pb-3">
                    <Link to="#contact" onClick={handleLinkClick} className="block text-center w-full bg-brand-blue text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors duration-300 shadow-md">
                        Get a Quote
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Header;
