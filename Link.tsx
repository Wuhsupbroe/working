import React, { useContext } from 'react';
import { RouterContext } from '../App';

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    to: string;
    children: React.ReactNode;
}

const Link: React.FC<LinkProps> = ({ to, children, ...props }) => {
    const routerContext = useContext(RouterContext);

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (props.onClick) {
            props.onClick(e);
        }
        if (e.defaultPrevented) {
            return;
        }
        
        e.preventDefault();
        routerContext?.navigate(to);
    };

    return (
        <a href={to} {...props} onClick={handleClick}>
            {children}
        </a>
    );
};

export default Link;
