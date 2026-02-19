import { useState, useEffect } from "react";
import "./Theme.css";

export const Theme = () => {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        document.body.className = isDark ? "dark" : "light";
    }, [isDark]);

    const toggleTheme = () => {
        setIsDark(!isDark);
    };

    return (
        <div className="container">
            <h2>Theme Toggle App</h2>
            <h3>{isDark ? "Dark Mode" : "Light Mode"}</h3>
            <button onClick={toggleTheme}>
                Switch to {isDark ? "Light" : "Dark"} Mode
            </button>
        </div>
    );
};
