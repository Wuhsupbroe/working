import React, { useState, useEffect, createContext } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

interface RouterContextType {
    route: string;
    navigate: (newRoute: string) => void;
}

export const RouterContext = createContext<RouterContextType | null>(null);

const App: React.FC = () => {
    const [route, setRoute] = useState(window.location.hash || '#home');

    useEffect(() => {
        if (window.location.hash === '') {
            // Use location.replace to set the default hash without adding to history
            // and to avoid security errors in sandboxed environments.
            window.location.replace('#home');
        }

        const handleHashChange = () => {
            setRoute(window.location.hash || '#home');
        };

        // Listen for hash changes to update the route
        window.addEventListener('hashchange', handleHashChange);
        return () => {
            window.removeEventListener('hashchange', handleHashChange);
        };
    }, []);
    
    const navigate = (newRoute: string) => {
        if (window.location.hash !== newRoute) {
            // Update the hash to trigger navigation
            window.location.hash = newRoute;
            window.scrollTo(0, 0);
        } else {
            // If already on the page, just scroll to top
            window.scrollTo(0, 0);
        }
    };

    const renderPage = () => {
        switch (route) {
            case '#services':
                return <ServicesPage />;
            case '#about':
                return <AboutPage />;
            case '#contact':
                return <ContactPage />;
            case '#home':
            default:
                return <HomePage />;
        }
    };
    
    useEffect(() => {
        const pageTitles: { [key: string]: string } = {
            '#home': "Gilbert's Mobile Detailing | Home",
            '#services': "Gilbert's Mobile Detailing | Services",
            '#about': "Gilbert's Mobile Detailing | About & FAQ",
            '#contact': "Gilbert's Mobile Detailing | Contact Us",
        };
        document.title = pageTitles[route] || "Gilbert's Mobile Detailing";
    }, [route]);


    return (
        <RouterContext.Provider value={{ route, navigate }}>
            <Header />
            {renderPage()}
            <Footer />
        </RouterContext.Provider>
    );
};

export default App;
